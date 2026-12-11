import React, { useState } from 'react';
import { m as motion } from 'framer-motion';
import { Phone, MapPin, MessageCircle, Send } from 'lucide-react';
import { siteInfo } from '../data/siteInfo';
import { mapUrl } from '../data/location';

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

const Contact = () => {
  const [formStatus, setFormStatus] = useState(null);
  const [errorText, setErrorText] = useState('');

  // The server (api/contact.js) emails the message to the academy.
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formStatus === 'submitting') return;
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setFormStatus('submitting');
    let ok = false;
    let error = '';
    try {
      const r = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-IEA-Admin': '1' },
        body: JSON.stringify({ name: data.name, contact: data.contact, message: data.message, website: data.website }),
      });
      const j = await r.json().catch(() => null);
      ok = r.ok && j?.ok;
      error = j?.error || '';
    } catch {
      error = 'No internet connection. Please try again.';
    }
    if (ok) {
      form.reset();
      setFormStatus('success');
      setTimeout(() => setFormStatus((s) => (s === 'success' ? null : s)), 6000);
    } else {
      setErrorText(error || 'Failed to send. Please try again later.');
      setFormStatus('error');
      setTimeout(() => setFormStatus((s) => (s === 'error' ? null : s)), 8000);
    }
  };

  return (
    <section id="contact" className="py-14 md:py-20 lg:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-8 md:mb-16">
          <span className="text-gold-dark font-bold tracking-widest text-xs md:text-sm uppercase mb-2 md:mb-3 block">GET IN TOUCH</span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-navy-dark">
            Contact Us
          </h2>
          <div className="w-16 md:w-24 h-1 bg-gold mx-auto mt-4 md:mt-6 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          
          {/* Left Column: Info & Form */}
          <div>
            <div className="mb-8 md:mb-10">
              <h3 className="text-xl md:text-2xl font-heading font-bold text-navy-dark mb-3 md:mb-6">Reach Out Today</h3>
              <p className="text-gray-600 text-sm md:text-base mb-6 md:mb-8 leading-relaxed">
                Have questions about our classes, admissions, or home tuition services? We are here to help. Reach out to us via phone, WhatsApp, or drop us a message below.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 lg:gap-6">
                <a href={`tel:${siteInfo.phone.replace(/[^0-9+]/g, '')}`} className="flex items-center gap-3 md:gap-4 group min-w-0 p-3 lg:p-0 rounded-xl border border-gray-100 lg:border-0 bg-offwhite/60 lg:bg-transparent">
                  <div className="w-12 h-12 bg-navy/5 text-navy rounded-full flex items-center justify-center shrink-0 group-hover:bg-navy group-hover:text-gold transition-colors">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-xs md:text-sm text-gray-500 font-medium">Call Us Directly</p>
                    <p className="text-base md:text-lg font-bold text-navy-dark break-words group-hover:text-navy transition-colors">{siteInfo.phone}</p>
                  </div>
                </a>

                <a href={siteInfo.socialLinks.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 md:gap-4 group min-w-0 p-3 lg:p-0 rounded-xl border border-gray-100 lg:border-0 bg-offwhite/60 lg:bg-transparent">
                  <div className="w-12 h-12 bg-[#25D366]/10 text-[#25D366] rounded-full flex items-center justify-center shrink-0 group-hover:bg-[#25D366] group-hover:text-white transition-colors">
                    <MessageCircle size={20} />
                  </div>
                  <div>
                    <p className="text-xs md:text-sm text-gray-500 font-medium">Chat on WhatsApp</p>
                    <p className="text-base md:text-lg font-bold text-navy-dark break-words group-hover:text-[#25D366] transition-colors">{siteInfo.phone}</p>
                  </div>
                </a>

                <div className="flex items-center gap-3 md:gap-4 min-w-0 p-3 lg:p-0 rounded-xl border border-gray-100 lg:border-0 bg-offwhite/60 lg:bg-transparent">
                  <div className="w-12 h-12 bg-navy/5 text-navy rounded-full flex items-center justify-center shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-xs md:text-sm text-gray-500 font-medium">Visit Our Campus</p>
                    <p className="text-base md:text-lg font-bold text-navy-dark break-words">{siteInfo.address}</p>
                  </div>
                </div>

                <a href={siteInfo.socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 md:gap-4 group min-w-0 p-3 lg:p-0 rounded-xl border border-gray-100 lg:border-0 bg-offwhite/60 lg:bg-transparent">
                  <div className="w-12 h-12 bg-[#1877F2]/10 text-[#1877F2] rounded-full flex items-center justify-center shrink-0 group-hover:bg-[#1877F2] group-hover:text-white transition-colors">
                    <Facebook size={20} />
                  </div>
                  <div>
                    <p className="text-xs md:text-sm text-gray-500 font-medium">Follow on Facebook</p>
                    <p className="text-base md:text-lg font-bold text-navy-dark break-words group-hover:text-[#1877F2] transition-colors">Intelligence Educational Academy</p>
                  </div>
                </a>

                <a href={siteInfo.socialLinks.tiktok} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 md:gap-4 group min-w-0 p-3 lg:p-0 rounded-xl border border-gray-100 lg:border-0 bg-offwhite/60 lg:bg-transparent">
                  <div className="w-12 h-12 bg-black/10 text-black rounded-full flex items-center justify-center shrink-0 group-hover:bg-black group-hover:text-white transition-colors">
                    <TikTok size={20} />
                  </div>
                  <div>
                    <p className="text-xs md:text-sm text-gray-500 font-medium">Follow on TikTok</p>
                    <p className="text-base md:text-lg font-bold text-navy-dark break-words group-hover:text-black transition-colors">@adeel_shah1d</p>
                  </div>
                </a>
              </div>
            </div>

            {/* Form */}
            <div className="bg-offwhite p-5 md:p-8 rounded-2xl md:rounded-3xl border border-gray-200 shadow-sm relative overflow-hidden">
              <h3 className="text-lg md:text-xl font-heading font-bold text-navy-dark mb-4 md:mb-6">Send a Message</h3>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Bot trap: hidden from people and screen readers; bots fill it in. */}
                <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, overflow: 'hidden' }}>
                  <label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
                </div>
                <div>
                  <input type="text" name="name" aria-label="Your name" required maxLength={100} autoComplete="name" placeholder="Your Name" className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 text-base focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors" />
                </div>
                <div>
                  <input type="text" name="contact" aria-label="Email or phone number" required maxLength={150} autoComplete="email" placeholder="Email or Phone Number" className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 text-base focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors" />
                </div>
                <div>
                  <textarea name="message" aria-label="Your message" required maxLength={3000} rows="4" placeholder="How can we help you?" className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 text-base focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors resize-none"></textarea>
                </div>
                <button type="submit" disabled={formStatus === 'submitting'} className="w-full bg-navy hover:bg-navy-light text-white font-bold py-3.5 px-6 rounded-xl transition-colors flex items-center justify-center gap-2 disabled:opacity-70">
                  {formStatus === 'submitting' ? 'Sending...' : (
                    <>
                      Send Message <Send size={18} />
                    </>
                  )}
                </button>
              </form>

              {/* Toast Messages */}
              {formStatus === 'success' && (
                <motion.div role="status" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="absolute bottom-6 left-6 right-6 bg-[#15803d] text-white text-center py-3 px-4 rounded-xl font-bold shadow-lg">
                  Message sent! We will get back to you soon.
                </motion.div>
              )}
              {formStatus === 'error' && (
                <motion.div role="alert" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="absolute bottom-6 left-6 right-6 bg-red-600 text-white text-center py-3 px-4 rounded-xl font-bold shadow-lg">
                  {errorText}
                </motion.div>
              )}
            </div>
          </div>

          {/* Right Column: Location Card */}
          <div className="h-[380px] sm:h-[450px] lg:h-auto rounded-2xl md:rounded-3xl overflow-hidden shadow-xl border-4 md:border-[6px] border-offwhite bg-offwhite flex flex-col">
            {/* Static Map Image via OpenStreetMap tiles */}
            <div className="flex-1 relative bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center overflow-hidden">
              {/* Map Background Pattern */}
              <div className="absolute inset-0 opacity-10" style={{
                backgroundImage: `repeating-linear-gradient(0deg, #1a3a5c 0px, transparent 1px, transparent 40px),
                                  repeating-linear-gradient(90deg, #1a3a5c 0px, transparent 1px, transparent 40px)`,
              }}></div>

              {/* Roads pattern */}
              <div className="absolute inset-0 opacity-5">
                <div className="absolute top-1/3 left-0 right-0 h-6 bg-gray-500"></div>
                <div className="absolute top-2/3 left-0 right-0 h-4 bg-gray-500"></div>
                <div className="absolute left-1/3 top-0 bottom-0 w-5 bg-gray-500"></div>
                <div className="absolute left-2/3 top-0 bottom-0 w-3 bg-gray-500"></div>
              </div>

              {/* Pin + Info */}
              <div className="relative z-10 flex flex-col items-center gap-3">
                <div className="relative">
                  <div className="w-16 h-16 rounded-full bg-navy flex items-center justify-center shadow-2xl">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-gold" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                    </svg>
                  </div>
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3 h-3 bg-navy rotate-45 shadow-md"></div>
                </div>
                <div className="bg-white rounded-2xl px-5 py-3 shadow-xl text-center mt-2">
                  <p className="font-heading font-bold text-navy-dark text-sm">Intelligence Educational Academy</p>
                  <p className="text-xs text-gray-500 mt-1">Rawalpindi, Pakistan</p>
                </div>
              </div>
            </div>

            {/* Bottom Action */}
            <div className="p-4 md:p-5 bg-white border-t border-gray-100 flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-navy/5 flex items-center justify-center flex-shrink-0">
                  <MapPin size={18} className="text-navy" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-gray-500 font-medium">Our Location</p>
                  <p className="text-sm font-bold text-navy-dark">{siteInfo.address}</p>
                </div>
              </div>
              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-navy hover:bg-navy-light text-white font-bold py-3 px-4 rounded-xl transition-colors text-sm"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
                Open in Google Maps
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
