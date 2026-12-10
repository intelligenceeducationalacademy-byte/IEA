import React from 'react';
import { Helmet } from 'react-helmet-async';

const BASE_URL = 'https://study-at-iea.vercel.app';
const DEFAULT_OG_IMAGE = `${BASE_URL}/og-image.jpg`;
const SITE_NAME = 'Intelligence Educational Academy';

/**
 * SEOHead — per-page SEO metadata via react-helmet-async.
 *
 * Props:
 *   title       {string}  Full page title (will be used as-is; include " | IEA" suffix)
 *   description {string}  Meta description — 150-160 chars recommended
 *   canonical   {string}  Canonical path, e.g. "/courses/calligraphy"
 *   keywords    {string}  Comma-separated keyword list
 *   ogImage     {string}  Absolute URL for OG image (optional, defaults to logo)
 *   jsonLd      {object|object[]}  JSON-LD schema object(s) to inject (optional)
 *   noindex     {boolean} Keep the page out of search results (404, admin)
 */
const SEOHead = ({
  title,
  description,
  canonical,
  keywords,
  ogImage = DEFAULT_OG_IMAGE,
  jsonLd,
  noindex = false,
}) => {
  const canonicalUrl = canonical ? `${BASE_URL}${canonical}` : BASE_URL;

  return (
    <Helmet>
      {/* Primary */}
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta name="robots" content={noindex ? 'noindex, nofollow' : 'index, follow'} />
      {!noindex && <link rel="canonical" href={canonicalUrl} />}

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:alt" content={`${SITE_NAME} — ${title}`} />
      <meta property="og:locale" content="en_PK" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:image:alt" content={`${SITE_NAME} — ${title}`} />

      {/* JSON-LD structured data */}
      {jsonLd && (
        <script type="application/ld+json">
          {JSON.stringify(Array.isArray(jsonLd) ? jsonLd : [jsonLd], null, 0)}
        </script>
      )}
    </Helmet>
  );
};

export default SEOHead;
