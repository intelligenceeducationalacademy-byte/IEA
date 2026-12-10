// POST /api/logout -> clears the session cookie.
import { clearCookie } from './_lib/auth.js';
import { allowMethods, sameOrigin, send } from './_lib/http.js';

export default function handler(req, res) {
  if (!allowMethods(req, res, ['POST']) || !sameOrigin(req, res)) return;
  res.setHeader('Set-Cookie', clearCookie());
  send(res, 200, { ok: true });
}
