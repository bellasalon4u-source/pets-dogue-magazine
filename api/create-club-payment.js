"use strict";

/*
  PETS & DOGUE
  Registration-only access

  Paid Club checkout has been retired.
  This endpoint must not create a Stripe Checkout Session.
*/

const REGISTRATION_URL =
  "/account.html?mode=signup";

function sendJson(res, status, payload) {
  res.statusCode = status;
  res.setHeader(
    "Content-Type",
    "application/json; charset=utf-8"
  );
  res.setHeader(
    "Cache-Control",
    "no-store, max-age=0"
  );
  res.setHeader("Pragma", "no-cache");
  res.end(JSON.stringify(payload));
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return sendJson(res, 405, {
      ok: false,
      code: "method_not_allowed",
      error: "Method not allowed."
    });
  }

  return sendJson(res, 410, {
    ok: false,
    code: "checkout_retired",
    error: "Paid Club checkout is no longer available.",
    registrationUrl: REGISTRATION_URL
  });
};
