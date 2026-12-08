import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, MapPin, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEOHead from '../components/SEOHead';

// Import media
import augustVideo from '../assets/CaligraphyWorkshop1/14 august.mp4';
import caligraphyVideo from '../assets/CaligraphyWorkshop1/caligraphy.mp4';
import caligraphyImage from '../assets/Caligraphy Workshop 1.jpeg';

const EVENT_CALLIGRAPHY_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://study-at-iea.vercel.app/' },
    { '@type': 'ListItem', position: 2, name: 'Events', item: 'https://study-at-iea.vercel.app/#events' },
    { '@type': 'ListItem', position: 3, name: 'Calligraphy Masterclass', item: 'https://study-at-iea.vercel.app/events/calligraphy' },
  ],
};

const EventDetails = () => {
  // Scroll to top on load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-24 pb-20 bg-offwhite min-h-screen">
      <SEOHead
        title="Calligraphy Masterclass Workshop | Intelligence Educational Academy | Rawalpindi"
        description="Watch highlights from the Calligraphy Masterclass Workshop hosted by Intelligence Educational Academy, Rawalpindi — celebrating creativity and the art of beautiful writing."
        canonical="/events/calligraphy"
        keywords="calligraphy workshop Rawalpindi, IEA calligraphy event, calligraphy masterclass, Intelligence Educational Academy events"
        jsonLd={EVENT_CALLIGRAPHY_JSON_LD}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Button */}
        <Link to="/#events" className="inline-flex items-center text-navy font-semibold hover:text-gold transition-colors mb-5 md:mb-8 group py-1">
          <ArrowLeft className="w-5 h-5 mr-2 transition-transform group-hover:-translate-x-1" />
          Back to Events
        </Link>

        {/* Hero Section */}
        <div className="bg-white rounded-2xl md:rounded-3xl shadow-xl overflow-hidden mb-8 md:mb-16">
          <div className="h-80 md:h-96 w-full relative">
            <img 
              src={caligraphyImage} 
              alt="Calligraphy Workshop" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-navy-dark/70 to-transparent flex items-end">
              <div className="p-5 sm:p-8 md:p-12 text-white w-full">
                <span className="bg-gold text-navy-dark text-xs font-bold px-3 py-1 uppercase tracking-wider rounded-full mb-4 inline-block">
                  Workshop
                </span>
                <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-heading font-black text-white drop-shadow-md mb-3 md:mb-4 leading-tight">
                  Calligraphy Masterclass
                </h1>
                <div className="flex flex-wrap gap-x-4 gap-y-2 md:gap-8 text-sm md:text-base font-medium text-offwhite/90">
                  <div className="flex items-center">
                    <Calendar className="w-5 h-5 mr-2 text-gold" />
                    August 14, 2026
                  </div>
                  <div className="flex items-center">
                    <MapPin className="w-5 h-5 mr-2 text-gold" />
                    IEA Campus
                  </div>
                  <div className="flex items-center">
                    <Users className="w-5 h-5 mr-2 text-gold" />
                    Open to All Grades
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-12">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6 md:space-y-12">
            
            <section className="bg-white p-5 sm:p-8 md:p-10 rounded-2xl md:rounded-3xl shadow-sm border border-gray-100">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-heading font-bold text-navy-dark mb-4 md:mb-6 border-b border-gray-100 pb-3 md:pb-4">
                About The Event
              </h2>
              <div className="prose prose-lg text-gray-600 text-[15px] md:text-base leading-relaxed max-w-none space-y-4">
                <p>
                  Our calligraphy sessions have always been a cornerstone of artistic expression at the Intelligence Educational Academy. These specialized workshops are designed to help students master the timeless art of beautiful handwriting, enhancing both their focus and their creative abilities.
                </p>
                <p>
                  We recently hosted two major calligraphy events. The first was our special <strong>14 August Calligraphy Session</strong>, celebrating Independence Day through patriotic artistic expression. The second was our advanced <strong>Calligraphy Workshop 2</strong>, where students dove deeper into complex strokes and professional techniques.
                </p>
              </div>
            </section>

            {/* Video 1 */}
            <section className="bg-navy rounded-2xl md:rounded-3xl p-4 sm:p-6 md:p-8 shadow-xl text-white">
              <h3 className="text-lg md:text-2xl font-heading font-bold text-gold mb-4 md:mb-6 flex items-center">
                <span className="w-6 md:w-8 h-1 bg-gold rounded-full mr-3 shrink-0"></span>
                14 August Independence Session
              </h3>
              <div className="rounded-xl md:rounded-2xl overflow-hidden shadow-2xl border-2 border-white/10 bg-black aspect-video">
                <video 
                  controls 
                  className="w-full h-full object-contain"
                  poster={caligraphyImage}
                >
                  <source src={augustVideo} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </section>

            {/* Video 2 */}
            <section className="bg-white rounded-2xl md:rounded-3xl p-4 sm:p-6 md:p-8 shadow-sm border border-gray-100">
              <h3 className="text-lg md:text-2xl font-heading font-bold text-navy-dark mb-4 md:mb-6 flex items-center">
                <span className="w-6 md:w-8 h-1 bg-navy rounded-full mr-3 shrink-0"></span>
                Calligraphy Workshop Part 2
              </h3>
              <div className="rounded-2xl overflow-hidden shadow-xl border border-gray-100 bg-black aspect-video">
                <video 
                  controls 
                  className="w-full h-full object-contain"
                >
                  <source src={caligraphyVideo} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </section>

          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <div className="bg-navy-dark text-white p-6 md:p-8 rounded-2xl md:rounded-3xl shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
              <h3 className="text-xl font-heading font-bold text-gold mb-4">Want to Join?</h3>
              <p className="text-offwhite/80 mb-6 text-sm leading-relaxed">
                We frequently host creative workshops to develop our students' extracurricular skills. Enroll today to be part of our next big event!
              </p>
              <Link to="/#contact" className="block w-full py-3 px-4 bg-gold hover:bg-gold-light text-navy-dark font-bold rounded-xl text-center transition-colors">
                Contact for Admissions
              </Link>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default EventDetails;
