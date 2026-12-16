// POST /api/contact -> emails a "Send a Message" form entry to the academy (via Resend).
// Public endpoint, so: same-site requests only, a hidden bot trap, length limits and a per-address limit.
// The Resend key stays on the server. Settings (Vercel):
//   RESEND_API_KEY  required
//   CONTACT_TO      optional, default intelligenceeducationalacademy@gmail.com
//   CONTACT_FROM    optional, default "IEA Website <onboarding@resend.dev>" (works without a domain,
//                   but then Resend only delivers to the email the Resend account was made with)
import { allowMethods, clientIp, fail, jsonBody, rateLimit, sameOrigin, send } from './_lib/http.js';

const DEFAULT_TO = 'intelligenceeducationalacademy@gmail.com';
const DEFAULT_FROM = 'IEA Website <onboarding@resend.dev>';
const LIMITS = { name: 100, contact: 150, message: 3000 };

// ---- sending limit (per server instance) ----
const HOUR = 60 * 60 * 1000;
const PER_IP = 5;
const GLOBAL = 100;
const sent = new Map();
let globalSent = [];
const recent = (list, now) => list.filter((t) => now - t < HOUR);

export function contactBlocked(ip, now = Date.now()) {
  globalSent = recent(globalSent, now);
  const mine = recent(sent.get(ip) || [], now);
  if (mine.length) sent.set(ip, mine); else sent.delete(ip);
  return mine.length >= PER_IP || globalSent.length >= GLOBAL;
}
function recordSent(ip, now = Date.now()) {
  sent.set(ip, [...recent(sent.get(ip) || [], now), now]);
  globalSent.push(now);
  if (sent.size > 5000) sent.clear(); // memory guard
}

// Plain text only: drop control characters (keep new lines in the message), trim.
const clean = (v, multiline) => String(v ?? '')
  .replace(multiline ? /[^\S\n]+\n/g : /\s+/g, multiline ? '\n' : ' ')
  .replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, '')
  .trim();
const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const EMAIL = /^[^\s@<>"]+@[^\s@<>"]+\.[a-z]{2,}$/i;

export function checkMessage(body) {
  if (!body || typeof body !== 'object') return { error: 'Please fill in the form.' };
  const name = clean(body.name);
  const contact = clean(body.contact);
  const message = clean(body.message, true).replace(/\n{3,}/g, '\n\n');
  if (!name || !contact || !message) return { error: 'Please fill in your name, email or phone, and message.' };
  if (name.length > LIMITS.name) return { error: 'Your name is too long.' };
  if (contact.length > LIMITS.contact) return { error: 'Your email or phone number is too long.' };
  if (message.length > LIMITS.message) return { error: `Your message is too long (max ${LIMITS.message} characters).` };
  const digits = contact.replace(/\D/g, '');
  if (!EMAIL.test(contact) && digits.length < 7) return { error: 'Please enter a valid email or phone number.' };
  return { name, contact, message, email: EMAIL.test(contact) ? contact : null };
}

export function buildEmail({ name, contact, message, email }, { to, from }) {
  const when = new Date().toLocaleString('en-GB', { timeZone: 'Asia/Karachi', dateStyle: 'medium', timeStyle: 'short' });
  const text = `New message from the website contact form\n\nName: ${name}\nEmail / phone: ${contact}\nSent: ${when} (Pakistan time)\n\nMessage:\n${message}\n`;
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;color:#0f1f3d;line-height:1.5">
<h2 style="margin:0 0 12px">New message from the website</h2>
<p style="margin:0"><b>Name:</b> ${esc(name)}<br><b>Email / phone:</b> ${esc(contact)}<br><b>Sent:</b> ${esc(when)} (Pakistan time)</p>
<p style="margin:16px 0 4px"><b>Message:</b></p>
<div style="white-space:pre-wrap;background:#f5f7fa;border-radius:8px;padding:12px">${esc(message)}</div>
<p style="color:#667;font-size:12px;margin-top:16px">${email ? 'Press Reply to answer this person by email.' : 'Contact this person by phone or WhatsApp.'}</p>
</div>`;
  const mail = { from, to: [to], subject: `Website message from ${name}`.slice(0, 120), text, html };
  if (email) mail.reply_to = email;
  return mail;
}

export default async function handler(req, res) {
  if (!allowMethods(req, res, ['POST']) || !rateLimit(req, res, 'contact', 10) || !sameOrigin(req, res)) return;

  const key = String(process.env.RESEND_API_KEY || '').trim();
  if (!key) return fail(res, 503, 'The message form is not set up yet. Please call or WhatsApp us instead.');

  const body = jsonBody(req);
  // Hidden "website" field: people never see it, bots fill it in. Pretend it worked.
  if (body && typeof body.website === 'string' && body.website.trim()) return send(res, 200, { ok: true });

  const msg = checkMessage(body);
  if (msg.error) return fail(res, 400, msg.error);

  const ip = clientIp(req);
  if (contactBlocked(ip)) return fail(res, 429, 'Too many messages. Please try again later, or call or WhatsApp us.');

  const to = String(process.env.CONTACT_TO || '').trim() || DEFAULT_TO;
  const from = String(process.env.CONTACT_FROM || '').trim() || DEFAULT_FROM;
  let r;
  try {
    r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(buildEmail(msg, { to, from })),
      signal: AbortSignal.timeout(10000),
    });
  } catch {
    return fail(res, 502, 'Could not send right now. Please try again, or call or WhatsApp us.');
  }
  if (!r.ok) {
    console.error('contact: Resend refused the email', r.status, (await r.text().catch(() => '')).slice(0, 300));
    return fail(res, 502, 'Could not send right now. Please try again, or call or WhatsApp us.');
  }
  recordSent(ip);
  send(res, 200, { ok: true });
}
