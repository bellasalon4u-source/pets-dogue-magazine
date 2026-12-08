import { randomUUID } from "node:crypto";

const BUCKET = "marketplace-listing-photos";
const LISTING_FEE_PENCE = 100;
const MAX_IMAGE_BYTES = 3 * 1024 * 1024;

function sendJson(res, status, payload) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store, max-age=0");
  res.end(JSON.stringify(payload));
}

function cleanText(value, maxLength) {
  const text = String(value ?? "").trim();

  if (text.length > maxLength) {
    throw new Error("One of the listing fields is too long.");
  }

  return text;
}

function isValidImageSignature(buffer, mimeType) {
  if (mimeType === "image/jpeg") {
    return (
      buffer.length >= 3 &&
      buffer[0] === 0xff &&
      buffer[1] === 0xd8 &&
      buffer[2] === 0xff
    );
  }

  if (mimeType === "image/png") {
    return (
      buffer.length >= 8 &&
      buffer[0] === 0x89 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x4e &&
      buffer[3] === 0x47 &&
      buffer[4] === 0x0d &&
      buffer[5] === 0x0a &&
      buffer[6] === 0x1a &&
      buffer[7] === 0x0a
    );
  }

  if (mimeType === "image/webp") {
    return (
      buffer.length >= 12 &&
      buffer.toString("ascii", 0, 4) === "RIFF" &&
      buffer.toString("ascii", 8, 12) === "WEBP"
    );
  }

  return false;
}

function parseImageDataUrl(value) {
  const match = String(value ?? "").match(
    /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=\r\n]+)$/
  );

  if (!match) {
    throw new Error("Please upload a JPEG, PNG or WebP photo.");
  }

  const mimeType = match[1];
  const base64 = match[2].replace(/\s/g, "");
  const buffer = Buffer.from(base64, "base64");

  if (!buffer.length || buffer.length > MAX_IMAGE_BYTES) {
    throw new Error("The photo must be smaller than 3 MB.");
  }

  if (!isValidImageSignature(buffer, mimeType)) {
    throw new Error("The uploaded photo is invalid.");
  }

  const extensionByMime = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp"
  };

  return {
    buffer,
    mimeType,
    extension: extensionByMime[mimeType]
  };
}

function encodeStoragePath(path) {
  return path
    .split("/")
    .map(segment => encodeURIComponent(segment))
    .join("/");
}

async function readResponse(response) {
  const text = await response.text();

  if (!text) {
    return null;
  }

  try {
    return JSON.parse(text);
  } catch {
    return { message: text };
  }
}

async function supabaseRequest(
  baseUrl,
  serviceKey,
  path,
  options = {}
) {
  const response = await fetch(`${baseUrl}${path}`, {
    ...options,
    headers: {
      apikey: serviceKey,
      Authorization: `Bearer ${serviceKey}`,
      ...(options.headers || {})
    }
  });

  const data = await readResponse(response);

  if (!response.ok) {
    const message =
      data?.message ||
      data?.error ||
      "Supabase request failed.";

    throw new Error(message);
  }

  return data;
}

async function stripePost(secretKey, path, values) {
  const body = new URLSearchParams();

  Object.entries(values).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      body.set(key, String(value));
    }
  });

  const response = await fetch(`https://api.stripe.com/v1${path}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${secretKey}`,
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body: body.toString()
  });

  const data = await readResponse(response);

  if (!response.ok) {
    throw new Error(
      data?.error?.message || "Stripe checkout could not be created."
    );
  }

  return data;
}

async function removePendingListing(
  baseUrl,
  serviceKey,
  listingId,
  storagePath
) {
  try {
    await supabaseRequest(
      baseUrl,
      serviceKey,
      `/rest/v1/marketplace_listings?id=eq.${encodeURIComponent(listingId)}`,
      { method: "DELETE" }
    );
  } catch {}

  try {
    await supabaseRequest(
      baseUrl,
      serviceKey,
      `/storage/v1/object/${BUCKET}/${encodeStoragePath(storagePath)}`,
      { method: "DELETE" }
    );
  } catch {}
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");

    return sendJson(res, 405, {
      ok: false,
      error: "Method not allowed."
    });
  }

  const stripeSecretKey = String(
    String(process.env.VERCEL_ENV || "").toLowerCase() === "production"
      ? process.env.STRIPE_SECRET_KEY || ""
      : process.env.STRIPE_MARKETPLACE_TEST_SECRET_KEY || ""
  ).trim();

  const supabaseUrl = String(
    process.env.SUPABASE_URL || ""
  )
    .trim()
    .replace(/\/+$/, "");

  const supabaseServiceKey = String(
    process.env.SUPABASE_SECRET_KEY ||
      process.env.SUPABASE_SERVICE_ROLE_KEY ||
      ""
  ).trim();

  if (!stripeSecretKey || !supabaseUrl || !supabaseServiceKey) {
    return sendJson(res, 500, {
      ok: false,
      error: "The payment service is not configured."
    });
  }

  let listingId = "";
  let storagePath = "";
  let photoUploaded = false;
  let listingCreated = false;

  try {
    let body = req.body || {};

    if (typeof body === "string") {
      body = JSON.parse(body);
    }

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return sendJson(res, 400, {
        ok: false,
        error: "Invalid listing details."
      });
    }

    const listingType = cleanText(body.listingType, 20);
    const animalType = cleanText(body.animalType, 20);
    const title = cleanText(body.title, 120);
    const breed = cleanText(body.breed, 120);
    const location = cleanText(body.location, 180);
    const price = cleanText(body.price || "CONTACT", 80);
    const description = cleanText(body.description, 2500);
    const contact = cleanText(body.contact, 320);
    const language = cleanText(body.language || "en", 20);

    const validListingTypes = new Set([
      "sale",
      "free",
      "service"
    ]);

    const validAnimalTypes = new Set([
      "dogs",
      "cats",
      "puppies",
      "other",
      "services"
    ]);

    if (!validListingTypes.has(listingType)) {
      return sendJson(res, 400, {
        ok: false,
        error: "Select a valid listing type."
      });
    }

    if (!validAnimalTypes.has(animalType)) {
      return sendJson(res, 400, {
        ok: false,
        error: "Select a valid animal or service type."
      });
    }

    if (!title || !location || !contact) {
      return sendJson(res, 400, {
        ok: false,
        error: "Add a title, location and contact details."
      });
    }

    if (location.length < 2 || contact.length < 2) {
      return sendJson(res, 400, {
        ok: false,
        error: "The location or contact details are incomplete."
      });
    }

    const image = parseImageDataUrl(body.imageDataUrl);

    listingId = randomUUID();
    storagePath = `${listingId}/${listingId}.${image.extension}`;

    await supabaseRequest(
      supabaseUrl,
      supabaseServiceKey,
      `/storage/v1/object/${BUCKET}/${encodeStoragePath(storagePath)}`,
      {
        method: "POST",
        headers: {
          "Content-Type": image.mimeType,
          "x-upsert": "false"
        },
        body: image.buffer
      }
    );

    photoUploaded = true;

    await supabaseRequest(
      supabaseUrl,
      supabaseServiceKey,
      "/rest/v1/marketplace_listings",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Prefer: "return=minimal"
        },
        body: JSON.stringify({
          id: listingId,
          listing_type: listingType,
          animal_type: animalType,
          title,
          breed,
          location_label: location,
          price_label: price || "CONTACT",
          description,
          contact,
          image_path: storagePath,
          status: "pending_payment",
          amount_paid: 0,
          currency: "gbp"
        })
      }
    );

    listingCreated = true;

    const siteUrl = String(
      process.env.SITE_URL || "https://www.petsanddogue.com"
    ).replace(/\/+$/, "");

    const sessionValues = {
      mode: "payment",
      locale: "auto",
      success_url:
        `${siteUrl}/pet-marketplace.html` +
        `?listing_payment=success` +
        `&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url:
        `${siteUrl}/pet-marketplace.html` +
        `?listing_payment=cancelled` +
        `&listing_id=${encodeURIComponent(listingId)}`,

      "line_items[0][price_data][currency]": "gbp",
      "line_items[0][price_data][unit_amount]": LISTING_FEE_PENCE,
      "line_items[0][price_data][product_data][name]":
        "PETS & DOGUE Marketplace listing",
      "line_items[0][price_data][product_data][description]":
        "One-time publication fee for one Marketplace listing.",
      "line_items[0][quantity]": 1,

      "payment_intent_data[description]":
        "PETS & DOGUE Marketplace listing fee",

      "metadata[source]": "pets_dogue_marketplace_listing",
      "metadata[listing_id]": listingId,
      "metadata[listing_fee_pence]": LISTING_FEE_PENCE,
      "metadata[listing_type]": listingType,
      "metadata[animal_type]": animalType,
      "metadata[language]": language
    };

    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)) {
      sessionValues.customer_email = contact;
    }

    const session = await stripePost(
      stripeSecretKey,
      "/checkout/sessions",
      sessionValues
    );

    if (!session?.id || !session?.url) {
      throw new Error("Stripe did not return a checkout link.");
    }

    await supabaseRequest(
      supabaseUrl,
      supabaseServiceKey,
      `/rest/v1/marketplace_listings?id=eq.${encodeURIComponent(listingId)}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Prefer: "return=minimal"
        },
        body: JSON.stringify({
          stripe_session_id: session.id,
          updated_at: new Date().toISOString()
        })
      }
    );

    return sendJson(res, 200, {
      ok: true,
      listingId,
      sessionId: session.id,
      checkoutUrl: session.url,
      amount: LISTING_FEE_PENCE,
      currency: "gbp"
    });
  } catch (error) {
    if (listingId && (photoUploaded || listingCreated)) {
      await removePendingListing(
        supabaseUrl,
        supabaseServiceKey,
        listingId,
        storagePath
      );
    }

    console.error(
      "create-marketplace-checkout error:",
      error?.message || error
    );

    return sendJson(res, 500, {
      ok: false,
      error:
        error?.message ||
        "Unable to create the Marketplace payment."
    });
  }
}
