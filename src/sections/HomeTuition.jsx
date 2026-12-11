import React from 'react';
import { m as motion } from 'framer-motion';
import { CheckCircle2, MessageCircle } from 'lucide-react';

const HomeTuition = () => {
  const bulletPoints = [
    "Qualified & Experienced Tutors",
    "Individual Attention & Regular Assessment",
    "Improve Concepts, Build Confidence, Achieve Success"
  ];

  const prefilledMessage = encodeURIComponent("Hi, I'm interested in Home Tuition services at Intelligence Educational Academy.");
  const whatsappUrl = `https://wa.me/923365322960?text=${prefilledMessage}`; 

  return (
    <section id="tuition" className="py-14 md:py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-center">
          
          {/* Left Side: Content */}
          <motion.div 
            className="w-full lg:w-1/2"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <span className="text-gold-dark font-bold tracking-widest text-xs md:text-sm uppercase mb-2 md:mb-3 block">
              PERSONALIZED LEARNING
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-navy-dark mb-4 md:mb-6 leading-tight">
              Home Tuition Service
            </h2>
            <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-6 md:mb-8">
              We bring quality education directly to your doorstep. Our home tuition service ensures your child gets the focused, one-on-one attention they need to excel in their studies.
            </p>
            
            <ul className="space-y-3 md:space-y-4 mb-6 md:mb-8">
              {bulletPoints.map((point, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircle2 className="text-gold mt-1 mr-3 flex-shrink-0" size={20} />
                  <span className="text-navy-dark font-medium">{point}</span>
                </li>
              ))}
            </ul>

            <div className="bg-offwhite border border-gray-200 rounded-xl p-4 md:p-5 mb-6 md:mb-8">
              <h3 className="font-heading font-bold text-navy mb-2">Grades Covered:</h3>
              <p className="text-gray-600 font-medium text-sm md:text-base">Grade 1–8th <span aria-hidden="true" className="inline-block align-middle w-1.5 h-1.5 rounded-full bg-gold/60 mx-2 md:mx-3"></span> Pre-9th / 9th / 10th</p>
            </div>

            <a 
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex sm:inline-flex w-full sm:w-auto justify-center items-center gap-2 bg-[#15803d] hover:bg-[#166534] text-white font-bold py-3.5 sm:py-3 px-8 rounded-full shadow-lg transition-transform hover:-translate-y-1"
            >
              <MessageCircle size={20} />
              Message on WhatsApp
            </a>
          </motion.div>

          {/* Right Side: Image */}
          <motion.div 
            className="w-full lg:w-1/2 relative"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[16/10] sm:aspect-[4/3] group">
              <img 
                src="https://images.unsplash.com/photo-1532012197267-da84d127e765?q=70&w=1000&auto=format&fit=crop"
                srcSet="https://images.unsplash.com/photo-1532012197267-da84d127e765?q=70&w=480&auto=format&fit=crop 480w, https://images.unsplash.com/photo-1532012197267-da84d127e765?q=70&w=760&auto=format&fit=crop 760w, https://images.unsplash.com/photo-1532012197267-da84d127e765?q=70&w=1000&auto=format&fit=crop 1000w"
                sizes="(min-width: 1024px) 50vw, 100vw" 
                alt="Stack of books with a graduation cap"
                title="Home tuition for FSc, ICS and FA students"
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-navy/20 group-hover:bg-navy/10 transition-colors duration-500"></div>
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gold/20 rounded-full blur-2xl -z-10"></div>
            <div className="absolute -top-6 -right-6 w-40 h-40 bg-navy/10 rounded-full blur-2xl -z-10"></div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default HomeTuition;
