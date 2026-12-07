"use strict";

/*
  PETS & DOGUE
  Registration-only access

  Legacy paid Club checkout verification has been retired.
  This endpoint must not verify a paid checkout or issue Club access.
*/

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
      verified: false,
      active: false,
      state: "method_not_allowed",
      error: "Method not allowed."
    });
  }

  return sendJson(res, 410, {
    ok: false,
    verified: false,
    active: false,
    state: "checkout_retired",
    error: "Paid Club checkout verification is no longer available.",
    registrationUrl: "/account.html?mode=signup"
  });
};
