import React from 'react';
import { motion } from 'framer-motion';
import { siteInfo } from '../data/siteInfo';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center pt-20"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=2070&auto=format&fit=crop" 
          alt="Classroom" 
          className="w-full h-full object-cover"
        />
        {/* Navy gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/95 via-navy/80 to-navy-light/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div 
          className="max-w-3xl"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Eyebrow label */}
          <motion.div variants={itemVariants} className="inline-block mb-6 px-4 py-1.5 rounded-full bg-gold/20 border border-gold/30 backdrop-blur-sm">
            <span className="text-gold font-medium tracking-wide text-sm md:text-base">
              Welcome to {siteInfo.name}
            </span>
          </motion.div>
          
          {/* Headline */}
          <motion.div variants={itemVariants}>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-extrabold text-white leading-tight mb-6 flex flex-wrap items-center gap-x-2 sm:gap-x-3 gap-y-2">
              {siteInfo.tagline.split('·').map((word, index, array) => (
                <React.Fragment key={index}>
                  <span className={index === array.length - 1 ? "text-gold" : ""}>{word.trim()}</span>
                  {index < array.length - 1 && <span className="text-gold opacity-50">·</span>}
                </React.Fragment>
              ))}
            </h1>
          </motion.div>

          {/* Supporting paragraph */}
          <motion.p variants={itemVariants} className="text-lg md:text-xl text-offwhite/90 mb-10 max-w-2xl leading-relaxed">
            {siteInfo.description}
          </motion.p>

          {/* CTAs */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
            <a 
              href="#enroll" 
              className="bg-gold hover:bg-gold-light text-navy-dark font-bold text-lg py-3 px-8 rounded-full shadow-lg transition-transform hover:-translate-y-1"
            >
              Enroll Now
            </a>
            <a 
              href={siteInfo.socialLinks.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-transparent hover:bg-white/10 text-white font-bold text-lg py-3 px-8 rounded-full border-2 border-white shadow-lg transition-all hover:-translate-y-1"
            >
              WhatsApp Us
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
