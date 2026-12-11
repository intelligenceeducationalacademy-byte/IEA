/**
 * scripts/generate-sitemap.js — runs at the end of `npm run build`.
 *
 * Writes, from the content in src/content (so admin edits are included automatically):
 *   dist/sitemap.xml  every public page, with its photos (Google Images)
 *   dist/llms.txt     a plain-language summary of the academy for AI search tools (ChatGPT, Perplexity, Gemini …)
 * and copies public/robots.txt to dist/.
 *
 * No <lastmod>: the build cannot know when each page really changed, and a date that is always
 * "today" teaches Google to ignore it. (<changefreq>/<priority> are ignored by Google.)
 */
import { writeFileSync, copyFileSync, existsSync, mkdirSync, readFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = resolve(ROOT, 'dist');
const BASE_URL = 'https://study-at-iea.vercel.app';

const read = (name) => JSON.parse(readFileSync(resolve(ROOT, 'src/content', `${name}.json`), 'utf8'));
const site = read('site');
const about = read('about');
const { courses } = read('courses');
const { events } = read('events');
const { results } = read('results');

const xml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
// Only pictures on this site or our Cloudinary account (not stock photos on other sites).
const ownImage = (src) => (src?.startsWith('/uploads/') ? `${BASE_URL}${src}` : /^https:\/\/res\.cloudinary\.com\//.test(src || '') ? src : null);
const eventUrl = (e) => (e.category === 'result' ? `/events/results/${e.id}` : `/events/${e.id}`);
const eventImages = (e) => [e.image, ...(e.media || []).filter((m) => m.type === 'image').map((m) => m.src)];
const oneLine = (s) => String(s || '').replace(/\s+/g, ' ').trim();

// ─── sitemap.xml ─────────────────────────────────────────────────────────────
const pages = [
  { path: '/', images: [about.image, about.founder?.photo, '/og-image.jpg'] },
  ...courses.map((c) => ({ path: `/courses/${c.id}`, images: [c.image] })),
  ...events.map((e) => ({ path: eventUrl(e), images: eventImages(e) })),
];
const entries = pages.map(({ path, images }) => {
  const imgs = [...new Set(images.map(ownImage).filter(Boolean))];
  return `  <url>\n    <loc>${xml(BASE_URL + path)}</loc>\n${imgs.map((i) => `    <image:image><image:loc>${xml(i)}</image:loc></image:image>\n`).join('')}  </url>`;
});
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${entries.join('\n')}
</urlset>
`;

// ─── llms.txt (https://llmstxt.org) ──────────────────────────────────────────
const loc = /^\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*$/.exec(site.mapLocation || '');
const mapLink = loc ? `https://www.google.com/maps/search/?api=1&query=${loc[1]},${loc[2]}` : '';
const s = site.stats || {};
const lines = [
  `# ${site.name} (IEA)`,
  '',
  `> ${oneLine(site.description)} ${site.name} (IEA) is an academy in Rawalpindi, Punjab, Pakistan offering FSc, ICS and FA tuition, home tuition, and Calligraphy, Fine Arts, Computer & AI and English Language courses.`,
  '',
  '## Key facts',
  `- Name: ${site.name} (short name: IEA)`,
  `- Motto: ${site.tagline}`,
  `- Location: ${site.address}${loc ? ` (map: ${mapLink})` : ''}`,
  `- Phone / WhatsApp: ${site.phone}${site.socialLinks?.whatsapp ? ` (${site.socialLinks.whatsapp})` : ''}`,
  `- Website: ${BASE_URL}/`,
  ...(about.founder?.name ? [`- Founder: ${oneLine(about.founder.name)}${about.founder.title ? `, ${oneLine(about.founder.title)}` : ''}`] : []),
  ...(s.resultPercentage ? [`- Board result: ${s.resultPercentage}`] : []),
  ...(s.topPositions ? [`- Top positions: ${s.topPositions}`] : []),
  ...(s.yearsOfExcellence ? [`- Years of excellence: ${s.yearsOfExcellence}`] : []),
  ...(s.totalStudents ? [`- Alumni: ${s.totalStudents}`] : []),
  ...(site.socialLinks?.facebook ? [`- Facebook: ${site.socialLinks.facebook}`] : []),
  '',
  '## Courses',
  ...courses.map((c) => `- [${c.name}](${BASE_URL}/courses/${c.id}): ${oneLine(c.tagline)}${c.level ? ` (${oneLine(c.level)})` : ''}`),
  `- Home tuition for FSc, ICS and FA students: see ${BASE_URL}/#tuition`,
  '',
  '## Board results',
  ...results.map((r) => `- ${[r.examBoard, r.class, r.year].filter(Boolean).join(' ')}: ${oneLine(r.description)}`),
  ...events.filter((e) => e.category === 'result').map((e) => `- [${oneLine(e.title)}](${BASE_URL}${eventUrl(e)})`),
  '',
  '## Events and activities',
  ...events.filter((e) => e.category !== 'result').map((e) => `- [${oneLine(e.pageTitle || e.title)}](${BASE_URL}${eventUrl(e)})${e.date ? ` (${e.date})` : ''}: ${oneLine(e.summary)}`),
  '',
  '## About',
  ...(about.vision ? [`- Vision: ${oneLine(about.vision)}`] : []),
  ...(about.mission ? [`- Mission: ${oneLine(about.mission)}`] : []),
  '',
  '## Contact',
  `- Call or WhatsApp ${site.phone}, or use the contact form at ${BASE_URL}/#contact`,
  '',
];

// ─── write ───────────────────────────────────────────────────────────────────
if (!existsSync(DIST)) mkdirSync(DIST, { recursive: true });
writeFileSync(resolve(DIST, 'sitemap.xml'), sitemapXml, 'utf-8');
console.log(`✅  sitemap.xml written to dist/ (${pages.length} URLs, ${(sitemapXml.match(/<image:loc>/g) || []).length} images)`);
writeFileSync(resolve(DIST, 'llms.txt'), lines.join('\n'), 'utf-8');
console.log('✅  llms.txt written to dist/');

const robotsSrc = resolve(ROOT, 'public', 'robots.txt');
if (existsSync(robotsSrc)) {
  copyFileSync(robotsSrc, resolve(DIST, 'robots.txt'));
  console.log('✅  robots.txt copied to dist/');
} else {
  console.warn('⚠️  public/robots.txt not found — skipping copy.');
}
