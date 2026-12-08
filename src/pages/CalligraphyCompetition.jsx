import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, MapPin, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEOHead from '../components/SEOHead';

// Import media
import competitionVideo from '../assets/CalligraphyWorkshop2/Calligraphy2.mp4';
import caligraphyImage from '../assets/Caligraphy Workshop 1.jpeg';

const COMPETITION_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://study-at-iea.vercel.app/' },
    { '@type': 'ListItem', position: 2, name: 'Events', item: 'https://study-at-iea.vercel.app/#events' },
    { '@type': 'ListItem', position: 3, name: 'Calligraphy Competition', item: 'https://study-at-iea.vercel.app/events/calligraphy-competition' },
  ],
};

const CalligraphyCompetition = () => {
  // Scroll to top on load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-24 pb-20 bg-offwhite min-h-screen">
      <SEOHead
        title="Calligraphy Competition | Intelligence Educational Academy | Rawalpindi"
        description="Highlights from the Calligraphy Competition hosted by Intelligence Educational Academy, Rawalpindi — showcasing student talent and the beauty of handwritten art."
        canonical="/events/calligraphy-competition"
        keywords="calligraphy competition Rawalpindi, IEA competition, student calligraphy event, Intelligence Educational Academy competition"
        jsonLd={COMPETITION_JSON_LD}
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
              alt="Calligraphy Competition" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-navy-dark/70 to-transparent flex items-end">
              <div className="p-5 sm:p-8 md:p-12 text-white w-full">
                <span className="bg-gold text-navy-dark text-xs font-bold px-3 py-1 uppercase tracking-wider rounded-full mb-4 inline-block">
                  Competition
                </span>
                <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-heading font-black text-white drop-shadow-md mb-3 md:mb-4 leading-tight">
                  Calligraphy Competition
                </h1>
                <div className="flex flex-wrap gap-x-4 gap-y-2 md:gap-8 text-sm md:text-base font-medium text-offwhite/90">
                  <div className="flex items-center">
                    <Calendar className="w-5 h-5 mr-2 text-gold" />
                    August 22, 2026
                  </div>
                  <div className="flex items-center">
                    <MapPin className="w-5 h-5 mr-2 text-gold" />
                    IEA Campus
                  </div>
                  <div className="flex items-center">
                    <Users className="w-5 h-5 mr-2 text-gold" />
                    All Grades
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
                About The Competition
              </h2>
              <div className="prose prose-lg text-gray-600 text-[15px] md:text-base leading-relaxed max-w-none space-y-4">
                <p>
                  Following the massive success of our workshops, we hosted an exciting Calligraphy Competition where students put their newfound skills to the test. The event was filled with creativity, focus, and a deep appreciation for the art of beautiful writing.
                </p>
                <p>
                  Watch the highlights of the competition below and witness the incredible talent displayed by our students!
                </p>
              </div>
            </section>

            {/* Video */}
            <section className="bg-navy rounded-2xl md:rounded-3xl p-4 sm:p-6 md:p-8 shadow-xl text-white">
              <h3 className="text-lg md:text-2xl font-heading font-bold text-gold mb-4 md:mb-6 flex items-center">
                <span className="w-6 md:w-8 h-1 bg-gold rounded-full mr-3 shrink-0"></span>
                Competition Highlights
              </h3>
              <div className="rounded-xl md:rounded-2xl overflow-hidden shadow-2xl border-2 border-white/10 bg-black aspect-video">
                <video 
                  controls 
                  className="w-full h-full object-contain"
                  poster={caligraphyImage}
                >
                  <source src={competitionVideo} type="video/mp4" />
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
                We frequently host creative competitions and workshops to develop our students' extracurricular skills. Enroll today to be part of our next big event!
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

export default CalligraphyCompetition;
