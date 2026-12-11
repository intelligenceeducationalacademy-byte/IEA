import React from 'react';
import { Helmet } from 'react-helmet-async';
import { SITE_URL, absoluteUrl, organization, website } from '../seo/structuredData';

const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;
const SITE_NAME = 'Intelligence Educational Academy';

/**
 * SEOHead — per-page SEO metadata via react-helmet-async.
 *
 * Props:
 *   title       {string}  Full page title (used as-is)
 *   description {string}  Meta description — up to ~155 characters show in Google
 *   canonical   {string}  Canonical path, e.g. "/courses/calligraphy"
 *   keywords    {string}  Comma-separated keyword list
 *   ogImage     {string}  Picture shown when the page is shared (site path or full URL; defaults to the logo)
 *   ogImageAlt  {string}  What that picture shows
 *   ogType      {string}  "website" (default) or "article"
 *   jsonLd      {object|object[]}  This page's own structured data. The academy (organization) and
 *                         website blocks are added to every indexable page automatically.
 *   noindex     {boolean} Keep the page out of search results (404, admin)
 */
const SEOHead = ({
  title,
  description,
  canonical,
  keywords,
  ogImage,
  ogImageAlt,
  ogType = 'website',
  jsonLd,
  noindex = false,
}) => {
  const canonicalUrl = canonical ? `${SITE_URL}${canonical}` : `${SITE_URL}/`;
  const image = ogImage ? absoluteUrl(ogImage) : DEFAULT_OG_IMAGE;
  const imageAlt = ogImageAlt || (ogImage ? title : `${SITE_NAME} logo`);
  const structured = noindex ? [] : [organization(), website(), ...(jsonLd ? [].concat(jsonLd) : [])];

  return (
    <Helmet>
      {/* Primary */}
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta name="robots" content={noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'} />
      {!noindex && <link rel="canonical" href={canonicalUrl} />}

      {/* Open Graph (WhatsApp, Facebook, LinkedIn previews) */}
      <meta property="og:type" content={ogType} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={image} />
      <meta property="og:image:alt" content={imageAlt} />
      <meta property="og:locale" content="en_PK" />

      {/* Twitter / X Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:image:alt" content={imageAlt} />

      {/* JSON-LD structured data */}
      {structured.length > 0 && (
        <script type="application/ld+json">
          {/* "<" escaped so text typed in the admin (e.g. "</script>") can never end the script tag. */}
          {JSON.stringify(structured).replace(/</g, '\\u003c')}
        </script>
      )}
    </Helmet>
  );
};

export default SEOHead;
