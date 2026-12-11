import React, { useState, useEffect } from 'react';
import { m as motion } from 'framer-motion';
import { siteInfo } from '../data/siteInfo';

// Results poster (896×1200). The original file is served unchanged; the 480px copy is for screens that don't need more.
const HERO_FULL = '/uploads/hero-results-896-5c153127.webp';
const HERO_SMALL = '/uploads/hero-results-480-c3e4c3d0.webp';
// Same srcset and sizes on the poster and its blurred background, so the browser downloads one file.
const HERO_SRCSET = `${HERO_SMALL} 480w, ${HERO_FULL} 896w`;
const HERO_SIZES = '(min-width: 1024px) 28rem, (min-width: 448px) 26rem, calc(100vw - 2rem)';
const HERO_ALT = '100% HSSC 2026 result at Intelligence Educational Academy, Rawalpindi: top students with roll numbers and marks';

const useTypewriter = (text, speed = 80) => {
  const [displayedText, setDisplayedText] = useState('');
  
  useEffect(() => {
    let i = 0;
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
        <span className="w-1 h-7 sm:h-9 md:h-11 lg:h-10 xl:h-11 bg-gold animate-pulse ml-2 inline-block align-middle"></span>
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
      className="relative min-h-[88svh] lg:min-h-screen flex items-center pt-24 lg:pt-24 pb-14 lg:pb-12 overflow-hidden"
    >
      {/* Background. Phones/tablets: the poster itself, dimmed, behind the text (the card is hidden there).
          Desktop: a soft blurred copy of the poster and a gold glow, so the card beside the text blends in. */}
      <div className="absolute inset-0 z-0 bg-navy-dark" aria-hidden="true">
        <img
          src={HERO_FULL}
          srcSet={HERO_SRCSET}
          sizes={HERO_SIZES}
          alt=""
          className="absolute inset-0 w-full h-full object-cover object-top opacity-30 lg:object-center lg:scale-125 lg:blur-3xl lg:opacity-35 select-none pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-b lg:bg-gradient-to-r from-navy-dark/90 via-navy-dark/75 to-navy-dark/90 lg:from-navy-dark/95 lg:via-navy-dark/80 lg:to-navy/70"></div>
        <div className="hidden lg:block absolute -right-24 top-1/4 h-[28rem] w-[28rem] rounded-full bg-gold/15 blur-3xl"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid lg:grid-cols-[minmax(0,1fr)_auto] items-center lg:gap-14">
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
            <h1 className="text-[1.75rem] leading-[1.2] sm:text-4xl md:text-5xl lg:text-[2.75rem] xl:text-5xl font-display font-bold tracking-tight text-white mb-4 md:mb-6 min-h-[1.2em]" aria-label={siteInfo.tagline}>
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

        {/* Results poster: always shown whole (never cropped), sized to fit the screen */}
        <figure
          className="hidden lg:block relative mx-auto lg:w-[min(28rem,calc((100svh_-_9rem)_*_0.7467))]"
        >
          <div className="absolute -inset-3 rounded-[1.75rem] bg-gold/25 blur-2xl" aria-hidden="true"></div>
          <img
            src={HERO_FULL}
            srcSet={HERO_SRCSET}
            sizes={HERO_SIZES}
            width="896"
            height="1200"
            alt={HERO_ALT}
            title={HERO_ALT}
            fetchPriority="high"
            decoding="async"
            className="relative block w-full h-auto rounded-2xl ring-1 ring-gold/40 shadow-2xl shadow-black/50"
          />
        </figure>
      </div>
    </section>
  );
};

export default Hero;
