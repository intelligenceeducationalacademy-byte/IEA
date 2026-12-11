import React from 'react';
import { m as motion } from 'framer-motion';
import { siteInfo } from '../data/siteInfo';
import CountUp from '../components/CountUp';

const Stats = () => {
  const stats = [
    { label: "Result", value: siteInfo.stats.resultPercentage },
    { label: "Top Positions", value: siteInfo.stats.topPositions },
    { label: "Years of Excellence", value: siteInfo.stats.yearsOfExcellence },
    { label: "Alumni", value: siteInfo.stats.totalStudents }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section id="stats" className="relative py-14 md:py-24 lg:py-32 bg-navy-dark overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=60&w=1280&auto=format&fit=crop"
          srcSet="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=60&w=640&auto=format&fit=crop 640w, https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=60&w=1280&auto=format&fit=crop 1280w, https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=55&w=1920&auto=format&fit=crop 1920w"
          sizes="100vw"
          alt="Graduates throwing their caps in the air"
          title="Graduates throwing their caps in the air"
          loading="lazy"
          className="w-full h-full object-cover grayscale opacity-30 mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/95 via-navy-dark/90 to-navy/70"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8 md:gap-16 items-center">
          
          {/* Left Side: Title & Description */}
          <div className="lg:w-5/12 text-center lg:text-left">
            <span className="text-gold font-bold tracking-widest text-xs md:text-sm uppercase mb-3 md:mb-4 block">
              DISCOVER
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-heading font-extrabold text-white mb-4 md:mb-6 leading-tight">
              {siteInfo.name} <br className="hidden lg:block"/> by the Numbers
            </h2>
            <p className="text-offwhite/80 text-base md:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Our consistent academic excellence and dedication to student success reflect our commitment to empowering the next generation.
            </p>
          </div>

          {/* Right Side: Stats Grid */}
          <div className="lg:w-7/12 w-full">
            <motion.div 
              className="grid grid-cols-2 gap-3 sm:gap-4 md:gap-8"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              {stats.map((stat, index) => (
                <motion.div 
                  key={index} 
                  variants={itemVariants}
                  className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl px-3 py-5 sm:p-6 md:p-8 text-center hover:bg-white/10 transition-colors duration-300 shadow-xl"
                >
                  <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-gold mb-2 md:mb-3 drop-shadow-md">
                    <CountUp end={stat.value} duration={2.5} />
                  </div>
                  <div className="text-offwhite font-medium text-[11px] sm:text-xs md:text-sm uppercase tracking-wider md:tracking-widest">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Stats;
