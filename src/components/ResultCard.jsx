import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Medal, Award } from 'lucide-react';

const ResultCard = ({ position, rollNo, marks, variants }) => {
  let badgeColor = "";
  let icon = null;

  switch (position) {
    case 1:
      badgeColor = "from-yellow-300 via-yellow-500 to-yellow-600 border-yellow-400 text-yellow-900";
      icon = <Trophy size={28} className="text-yellow-100" />;
      break;
    case 2:
      badgeColor = "from-gray-300 via-gray-400 to-gray-500 border-gray-300 text-gray-900";
      icon = <Medal size={28} className="text-gray-100" />;
      break;
    case 3:
      badgeColor = "from-amber-600 via-amber-700 to-amber-800 border-amber-600 text-amber-50";
      icon = <Award size={28} className="text-amber-100" />;
      break;
    default:
      badgeColor = "from-navy-light via-navy to-navy-dark border-navy-light text-white";
      icon = <Award size={24} className="text-blue-200" />;
      break;
  }

  // Determine standard postfix (1st, 2nd, 3rd, 4th...)
  const suffix = ["st", "nd", "rd"][((position + 90) % 100 - 10) % 10 - 1] || "th";

  return (
    <motion.div 
      variants={variants}
      className="relative bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 flex flex-col items-center group overflow-hidden mt-8"
    >
      {/* Decorative Ribbon/Badge sticking out top */}
      <div className={`absolute -top-10 left-1/2 -translate-x-1/2 w-20 h-20 rounded-full bg-gradient-to-b ${badgeColor} shadow-md border-4 border-white flex items-center justify-center z-10 group-hover:scale-110 transition-transform duration-300`}>
        {icon}
      </div>

      <div className="pt-10">
        <h4 className={`text-2xl font-heading font-black mb-1 bg-clip-text text-transparent bg-gradient-to-r ${badgeColor}`}>
          {position}<sup>{suffix}</sup> Position
        </h4>
        <div className="w-12 h-1 bg-gray-200 mx-auto my-3 rounded-full"></div>
        <p className="text-gray-500 text-sm font-medium mb-1 uppercase tracking-wider">Roll Number</p>
        <p className="text-navy-dark text-xl font-bold font-mono tracking-widest mb-4">{rollNo}</p>
        
        <div className="bg-offwhite rounded-xl py-3 px-6 inline-block border border-gray-100 group-hover:border-gold/30 transition-colors">
          <p className="text-gray-500 text-xs font-semibold uppercase tracking-widest mb-1">Marks Obtained</p>
          <p className="text-gold font-bold text-3xl font-heading">{marks}</p>
        </div>
      </div>
    </motion.div>
  );
};

export default ResultCard;
