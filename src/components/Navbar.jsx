import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { siteInfo } from '../data/siteInfo';
import logo from '../assets/LOGO.jpeg';
import { Menu, X, Home, Info, Award, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

const navLinks = [
  { name: 'Home', to: '/#home' },
  { name: 'About', to: '/#academics' },
  { name: 'Results', to: '/#results' },
  { name: 'Events', to: '/#events' },
  { name: 'Tuition', to: '/#tuition' },
  { name: 'Contact', to: '/#contact' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav 
        className={`fixed top-0 w-full z-40 transition-all duration-300 ${
          isScrolled 
            ? 'bg-navy-dark/95 backdrop-blur-md shadow-lg py-2' 
            : 'bg-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo & Name */}
            <div className="flex items-center gap-3">
              <img 
                src={logo} 
                alt="IEA Logo" 
                className={`rounded-full border-2 border-gold transition-all duration-300 ${
                  isScrolled ? 'h-10 w-10' : 'h-14 w-14'
                }`} 
              />
              <div className={`transition-all duration-300 ${isScrolled ? 'hidden md:block' : 'block'}`}>
                <h1 className="text-lg md:text-xl font-heading font-bold text-gold tracking-wide">IEA</h1>
              </div>
            </div>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center space-x-6 xl:space-x-8">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  to={link.to}
                  className="text-offwhite hover:text-gold transition-colors font-medium text-sm relative group"
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gold transition-all group-hover:w-full"></span>
                </Link>
              ))}
            </div>

            {/* CTA */}
            <div className="hidden lg:block">
              <Link 
                to="/#contact" 
                className="bg-gold hover:bg-gold-light text-navy-dark font-semibold py-2.5 px-6 rounded-full shadow-md transition-transform hover:-translate-y-0.5 inline-block"
              >
                Enroll Now
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden">
              <button 
                onClick={() => setIsMobileMenuOpen(true)}
                className="text-offwhite hover:text-gold transition-colors p-2"
                aria-label="Open Menu"
              >
                <Menu size={28} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Nav Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-navy-dark/80 backdrop-blur-sm z-50 lg:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-[85%] max-w-sm bg-navy border-l border-white/10 z-50 lg:hidden shadow-2xl flex flex-col"
            >
              <div className="p-4 flex justify-end">
                <button 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-white hover:text-gold p-3 bg-white/5 rounded-full transition-colors"
                  aria-label="Close Menu"
                >
                  <X size={24} />
                </button>
              </div>
              <div className="px-6 py-4 flex-1 flex flex-col gap-2">
                <div className="flex items-center gap-3 mb-8 pb-6 border-b border-white/10">
                  <img src={logo} alt="IEA" className="h-12 w-12 rounded-full border border-gold" />
                  <span className="text-gold font-heading font-bold text-lg">IEA Rawalpindi</span>
                </div>
                {navLinks.map((link) => (
                  <Link 
                    key={link.name} 
                    to={link.to}
                    className="block text-lg text-offwhite hover:text-gold font-medium pb-4 mb-2 border-b border-white/5"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                ))}
                <Link 
                  to="/#contact" 
                  className="block text-center mt-6 bg-gold hover:bg-gold-light text-navy-dark font-bold py-4 px-4 rounded-xl shadow-md"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Enroll Now
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
      {/* Sticky Bottom Nav for Mobile */}
      <div className="fixed bottom-0 left-0 right-0 bg-navy/95 backdrop-blur-lg border-t border-white/10 z-40 flex justify-around items-center py-2 lg:hidden shadow-[0_-4px_20px_rgba(0,0,0,0.15)] pb-safe">
        <Link to="/#home" className="flex flex-col items-center text-offwhite/80 hover:text-gold transition-colors p-2">
          <Home size={22} />
          <span className="text-[10px] font-medium mt-1">Home</span>
        </Link>
        <Link to="/#about" className="flex flex-col items-center text-offwhite/80 hover:text-gold transition-colors p-2">
          <Info size={22} />
          <span className="text-[10px] font-medium mt-1">About</span>
        </Link>
        <Link to="/#results" className="flex flex-col items-center text-offwhite/80 hover:text-gold transition-colors p-2">
          <Award size={22} />
          <span className="text-[10px] font-medium mt-1">Results</span>
        </Link>
        <Link to="/#contact" className="flex flex-col items-center text-offwhite/80 hover:text-gold transition-colors p-2">
          <Phone size={22} />
          <span className="text-[10px] font-medium mt-1">Contact</span>
        </Link>
      </div>
    </>
  );
};

export default Navbar;
