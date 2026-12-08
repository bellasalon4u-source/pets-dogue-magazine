const BUCKET = "marketplace-listing-photos";
const LISTING_FEE_PENCE = 100;

function sendJson(res, status, payload) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store, max-age=0");
  res.end(JSON.stringify(payload));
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

async function stripeGet(secretKey, path) {
  const response = await fetch(`https://api.stripe.com/v1${path}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${secretKey}`
    }
  });

  const data = await readResponse(response);

  if (!response.ok) {
    throw new Error(
      data?.error?.message || "Stripe payment could not be verified."
    );
  }

  return data;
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

function encodeStoragePath(path) {
  return String(path || "")
    .split("/")
    .map(segment => encodeURIComponent(segment))
    .join("/");
}

function toPublicListing(row, supabaseUrl) {
  return {
    id: row.id,
    type: row.listing_type,
    animal: row.animal_type,
    title: row.title,
    breed: row.breed || "",
    location: row.location_label,
    price: row.price_label || "CONTACT",
    description: row.description || "",
    contact: row.contact,
    image:
      `${supabaseUrl}/storage/v1/object/public/` +
      `${BUCKET}/${encodeStoragePath(row.image_path)}`,
    lat: row.latitude,
    lng: row.longitude
  };
}

async function getListing(
  supabaseUrl,
  serviceKey,
  listingId,
  sessionId
) {
  const query = new URLSearchParams({
    id: `eq.${listingId}`,
    stripe_session_id: `eq.${sessionId}`,
    select: "*",
    limit: "1"
  });

  const rows = await supabaseRequest(
    supabaseUrl,
    serviceKey,
    `/rest/v1/marketplace_listings?${query.toString()}`,
    { method: "GET" }
  );

  return Array.isArray(rows) ? rows[0] || null : null;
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

  try {
    let body = req.body || {};

    if (typeof body === "string") {
      body = JSON.parse(body);
    }

    const sessionId = String(body.sessionId || "").trim();

    if (!/^cs_[A-Za-z0-9_]+$/.test(sessionId)) {
      return sendJson(res, 400, {
        ok: false,
        error: "A valid Stripe Checkout Session ID is required."
      });
    }

    const session = await stripeGet(
      stripeSecretKey,
      `/checkout/sessions/${encodeURIComponent(sessionId)}` +
        "?expand[]=payment_intent"
    );

    if (
      !session ||
      session.object !== "checkout.session" ||
      session.mode !== "payment"
    ) {
      return sendJson(res, 404, {
        ok: false,
        error: "Marketplace payment session was not found."
      });
    }

    const metadata = session.metadata || {};

    if (
      metadata.source !== "pets_dogue_marketplace_listing" ||
      String(metadata.listing_fee_pence || "") !==
        String(LISTING_FEE_PENCE)
    ) {
      return sendJson(res, 400, {
        ok: false,
        error: "This payment is not for a Marketplace listing."
      });
    }

    const listingId = String(metadata.listing_id || "");

    if (
      !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
        listingId
      )
    ) {
      return sendJson(res, 400, {
        ok: false,
        error: "The Marketplace listing reference is invalid."
      });
    }

    if (
      Number(session.amount_total || 0) !== LISTING_FEE_PENCE ||
      String(session.currency || "").toLowerCase() !== "gbp"
    ) {
      return sendJson(res, 400, {
        ok: false,
        error: "The payment amount or currency is incorrect."
      });
    }

    const listing = await getListing(
      supabaseUrl,
      supabaseServiceKey,
      listingId,
      sessionId
    );

    if (!listing) {
      return sendJson(res, 404, {
        ok: false,
        error: "The paid Marketplace listing could not be found."
      });
    }

    if (listing.status === "published") {
      return sendJson(res, 200, {
        ok: true,
        verified: true,
        published: true,
        listing: toPublicListing(listing, supabaseUrl)
      });
    }

    if (listing.status !== "pending_payment") {
      return sendJson(res, 409, {
        ok: false,
        error: "This listing is not awaiting payment."
      });
    }

    const isPaid =
      session.payment_status === "paid" &&
      session.status === "complete";

    if (!isPaid) {
      return sendJson(res, 200, {
        ok: true,
        verified: false,
        published: false,
        paymentStatus: session.payment_status || null,
        checkoutStatus: session.status || null
      });
    }

    const paymentIntent =
      session.payment_intent &&
      typeof session.payment_intent === "object"
        ? session.payment_intent
        : null;

    const paymentIntentId =
      paymentIntent?.id ||
      (typeof session.payment_intent === "string"
        ? session.payment_intent
        : null);

    const paidAtUnix =
      Number(paymentIntent?.created || session.created || 0) ||
      Math.floor(Date.now() / 1000);

    const paidAt = new Date(paidAtUnix * 1000).toISOString();

    const updateQuery = new URLSearchParams({
      id: `eq.${listingId}`,
      stripe_session_id: `eq.${sessionId}`,
      status: "eq.pending_payment",
      select: "*"
    });

    const updatedRows = await supabaseRequest(
      supabaseUrl,
      supabaseServiceKey,
      `/rest/v1/marketplace_listings?${updateQuery.toString()}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Prefer: "return=representation"
        },
        body: JSON.stringify({
          status: "published",
          stripe_payment_intent_id: paymentIntentId,
          amount_paid: Number(session.amount_total),
          currency: String(session.currency).toLowerCase(),
          paid_at: paidAt,
          updated_at: new Date().toISOString()
        })
      }
    );

    let publishedListing =
      Array.isArray(updatedRows) ? updatedRows[0] || null : null;

    if (!publishedListing) {
      publishedListing = await getListing(
        supabaseUrl,
        supabaseServiceKey,
        listingId,
        sessionId
      );
    }

    if (!publishedListing || publishedListing.status !== "published") {
      return sendJson(res, 409, {
        ok: false,
        error: "The listing could not be published."
      });
    }

    return sendJson(res, 200, {
      ok: true,
      verified: true,
      published: true,
      listing: toPublicListing(publishedListing, supabaseUrl)
    });
  } catch (error) {
    console.error(
      "verify-marketplace-payment error:",
      error?.message || error
    );

    return sendJson(res, 500, {
      ok: false,
      error:
        error?.message ||
        "Unable to verify the Marketplace payment."
    });
  }
}
