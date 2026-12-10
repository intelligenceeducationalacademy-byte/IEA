import React, { useState } from 'react';
import { m as motion } from 'framer-motion';
import { results } from '../data/results';
import ResultCard from '../components/ResultCard';
import { Trophy, Star, CheckCircle, GraduationCap, Users } from 'lucide-react';

const Results = () => {
  // Extract unique years for the tabs in descending order
  const availableYears = [...new Set(results.map(r => r.year))].sort((a, b) => parseInt(b) - parseInt(a)); 
  
  const [selectedYear, setSelectedYear] = useState(availableYears[0]);
  
  // Filter datasets for the selected year
  const datasets = results.filter(r => r.year === selectedYear);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 12 } }
  };

  return (
    <section id="results" className="py-14 md:py-20 lg:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-8 md:mb-16 relative">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 bg-gold/10 rounded-full mb-4 md:mb-6 relative"
          >
            <Trophy className="text-gold relative z-10 w-8 h-8 md:w-10 md:h-10" />
            <div className="absolute inset-0 bg-gold/20 rounded-full blur-xl animate-pulse"></div>
          </motion.div>
          <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-black text-navy-dark mb-3 md:mb-4 tracking-tight leading-tight">
            100% FBISE <span className="text-gold-dark">2026</span> Result <br />
            <span className="text-lg sm:text-xl md:text-3xl lg:text-4xl font-bold text-navy-light">— SSC 1 & 2 —</span>
          </h2>
          <p className="text-sm md:text-xl text-gray-600 font-medium max-w-3xl mx-auto bg-offwhite py-2 px-4 md:px-6 rounded-3xl md:rounded-full inline-block shadow-sm border border-gray-100">
            Heartiest Congratulations to all our students, parents & teachers!
          </p>
        </div>
        
        {/* Year Selector Tabs */}
        {availableYears.length > 1 && (
          <div className="flex justify-center mb-8 md:mb-12">
            <div className="flex max-w-full overflow-x-auto gap-1 md:gap-2 bg-offwhite p-1 md:p-1.5 rounded-full shadow-inner border border-gray-200">
              {availableYears.map(year => (
                <button
                  key={year}
                  onClick={() => setSelectedYear(year)}
                  className={`px-3.5 py-2 sm:px-8 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 transition-all duration-300 ${
                    selectedYear === year 
                      ? 'bg-navy text-white shadow-md' 
                      : 'text-gray-500 hover:text-navy hover:bg-gray-200/50'
                  }`}
                >
                  {year} Results
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Display Datasets for the Selected Year */}
        {datasets.map((dataset, idx) => (
          <div key={dataset.id} className={idx > 0 ? "mt-16 md:mt-24" : ""}>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-4 md:mb-8">
              <h3 className="text-xl md:text-2xl font-heading font-bold text-navy-dark">{dataset.examBoard} - {dataset.class}</h3>
              <div className="hidden sm:block h-px bg-gray-200 flex-1"></div>
              <span className="text-xs md:text-sm font-semibold text-gold-dark bg-gold/10 px-3 md:px-4 py-1 rounded-full">{dataset.description}</span>
            </div>

            {dataset.topPositions && dataset.topPositions.length > 0 ? (
              <motion.div 
                key={dataset.id + selectedYear} // Force re-animation on tab change
                className="grid grid-cols-2 lg:grid-cols-3 gap-x-3 gap-y-6 sm:gap-x-5 md:gap-8 pt-4 md:pt-6"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
              >
                {dataset.topPositions.map((pos) => (
                  <ResultCard 
                    key={`${dataset.id}-${pos.position}-${pos.rollNo}`} 
                    position={pos.position} 
                    rollNo={pos.rollNo} 
                    marks={pos.marks} 
                    variants={itemVariants}
                  />
                ))}
              </motion.div>
            ) : (
              <div className="bg-offwhite rounded-2xl py-10 md:py-16 px-4 text-center border border-dashed border-gray-300">
                <Star size={48} className="text-gray-300 mx-auto mb-4" />
                <h4 className="text-xl font-heading font-bold text-gray-500 mb-2">Results Upcoming</h4>
                <p className="text-gray-500">
                  The results for this category will be published here {dataset.year === "2025" ? "when updated" : "once announced"}.
                </p>
              </div>
            )}
          </div>
        ))}

        {/* Stat Strip Below Grid */}
        <div className="mt-14 md:mt-24 bg-navy rounded-2xl md:rounded-3xl p-5 sm:p-8 lg:p-12 shadow-2xl relative overflow-hidden">
          {/* Decorative background vectors */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3"></div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-6 md:gap-8 relative z-10">
            {[
              { icon: <CheckCircle className="text-gold w-6 h-6 md:w-8 md:h-8" />, label: "100% Result" },
              { icon: <GraduationCap className="text-gold w-6 h-6 md:w-8 md:h-8" />, label: "All Students Passed with Excellence" },
              { icon: <Trophy className="text-gold w-6 h-6 md:w-8 md:h-8" />, label: "Higher Achievement, Better Future" },
              { icon: <Users className="text-gold w-6 h-6 md:w-8 md:h-8" />, label: "Dedicated Teachers" }
            ].map((stat, i) => (
              <div key={i} className="flex flex-col items-center text-center group">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-white/10 rounded-xl md:rounded-2xl flex items-center justify-center mb-3 md:mb-4 group-hover:bg-gold/20 group-hover:scale-110 transition-all duration-300">
                  {stat.icon}
                </div>
                <h5 className="text-white font-medium text-xs sm:text-sm lg:text-base leading-snug">{stat.label}</h5>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Results;
