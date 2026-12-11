import React from 'react';
import { siteInfo } from '../data/siteInfo';
import logo from '../assets/LOGO.jpeg';
import { Phone, MapPin, ChevronRight, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const Facebook = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
  </svg>
);

const TikTok = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path>
  </svg>
);

const Footer = () => {
  return (
    <footer className="bg-navy-dark text-white pt-12 md:pt-16 pb-24 lg:pb-8 border-t-[6px] border-gold">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10 md:gap-12 mb-10 md:mb-12">
          {/* Column 1: Brand */}
          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <img src={logo} alt="IEA Logo" title="IEA Logo" className="h-14 w-14 rounded-full border-2 border-gold bg-white object-cover" />
              <h2 className="text-lg md:text-xl font-heading font-bold text-gold leading-tight tracking-wide">
                Intelligence<br className="hidden lg:block"/> Educational<br/>Academy
              </h2>
            </div>
            <p className="text-offwhite/70 text-sm leading-relaxed mb-6">
              {siteInfo.tagline}. We are dedicated to empowering students with quality education and guiding them towards academic excellence.
            </p>
            <div className="flex gap-4">
              <a href={siteInfo.socialLinks.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#1877F2] hover:text-white transition-all shadow-sm">
                <Facebook size={18} />
              </a>
              <a href={siteInfo.socialLinks.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-black hover:text-white transition-all shadow-sm">
                <TikTok size={18} />
              </a>
              <a href={siteInfo.socialLinks.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#25D366] hover:text-white transition-all shadow-sm">
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-lg font-heading font-bold text-white mb-6 relative inline-block">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-1/2 h-0.5 bg-gold"></span>
            </h3>
            <ul className="space-y-3">
              {[
                { name: 'Home', href: '/#home' },
                { name: 'Academics', href: '/#academics' },
                { name: 'Results', href: '/#results' },
                { name: 'Events', href: '/#events' },
                { name: 'Contact', href: '/#contact' },
              ].map(link => (
                <li key={link.name}>
                  <Link to={link.href} className="text-offwhite/70 hover:text-gold flex items-center gap-2 transition-colors text-sm py-0.5">
                    <ChevronRight size={14} className="text-gold opacity-70" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Academics */}
          <div>
            <h3 className="text-lg font-heading font-bold text-white mb-6 relative inline-block">
              Academics
              <span className="absolute -bottom-2 left-0 w-1/2 h-0.5 bg-gold"></span>
            </h3>
            <ul className="space-y-3">
              {[
                'Grade 1–8th',
                'Pre-9th / 9th / 10th',
                'FSc / ICS / FA',
                'Computer Courses',
                'Home Tuition Service',
              ].map(course => (
                <li key={course} className="text-offwhite/70 text-sm flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold/50 flex-shrink-0"></span>
                  {course}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div className="col-span-2 lg:col-span-1">
            <h3 className="text-lg font-heading font-bold text-white mb-6 relative inline-block">
              Contact Info
              <span className="absolute -bottom-2 left-0 w-1/2 h-0.5 bg-gold"></span>
            </h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-gold flex-shrink-0 mt-0.5" />
                <p className="text-offwhite/70 text-sm">{siteInfo.address}</p>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} className="text-gold flex-shrink-0" />
                <a href={`tel:${siteInfo.phone.replace(/[^0-9+]/g, '')}`} className="text-offwhite/70 hover:text-gold text-sm transition-colors">{siteInfo.phone}</a>
              </div>
            </div>
            
            <Link to="/#contact" className="mt-6 md:mt-8 block text-center bg-gold/10 hover:bg-gold text-gold hover:text-navy-dark border border-gold font-bold py-3 px-6 rounded-lg transition-colors">
              Apply for Admission
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 md:pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-offwhite/50 text-xs sm:text-sm text-center md:text-left" suppressHydrationWarning>
            &copy; {new Date().getFullYear()} {siteInfo.name}. All rights reserved.
          </p>
          <div className="flex gap-4 text-xs sm:text-sm text-offwhite/50">
            <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
            <span aria-hidden="true" className="w-px self-stretch bg-white/20"></span>
            <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
