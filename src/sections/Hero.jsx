import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { siteInfo } from '../data/siteInfo';

const useTypewriter = (text, speed = 80) => {
  const [displayedText, setDisplayedText] = useState('');
  
  useEffect(() => {
    let i = 0;
    setDisplayedText('');
    const timer = setInterval(() => {
      if (i < text.length) {
        const char = text.charAt(i);
        setDisplayedText((prev) => prev + char);
        i++;
      } else {
        clearInterval(timer);
      }
    }, speed);
    return () => clearInterval(timer);
  }, [text, speed]);
  
  return displayedText;
};

const TypewriterText = ({ text, speed = 80 }) => {
  const typedText = useTypewriter(text, speed);
  
  const lastDotIndex = text.lastIndexOf('·');
  const getCharClass = (char, index) => {
    if (char === '·') return "text-gold opacity-60 px-0.5 md:px-1.5";
    if (index > lastDotIndex) return "text-gold";
    return "text-white";
  };

  return (
    <>
      {typedText.split('').map((char, index) => (
        <span key={index} className={getCharClass(char, index)}>{/* keep each "·" on the same line as the word before it */}
          {char === ' ' && text.charAt(index + 1) === '·' ? ' ' : char}
        </span>
      ))}
      {typedText.length < text.length && (
        <span className="w-1 h-7 sm:h-9 md:h-11 lg:h-14 bg-gold animate-pulse ml-2 inline-block align-middle"></span>
      )}
    </>
  );
};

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
      className="relative min-h-[88svh] lg:min-h-screen flex items-center pt-24 lg:pt-20 pb-14 lg:pb-0 overflow-hidden"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=800&auto=format&fit=crop" 
          srcSet="
            https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=600&auto=format&fit=crop 600w,
            https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=1200&auto=format&fit=crop 1200w,
            https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=2000&auto=format&fit=crop 2000w
          "
          sizes="100vw"
          alt="Students studying in a classroom at Intelligence Educational Academy, Rawalpindi"
          fetchPriority="high"
          className="w-full h-full object-cover"
        />
        {/* Navy gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b sm:bg-gradient-to-r from-navy-dark/95 via-navy/85 to-navy-dark/80 sm:to-navy-light/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div 
          className="max-w-4xl"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Eyebrow label */}
          <motion.div variants={itemVariants} className="inline-block mb-5 md:mb-6 px-3.5 md:px-4 py-1.5 rounded-full bg-gold/20 border border-gold/30 backdrop-blur-sm max-w-full">
            <span className="text-gold font-medium tracking-wide text-xs sm:text-sm md:text-base">
              Welcome to {siteInfo.name}
            </span>
          </motion.div>
          
          {/* Headline */}
          <motion.div variants={itemVariants}>
            <h1 className="text-[1.75rem] leading-[1.2] sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight text-white mb-4 md:mb-6 min-h-[1.2em]" aria-label={siteInfo.tagline}>
              <span aria-hidden="true"><TypewriterText text={siteInfo.tagline} speed={80} /></span>
            </h1>
          </motion.div>

          {/* Supporting paragraph */}
          <motion.p variants={itemVariants} className="text-base sm:text-lg md:text-xl text-offwhite/90 mb-8 md:mb-10 max-w-2xl leading-relaxed">
            {siteInfo.description}
          </motion.p>

          {/* CTAs */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 w-full sm:max-w-none">
            <a 
              href="#contact" 
              className="w-full sm:w-auto text-center bg-gold hover:bg-gold-light text-navy-dark font-bold text-base sm:text-lg py-3.5 sm:py-3 px-8 rounded-full shadow-lg transition-transform hover:-translate-y-1"
            >
              Enroll Now
            </a>
            <a 
              href={siteInfo.socialLinks.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto text-center bg-white/5 backdrop-blur-sm hover:bg-white/10 text-white font-bold text-base sm:text-lg py-3.5 sm:py-3 px-8 rounded-full border-2 border-white shadow-lg transition-all hover:-translate-y-1"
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
