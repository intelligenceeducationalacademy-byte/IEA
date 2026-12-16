// POST /api/login { password } -> sets the session cookie.
import { authConfig, createSession, sessionCookie, verifyPassword } from './_lib/auth.js';
import { allowMethods, clearFailures, clientIp, fail, jsonBody, loginBlocked, rateLimit, recordFailure, sameOrigin, send, sleep } from './_lib/http.js';

export default async function handler(req, res) {
  if (!allowMethods(req, res, ['POST']) || !rateLimit(req, res, 'login', 20) || !sameOrigin(req, res)) return;
  const cfg = authConfig();
  if (!cfg.ok) return fail(res, 503, 'Admin login is not set up on the server yet');

  const ip = clientIp(req);
  const wait = loginBlocked(ip);
  if (wait) {
    res.setHeader('Retry-After', String(wait));
    return fail(res, 429, `Too many wrong passwords. Try again in ${Math.ceil(wait / 60)} minutes.`);
  }

  const body = jsonBody(req);
  const password = typeof body?.password === 'string' ? body.password : '';
  if (!password || password.length > 256 || !verifyPassword(password, cfg.passwordHash)) {
    recordFailure(ip);
    await sleep(500 + Math.floor(Math.random() * 400)); // slows guessing, hides timing
    return fail(res, 401, 'Wrong password');
  }

  clearFailures(ip);
  res.setHeader('Set-Cookie', sessionCookie(createSession(cfg)));
  send(res, 200, { ok: true });
}
