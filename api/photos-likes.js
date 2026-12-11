'use strict';

const { createHmac } = require('node:crypto');

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

module.exports = async function photosLikes(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');

  const reply = (status, body) => res.status(status).json(body);

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return reply(405, { error: 'method_not_allowed' });
  }

  const allowedOrigins = new Set([
    'https://www.petsanddogue.com',
    'https://petsanddogue.com'
  ]);

  if (req.headers.origin && !allowedOrigins.has(req.headers.origin)) {
    return reply(403, { error: 'forbidden' });
  }

  if (!(req.headers['content-type'] || '').startsWith('application/json')) {
    return reply(415, { error: 'invalid_format' });
  }

  let body;

  try {
    body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    if (!body || Buffer.byteLength(JSON.stringify(body)) > 8192) throw Error();
  } catch {
    return reply(400, { error: 'invalid_request' });
  }

  const base = (process.env.SUPABASE_URL || '').replace(/\/$/, '');
  const key = process.env.SUPABASE_SECRET_KEY || '';

  if (!base || !key) return reply(503, { error: 'unavailable' });

  if (!UUID.test(body.likerId || '')) {
    return reply(400, { error: 'invalid_liker' });
  }

  const headers = {
    apikey: key,
    'Content-Type': 'application/json'
  };

  if (key.startsWith('eyJ')) headers.Authorization = `Bearer ${key}`;

  const voterHash = createHmac('sha256', key)
    .update(`pets-dogue-photo-like:${body.likerId.toLowerCase()}`)
    .digest('hex');

  async function rpc(name, payload) {
    const response = await fetch(`${base}/rest/v1/rpc/${name}`, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(12000)
    });

    if (!response.ok) throw Error('upstream');
    return response.json();
  }

  try {
    if (body.action === 'state') {
      if (
        !Array.isArray(body.photoIds) ||
        body.photoIds.length > 30 ||
        body.photoIds.some(id => typeof id !== 'string' || !UUID.test(id))
      ) {
        return reply(400, { error: 'invalid_photo_ids' });
      }

      const uniqueIds = [...new Set(body.photoIds.map(id => id.toLowerCase()))];
      const rows = await rpc('pd_photo_like_states', {
        p_photo_ids: uniqueIds,
        p_voter_hash: voterHash
      });

      return reply(200, {
        likes: rows.map(row => ({
          photoId: row.photo_id,
          count: Number(row.like_count) || 0,
          liked: row.liked === true
        }))
      });
    }

    if (
      body.action !== 'toggle' ||
      typeof body.photoId !== 'string' ||
      !UUID.test(body.photoId) ||
      typeof body.liked !== 'boolean'
    ) {
      return reply(400, { error: 'invalid_request' });
    }

    const rows = await rpc('pd_toggle_photo_like', {
      p_photo_id: body.photoId.toLowerCase(),
      p_voter_hash: voterHash,
      p_liked: body.liked
    });

    if (!Array.isArray(rows) || !rows.length) {
      return reply(404, { error: 'photo_not_found' });
    }

    return reply(200, {
      ok: true,
      count: Number(rows[0].like_count) || 0,
      liked: rows[0].liked === true
    });
  } catch {
    return reply(503, { error: 'temporarily_unavailable' });
  }
};
