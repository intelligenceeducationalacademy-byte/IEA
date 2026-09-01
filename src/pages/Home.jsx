import React from 'react';
import Hero from '../sections/Hero';
import About from '../sections/About';
import Stats from '../sections/Stats';
import Academics from '../sections/Academics';
import Results from '../sections/Results';
import Events from '../sections/Events';
import HomeTuition from '../sections/HomeTuition';
import Contact from '../sections/Contact';
import SEOHead from '../components/SEOHead';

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
        { '@type': 'Offer', itemOffered: { '@type': 'Course', name: 'Calligraphy Course' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Course', name: 'Fine Arts Course' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Course', name: 'Computer & AI Course' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Course', name: 'English Language Course' } },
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

const Home = () => {
  return (
    <main className="flex-grow">
      <SEOHead
        title="Intelligence Educational Academy | Educate · Empower · Excel | Rawalpindi"
        description="Intelligence Educational Academy in Rawalpindi offers FSc, ICS, FA, Computer, Fine Arts, Calligraphy & English Language courses plus expert home tuition. Enroll today!"
        canonical="/"
        keywords="Intelligence Educational Academy, IEA Rawalpindi, home tuition Rawalpindi, FSc tuition, ICS tuition, FA tuition, calligraphy course, fine arts, computer course, English language, academy Rawalpindi"
        jsonLd={HOME_JSON_LD}
      />
      <Hero />
      <About />
      <Stats />
      <Academics />
      <Results />
      <Events />
      <HomeTuition />
      <Contact />
    </main>
  );
};

export default Home;
