/* Cutaway paid unlock: a Cloudflare Worker in front of the static site.

   Only the routes listed in run_worker_first (wrangler.jsonc, written by
   tools/build_product.py) come here: /api/* and the paid worlds' files.
   Everything else is served straight from the static assets.

   GET /api/license?session_id=cs_...
       Called by unlock.html after Stripe redirects the buyer back.
       Checks the Checkout Session with Stripe and returns {key}.
       The same session always gives the same key, so that link restores it.
   GET /api/check?key=...
       Returns {ok: true|false}. Used when a buyer types their key.
   Paid files
       Served only when the request carries a valid key in the "cc_key" cookie.

   Secrets (wrangler secret put NAME):
     LICENSE_SECRET     long random string; make one with: python3 tools/license.py new-secret
     STRIPE_SECRET_KEY  a restricted key with "Checkout Sessions: read"
   Variables (wrangler.jsonc "vars"):
     PAYMENT_LINK       optional plink_... id; only sessions from that link unlock
     REVOKED            optional, comma-separated key ids to block (python3 tools/license.py id KEY)
     STRIPE_API         only for local testing: a stand-in for https://api.stripe.com

   The key format is shared with tools/license.py; keep the two in step. */

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
const enc = new TextEncoder();

async function hmac(secret, msg) {
  const k = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return new Uint8Array(await crypto.subtle.sign('HMAC', k, enc.encode(msg)));
}

const hex = b => [...b].map(x => x.toString(16).padStart(2, '0')).join('');

function b32(bytes) {
  let bits = 0, val = 0, out = '';
  for (const b of bytes) {
    val = (val << 8) | b; bits += 8;
    while (bits >= 5) { out += ALPHABET[(val >>> (bits - 5)) & 31]; bits -= 5; }
  }
  if (bits > 0) out += ALPHABET[(val << (5 - bits)) & 31];
  return out;
}

function unb32(s) {
  const out = []; let bits = 0, val = 0;
  for (const c of s) {
    const i = ALPHABET.indexOf(c); if (i < 0) return null;
    val = (val << 5) | i; bits += 5;
    if (bits >= 8) { out.push((val >>> (bits - 8)) & 255); bits -= 8; }
  }
  return new Uint8Array(out);
}

export function normalize(key) {
  return String(key || '').toUpperCase().replace(/[^A-Z0-9]/g, '').replace(/0/g, 'O').replace(/1/g, 'I').replace(/8/g, 'B');
}

const group = s => s.match(/.{1,4}/g).join('-');

// key = base32( id[6] + mac[8] ), id = HMAC(secret, "id:" + session)[:6], mac = HMAC(secret, "key:" + hex(id))[:8]
export async function keyForSession(secret, sessionId) {
  const id = (await hmac(secret, 'id:' + sessionId)).slice(0, 6);
  const mac = (await hmac(secret, 'key:' + hex(id))).slice(0, 8);
  const raw = new Uint8Array(14); raw.set(id); raw.set(mac, 6);
  return group(b32(raw));
}

// Returns the key id (hex) if the key is genuine, otherwise null.
export async function checkKey(secret, key, revoked = '') {
  const raw = unb32(normalize(key));
  if (!raw || raw.length !== 14) return null;
  const id = raw.slice(0, 6), mac = raw.slice(6);
  const want = (await hmac(secret, 'key:' + hex(id))).slice(0, 8);
  let diff = 0; for (let i = 0; i < 8; i++) diff |= want[i] ^ mac[i];
  if (diff) return null;
  const idHex = hex(id);
  if (revoked.split(',').map(s => s.trim().toLowerCase()).includes(idHex)) return null;
  return idHex;
}

function cookie(req, name) {
  const m = (req.headers.get('Cookie') || '').match(new RegExp('(?:^|;\\s*)' + name + '=([^;]*)'));
  return m ? decodeURIComponent(m[1]) : '';
}

const json = (obj, status = 200) => new Response(JSON.stringify(obj), {
  status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

async function license(url, env, fetchImpl) {
  const sid = url.searchParams.get('session_id') || '';
  if (!/^cs_(test|live)_[A-Za-z0-9]+$/.test(sid)) return json({ error: 'bad_session' }, 400);
  const r = await fetchImpl((env.STRIPE_API || 'https://api.stripe.com') + '/v1/checkout/sessions/' + sid,
    { headers: { Authorization: 'Bearer ' + env.STRIPE_SECRET_KEY } });
  if (r.status === 404) return json({ error: 'unknown_session' }, 404);
  if (!r.ok) return json({ error: 'stripe_unavailable' }, 502);
  const s = await r.json();
  if (s.status !== 'complete' || s.payment_status !== 'paid') return json({ error: 'not_paid' }, 402);
  if (env.PAYMENT_LINK && s.payment_link !== env.PAYMENT_LINK) return json({ error: 'wrong_product' }, 403);
  const key = await keyForSession(env.LICENSE_SECRET, sid);
  if (!(await checkKey(env.LICENSE_SECRET, key, env.REVOKED || ''))) return json({ error: 'revoked' }, 403);
  return json({ key });
}

export async function handle(request, env, fetchImpl = fetch) {
  const url = new URL(request.url);
  if (url.pathname === '/api/license') return license(url, env, fetchImpl);
  if (url.pathname === '/api/check') {
    return json({ ok: !!(await checkKey(env.LICENSE_SECRET, url.searchParams.get('key'), env.REVOKED || '')) });
  }
  if (url.pathname.startsWith('/api/')) return json({ error: 'not_found' }, 404);
  // A paid file: only for buyers.
  if (await checkKey(env.LICENSE_SECRET, cookie(request, 'cc_key'), env.REVOKED || '')) {
    const r = await env.ASSETS.fetch(request);
    const out = new Response(r.body, r);
    out.headers.set('Cache-Control', 'private, max-age=3600');
    return out;
  }
  return new Response('Locked', { status: 403, headers: { 'Cache-Control': 'no-store' } });
}

export default { fetch: (request, env) => handle(request, env) };
