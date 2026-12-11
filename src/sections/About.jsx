import React, { useState } from 'react';
import { m as motion, AnimatePresence } from 'framer-motion';
import { Target, Lightbulb, ChevronRight, Quote } from 'lucide-react';
import { aboutData } from '../data/about';

const About = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isFounderExpanded, setIsFounderExpanded] = useState(false);

  return (
    <section id="about" className="py-14 md:py-20 bg-offwhite">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        
        {/* 1. OUR SUCCESS STORY */}
        <div className="flex flex-col lg:flex-row gap-12 items-center mb-16 lg:mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2"
          >
            <span className="block mb-4 text-gold-dark font-semibold tracking-wider uppercase text-sm">About</span>
            <h2 className="text-2xl md:text-4xl font-heading font-bold text-navy mb-4 md:mb-6">
              Our Success Story
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6 md:mb-8 text-base md:text-lg whitespace-pre-line text-left md:text-justify">
              <span className="font-bold text-navy block mb-2">{aboutData.successStory.split('\n')[0]}</span>
              {aboutData.successStory.split('\n').slice(1).join('\n')}
            </p>
            <button 
              onClick={() => setIsExpanded(!isExpanded)}
              className="flex items-center gap-2 text-navy-light font-semibold hover:text-gold transition-colors duration-300 group"
            >
              {isExpanded ? "Read Less" : "Read More"}
              <ChevronRight className={`w-5 h-5 transition-transform duration-300 ${isExpanded ? "rotate-90" : "group-hover:translate-x-1"}`} />
            </button>

            <AnimatePresence>
              {isExpanded && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden mt-6"
                >
                  <div className="grid gap-4 bg-white p-4 sm:p-6 rounded-2xl border border-gray-100 shadow-sm">
                    {aboutData.expandedSuccessStory.map((item, index) => (
                      <div key={index} className="flex gap-4">
                        <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                           <span className="text-gold font-bold">{index + 1}</span>
                        </div>
                        <div>
                          <h4 className="font-heading font-bold text-navy mb-1">{item.title}</h4>
                          <p className="text-gray-600 text-sm leading-relaxed text-left md:text-justify">{item.content}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2 relative"
          >
            {/* Background decorative elements */}
            <div className="absolute -bottom-8 right-0 md:-right-8 w-48 h-48 md:w-64 md:h-64 bg-gold rounded-full opacity-20 -z-10 blur-3xl"></div>
            <div className="absolute -top-8 left-0 md:-left-8 w-40 h-40 md:w-48 md:h-48 bg-navy rounded-full opacity-10 -z-10 blur-2xl"></div>

            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-slate-200">
              <img
                src={aboutData.image}
                alt="IEA highlights: 100% HSSC 2026 result, arts and calligraphy workshops, and the student trip to Murree" title="IEA highlights: 100% result, calligraphy workshops and the Murree trip"
                width={1600} height={1200}
                loading="lazy"
                className="w-full h-auto object-cover aspect-[4/3] bg-slate-200"
              />

              {/* Achievement badge, inside the photo */}
              <div className="absolute bottom-3 left-3 md:bottom-5 md:left-5 bg-white/95 backdrop-blur-sm px-3 py-2 md:px-4 md:py-2.5 rounded-lg shadow-lg flex items-center gap-2.5 md:gap-3">
                <Target className="w-5 h-5 md:w-6 md:h-6 text-gold-dark shrink-0" />
                <div>
                  <p className="font-bold text-navy text-base md:text-lg leading-none">100%</p>
                  <p className="text-[11px] md:text-xs text-gray-600 font-medium mt-1">FBISE 2026 Result</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 2. VISION & MISSION */}
        <div className="grid md:grid-cols-2 gap-5 md:gap-8 mb-14 md:mb-24">
          {/* Vision */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white p-6 md:p-10 rounded-2xl shadow-lg hover:-translate-y-2 transition-transform duration-300 border-t-4 border-gold group"
          >
            <div className="w-12 h-12 md:w-16 md:h-16 bg-navy/15 rounded-2xl flex items-center justify-center mb-4 md:mb-6 group-hover:bg-gold/20 transition-colors">
              <Lightbulb className="w-6 h-6 md:w-8 md:h-8 text-navy group-hover:text-gold-dark transition-colors" />
            </div>
            <h3 className="text-xl md:text-2xl font-heading font-bold text-navy mb-3 md:mb-4">Our Vision</h3>
            <p className="text-gray-600 leading-relaxed text-base md:text-lg whitespace-pre-line text-left md:text-justify">
              <span className="font-bold text-navy block mb-2">{aboutData.vision.split('\n')[0]}</span>
              {aboutData.vision.split('\n').slice(1).join('\n')}
            </p>
          </motion.div>
          
          {/* Mission */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-white p-6 md:p-10 rounded-2xl shadow-lg hover:-translate-y-2 transition-transform duration-300 border-t-4 border-navy group"
          >
            <div className="w-12 h-12 md:w-16 md:h-16 bg-gold/20 rounded-2xl flex items-center justify-center mb-4 md:mb-6 group-hover:bg-navy/15 transition-colors">
              <Target className="w-6 h-6 md:w-8 md:h-8 text-gold-dark group-hover:text-navy transition-colors" />
            </div>
            <h3 className="text-xl md:text-2xl font-heading font-bold text-navy mb-3 md:mb-4">Our Mission</h3>
            <p className="text-gray-600 leading-relaxed text-base md:text-lg whitespace-pre-line text-left md:text-justify">
              <span className="font-bold text-navy block mb-2">{aboutData.mission.split('\n')[0]}</span>
              {aboutData.mission.split('\n').slice(1).join('\n')}
            </p>
          </motion.div>
        </div>

        {/* 3. CORE VALUES */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-navy text-white rounded-2xl md:rounded-3xl p-5 sm:p-8 md:p-12 lg:p-16 shadow-2xl mb-14 md:mb-24 relative overflow-hidden"
        >
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-gold/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-navy-light/30 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row gap-6 md:gap-12 items-center">
            <div className="w-full md:w-1/3 text-center md:text-left">
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-gold mb-2 md:mb-4">Core Values</h3>
              <p className="text-offwhite/80">The principles that guide our academic excellence and community building.</p>
            </div>
            <div className="w-full md:w-2/3">
              <ul className="space-y-3 md:space-y-6 text-[15px] sm:text-base md:text-xl">
                {aboutData.coreValues.map((value, index) => (
                  <li key={index} className="flex items-start gap-3 md:gap-4 bg-white/5 p-4 md:p-6 rounded-xl md:rounded-2xl backdrop-blur-sm border border-white/10">
                    <div className="mt-1.5 md:mt-2 w-2.5 h-2.5 md:w-3 md:h-3 bg-gold rounded-full shrink-0 shadow-[0_0_10px_rgba(212,160,23,0.5)]"></div>
                    <p className="text-offwhite/95 leading-relaxed font-light text-left md:text-justify">{value}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

        {/* 4. FOUNDER'S MESSAGE */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-navy-dark rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl"
        >
          <div className="flex flex-col lg:flex-row">
            {/* Founder Photo */}
            <div className="w-full lg:w-5/12 relative h-72 sm:h-96 lg:h-auto lg:min-h-[500px] bg-navy-dark">
              <img 
                src={aboutData.founder.photo} 
                alt={aboutData.founder.name} title={aboutData.founder.name}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover object-top grayscale hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-navy-dark/40 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-navy-dark"></div>
            </div>
            
            {/* Message Content */}
            <div className="w-full lg:w-7/12 p-6 pt-8 md:p-12 lg:p-16 text-white flex flex-col justify-center relative bg-navy-dark -mt-1 lg:mt-0 z-10">
              <Quote className="absolute top-6 left-4 md:top-12 md:left-12 w-12 h-12 md:w-16 md:h-16 text-gold/10 -scale-x-100" />
              <div className="relative z-10 md:pl-8">
                <h3 className="text-base sm:text-xl md:text-2xl font-heading text-gold mb-4 md:mb-6 font-semibold tracking-wider md:tracking-widest uppercase">
                  Message from the Founder
                </h3>
                <p className={`text-base sm:text-lg md:text-xl text-offwhite leading-relaxed italic mb-4 font-light whitespace-pre-line ${!isFounderExpanded ? 'line-clamp-5 lg:line-clamp-none' : ''}`}>
                  {aboutData.founder.message}
                </p>
                <div className="lg:hidden mb-8">
                  <button 
                    onClick={() => setIsFounderExpanded(!isFounderExpanded)}
                    className="text-gold font-semibold text-sm tracking-wider uppercase flex items-center gap-1"
                  >
                    {isFounderExpanded ? "Read Less" : "Read More"}
                    <ChevronRight className={`w-4 h-4 transition-transform ${isFounderExpanded ? '-rotate-90' : 'rotate-90'}`} />
                  </button>
                </div>
                {aboutData.founder.bio && (
                  <>
                    <div className="h-px w-24 bg-gold/40 mb-8"></div>
                    <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-8 max-w-2xl font-light whitespace-pre-line">
                      {aboutData.founder.bio}
                    </p>
                  </>
                )}
                <div className="flex items-center gap-4">
                  <div className="w-8 md:w-12 h-1 bg-gold rounded-full shrink-0"></div>
                  <div>
                    <h4 className="text-lg md:text-xl font-bold font-heading tracking-wide text-white">{aboutData.founder.name}</h4>
                    <p className="text-gold/90 text-sm font-semibold tracking-wider uppercase mt-1">{aboutData.founder.title}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default About;
