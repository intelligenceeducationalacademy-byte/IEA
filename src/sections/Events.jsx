import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, ArrowRight } from 'lucide-react';
import { events } from '../data/events';
import { useNavigate } from 'react-router-dom';

const Events = () => {
  const navigate = useNavigate();
  const [expanded, setExpanded] = useState({
    workshop: false,
    activity: false,
    result: false
  });

  const categories = [
    { id: 'workshop', title: 'Workshops' },
    { id: 'activity', title: 'Activities' },
    { id: 'result', title: 'Results & Achievements' }
  ];

  const handleExpand = (categoryId) => {
    setExpanded(prev => ({ ...prev, [categoryId]: !prev[categoryId] }));
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
  };

  const galleryEvents = [
    events.find(e => e.id === 6),
    ...events.filter(e => e.id !== 6 && e.id !== 11).slice(0, 4),
    events.find(e => e.id === 11)
  ].filter(Boolean);

  return (
    <section id="events" className="py-14 md:py-20 lg:py-28 bg-offwhite">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-8 md:mb-16">
          <span className="text-gold-dark font-bold tracking-widest text-xs md:text-sm uppercase mb-2 md:mb-3 block">HAPPENINGS</span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-navy-dark">
            Latest Updates & Events
          </h2>
          <div className="w-16 md:w-24 h-1 bg-gold mx-auto mt-4 md:mt-6 rounded-full"></div>
        </div>

        {/* 3-Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
          {categories.map((category) => {
            const categoryEvents = events.filter(e => e.category === category.id).sort((a, b) => new Date(b.date) - new Date(a.date));
            const isExpanded = expanded[category.id];
            const visibleEvents = isExpanded ? categoryEvents : categoryEvents.slice(0, 3);

            return (
              <div key={category.id} className="bg-white rounded-2xl md:rounded-3xl p-4 sm:p-6 md:p-8 shadow-sm border border-gray-100 flex flex-col h-full">
                <h3 className="text-lg md:text-2xl font-heading font-bold text-navy-dark mb-3 md:mb-6 border-b border-gray-100 pb-3 md:pb-4">
                  {category.title}
                </h3>
                
                <motion.div 
                  className="space-y-2 md:space-y-6 flex-1"
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-50px" }}
                >
                  <AnimatePresence>
                    {visibleEvents.map((event) => (
                      <motion.div 
                        key={event.id}
                        variants={cardVariants}
                        initial="hidden"
                        animate="visible"
                        exit={{ opacity: 0, height: 0, overflow: "hidden" }}
                        onClick={() => {
                          if (event.id === 6) navigate('/events/calligraphy');
                          else if (event.id === 7) navigate('/events/calligraphy-competition');
                          else if (event.id === 8) navigate('/events/trail-5-hike');
                          else if (event.category === 'result') navigate(`/events/results/${event.id}`);
                        }}
                        className="group flex gap-3 md:gap-4 items-start p-2 md:p-3 -mx-2 md:-mx-3 rounded-xl hover:bg-navy/5 active:bg-navy/5 transition-colors cursor-pointer"
                      >
                        {/* Thumbnail */}
                        <div className="w-16 h-16 md:w-20 md:h-20 flex-shrink-0 rounded-lg overflow-hidden relative shadow-sm">
                          <img src={event.image} alt={event.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                          <div className="absolute inset-0 bg-navy/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        </div>
                        
                        {/* Details */}
                        <div className="min-w-0 flex-1">
                          <span className="text-gold-dark font-bold text-xs mb-1 md:mb-2 flex items-center">
                            <Calendar className="w-3 h-3 mr-1.5 inline" />
                            {event.category === 'result' ? event.date : (isNaN(new Date(event.date).getTime()) 
                              ? event.date 
                              : new Date(event.date).toLocaleDateString('en-US', {
                                  month: 'short',
                                  day: 'numeric',
                                  year: 'numeric'
                                }))}
                          </span>
                          <h4 className="text-navy-dark font-heading font-bold text-[15px] leading-tight mb-1 group-hover:text-navy transition-colors line-clamp-1">
                            {event.title}
                          </h4>
                          {event.subtitle && (
                            <div className="text-gold-dark font-bold text-[11px] uppercase tracking-wider mb-1 -mt-0.5">
                              {event.subtitle}
                            </div>
                          )}
                          <p className="text-gray-500 text-xs leading-relaxed line-clamp-2">
                            {event.description}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </motion.div>

                {/* View All Button */}
                {categoryEvents.length > 3 && (
                  <button 
                    onClick={() => handleExpand(category.id)}
                    className="mt-4 md:mt-6 w-full py-3 text-sm font-bold text-navy hover:text-gold border border-gray-200 rounded-xl hover:border-gold/30 hover:bg-gold/5 transition-all flex items-center justify-center gap-2"
                  >
                    {isExpanded ? 'Show Less' : `View All ${category.title}`}
                    <ArrowRight size={16} className={`transition-transform duration-300 ${isExpanded ? '-rotate-90' : ''}`} />
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Photo Gallery (Masonry/Grid) */}
        <div className="mt-14 md:mt-24">
          <div className="text-center mb-6 md:mb-10">
            <h3 className="text-xl md:text-2xl font-heading font-bold text-navy-dark">Campus Life in Pictures</h3>
            <p className="text-sm md:text-base text-gray-500 mt-2">A visual archive of our past activities and achievements.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-4 grid-flow-dense">
            {galleryEvents.map((event, idx) => (
              <motion.div 
                key={`gallery-${event.id}`}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                onClick={() => {
                  if (event.id === 6) navigate('/events/calligraphy');
                  else if (event.id === 7) navigate('/events/calligraphy-competition');
                  else if (event.id === 8) navigate('/events/trail-5-hike');
                  else if (event.category === 'result') navigate(`/events/results/${event.id}`);
                }}
                className={`relative rounded-xl md:rounded-2xl overflow-hidden shadow-sm group cursor-pointer ${
                  idx === 0 || idx === 5 ? 'col-span-2 md:row-span-2 aspect-[16/10] md:aspect-square' : 'aspect-[4/3]'
                }`}
              >
                <img src={event.image} alt={event.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/80 via-navy/10 to-transparent lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300 flex items-end p-2.5 md:p-4">
                  <span className="text-white font-medium text-xs md:text-sm line-clamp-1 lg:translate-y-4 lg:group-hover:translate-y-0 transition-transform duration-300">
                    {event.title}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Events;
