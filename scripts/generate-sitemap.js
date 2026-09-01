/**
 * scripts/generate-sitemap.js
 * 
 * Generates dist/sitemap.xml and copies public/robots.txt → dist/robots.txt
 * after `vite build`. Wired into the "build" npm script.
 * 
 * Run: node scripts/generate-sitemap.js
 */

import { writeFileSync, copyFileSync, existsSync, mkdirSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');
const DIST = resolve(ROOT, 'dist');

const BASE_URL = 'https://study-at-iea.vercel.app';
const TODAY = new Date().toISOString().split('T')[0]; // YYYY-MM-DD

// ─── Static routes ───────────────────────────────────────────────────────────
const routes = [
  { path: '/',                               priority: '1.0', changefreq: 'weekly'  },
  { path: '/courses/calligraphy',            priority: '0.8', changefreq: 'monthly' },
  { path: '/courses/fine-arts',              priority: '0.8', changefreq: 'monthly' },
  { path: '/courses/computer',               priority: '0.8', changefreq: 'monthly' },
  { path: '/courses/english',                priority: '0.8', changefreq: 'monthly' },
  { path: '/events/calligraphy',             priority: '0.7', changefreq: 'monthly' },
  { path: '/events/calligraphy-competition', priority: '0.7', changefreq: 'monthly' },
  { path: '/events/trail-5-hike',            priority: '0.6', changefreq: 'yearly'  },
];

// ─── Build sitemap XML ────────────────────────────────────────────────────────
const urlEntries = routes
  .map(({ path, priority, changefreq }) =>
    `  <url>
    <loc>${BASE_URL}${path}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`
  )
  .join('\n');

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries}
</urlset>
`;

// ─── Write files ──────────────────────────────────────────────────────────────
if (!existsSync(DIST)) {
  mkdirSync(DIST, { recursive: true });
}

writeFileSync(resolve(DIST, 'sitemap.xml'), sitemapXml, 'utf-8');
console.log(`✅  sitemap.xml written to dist/ (${routes.length} URLs, lastmod=${TODAY})`);

// Copy robots.txt from public/ → dist/ (Vite copies public/* but we ensure it)
const robotsSrc  = resolve(ROOT, 'public', 'robots.txt');
const robotsDest = resolve(DIST, 'robots.txt');
if (existsSync(robotsSrc)) {
  copyFileSync(robotsSrc, robotsDest);
  console.log('✅  robots.txt copied to dist/');
} else {
  console.warn('⚠️  public/robots.txt not found — skipping copy.');
}
