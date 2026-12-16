// POST /api/logout -> clears the session cookie.
import { clearCookie } from './_lib/auth.js';
import { allowMethods, rateLimit, sameOrigin, send } from './_lib/http.js';

export default function handler(req, res) {
  if (!allowMethods(req, res, ['POST']) || !rateLimit(req, res, 'logout', 20) || !sameOrigin(req, res)) return;
  res.setHeader('Set-Cookie', clearCookie());
  send(res, 200, { ok: true });
}
