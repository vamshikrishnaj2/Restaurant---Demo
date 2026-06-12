/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import WhyChooseUs from './components/WhyChooseUs';
import MenuSection from './components/MenuSection';
import SpecialOffers from './components/SpecialOffers';
import OnlineOrdering from './components/OnlineOrdering';
import ReservationForm from './components/ReservationForm';
import CustomerClub from './components/CustomerClub';
import GallerySection from './components/GallerySection';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  const [isDark, setIsDark] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Sync Dark/Light theme mode class with HTML document elements
  useEffect(() => {
    const savedTheme = localStorage.getItem('flavor_haven_theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDark(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      setIsDark(false);
      document.documentElement.classList.remove('dark');
      localStorage.setItem('flavor_haven_theme', 'light');
    } else {
      setIsDark(true);
      document.documentElement.classList.add('dark');
      localStorage.setItem('flavor_haven_theme', 'dark');
    }
  };

  // Scroll Spy Observer to track current intersection region
  useEffect(() => {
    const sections = [
      'home',
      'about',
      'why-choose-us',
      'menu',
      'offers',
      'gallery',
      'reviews',
      'club',
      'contact'
    ];

    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -65% 0px', // Trigger when section occupies the sweet mid-region
      threshold: 0
    };

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);

    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => {
      sections.forEach((id) => {
        const element = document.getElementById(id);
        if (element) observer.unobserve(element);
      });
    };
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-800 dark:bg-[#0c0a09] dark:text-stone-100 transition-colors duration-300">
      
      {/* SECTION 1: PREMIUM NAVBAR */}
      <Navbar isDark={isDark} onToggleTheme={toggleTheme} activeSection={activeSection} />

      {/* SECTION 2: HERO SECTION */}
      <Hero />

      {/* SECTION 3: ABOUT RESTAURANT */}
      <About />

      {/* SECTION 4: WHY CHOOSE US */}
      <WhyChooseUs />

      {/* SECTION 5: ADVANCED MENU SYSTEM */}
      <MenuSection />

      {/* SECTION 6: SPECIAL OFFERS */}
      <SpecialOffers />

      {/* SECTION 7: ONLINE ORDERING (Zomato, Swiggy, WhatsApp) */}
      <OnlineOrdering />

      {/* SECTION 8: TABLE RESERVATION SYSTEM */}
      <ReservationForm />

      {/* SECTION 9 & 10: CUSTOMER CLUB & LOYALTY STAMPS PROGRAM COCKPIT */}
      <CustomerClub />

      {/* SECTION 11: MASONRY GALLERY */}
      <GallerySection />

      {/* SECTION 12: TESTIMONIALS AUTO SLIDER */}
      <Testimonials />

      {/* SECTION 13: FAQ ACCORDION */}
      <FAQ />

      {/* SECTION 14: CONTACT FORM & GOOGLE MAPS */}
      <ContactSection />

      {/* SECTION 15 & FLOATING FEATURES: FOOTER, FLOATING WHATSAPP, FLOATING CALL & GO-UP TRIGGERS */}
      <Footer />

    </div>
  );
}
