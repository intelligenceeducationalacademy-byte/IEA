// Password hashing and signed sessions for the admin panel. Server-only: never imported by the website.
import crypto from 'node:crypto';

export const COOKIE = '__Host-iea_admin';
export const SESSION_SECONDS = 8 * 60 * 60; // a login lasts 8 hours

const SCRYPT = { N: 32768, r: 8, p: 1, keylen: 64 };
const b64u = (buf) => Buffer.from(buf).toString('base64url');

// ---- password hash: "scrypt:N:r:p:salt:hash" (no "$", so .env files keep it intact) ----
export function hashPassword(password) {
  const salt = crypto.randomBytes(16);
  const { N, r, p, keylen } = SCRYPT;
  const key = crypto.scryptSync(password.normalize('NFKC'), salt, keylen, { N, r, p, maxmem: 128 * N * r * 2 });
  return ['scrypt', N, r, p, b64u(salt), b64u(key)].join(':');
}

export function verifyPassword(password, stored) {
  const parts = String(stored || '').split(':');
  if (parts.length !== 6 || parts[0] !== 'scrypt') return false;
  const [, N, r, p, salt, hash] = parts;
  const expected = Buffer.from(hash, 'base64url');
  let key;
  try {
    key = crypto.scryptSync(String(password).normalize('NFKC'), Buffer.from(salt, 'base64url'), expected.length,
      { N: +N, r: +r, p: +p, maxmem: 128 * +N * +r * 2 });
  } catch {
    return false;
  }
  return key.length === expected.length && crypto.timingSafeEqual(key, expected);
}

// ---- configuration ----
export function authConfig() {
  const secret = process.env.SESSION_SECRET || '';
  const passwordHash = process.env.ADMIN_PASSWORD_HASH || '';
  const ok = secret.length >= 32 && passwordHash.startsWith('scrypt:');
  return { ok, secret, passwordHash };
}

// Changing the password changes this value, which logs out every existing session.
const passwordVersion = ({ secret, passwordHash }) =>
  crypto.createHmac('sha256', secret).update('pv:' + passwordHash).digest('base64url').slice(0, 16);

const sign = (secret, payload) => crypto.createHmac('sha256', secret).update(payload).digest('base64url');

// ---- session token: base64url(json).signature ----
export function createSession(cfg, now = Date.now()) {
  const iat = Math.floor(now / 1000);
  const payload = b64u(JSON.stringify({ v: 1, iat, exp: iat + SESSION_SECONDS, pv: passwordVersion(cfg), n: b64u(crypto.randomBytes(9)) }));
  return `${payload}.${sign(cfg.secret, payload)}`;
}

export function readSession(cfg, token, now = Date.now()) {
  if (!cfg.ok || typeof token !== 'string' || token.length > 1024) return null;
  const dot = token.indexOf('.');
  if (dot < 1) return null;
  const payload = token.slice(0, dot);
  const given = Buffer.from(token.slice(dot + 1));
  const expected = Buffer.from(sign(cfg.secret, payload));
  if (given.length !== expected.length || !crypto.timingSafeEqual(given, expected)) return null;
  let data;
  try { data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')); } catch { return null; }
  const t = Math.floor(now / 1000);
  if (data?.v !== 1 || typeof data.exp !== 'number' || data.exp <= t || data.iat > t + 60) return null;
  if (data.pv !== passwordVersion(cfg)) return null;
  return data;
}

// ---- cookies ----
export function sessionCookie(token) {
  return `${COOKIE}=${token}; Path=/; Max-Age=${SESSION_SECONDS}; HttpOnly; Secure; SameSite=Strict`;
}
export function clearCookie() {
  return `${COOKIE}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Strict`;
}
export function getCookie(req, name = COOKIE) {
  const header = req.headers.cookie || '';
  for (const part of header.split(';')) {
    const i = part.indexOf('=');
    if (i > -1 && part.slice(0, i).trim() === name) return part.slice(i + 1).trim();
  }
  return null;
}
