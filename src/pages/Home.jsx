import React, { Suspense, lazy, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../sections/Hero';
import SEOHead from '../components/SEOHead';
import MotionArea from '../components/MotionArea';
import { courses } from '../data/courses';
import { geoJsonLd } from '../data/location';

const HOME_JSON_LD = [
  {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: 'Intelligence Educational Academy',
    alternateName: 'IEA',
    url: 'https://study-at-iea.vercel.app/',
    logo: 'https://study-at-iea.vercel.app/og-image.jpg',
    image: 'https://study-at-iea.vercel.app/og-image.jpg',
    description:
      'Intelligence Educational Academy in Rawalpindi offers FSc, ICS, FA, Computer, Fine Arts, Calligraphy, and English Language courses plus expert home tuition.',
    telephone: '+923365322960',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Rawalpindi',
      addressRegion: 'Punjab',
      addressCountry: 'PK',
    },
    ...geoJsonLd,
    sameAs: [
      'https://www.facebook.com/share/18TgwFsUDc/',
      'https://www.tiktok.com/@adeel_shah1d',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+923365322960',
      contactType: 'admissions',
      availableLanguage: ['English', 'Urdu'],
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Courses & Tuition',
      itemListElement: [
        ...courses.map((c) => ({ '@type': 'Offer', itemOffered: { '@type': 'Course', name: c.name } })),
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Home Tuition (FSc, ICS, FA)' } },
      ],
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Intelligence Educational Academy',
    url: 'https://study-at-iea.vercel.app/',
    description:
      'IEA Rawalpindi — quality courses, home tuition, and academic excellence for FSc, ICS, FA students.',
  },
];

// Everything below the hero: separate downloads, so the first script is small. They are fetched
// together right after the hero paints and mounted one per task, so no single task blocks for long.
const LOADERS = [
  () => import('../sections/About'),
  () => import('../sections/Stats'),
  () => import('../sections/Academics'),
  () => import('../sections/Results'),
  () => import('../sections/Events'),
  () => import('../sections/HomeTuition'),
  () => import('../sections/Contact'),
];
const BELOW_FOLD = LOADERS.map((load) => lazy(load));

const Home = () => {
  const { hash } = useLocation();
  // Starts with the hero only, same as the pre-rendered HTML; anchor links (/#contact) mount the rest at once below.
  const [mounted, setMounted] = useState(0);

  useEffect(() => {
    LOADERS.forEach((load) => load()); // start all downloads in parallel
  }, []);

  useEffect(() => {
    if (mounted >= BELOW_FOLD.length) return;
    let timer;
    // First batch waits for the hero's first frame; later ones just yield between sections.
    // An anchor link (/#contact) mounts everything at once so the target exists.
    const raf = requestAnimationFrame(() => {
      timer = setTimeout(() => setMounted((n) => (hash ? BELOW_FOLD.length : n + 1)), 0);
    });
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, [mounted, hash]);

  return (
    <main className="flex-grow">
      <SEOHead
        title="Intelligence Educational Academy | Educate · Empower · Excel | Rawalpindi"
        description="Intelligence Educational Academy in Rawalpindi offers FSc, ICS, FA, Computer, Fine Arts, Calligraphy & English Language courses plus expert home tuition. Enroll today!"
        canonical="/"
        keywords="Intelligence Educational Academy, IEA Rawalpindi, home tuition Rawalpindi, FSc tuition, ICS tuition, FA tuition, calligraphy course, fine arts, computer course, English language, academy Rawalpindi"
        jsonLd={HOME_JSON_LD}
      />
      <MotionArea>
      <Hero />
      {/* min-height keeps the footer off-screen while sections are still arriving (no layout shift) */}
      <div style={{ minHeight: '100vh' }}>
        {BELOW_FOLD.slice(0, mounted).map((Section, i) => (
          <Suspense key={i} fallback={null}>
            <Section />
          </Suspense>
        ))}
      </div>
      </MotionArea>
    </main>
  );
};

export default Home;
