// GET /api/session -> { authenticated, expiresAt, configured }
import { authConfig, getCookie, readSession } from './_lib/auth.js';
import { allowMethods, rateLimit, send } from './_lib/http.js';

export default function handler(req, res) {
  if (!allowMethods(req, res, ['GET']) || !rateLimit(req, res, 'session', 60)) return;
  const cfg = authConfig();
  const session = readSession(cfg, getCookie(req));
  send(res, 200, { ok: true, configured: cfg.ok, authenticated: Boolean(session), expiresAt: session ? session.exp * 1000 : null });
}
