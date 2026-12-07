const BUCKET = "marketplace-listing-photos";
const DEFAULT_LIMIT = 50;
const MAX_LIMIT = 100;

function sendJson(res, status, payload) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader(
    "Cache-Control",
    "public, s-maxage=30, stale-while-revalidate=60"
  );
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
    lat: row.latitude === null ? null : Number(row.latitude),
    lng: row.longitude === null ? null : Number(row.longitude),
    createdAt: row.created_at
  };
}

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");

    return sendJson(res, 405, {
      ok: false,
      error: "Method not allowed."
    });
  }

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

  if (!supabaseUrl || !supabaseServiceKey) {
    return sendJson(res, 503, {
      ok: false,
      error: "Marketplace listings are temporarily unavailable."
    });
  }

  try {
    const requestUrl = new URL(
      req.url || "/api/marketplace-listings",
      "https://petsanddogue.com"
    );

    const requestedLimit = Number(
      requestUrl.searchParams.get("limit") || DEFAULT_LIMIT
    );

    const requestedOffset = Number(
      requestUrl.searchParams.get("offset") || 0
    );

    const limit = Number.isFinite(requestedLimit)
      ? Math.max(1, Math.min(MAX_LIMIT, Math.floor(requestedLimit)))
      : DEFAULT_LIMIT;

    const offset = Number.isFinite(requestedOffset)
      ? Math.max(0, Math.min(10000, Math.floor(requestedOffset)))
      : 0;

    const query = new URLSearchParams({
      select:
        "id,listing_type,animal_type,title,breed,location_label," +
        "price_label,description,contact,image_path,latitude,longitude," +
        "created_at",
      status: "eq.published",
      order: "created_at.desc",
      limit: String(limit),
      offset: String(offset)
    });

    const response = await fetch(
      `${supabaseUrl}/rest/v1/marketplace_listings?${query.toString()}`,
      {
        method: "GET",
        headers: {
          apikey: supabaseServiceKey,
          Authorization: `Bearer ${supabaseServiceKey}`,
          Accept: "application/json"
        }
      }
    );

    const rows = await readResponse(response);

    if (!response.ok || !Array.isArray(rows)) {
      const message =
        rows?.message ||
        rows?.error ||
        "Unable to load published Marketplace listings.";

      throw new Error(message);
    }

    return sendJson(res, 200, {
      ok: true,
      items: rows.map(row => toPublicListing(row, supabaseUrl)),
      limit,
      offset,
      hasMore: rows.length === limit
    });
  } catch (error) {
    console.error(
      "marketplace-listings error:",
      error?.message || error
    );

    return sendJson(res, 500, {
      ok: false,
      error: "Unable to load Marketplace listings."
    });
  }
}
