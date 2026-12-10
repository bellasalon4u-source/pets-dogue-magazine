"use strict";

const crypto = require("crypto");

const COOKIE_NAME = "pd_editor_session";
const SESSION_SECONDS = 12 * 60 * 60;

function config() {
  return {
    supabaseUrl: String(process.env.SUPABASE_URL || "")
      .trim()
      .replace(/\/+$/, ""),
    publishableKey: String(
      process.env.SUPABASE_PUBLISHABLE_KEY || ""
    ).trim(),
    adminEmail: String(
      process.env.PETS_DOGUE_ADMIN_EMAIL || ""
    ).trim().toLowerCase(),
    signingKey: String(
      process.env.PETS_DOGUE_ADMIN_KEY || ""
    ).trim()
  };
}

function reply(res, status, data) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  return res.end(JSON.stringify(data));
}

function sameOrigin(req) {
  const origin = req.headers && req.headers.origin;
  if (!origin) return true;

  try {
    const originHost = new URL(origin).host.toLowerCase();
    const requestHost = String(req.headers.host || "").toLowerCase();
    return Boolean(requestHost && originHost === requestHost);
  } catch {
    return false;
  }
}

function readBody(req) {
  let body = req.body;

  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      return null;
    }
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return null;
  }

  try {
    if (Buffer.byteLength(JSON.stringify(body)) > 4096) {
      return null;
    }
  } catch {
    return null;
  }

  return body;
}

function sign(value, key) {
  return crypto
    .createHmac("sha256", key)
    .update(value)
    .digest("base64url");
}

function createSession(email, key) {
  const payload = Buffer.from(
    JSON.stringify({
      email,
      expiresAt: Date.now() + SESSION_SECONDS * 1000
    })
  ).toString("base64url");

  return `${payload}.${sign(payload, key)}`;
}

function readCookie(req) {
  const cookieHeader = String(req.headers.cookie || "");

  for (const part of cookieHeader.split(";")) {
    const separator = part.indexOf("=");
    if (separator < 0) continue;

    const name = part.slice(0, separator).trim();
    if (name !== COOKIE_NAME) continue;

    return decodeURIComponent(part.slice(separator + 1).trim());
  }

  return "";
}

function validSession(req, config) {
  const token = readCookie(req);
  const separator = token.lastIndexOf(".");
  if (!token || separator < 1) return false;

  const payload = token.slice(0, separator);
  const suppliedSignature = token.slice(separator + 1);
  const expectedSignature = sign(payload, config.signingKey);

  const supplied = Buffer.from(suppliedSignature);
  const expected = Buffer.from(expectedSignature);

  if (
    supplied.length !== expected.length ||
    !crypto.timingSafeEqual(supplied, expected)
  ) {
    return false;
  }

  try {
    const session = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8")
    );

    return (
      session.email === config.adminEmail &&
      Number(session.expiresAt) > Date.now()
    );
  } catch {
    return false;
  }
}

function setSessionCookie(res, value, maxAge) {
  res.setHeader(
    "Set-Cookie",
    `${COOKIE_NAME}=${encodeURIComponent(value)}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${maxAge}`
  );
}

function isConfigured(config) {
  if (
    !config.supabaseUrl ||
    !config.publishableKey ||
    !config.adminEmail ||
    !config.signingKey
  ) {
    return false;
  }

  try {
    return new URL(config.supabaseUrl).protocol === "https:";
  } catch {
    return false;
  }
}

module.exports = async function handler(req, res) {
  const settings = config();

  if (!isConfigured(settings)) {
    return reply(res, 503, {
      ok: false,
      error: "Admin authentication is not configured."
    });
  }

  if (!sameOrigin(req)) {
    return reply(res, 403, {
      ok: false,
      error: "This request is not allowed."
    });
  }

  if (req.method === "GET") {
    const authenticated = validSession(req, settings);

    return reply(res, 200, {
      ok: true,
      authenticated
    });
  }

  if (req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    return reply(res, 405, {
      ok: false,
      error: "Method not allowed."
    });
  }

  const body = readBody(req);
  if (!body) {
    return reply(res, 400, {
      ok: false,
      error: "Invalid request."
    });
  }

  const action = String(body.action || "").trim();

  if (action === "logout") {
    setSessionCookie(res, "", 0);

    return reply(res, 200, {
      ok: true,
      authenticated: false
    });
  }

  if (action !== "login") {
    return reply(res, 400, {
      ok: false,
      error: "Invalid request."
    });
  }

  const email = String(body.email || "").trim().toLowerCase();
  const password = String(body.password || "");

  if (
    !email ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    password.length < 1 ||
    password.length > 128
  ) {
    return reply(res, 400, {
      ok: false,
      error: "Enter your admin email and password."
    });
  }

  if (email !== settings.adminEmail) {
    return reply(res, 401, {
      ok: false,
      error: "Email or password is incorrect."
    });
  }

  try {
    const response = await fetch(
      `${settings.supabaseUrl}/auth/v1/token?grant_type=password`,
      {
        method: "POST",
        headers: {
          apikey: settings.publishableKey,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password }),
        signal: AbortSignal.timeout(15000)
      }
    );

    let result = {};
    try {
      result = await response.json();
    } catch {
      result = {};
    }

    const userEmail = String(
      result.user && result.user.email || ""
    ).trim().toLowerCase();

    if (
      !response.ok ||
      !result.access_token ||
      userEmail !== settings.adminEmail
    ) {
      return reply(res, 401, {
        ok: false,
        error: "Email or password is incorrect."
      });
    }

    setSessionCookie(
      res,
      createSession(settings.adminEmail, settings.signingKey),
      SESSION_SECONDS
    );

    return reply(res, 200, {
      ok: true,
      authenticated: true
    });
  } catch (error) {
    console.error("Admin authentication request failed.");

    return reply(res, 502, {
      ok: false,
      error: "Sign-in is temporarily unavailable. Please try again."
    });
  }
};

