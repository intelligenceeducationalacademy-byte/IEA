import React, { useEffect, Suspense, lazy } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import AnnouncementPopup from './components/AnnouncementPopup';

const Home = lazy(() => import('./pages/Home'));
const EventDetails = lazy(() => import('./pages/EventDetails'));
const CalligraphyCompetition = lazy(() => import('./pages/CalligraphyCompetition'));
const Trail5Trip = lazy(() => import('./pages/Trail5Trip'));
const ResultDetails = lazy(() => import('./pages/ResultDetails'));
const CourseCalligraphy = lazy(() => import('./pages/CourseCalligraphy'));
const CourseFineArts = lazy(() => import('./pages/CourseFineArts'));
const CourseComputer = lazy(() => import('./pages/CourseComputer'));
const CourseEnglish = lazy(() => import('./pages/CourseEnglish'));

const ScrollToHash = () => {
  const { hash } = useLocation();
  useEffect(() => {
    if (hash) {
      setTimeout(() => {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash]);
  return null;
};

function App() {
  return (
    <div className="relative font-body text-navy-dark bg-offwhite min-h-screen flex flex-col overflow-x-hidden">
      <Navbar />
      <ScrollToHash />
      <Suspense fallback={<div className="flex items-center justify-center min-h-screen"><div className="w-16 h-16 border-4 border-gold border-t-transparent rounded-full animate-spin"></div></div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/events/calligraphy" element={<EventDetails />} />
          <Route path="/events/calligraphy-competition" element={<CalligraphyCompetition />} />
          <Route path="/events/trail-5-hike" element={<Trail5Trip />} />
          <Route path="/events/results/:id" element={<ResultDetails />} />
          <Route path="/courses/calligraphy" element={<CourseCalligraphy />} />
          <Route path="/courses/fine-arts" element={<CourseFineArts />} />
          <Route path="/courses/computer" element={<CourseComputer />} />
          <Route path="/courses/english" element={<CourseEnglish />} />
        </Routes>
      </Suspense>
      <Footer />
      <FloatingWhatsApp />
      <AnnouncementPopup />
    </div>
  );
}

export default App;
