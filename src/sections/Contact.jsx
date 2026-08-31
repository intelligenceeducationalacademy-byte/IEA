import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, MapPin, MessageCircle, Send } from 'lucide-react';
import { siteInfo } from '../data/siteInfo';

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

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus('submitting');
    
    const formData = new FormData(e.target);
    const name = formData.get('name');
    const contactInfo = formData.get('contact');
    const message = formData.get('message');

    // Format the message
    const text = `*New Message from Website*
*Name:* ${name}
*Contact:* ${contactInfo}
*Message:* ${message}`;

    // Append text to the existing WhatsApp link
    let whatsappUrl = siteInfo.socialLinks.whatsapp;
    if (whatsappUrl.includes('?')) {
      whatsappUrl += `&text=${encodeURIComponent(text)}`;
    } else {
      whatsappUrl += `?text=${encodeURIComponent(text)}`;
    }

    // Open WhatsApp in a new tab
    window.open(whatsappUrl, '_blank');
    
    // Show success message and reset form
    setFormStatus('success');
    e.target.reset();

    setTimeout(() => setFormStatus(null), 5000); // clear toast after 5s
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-gold font-bold tracking-widest text-sm uppercase mb-3 block">GET IN TOUCH</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-navy-dark">
            Contact Us
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto mt-6 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          
          {/* Left Column: Info & Form */}
          <div>
            <div className="mb-10">
              <h3 className="text-2xl font-heading font-bold text-navy-dark mb-6">Reach Out Today</h3>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Have questions about our classes, admissions, or home tuition services? We are here to help. Reach out to us via phone, WhatsApp, or drop us a message below.
              </p>

              <div className="space-y-6">
                <a href={`tel:${siteInfo.phone.replace(/[^0-9+]/g, '')}`} className="flex items-center gap-4 group">
                  <div className="w-12 h-12 bg-navy/5 text-navy rounded-full flex items-center justify-center group-hover:bg-navy group-hover:text-gold transition-colors">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-medium">Call Us Directly</p>
                    <p className="text-lg font-bold text-navy-dark group-hover:text-navy transition-colors">{siteInfo.phone}</p>
                  </div>
                </a>

                <a href={siteInfo.socialLinks.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                  <div className="w-12 h-12 bg-[#25D366]/10 text-[#25D366] rounded-full flex items-center justify-center group-hover:bg-[#25D366] group-hover:text-white transition-colors">
                    <MessageCircle size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-medium">Chat on WhatsApp</p>
                    <p className="text-lg font-bold text-navy-dark group-hover:text-[#25D366] transition-colors">{siteInfo.phone}</p>
                  </div>
                </a>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-navy/5 text-navy rounded-full flex items-center justify-center">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-medium">Visit Our Campus</p>
                    <p className="text-lg font-bold text-navy-dark">{siteInfo.address}</p>
                  </div>
                </div>

                <a href={siteInfo.socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                  <div className="w-12 h-12 bg-[#1877F2]/10 text-[#1877F2] rounded-full flex items-center justify-center group-hover:bg-[#1877F2] group-hover:text-white transition-colors">
                    <Facebook size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-medium">Follow on Facebook</p>
                    <p className="text-lg font-bold text-navy-dark group-hover:text-[#1877F2] transition-colors">Intelligence Educational Academy</p>
                  </div>
                </a>

                <a href={siteInfo.socialLinks.tiktok} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                  <div className="w-12 h-12 bg-black/10 text-black rounded-full flex items-center justify-center group-hover:bg-black group-hover:text-white transition-colors">
                    <TikTok size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-medium">Follow on TikTok</p>
                    <p className="text-lg font-bold text-navy-dark group-hover:text-black transition-colors">@adeel_shah1d</p>
                  </div>
                </a>
              </div>
            </div>

            {/* Form */}
            <div className="bg-offwhite p-6 md:p-8 rounded-3xl border border-gray-200 shadow-sm relative overflow-hidden">
              <h3 className="text-xl font-heading font-bold text-navy-dark mb-6">Send a Message</h3>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <input type="text" name="name" required placeholder="Your Name" className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors" />
                </div>
                <div>
                  <input type="text" name="contact" required placeholder="Email or Phone Number" className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors" />
                </div>
                <div>
                  <textarea name="message" required rows="4" placeholder="How can we help you?" className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors resize-none"></textarea>
                </div>
                <button type="submit" disabled={formStatus === 'submitting'} className="w-full bg-navy hover:bg-navy-light text-white font-bold py-3 px-6 rounded-xl transition-colors flex items-center justify-center gap-2 disabled:opacity-70">
                  {formStatus === 'submitting' ? 'Sending...' : (
                    <>
                      Send Message <Send size={18} />
                    </>
                  )}
                </button>
              </form>

              {/* Toast Messages */}
              {formStatus === 'success' && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="absolute bottom-6 left-6 right-6 bg-[#25D366] text-white text-center py-3 rounded-xl font-bold shadow-lg">
                  Message sent successfully!
                </motion.div>
              )}
              {formStatus === 'error' && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="absolute bottom-6 left-6 right-6 bg-red-500 text-white text-center py-3 rounded-xl font-bold shadow-lg">
                  Failed to send. Please try again later.
                </motion.div>
              )}
            </div>
          </div>

          {/* Right Column: Google Map Iframe */}
          <div className="h-[500px] lg:h-auto rounded-3xl overflow-hidden shadow-xl border-[6px] border-offwhite bg-offwhite">
            <iframe 
              src="https://maps.google.com/maps?q=33.595652,73.012588&z=16&output=embed" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Map Rawalpindi Placeholder"
            ></iframe>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
