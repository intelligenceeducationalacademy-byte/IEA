import React, { Suspense, lazy, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../sections/Hero';
import SEOHead from '../components/SEOHead';
import MotionArea from '../components/MotionArea';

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
        description="Intelligence Educational Academy, Rawalpindi: FSc, ICS & FA tuition, home tuition, and Computer, Fine Arts, Calligraphy & English courses. Enroll today!"
        canonical="/"
        keywords="Intelligence Educational Academy, IEA Rawalpindi, home tuition Rawalpindi, FSc tuition, ICS tuition, FA tuition, calligraphy course, fine arts, computer course, English language, academy Rawalpindi"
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
