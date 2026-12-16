// Shared request handling for the admin API: security headers, cross-site checks, auth guard, login throttle.
import { authConfig, getCookie, readSession } from './auth.js';

export function baseHeaders(res) {
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  res.setHeader('Content-Security-Policy', "default-src 'none'; frame-ancestors 'none'");
}

export function send(res, status, body) {
  baseHeaders(res);
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(body));
}

export const fail = (res, status, message, extra = {}) => send(res, status, { ok: false, error: message, ...extra });

export function allowMethods(req, res, methods) {
  if (methods.includes(req.method)) return true;
  res.setHeader('Allow', methods.join(', '));
  fail(res, 405, 'Method not allowed');
  return false;
}

// Requests that change something must come from this site's own admin page:
// a custom header (cross-site forms can't add it), JSON body, and a same-origin Origin header.
export function sameOrigin(req, res) {
  if (req.method === 'GET' || req.method === 'HEAD') return true;
  const host = String(req.headers['x-forwarded-host'] || req.headers.host || '').split(',')[0].trim();
  const origin = req.headers.origin;
  const site = req.headers['sec-fetch-site'];
  const okHeader = req.headers['x-iea-admin'] === '1';
  const okType = String(req.headers['content-type'] || '').startsWith('application/json');
  let okOrigin = true;
  if (origin) {
    try { okOrigin = new URL(origin).host === host; } catch { okOrigin = false; }
  }
  const okSite = !site || site === 'same-origin';
  if (okHeader && okType && okOrigin && okSite) return true;
  fail(res, 403, 'Request blocked');
  return false;
}

// Returns the session, or answers 401 / 503 itself.
export function requireAdmin(req, res) {
  const cfg = authConfig();
  if (!cfg.ok) { fail(res, 503, 'Admin login is not set up on the server yet'); return null; }
  const session = readSession(cfg, getCookie(req));
  if (!session) { fail(res, 401, 'Please log in'); return null; }
  return session;
}

// On Vercel, x-real-ip and x-forwarded-for are set by Vercel itself (a visitor cannot fake them).
export function clientIp(req) {
  const real = String(req.headers['x-real-ip'] || '').trim();
  const fwd = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  return (real || fwd || req.socket?.remoteAddress || 'unknown').slice(0, 64);
}

// ---- general request limit (per server instance) ----
// Each endpoint allows `limit` requests per minute from one address; more gets 429 "Too many requests".
const MINUTE = 60 * 1000;
const hits = new Map();
export function rateLimit(req, res, name, limit, now = Date.now()) {
  const key = `${name}|${clientIp(req)}`;
  let h = hits.get(key);
  if (!h || now >= h.reset) { h = { count: 0, reset: now + MINUTE }; hits.set(key, h); }
  h.count += 1;
  if (hits.size > 10000) { for (const [k, v] of hits) if (now >= v.reset) hits.delete(k); if (hits.size > 10000) hits.clear(); }
  if (h.count <= limit) return true;
  const wait = Math.ceil((h.reset - now) / 1000);
  res.setHeader('Retry-After', String(wait));
  fail(res, 429, 'Too many requests. Please wait a minute and try again.');
  return false;
}

// Body: Vercel parses JSON into req.body; the dev server does the same (see vite.config.js).
export function jsonBody(req) {
  const b = req.body;
  if (b && typeof b === 'object') return b;
  if (typeof b === 'string') { try { return JSON.parse(b); } catch { return null; } }
  return null;
}

// ---- login throttle (per server instance) ----
// 5 wrong passwords from one address in 15 minutes locks that address for 15 minutes;
// 30 wrong passwords in total locks login for everyone on this instance for 15 minutes.
const WINDOW = 15 * 60 * 1000;
const PER_IP = 5;
const GLOBAL = 30;
const failures = new Map();
let globalFails = [];

const recent = (list, now) => list.filter((t) => now - t < WINDOW);

export function loginBlocked(ip, now = Date.now()) {
  globalFails = recent(globalFails, now);
  const mine = recent(failures.get(ip) || [], now);
  if (mine.length) failures.set(ip, mine); else failures.delete(ip);
  if (mine.length >= PER_IP) return Math.ceil((WINDOW - (now - mine[0])) / 1000);
  if (globalFails.length >= GLOBAL) return Math.ceil((WINDOW - (now - globalFails[0])) / 1000);
  return 0;
}
export function recordFailure(ip, now = Date.now()) {
  failures.set(ip, [...recent(failures.get(ip) || [], now), now]);
  globalFails.push(now);
  if (failures.size > 5000) failures.clear(); // memory guard
}
export function clearFailures(ip) {
  failures.delete(ip);
}
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
