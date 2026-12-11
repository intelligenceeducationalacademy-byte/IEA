// Rules for every editable content file. Used by the server before saving (api/content.js)
// and by the admin panel to show problems before you press Save.
// validate(name, data) -> { value, errors }: value keeps only known fields, trimmed and typed.
import { isVideoLink } from './video.js';

const IMAGE = /^(\/uploads\/[a-z0-9][a-z0-9._-]*(\/[a-z0-9][a-z0-9._-]*)*\.(webp|jpe?g|png)|https:\/\/[^\s"'<>]+)$/i;
const LINK = /^(https:\/\/[^\s"'<>]+|\/(?!\/)[^\s"'<>]*)$/;
const HTTPS = /^https:\/\/[^\s"'<>]+$/;
const WHATSAPP = /^https:\/\/(wa\.me|api\.whatsapp\.com)\/[^\s"'<>]*$/;
const SLUG = /^[a-z0-9][a-z0-9-]{0,59}$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;
// "latitude, longitude" as Google Maps copies it; latitude -90..90, longitude -180..180.
const MAP_LOCATION = /^-?(90(\.0+)?|[1-8]?\d(\.\d+)?)\s*,\s*-?(180(\.0+)?|(1[0-7]\d|[1-9]?\d)(\.\d+)?)$/;

export const CHOICES = {
  eventCategory: ['workshop', 'activity', 'competition', 'result'],
  courseIcon: ['pen-tool', 'palette', 'monitor', 'globe', 'book-open', 'award', 'users'],
  tone: ['green', 'amber', 'blue', 'navy', 'red'],
  recentIcon: ['check', 'award', 'layers'],
  mediaType: ['image', 'video'],
};

// ---- small validator kit -------------------------------------------------
const fail = (errors, path, msg) => { errors.push({ path, message: msg }); };

const str = (max, { required = false, pattern, patternMsg, multiline = false } = {}) => (v, path, errors) => {
  if (v === undefined || v === null) v = '';
  if (typeof v === 'number') v = String(v);
  if (typeof v !== 'string') { fail(errors, path, 'must be text'); return ''; }
  // Strip control characters (keep newlines/tabs only where text may span lines).
  // eslint-disable-next-line no-control-regex
  v = v.replace(multiline ? /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g : /[\u0000-\u001F\u007F]/g, '').trim();
  if (required && !v) fail(errors, path, 'is required');
  if (v.length > max) fail(errors, path, `is too long (max ${max} characters)`);
  if (v && pattern && !pattern.test(v)) fail(errors, path, patternMsg || 'has an invalid format');
  return v;
};
const text = (max, opts) => str(max, { ...opts, multiline: true });
const oneOf = (choices, { required = true } = {}) => (v, path, errors) => {
  if ((v === undefined || v === '' || v === null) && !required) return '';
  if (!choices.includes(v)) { fail(errors, path, `must be one of: ${choices.join(', ')}`); return choices[0]; }
  return v;
};
const bool = (dflt = false) => (v, path, errors) => {
  if (v === undefined || v === null) return dflt;
  if (typeof v !== 'boolean') { fail(errors, path, 'must be true or false'); return dflt; }
  return v;
};
const num = (min, max) => (v, path, errors) => {
  const n = typeof v === 'string' && v.trim() !== '' ? Number(v) : v;
  if (typeof n !== 'number' || !Number.isFinite(n) || n < min || n > max) { fail(errors, path, `must be a number from ${min} to ${max}`); return min; }
  return n;
};
const arr = (item, max, { unique } = {}) => (v, path, errors) => {
  if (v === undefined || v === null) return [];
  if (!Array.isArray(v)) { fail(errors, path, 'must be a list'); return []; }
  if (v.length > max) fail(errors, path, `has too many items (max ${max})`);
  const out = v.slice(0, max).map((x, i) => item(x, `${path}[${i}]`, errors));
  if (unique) {
    const seen = new Set();
    out.forEach((x, i) => {
      const key = x?.[unique];
      if (seen.has(key)) fail(errors, `${path}[${i}].${unique}`, `"${key}" is used twice`);
      seen.add(key);
    });
  }
  return out;
};
const obj = (shape) => (v, path, errors) => {
  if (v === undefined || v === null) v = {};
  if (typeof v !== 'object' || Array.isArray(v)) { fail(errors, path, 'must be an object'); v = {}; }
  const out = {};
  for (const [k, check] of Object.entries(shape)) out[k] = check(v[k], path ? `${path}.${k}` : k, errors);
  return out;
};

// ---- shared field types ---------------------------------------------------
const id = str(60, { required: true, pattern: SLUG, patternMsg: 'use lowercase letters, numbers and dashes' });
const title = str(140, { required: true });
const image = (required = false) => str(600, { required, pattern: IMAGE, patternMsg: 'must be an uploaded image or an https:// image link' });
const date = (required = false) => str(10, { required, pattern: DATE, patternMsg: 'must be a date (YYYY-MM-DD)' });
const link = str(600, { pattern: LINK, patternMsg: 'must start with https:// or /' });
const seo = obj({ title: str(160), description: str(320), keywords: str(400) });

// ---- the files --------------------------------------------------------------
const SCHEMAS = {
  site: obj({
    name: str(120, { required: true }),
    tagline: str(120, { required: true }),
    description: text(500),
    phone: str(40, { required: true, pattern: /^[0-9+()\-\s]{6,40}$/, patternMsg: 'must be a phone number' }),
    address: str(200),
    mapLocation: str(60, { pattern: MAP_LOCATION, patternMsg: 'must be latitude, longitude, e.g. 33.59566, 73.01268' }),
    socialLinks: obj({
      facebook: str(400, { pattern: HTTPS, patternMsg: 'must start with https://' }),
      tiktok: str(400, { pattern: HTTPS, patternMsg: 'must start with https://' }),
      whatsapp: str(400, { required: true, pattern: WHATSAPP, patternMsg: 'must be a https://wa.me/ link' }),
    }),
    whatsappMsg: str(300),
    stats: obj({ resultPercentage: str(12), topPositions: str(12), yearsOfExcellence: str(12), totalStudents: str(12) }),
  }),

  about: obj({
    image: image(),
    successStory: text(4000),
    expandedSuccessStory: arr(obj({ title: str(140, { required: true }), content: text(1500) }), 12),
    vision: text(3000),
    mission: text(3000),
    coreValues: arr(text(600), 12),
    founder: obj({ name: str(120), title: str(120), photo: image(), message: text(5000), bio: text(2000) }),
  }),

  notices: obj({
    popup: obj({
      enabled: bool(true),
      delaySeconds: num(0, 30),
      eyebrow: str(60),
      heading: str(80),
      highlight: str(80),
      intro: text(300),
    }),
    notices: arr(obj({
      id, title: str(140), description: text(2000), image: image(), imageAlt: str(200),
      link, linkLabel: str(40), date: date(), until: date(), active: bool(true),
    }), 30, { unique: 'id' }),
    recent: arr(obj({
      id, title, tag: str(30), tone: oneOf(CHOICES.tone), icon: oneOf(CHOICES.recentIcon),
      description: text(400), until: date(), active: bool(true),
    }), 20, { unique: 'id' }),
    upcoming: arr(obj({
      id, title, description: text(1500), image: image(), imageAlt: str(200),
      link, linkLabel: str(40), date: date(), until: date(), active: bool(true),
    }), 30, { unique: 'id' }),
  }),

  events: obj({
    events: arr(obj({
      id,
      category: oneOf(CHOICES.eventCategory),
      title,
      pageTitle: str(140),
      subtitle: str(140),
      date: date(true),
      dateLabel: str(40),
      location: str(140),
      audience: str(140),
      image: image(true),
      featured: bool(false),
      summary: text(500),
      aboutTitle: str(80),
      body: arr(text(4000), 20),
      media: arr(obj({
        type: oneOf(CHOICES.mediaType),
        src: str(600, { required: true, pattern: /^(\/uploads\/[^\s"'<>]+|https:\/\/[^\s"'<>]+)$/i, patternMsg: 'must be an uploaded file' }),
        title: str(140),
        poster: image(),
      }), 20),
      ctaTitle: str(80),
      ctaText: text(500),
      seo,
    }), 200, { unique: 'id' }),
  }),

  results: obj({
    results: arr(obj({
      id,
      year: str(20, { required: true }),
      examBoard: str(40),
      class: str(60, { required: true }),
      description: str(200),
      topPositions: arr(obj({ position: num(1, 999), rollNo: str(30), marks: str(30) }), 50),
    }), 100, { unique: 'id' }),
  }),

  courses: obj({
    courses: arr(obj({
      id,
      name: title,
      tagline: str(140, { required: true }),
      icon: oneOf(CHOICES.courseIcon),
      image: image(),
      intro: arr(text(3000), 10),
      moduleGroups: arr(obj({
        title: str(140),
        items: arr(obj({ title: str(140, { required: true }), desc: str(300) }), 40),
      }), 10),
      whoCanJoin: text(600),
      benefits: arr(str(300), 20),
      quote: text(600),
      enrollText: str(40),
      level: str(80),
      teaches: str(300),
      seo,
    }), 50, { unique: 'id' }),
  }),
};

export const CONTENT_FILES = Object.keys(SCHEMAS);

export function validate(name, data) {
  const schema = SCHEMAS[name];
  if (!schema) return { value: null, errors: [{ path: name, message: 'unknown content file' }] };
  const errors = [];
  const value = schema(data, '', errors);
  // Video items must point at an uploaded .mp4; image items at an image.
  if (name === 'events') {
    value.events.forEach((e, i) => e.media.forEach((m, j) => {
      const ok = m.type === 'video' ? isVideoLink(m.src) : IMAGE.test(m.src);
      if (!ok) errors.push({ path: `events[${i}].media[${j}].src`, message: m.type === 'video' ? 'must be an uploaded video (this site or Cloudinary)' : 'must be an image' });
    }));
  }
  return { value, errors };
}
