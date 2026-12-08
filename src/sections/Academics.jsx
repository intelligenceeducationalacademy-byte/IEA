import React from 'react';
import { motion } from 'framer-motion';
import { courses } from '../data/courses';
import { BookOpen, Users, Award, Monitor, Palette, PenTool, Globe, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const iconMap = {
  'book-open': BookOpen,
  'users': Users,
  'award': Award,
  'monitor': Monitor,
  'palette': Palette,
  'pen-tool': PenTool,
  'globe': Globe
};

const Academics = () => {
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="academics" className="py-14 md:py-20 lg:py-28 bg-offwhite relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-8 md:mb-16">
          <span className="text-gold-dark font-bold tracking-widest text-xs md:text-sm uppercase mb-2 md:mb-3 block">ACADEMICS</span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-navy-dark">
            Explore Our Classes
          </h2>
          <div className="w-16 md:w-24 h-1 bg-gold mx-auto mt-4 md:mt-6 rounded-full"></div>
        </div>

        <motion.div 
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {courses.map((course) => {
            const IconComponent = iconMap[course.iconName] || BookOpen;
            return (
              <motion.div 
                key={course.id}
                variants={itemVariants}
                onClick={() => {
                  if (course.id === 6) navigate('/courses/calligraphy');
                  else if (course.id === 5) navigate('/courses/fine-arts');
                  else if (course.id === 4) navigate('/courses/computer');
                  else if (course.id === 7) navigate('/courses/english');
                }}
                className={`bg-white p-4 sm:p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100 relative group overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-2 hover:border-gold/30 active:scale-[0.98] flex flex-col ${[4, 5, 6, 7].includes(course.id) ? 'cursor-pointer' : ''}`}
              >
                {/* Hover Glassmorphism Effect Background */}
                <div className="absolute inset-0 bg-navy/5 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                
                {/* Icon */}
                <div className="w-11 h-11 md:w-14 md:h-14 bg-navy/5 text-navy rounded-xl flex items-center justify-center mb-3 md:mb-6 group-hover:bg-navy group-hover:text-gold transition-colors duration-300 relative z-10 shadow-inner">
                  <IconComponent className="w-5 h-5 md:w-7 md:h-7" />
                </div>
                
                {/* Content */}
                <div className="relative z-10 flex-1">
                  <h3 className="text-[15px] leading-snug sm:text-lg md:text-xl font-heading font-bold text-navy-dark mb-1 md:mb-3 group-hover:text-navy transition-colors">
                    {course.name}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-xs sm:text-sm">
                    {course.description}
                  </p>
                </div>

                {[4, 5, 6, 7].includes(course.id) && (
                  <span className="relative z-10 mt-3 md:mt-5 inline-flex items-center gap-1 text-xs md:text-sm font-semibold text-gold-dark">
                    View course
                    <ArrowRight className="w-3.5 h-3.5 md:w-4 md:h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                )}
                
                {/* Decorative glowing border on hover */}
                <div className="absolute bottom-0 left-0 h-1 w-0 bg-gold group-hover:w-full transition-all duration-300 ease-out z-10"></div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Academics;
