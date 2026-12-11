// Structured data (schema.org JSON-LD) for Google and AI search. One description of the academy,
// built from the admin-editable site info, is added to every page; pages add their own details
// (Course, Event, breadcrumbs) and point back to it by @id.
import site from '../content/site.json';
import { courses } from '../data/courses';
import { geoJsonLd } from '../data/location';

export const SITE_URL = 'https://study-at-iea.vercel.app';
export const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

// "/uploads/x.webp" -> "https://study-at-iea.vercel.app/uploads/x.webp"; full links stay as they are.
export const absoluteUrl = (src) => (!src ? '' : /^https?:\/\//.test(src) ? src : `${SITE_URL}${src.startsWith('/') ? '' : '/'}${src}`);

// "0336 5322960" -> "+923365322960" (Pakistan numbers), other formats keep their digits and +.
export function intlPhone(phone) {
  const p = String(phone || '').replace(/[^\d+]/g, '');
  if (p.startsWith('+')) return p;
  if (p.startsWith('00')) return `+${p.slice(2)}`;
  if (p.startsWith('0')) return `+92${p.slice(1)}`;
  return p;
}

// Short plain-text description for search results: whole words, at most `max` characters.
export function snippet(text, max = 155) {
  const t = String(text || '').replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(' ') > 60 ? cut.lastIndexOf(' ') : cut.length).replace(/[\s,;:.–-]+$/, '')}…`;
}

const ref = { '@id': ORG_ID, name: site.name };

export function organization() {
  const telephone = intlPhone(site.phone);
  const sameAs = [site.socialLinks?.facebook, site.socialLinks?.tiktok].filter(Boolean);
  return {
    '@context': 'https://schema.org',
    // EducationalOrganization says what it is; LocalBusiness lets Google use it for local / map results.
    '@type': ['EducationalOrganization', 'LocalBusiness'],
    '@id': ORG_ID,
    name: site.name,
    alternateName: 'IEA',
    slogan: site.tagline,
    description: site.description,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/og-image.jpg`,
    image: `${SITE_URL}/og-image.jpg`,
    telephone,
    address: {
      '@type': 'PostalAddress',
      ...(site.address && !/^\s*rawalpindi,?\s*(pakistan)?\s*$/i.test(site.address) ? { streetAddress: site.address } : {}),
      addressLocality: 'Rawalpindi',
      addressRegion: 'Punjab',
      addressCountry: 'PK',
    },
    ...geoJsonLd,
    areaServed: { '@type': 'City', name: 'Rawalpindi' },
    ...(sameAs.length ? { sameAs } : {}),
    contactPoint: {
      '@type': 'ContactPoint',
      telephone,
      contactType: 'admissions',
      availableLanguage: ['English', 'Urdu'],
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Courses & Tuition',
      itemListElement: [
        ...courses.map((c) => ({ '@type': 'Offer', itemOffered: { '@type': 'Course', name: c.name, url: `${SITE_URL}/courses/${c.id}` } })),
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Home Tuition (FSc, ICS, FA)' } },
      ],
    },
  };
}

export function website() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: site.name,
    alternateName: 'IEA',
    url: `${SITE_URL}/`,
    inLanguage: 'en',
    publisher: { '@id': ORG_ID },
  };
}

// Home > … > page. `trail` is [[name, path], …]; the last item is the page itself.
export function breadcrumbs(trail) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [['Home', '/'], ...trail].map(([name, path], i) => ({
      '@type': 'ListItem', position: i + 1, name, item: `${SITE_URL}${path}`,
    })),
  };
}

export function course(c) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: c.name,
    description: c.seo?.description || c.tagline || c.name,
    url: `${SITE_URL}/courses/${c.id}`,
    ...(c.image ? { image: absoluteUrl(c.image) } : {}),
    provider: { '@type': 'EducationalOrganization', ...ref, url: `${SITE_URL}/` },
    inLanguage: 'en',
    ...(c.level ? { educationalLevel: c.level } : {}),
    ...(c.teaches ? { teaches: c.teaches } : {}),
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: 'Onsite',
      location: { '@type': 'Place', name: site.name, address: { '@type': 'PostalAddress', addressLocality: 'Rawalpindi', addressCountry: 'PK' } },
    },
  };
}

export function event(e, url) {
  const images = [e.image, ...(e.media || []).filter((m) => m.type === 'image').map((m) => m.src)].filter(Boolean).map(absoluteUrl);
  const atAcademy = !e.location || /academy|iea|campus/i.test(e.location);
  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: e.pageTitle || e.title,
    description: e.seo?.description || e.summary || e.title,
    url: `${SITE_URL}${url}`,
    ...(/^\d{4}-\d{2}-\d{2}$/.test(e.date || '') ? { startDate: e.date } : {}),
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: atAcademy
      ? { '@type': 'Place', name: site.name, address: { '@type': 'PostalAddress', addressLocality: 'Rawalpindi', addressCountry: 'PK' } }
      : { '@type': 'Place', name: e.location, address: { '@type': 'PostalAddress', addressLocality: e.location, addressCountry: 'PK' } },
    ...(images.length ? { image: [...new Set(images)] } : {}),
    organizer: { '@type': 'EducationalOrganization', ...ref, url: `${SITE_URL}/` },
    ...(e.audience ? { audience: { '@type': 'Audience', audienceType: e.audience } } : {}),
  };
}
