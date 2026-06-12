/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Phone, MessageCircle, Calendar, ArrowRight, BookOpen } from 'lucide-react';
import { RESTAURANT_INFO } from '../data';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-[#0c0a09] overflow-hidden pt-16"
    >
      {/* Background Image Carousel/Single with Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1920&auto=format&fit=crop"
          alt="Flavor Haven Sizzling Gourmet Plate"
          className="w-full h-full object-cover object-center opacity-40 select-none scale-105 animate-pulse-slow"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0c0a09] via-[#0c0a09]/70 to-[#0c0a09]/50" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0c0a09] via-transparent to-[#0c0a09]/40" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-8 pb-12 sm:pb-20">
        {/* Slogan Badge */}
        <div 
          id="hero-badge"
          className="inline-flex items-center space-x-1 bg-amber-500/10 border border-amber-500/30 text-amber-400 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide uppercase mb-6 sm:mb-8 animate-fade-in-up"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping mr-1" />
          ✨ Hyderabad&apos;s Finest Dining Destination
        </div>

        {/* Brand Title */}
        <h1 
          id="hero-title"
          className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold text-stone-50 tracking-tight leading-tight mb-4 sm:mb-6"
        >
          {RESTAURANT_INFO.name}
        </h1>

        {/* Tagline */}
        <p 
          id="hero-tagline"
          className="max-w-2xl mx-auto text-base sm:text-lg md:text-xl text-stone-300 font-light tracking-wide leading-relaxed mb-10 sm:mb-12 px-2"
        >
          {RESTAURANT_INFO.tagline}. Discover rich culinary traditions of Hyderabad paired harmoniously with modern western recipes.
        </p>

        {/* CTA Button Block */}
        <div 
          id="hero-ctas"
          className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 mb-12"
        >
          <a
            id="hero-cta-order"
            href="#order-online"
            className="w-full sm:w-auto inline-flex items-center justify-center bg-amber-500 hover:bg-amber-600 text-[#0c0a09] font-bold px-8 py-4 rounded-full shadow-lg shadow-amber-500/20 hover:shadow-amber-500/40 transition-all duration-300 active:scale-97 group text-base"
          >
            Order Now
            <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
          </a>

          <a
            id="hero-cta-reserve"
            href="#reservation"
            className="w-full sm:w-auto inline-flex items-center justify-center bg-transparent hover:bg-stone-800/60 text-stone-100 font-semibold border-2 border-stone-500 hover:border-amber-400 px-8 py-4 rounded-full transition-all duration-300 text-base"
          >
            <Calendar className="w-5 h-5 mr-2 text-amber-400" />
            Reserve Table
          </a>

          <a
            id="hero-cta-menu"
            href="#menu"
            className="w-full sm:w-auto inline-flex items-center justify-center text-stone-300 hover:text-amber-400 font-medium px-4 py-3 border-b-2 border-transparent hover:border-amber-400 transition-all duration-200 text-base"
          >
            <BookOpen className="w-5 h-5 mr-1.5" />
            View Menu
          </a>
        </div>

        {/* Direct WhatsApp / Call buttons */}
        <div 
          id="hero-quick-connect"
          className="flex items-center justify-center flex-wrap gap-4 pt-6 border-t border-stone-800/60 max-w-md mx-auto"
        >
          <a
            id="hero-whatsapp-btn"
            href={`https://wa.me/${RESTAURANT_INFO.whatsappPhone}?text=Hi%20Flavor%20Haven,%20I%20would%20like%20to%20know%20about%20today's%20menu%20and%20table%20bookings.`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 text-sm text-[#25D366] hover:text-[#128C7E] transition-colors bg-[#25D366]/10 px-4 py-2 rounded-full border border-[#25D366]/20"
          >
            <MessageCircle className="w-4 h-4 fill-[#25D366]" />
            <span className="font-medium">WhatsApp Info</span>
          </a>

          <a
            id="hero-call-btn"
            href={`tel:${RESTAURANT_INFO.phone}`}
            className="flex items-center space-x-2 text-sm text-amber-400 hover:text-amber-300 transition-colors bg-amber-400/10 px-4 py-2 rounded-full border border-amber-400/20"
          >
            <Phone className="w-4 h-4" />
            <span className="font-medium">Call: {RESTAURANT_INFO.displayPhone}</span>
          </a>
        </div>
      </div>

      {/* Scroll Down Hint Circle */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <a href="#about" className="p-2 rounded-full bg-stone-900/80 border border-stone-800 text-stone-400 hover:text-amber-400 hover:border-amber-400 transition-colors inline-block" aria-label="Scroll down to About">
          <ArrowRight className="w-4 h-4 rotate-90" />
        </a>
      </div>
    </section>
  );
}
