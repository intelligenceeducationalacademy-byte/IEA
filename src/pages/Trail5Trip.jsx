import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, MapPin, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEOHead from '../components/SEOHead';

// Import media
import trip1Img from '../assets/Trip/Trip1.jpeg';
import hikeImg from '../assets/Trip/hike.jpeg';

const TRAIL_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://study-at-iea.vercel.app/' },
    { '@type': 'ListItem', position: 2, name: 'Events', item: 'https://study-at-iea.vercel.app/#events' },
    { '@type': 'ListItem', position: 3, name: 'Trail 5 Hike', item: 'https://study-at-iea.vercel.app/events/trail-5-hike' },
  ],
};

const Trail5Trip = () => {
  // Scroll to top on load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-24 pb-20 bg-offwhite min-h-screen">
      <SEOHead
        title="Trail 5 Hike Trip | Intelligence Educational Academy | Rawalpindi"
        description="Relive the IEA Trail 5 Hike adventure — a memorable student trip organized by Intelligence Educational Academy, Rawalpindi, promoting teamwork and outdoor learning."
        canonical="/events/trail-5-hike"
        keywords="Trail 5 hike Rawalpindi, IEA student trip, school hike Rawalpindi, Intelligence Educational Academy events, outdoor learning"
        jsonLd={TRAIL_JSON_LD}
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
              src={trip1Img} 
              alt="Trail 5 Hiking Trip" 
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-navy-dark/70 to-transparent flex items-end">
              <div className="p-5 sm:p-8 md:p-12 text-white w-full">
                <span className="bg-gold text-navy-dark text-xs font-bold px-3 py-1 uppercase tracking-wider rounded-full mb-4 inline-block">
                  Activity
                </span>
                <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-heading font-black text-white drop-shadow-md mb-3 md:mb-4 leading-tight">
                  Trail 5 Hiking Trip
                </h1>
                <div className="flex flex-wrap gap-x-4 gap-y-2 md:gap-8 text-sm md:text-base font-medium text-offwhite/90">
                  <div className="flex items-center">
                    <Calendar className="w-5 h-5 mr-2 text-gold" />
                    November 1, 2025
                  </div>
                  <div className="flex items-center">
                    <MapPin className="w-5 h-5 mr-2 text-gold" />
                    Trail 5, Islamabad
                  </div>
                  <div className="flex items-center">
                    <Users className="w-5 h-5 mr-2 text-gold" />
                    Boys (Grade 9-12)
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
                About The Trip
              </h2>
              <div className="prose prose-lg text-gray-600 text-[15px] md:text-base leading-relaxed max-w-none space-y-4">
                <p>
                  At Intelligence Educational Academy, we believe that education extends far beyond the four walls of a classroom. Our physical activity programs are designed to build resilience, teamwork, and a strong sense of camaraderie among our students. On November 1, 2025, we organized an exhilarating hiking expedition to the famous Trail 5 in the beautiful Margalla Hills of Islamabad, exclusively for our senior boys from Grades 9 to 12.
                </p>
                <p>
                  Trail 5 is known for its scenic beauty, refreshing freshwater streams, and moderately challenging terrain, making it the perfect outdoor adventure. The students showed incredible stamina and enthusiasm as they navigated the rocky paths, surrounded by lush greenery and the peaceful sounds of nature. It was a day filled with laughter, shared challenges, and unforgettable memories that strengthened their bonds as peers.
                </p>
              </div>
            </section>

            {/* Photo / Future Video Placeholder */}
            <section className="bg-navy rounded-2xl md:rounded-3xl p-4 sm:p-6 md:p-8 shadow-xl text-white">
              <h3 className="text-lg md:text-2xl font-heading font-bold text-gold mb-4 md:mb-6 flex items-center">
                <span className="w-6 md:w-8 h-1 bg-gold rounded-full mr-3 shrink-0"></span>
                Highlights from the Hike
              </h3>
              <p className="text-offwhite/80 mb-6 text-sm">
                *Videos of the trip will be added here soon.*
              </p>
              <div className="rounded-xl md:rounded-2xl overflow-hidden shadow-2xl border-2 border-white/10 bg-black aspect-video relative">
                <img 
                  src={hikeImg} 
                  alt="Students Hiking on Trail 5" 
                  className="w-full h-full object-cover"
                />
              </div>
            </section>

          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <div className="bg-navy-dark text-white p-6 md:p-8 rounded-2xl md:rounded-3xl shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
              <h3 className="text-xl font-heading font-bold text-gold mb-4">Upcoming Trips</h3>
              <p className="text-offwhite/80 mb-6 text-sm leading-relaxed">
                We regularly organize outdoor activities to promote physical fitness and leadership. Be sure to enroll so you don't miss our next adventure!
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

export default Trail5Trip;
