import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Home from './pages/Home';
import EventDetails from './pages/EventDetails';
import CalligraphyCompetition from './pages/CalligraphyCompetition';
import Trail5Trip from './pages/Trail5Trip';
import ResultDetails from './pages/ResultDetails';
import CourseCalligraphy from './pages/CourseCalligraphy';
import CourseFineArts from './pages/CourseFineArts';
import CourseComputer from './pages/CourseComputer';
import CourseEnglish from './pages/CourseEnglish';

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
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
