import React, { useState, useEffect } from 'react';
import { m as motion, AnimatePresence } from 'framer-motion';
import MotionArea from './MotionArea';
import logo from '../assets/LOGO.jpeg';
import { Menu, X, Home, Info, Award, Phone, BookOpen, ChevronRight, Bell } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { openNoticeBoard } from '../lib/noticeBoard';

const navLinks = [
  { name: 'Home', to: '/#home' },
  { name: 'About', to: '/#academics' },
  { name: 'Results', to: '/#results' },
  { name: 'Events', to: '/#events' },
  { name: 'Tuition', to: '/#tuition' },
  { name: 'Contact', to: '/#contact' },
];

const bottomLinks = [
  { name: 'Home', to: '/#home', hash: '#home', icon: Home },
  { name: 'About', to: '/#about', hash: '#about', icon: Info },
  { name: 'Courses', to: '/#academics', hash: '#academics', icon: BookOpen },
  { name: 'Results', to: '/#results', hash: '#results', icon: Award },
  { name: 'Contact', to: '/#contact', hash: '#contact', icon: Phone },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const isHome = pathname === '/';

  // Inner pages have a light background, so the bar must always be solid there
  const isSolid = isScrolled || !isHome;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock page scroll while the drawer is open, and close it with Escape
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && setIsMobileMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isMobileMenuOpen]);

  const activeHash = isHome ? hash || '#home' : '';

  return (
    <MotionArea>
      <nav
        className={`fixed top-0 w-full z-40 transition-all duration-300 ${
          isSolid
            ? 'bg-navy-dark/95 backdrop-blur-md shadow-lg py-2'
            : 'bg-gradient-to-b from-navy-dark/70 to-transparent lg:bg-transparent lg:bg-none py-3 lg:py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo & Name */}
            <Link to="/#home" className="flex items-center gap-2.5 sm:gap-3 min-w-0">
              <img
                src={logo}
                alt="IEA Logo" title="IEA Logo"
                className={`rounded-full border-2 border-gold transition-all duration-300 shrink-0 ${
                  isSolid ? 'h-10 w-10' : 'h-11 w-11 lg:h-14 lg:w-14'
                }`}
              />
              <div className="min-w-0 leading-tight">
                <span className="block text-lg md:text-xl font-heading font-bold text-gold tracking-wide">IEA</span>
                <span className="block lg:hidden text-[11px] text-offwhite/80 font-medium truncate">
                  Intelligence Educational Academy
                </span>
              </div>
            </Link>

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
              <button
                type="button"
                onClick={openNoticeBoard}
                className="text-offwhite hover:text-gold transition-colors font-medium text-sm relative group inline-flex items-center gap-1.5"
              >
                <Bell size={15} aria-hidden="true" />
                Notices
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gold transition-all group-hover:w-full"></span>
              </button>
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
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden shrink-0 text-offwhite hover:text-gold transition-colors w-11 h-11 -mr-1.5 flex items-center justify-center rounded-full active:bg-white/10"
              aria-label="Open menu"
              aria-expanded={isMobileMenuOpen}
            >
              <Menu size={26} />
            </button>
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
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              className="fixed top-0 right-0 h-[100dvh] w-[85%] max-w-sm bg-navy border-l border-white/10 z-50 lg:hidden shadow-2xl flex flex-col"
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
            >
              <div className="flex items-center justify-between px-5 pt-5 pb-4 border-b border-white/10">
                <div className="flex items-center gap-3 min-w-0">
                  <img src={logo} alt="IEA" title="IEA" className="h-11 w-11 rounded-full border border-gold shrink-0" />
                  <div className="min-w-0">
                    <p className="text-gold font-heading font-bold leading-tight">IEA Rawalpindi</p>
                    <p className="text-offwhite/60 text-xs truncate">Educate · Empower · Excel</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-white hover:text-gold w-10 h-10 flex items-center justify-center bg-white/5 rounded-full transition-colors shrink-0"
                  aria-label="Close menu"
                >
                  <X size={22} />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto px-3 py-3">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.to}
                    className="flex items-center justify-between text-base text-offwhite hover:text-gold active:bg-white/5 font-medium px-3 py-3.5 rounded-xl transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                    <ChevronRight size={18} className="text-white/30" />
                  </Link>
                ))}
                <button
                  type="button"
                  className="w-full flex items-center justify-between text-base text-offwhite hover:text-gold active:bg-white/5 font-medium px-3 py-3.5 rounded-xl transition-colors"
                  onClick={() => { setIsMobileMenuOpen(false); openNoticeBoard(); }}
                >
                  <span className="inline-flex items-center gap-2"><Bell size={18} className="text-gold" aria-hidden="true" />Notice Board</span>
                  <ChevronRight size={18} className="text-white/30" />
                </button>
              </nav>

              <div className="p-5 border-t border-white/10 pb-safe">
                <Link
                  to="/#contact"
                  className="block text-center bg-gold hover:bg-gold-light text-navy-dark font-bold py-3.5 px-4 rounded-xl shadow-md mb-3"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Enroll Now
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Sticky Bottom Nav for Mobile */}
      <nav
        aria-label="Quick navigation"
        className="fixed bottom-0 left-0 right-0 bg-navy/95 backdrop-blur-lg border-t border-white/10 z-40 grid grid-cols-5 lg:hidden shadow-[0_-4px_20px_rgba(0,0,0,0.15)] pt-1.5 pb-safe"
      >
        {bottomLinks.map(({ name, to, hash: linkHash, icon: Icon }) => {
          const isActive = activeHash === linkHash;
          return (
            <Link
              key={name}
              to={to}
              className={`flex flex-col items-center justify-center py-1.5 transition-colors ${
                isActive ? 'text-gold' : 'text-offwhite/75 hover:text-gold'
              }`}
            >
              <Icon size={21} strokeWidth={isActive ? 2.4 : 2} />
              <span className="text-[10px] font-medium mt-1">{name}</span>
            </Link>
          );
        })}
      </nav>
    </MotionArea>
  );
};

export default Navbar;
