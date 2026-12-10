import React from 'react';
import { m as motion } from 'framer-motion';
import { Trophy, Medal, Award } from 'lucide-react';

const STYLES = {
  1: { badge: 'from-yellow-300 via-yellow-500 to-yellow-600', title: 'text-yellow-700', Icon: Trophy, iconColor: 'text-yellow-100' },
  2: { badge: 'from-gray-300 via-gray-400 to-gray-500', title: 'text-gray-500', Icon: Medal, iconColor: 'text-gray-100' },
  3: { badge: 'from-amber-600 via-amber-700 to-amber-800', title: 'text-amber-700', Icon: Award, iconColor: 'text-amber-100' },
};
const DEFAULT_STYLE = { badge: 'from-navy-light via-navy to-navy-dark', title: 'text-navy', Icon: Award, iconColor: 'text-blue-200' };

const ResultCard = ({ position, rollNo, marks, variants }) => {
  const { badge, title, Icon, iconColor } = STYLES[position] || DEFAULT_STYLE;

  // Determine standard postfix (1st, 2nd, 3rd, 4th...)
  const suffix = ["st", "nd", "rd"][((position + 90) % 100 - 10) % 10 - 1] || "th";

  return (
    <motion.div
      variants={variants}
      className="relative bg-white rounded-2xl px-3 pb-4 sm:p-6 text-center shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 flex flex-col items-center group mt-8"
    >
      {/* Decorative badge sticking out top */}
      <div className={`absolute -top-7 sm:-top-10 left-1/2 -translate-x-1/2 w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-gradient-to-b ${badge} shadow-md border-[3px] sm:border-4 border-white flex items-center justify-center z-10 group-hover:scale-110 transition-transform duration-300`}>
        <Icon className={`w-6 h-6 sm:w-7 sm:h-7 ${iconColor}`} />
      </div>

      <div className="pt-9 sm:pt-10 w-full">
        <h4 className={`text-lg sm:text-2xl font-heading font-black mb-1 ${title}`}>
          {position}<sup>{suffix}</sup> Position
        </h4>
        <div className="w-10 sm:w-12 h-1 bg-gray-200 mx-auto my-2 sm:my-3 rounded-full"></div>
        <p className="text-gray-500 text-[10px] sm:text-sm font-medium mb-0.5 sm:mb-1 uppercase tracking-wider">Roll Number</p>
        <p className="text-navy-dark text-base sm:text-xl font-bold font-mono tracking-wider sm:tracking-widest mb-3 sm:mb-4">{rollNo}</p>

        <div className="bg-offwhite rounded-xl py-2 sm:py-3 px-3 sm:px-6 block sm:inline-block border border-gray-100 group-hover:border-gold/30 transition-colors">
          <p className="text-gray-500 text-[10px] sm:text-xs font-semibold uppercase tracking-wider sm:tracking-widest mb-0.5 sm:mb-1">Marks Obtained</p>
          <p className="text-gold-dark font-bold text-2xl sm:text-3xl font-heading">{marks}</p>
        </div>
      </div>
    </motion.div>
  );
};

export default ResultCard;
