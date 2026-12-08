import React from 'react';
import { useLocation } from 'react-router-dom';

// A single grey placeholder block
const Bone = ({ className = '', dark = false }) => (
  <div className={`${className.includes('rounded') ? '' : 'rounded-md'} ${dark ? 'bg-white/10' : 'bg-gray-200'} ${className}`} />
);

// Mirrors the home hero: badge, two-line headline, paragraph, two buttons
const HomeSkeleton = () => (
  <section className="relative min-h-[88svh] lg:min-h-screen flex items-center pt-24 lg:pt-20 pb-14 lg:pb-0 bg-navy-dark">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full animate-pulse">
      <div className="max-w-3xl">
        <Bone dark className="h-7 md:h-8 w-64 max-w-full rounded-full mb-6" />
        <Bone dark className="h-9 sm:h-12 md:h-16 w-11/12 mb-3 md:mb-4" />
        <Bone dark className="h-9 sm:h-12 md:h-16 w-1/2 mb-6 md:mb-8" />
        <div className="space-y-3 mb-8 md:mb-10 max-w-2xl">
          <Bone dark className="h-4 md:h-5 w-full" />
          <Bone dark className="h-4 md:h-5 w-11/12" />
          <Bone dark className="h-4 md:h-5 w-2/3" />
        </div>
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
          <Bone dark className="h-12 w-full sm:w-40 rounded-full" />
          <Bone dark className="h-12 w-full sm:w-44 rounded-full" />
        </div>
      </div>
    </div>
  </section>
);

// Mirrors course / event / result pages: back link, banner card, content card
const DetailSkeleton = () => (
  <div className="pt-24 pb-20 bg-offwhite min-h-screen">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 animate-pulse">
      <Bone className="h-5 w-36 mb-5 md:mb-8" />
      <div className="bg-white rounded-2xl md:rounded-3xl shadow-sm border border-gray-100 overflow-hidden mb-8">
        <Bone className="h-60 md:h-80 w-full rounded-none" />
        <div className="p-5 sm:p-8 md:p-12 space-y-4">
          <div className="flex items-center gap-3 mb-2">
            <Bone className="h-10 w-10 rounded-full shrink-0" />
            <Bone className="h-6 w-40" />
          </div>
          <Bone className="h-4 w-full" />
          <Bone className="h-4 w-full" />
          <Bone className="h-4 w-5/6" />
          <Bone className="h-4 w-2/3" />
          <div className="grid sm:grid-cols-2 gap-4 pt-6">
            <Bone className="h-16 w-full rounded-xl" />
            <Bone className="h-16 w-full rounded-xl" />
            <Bone className="h-16 w-full rounded-xl" />
            <Bone className="h-16 w-full rounded-xl" />
          </div>
        </div>
      </div>
    </div>
  </div>
);

const PageSkeleton = () => {
  const { pathname } = useLocation();
  return (
    <main className="flex-grow" role="status" aria-label="Loading page">
      {pathname === '/' ? <HomeSkeleton /> : <DetailSkeleton />}
      <span className="sr-only">Loading…</span>
    </main>
  );
};

export default PageSkeleton;
