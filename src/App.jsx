import React, { useEffect, Suspense, lazy } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import PageSkeleton from './components/PageSkeleton';

import Home from './pages/Home'; // eager: it's the landing page
const EventPage = lazy(() => import('./pages/EventPage'));
const ResultDetails = lazy(() => import('./pages/ResultDetails'));
const CoursePage = lazy(() => import('./pages/CoursePage'));
const NotFound = lazy(() => import('./pages/NotFound'));
// Opens by itself after a short delay, so it does not need to be in the first download.
const AnnouncementPopup = lazy(() => import('./components/AnnouncementPopup'));
// Admin panel: its own chunk, never downloaded by normal visitors.
const AdminApp = lazy(() => import('./admin/AdminApp'));
// The admin page lives at a private address (the ADMIN_PATH setting, see scripts/prerender.mjs), which is
// not written anywhere in this code: the build marks that page's shell with data-app="admin" instead.
// In `npm run dev` it is simply /admin.
const IS_ADMIN_PAGE = typeof document !== 'undefined' && document.getElementById('root')?.dataset.app === 'admin';

const ScrollToHash = () => {
  const { hash } = useLocation();
  useEffect(() => {
    if (hash) {
      // Below-the-fold sections skip rendering until near the viewport (content-visibility in index.css).
      // Render them all before an anchor jump so their real heights are known and we land on target.
      document.documentElement.dataset.cvOff = '';
      // Sections load on demand, so wait (up to ~4s) for the target to appear.
      let tries = 0;
      let timer;
      const go = () => {
        let element = null;
        try { element = document.querySelector(hash); } catch { return; }
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
          // Sections above it may still be arriving and push it down: correct once if so.
          timer = setTimeout(() => {
            if (Math.abs(element.getBoundingClientRect().top - 72) > 40) element.scrollIntoView({ behavior: 'smooth' });
          }, 900);
        } else if (++tries < 40) timer = setTimeout(go, 100);
      };
      timer = setTimeout(go, 100);
      return () => clearTimeout(timer);
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash]);
  return null;
};

function App() {
  const { pathname } = useLocation();

  if (IS_ADMIN_PAGE || (import.meta.env.DEV && (pathname === '/admin' || pathname.startsWith('/admin/')))) {
    return (
      <Suspense fallback={<div className="min-h-screen bg-offwhite" />}>
        <AdminApp />
      </Suspense>
    );
  }

  return (
    <div className="relative font-body text-navy-dark bg-offwhite min-h-screen flex flex-col overflow-x-hidden">
      <Navbar />
      <ScrollToHash />
      <Suspense fallback={<PageSkeleton />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/events/results/:id" element={<ResultDetails />} />
          <Route path="/events/:slug" element={<EventPage />} />
          <Route path="/courses/:slug" element={<CoursePage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      <Footer />
      <FloatingWhatsApp />
      <Suspense fallback={null}>
        <AnnouncementPopup />
      </Suspense>
    </div>
  );
}

export default App;
