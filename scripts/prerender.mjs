/**
 * scripts/prerender.mjs — runs after `vite build` and the SSR build (see package.json "build").
 *
 * Renders every page (home, each course, each event, each result) to ready-made HTML, so
 * visitors and Google see the content before any JavaScript runs. React then attaches to it.
 * Pages come from src/content, so pages added in the admin panel are included on the next build.
 *
 * Output: dist/index.html, dist/courses/<id>.html, dist/events/<id>.html, dist/events/results/<id>.html,
 *         dist/404.html (real 404 status on Vercel), and the admin panel shell (dist/<ADMIN_PATH>.html, or dist/admin.html).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { loadEnv } from 'vite';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const SSR = path.join(ROOT, 'dist-ssr');

const { render, courses, coursePath, events, eventPath } = await import(pathToFileURL(path.join(SSR, 'entry-server.js')).href);
const template = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');

const SEO_RE = /<!--seo:start-->[\s\S]*?<!--seo:end-->/;
const ROOT_RE = /<div id="root">[\s\S]*?<\/div>\s*(?=<\/body>|<script)/;
if (!SEO_RE.test(template) || !ROOT_RE.test(template)) throw new Error('index.html is missing the seo markers or the #root element');

// React 19 puts a page's <title>, <meta>, <link> first in its output; they belong in <head>.
function splitHead(html) {
  let i = 0;
  const head = [];
  for (;;) {
    const rest = html.slice(i);
    const m = /^<title>[\s\S]*?<\/title>/.exec(rest) || /^<(meta|link)\b[^>]*?\/?>/.exec(rest);
    if (!m) break;
    head.push(m[0]);
    i += m[0].length;
  }
  return { head: head.join('\n    '), body: html.slice(i) };
}

const escapeAttr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

async function page(url, file) {
  const { html } = await render(url);
  const { head, body } = splitHead(html);
  if (!/<title>/.test(head)) throw new Error(`${url}: no <title> rendered`);
  const out = template
    .replace(SEO_RE, `<!--seo:start-->\n    ${head}\n    <!--seo:end-->`)
    .replace(ROOT_RE, `<div id="root" data-ssr="${escapeAttr(url)}">${body}</div>\n    `);
  const dest = path.join(DIST, file);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, out);
  return { url, file, kb: Math.round(out.length / 102.4) / 10 };
}

// The plain shell (loading screen, no page content) for the admin panel, at a private address.
// ADMIN_PATH (a Vercel setting, or .env.local on this computer), e.g. "iea-office-xxxxxxxx", makes the
// panel open at /iea-office-xxxxxxxx; /admin is then an ordinary 404. The address is kept out of
// this public repo and out of the website's JavaScript. Without the setting, the panel stays at /admin.
const adminPath = String(process.env.ADMIN_PATH || loadEnv('production', ROOT, '').ADMIN_PATH || '').trim().replace(/^\/+|\/+$/g, '').toLowerCase();
let adminFile = 'admin.html';
if (adminPath) {
  if (!/^[a-z0-9][a-z0-9-]{11,63}$/.test(adminPath)) {
    throw new Error('ADMIN_PATH must be 12-64 lowercase letters, numbers and dashes, e.g. iea-office-k3x9q2m7wd');
  }
  adminFile = `${adminPath}.html`;
  if (fs.existsSync(path.join(DIST, adminFile))) throw new Error(`ADMIN_PATH "${adminPath}" is already a page of the website: pick another`);
} else {
  console.warn('⚠️  ADMIN_PATH is not set: the admin panel is at /admin. Add ADMIN_PATH in Vercel to move it to a private address.');
}
fs.writeFileSync(path.join(DIST, adminFile), template
  .replace(SEO_RE, '<title>IEA</title>\n    <meta name="robots" content="noindex, nofollow" />\n    <meta name="referrer" content="no-referrer" />')
  .replace('<div id="root"', '<div id="root" data-app="admin"'));

const routes = [
  ['/', 'index.html'],
  ...courses.map((c) => [coursePath(c), `${coursePath(c).slice(1)}.html`]),
  ...events.map((e) => [eventPath(e), `${eventPath(e).slice(1)}.html`]),
];
const done = [];
for (const [url, file] of routes) done.push(await page(url, file));
done.push(await page('/404', '404.html'));

fs.rmSync(SSR, { recursive: true, force: true });
console.log(`✅  pre-rendered ${done.length} pages: ${done.map((d) => d.url).join(', ')}`);
