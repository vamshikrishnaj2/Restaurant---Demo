/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { ArrowUp, Phone, Mail, MapPin, Sparkles, MessageCircle, Utensils } from 'lucide-react';
import { RESTAURANT_INFO } from '../data';

export default function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer id="footer" className="relative bg-[#0c0a09] text-stone-300 pt-20 pb-8 border-t border-stone-900 transition-colors">
      
      {/* Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-16 border-b border-stone-850">
          
          {/* Logo Brand / Manifesto Column */}
          <div className="lg:col-span-4 space-y-6">
            <a href="#home" className="flex items-center space-x-2' group inline-flex" id="footer-logo">
              <div className="p-1.5 bg-amber-500 rounded-lg text-white">
                <Utensils className="w-5 h-5 sm:w-6 h-6" />
              </div>
              <span className="font-serif font-bold text-xl sm:text-2xl text-stone-50 ml-2 tracking-tight">
                {RESTAURANT_INFO.name}
              </span>
            </a>

            <p className="text-xs sm:text-sm text-stone-450 leading-relaxed font-sans max-w-sm">
              Savor the authentic legacy of rich Hyderabadi masalas harmonized with global recipes. Built with certified clinical sanitation, pristine open kitchens, and a gorgeous premium vibe.
            </p>

            {/* Social media connections */}
            <div className="flex items-center space-x-3.5 pt-2" id="footer-social-bar">
              {['Facebook', 'Instagram', 'Twitter', 'YouTube'].map((social) => (
                <a
                  key={social}
                  id={`social-${social.toLowerCase()}`}
                  href="#"
                  className="w-10 h-10 rounded-full bg-stone-900 hover:bg-amber-500 text-stone-400 hover:text-stone-950 flex items-center justify-center border border-stone-800 transition-all duration-300"
                  aria-label={`Follow Flavor Haven on ${social}`}
                >
                  <span className="text-xs font-mono font-bold">{social[0]}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-serif text-sm font-bold text-stone-50 uppercase tracking-widest">
              Direct Links
            </h4>
            <div className="flex flex-col space-y-2.5 text-xs sm:text-sm" id="footer-nav-links">
              {[
                { label: 'Home Page', href: '#home' },
                { label: 'Our Story', href: '#about' },
                { label: 'Tasty Menu', href: '#menu' },
                { label: 'Special Offers', href: '#offers' },
                { label: 'Loyalty Club', href: '#club' },
                { label: 'Book Table', href: '#reservation' },
                { label: 'Diner Reviews', href: '#reviews' },
                { label: 'Contact Us', href: '#contact' },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="hover:text-amber-400 hover:underline transition-colors block text-stone-400 font-sans"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Opening Times Column */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif text-sm font-bold text-stone-50 uppercase tracking-widest">
              Serving Hours
            </h4>
            <div className="space-y-3 font-sans text-xs sm:text-sm text-stone-400" id="footer-hours">
              {RESTAURANT_INFO.hours.map((item, idx) => (
                <div key={idx} className="pb-2 border-b border-stone-800/60 last:border-0">
                  <span className="font-semibold text-stone-300 block">{item.days}</span>
                  <span className="text-stone-500 block text-xs mt-0.5">{item.hours}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Contacts Column */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif text-sm font-bold text-stone-50 uppercase tracking-widest">
              Address Info
            </h4>
            <div className="space-y-3.5 font-sans text-xs sm:text-sm text-stone-450" id="footer-contacts">
              
              <div className="flex items-start space-x-2.5">
                <MapPin className="w-4.5 h-4.5 text-amber-500 shrink-0 mt-0.5" />
                <span className="text-stone-400 leading-normal">{RESTAURANT_INFO.location}</span>
              </div>

              <div className="flex items-center space-x-2.5">
                <Phone className="w-4.5 h-4.5 text-amber-500 shrink-0" />
                <a href={`tel:${RESTAURANT_INFO.phone}`} className="hover:text-amber-400 transition-colors text-stone-400 font-medium">
                  {RESTAURANT_INFO.displayPhone}
                </a>
              </div>

              <div className="flex items-center space-x-2.5">
                <Mail className="w-4.5 h-4.5 text-amber-500 shrink-0" />
                <a href={`mailto:${RESTAURANT_INFO.email}`} className="hover:text-amber-400 transition-colors text-stone-400">
                  {RESTAURANT_INFO.email}
                </a>
              </div>

            </div>
          </div>

        </div>

        {/* Brand Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 font-mono gap-4" id="footer-copyright-row">
          <span>
            © {new Date().getFullYear()} {RESTAURANT_INFO.name}. All Rights Reserv &amp; Protected.
          </span>
          <div className="flex items-center space-x-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Designed Premium for Food Enterprise Packages</span>
          </div>
        </div>
      </div>

      {/* FLOATING ACTION FEATURES */}
      
      {/* Floating Call Direct button */}
      <a
        id="floating-call-btn"
        href={`tel:${RESTAURANT_INFO.phone}`}
        className="fixed bottom-24 right-6 z-40 bg-stone-900 border border-stone-850 hover:border-amber-400 text-amber-400 p-3.5 rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 md:bottom-24"
        aria-label="Call Flavor Haven directly"
      >
        <Phone className="w-5 h-5" />
      </a>

      {/* Floating Hot WhatsApp button */}
      <a
        id="floating-whatsapp-btn"
        href={`https://wa.me/${RESTAURANT_INFO.whatsappPhone}?text=Hi%20Flavor%20Haven,%20I%20would%20like%20to%20place%20a%20delicious%20order%20or%20inquire%20about%20bookings.`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-38 right-6 z-40 bg-[#25D366] text-white p-3.5 rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 hover:bg-[#20ba5a]"
        aria-label="Message Flavor Haven on WhatsApp"
      >
        <MessageCircle className="w-5 h-5 fill-current" />
        <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-rose-500 rounded-full animate-ping" />
      </a>

      {/* Scroll to Top element */}
      {showScrollTop && (
        <button
          id="scroll-to-top-indicator"
          onClick={scrollToTop}
          className="fixed bottom-8 right-6 z-40 bg-amber-500 text-[#0c0a09] hover:bg-amber-600 p-3.5 rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300"
          aria-label="Scroll to top of page"
        >
          <ArrowUp className="w-5 h-5 stroke-[2.5]" />
        </button>
      )}

    </footer>
  );
}
