/**
 * scripts/prerender.mjs — runs after `vite build` and the SSR build (see package.json "build").
 *
 * Renders every page (home, each course, each event, each result) to ready-made HTML, so
 * visitors and Google see the content before any JavaScript runs. React then attaches to it.
 * Pages come from src/content, so pages added in the admin panel are included on the next build.
 *
 * Output: dist/index.html, dist/courses/<id>.html, dist/events/<id>.html, dist/events/results/<id>.html,
 *         dist/404.html (real 404 status on Vercel), dist/admin.html (plain shell for the admin panel).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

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

// The plain shell (loading screen, no page content) for the admin panel.
fs.writeFileSync(path.join(DIST, 'admin.html'), template.replace(SEO_RE, '<title>Admin · IEA</title>\n    <meta name="robots" content="noindex, nofollow" />'));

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
