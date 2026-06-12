/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Utensils, Award } from 'lucide-react';
import { RESTAURANT_INFO } from '../data';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  activeSection: string;
}

export default function Navbar({ isDark, onToggleTheme, activeSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'USPs', href: '#why-choose-us' },
    { name: 'Menu', href: '#menu' },
    { name: 'Offers', href: '#offers' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Club & Loyalty', href: '#club' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <nav
        id="navbar"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b ${
          isScrolled
            ? 'bg-white/95 dark:bg-[#0c0a09]/95 backdrop-blur-md shadow-md py-3 border-slate-200/50 dark:border-stone-800/80'
            : 'bg-transparent py-5 border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#home" className="flex items-center space-x-2' group" id="nav-logo">
              <div className="relative p-1.5 bg-amber-500 rounded-lg text-white transition-transform group-hover:scale-105 duration-200">
                <Utensils className="w-5 h-5 sm:w-6 sm:h-6" />
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-rose-500 rounded-full animate-ping" />
              </div>
              <span className={`font-serif font-bold text-xl sm:text-2xl ml-2 tracking-tight ${
                isScrolled ? 'text-slate-900 dark:text-stone-50' : 'text-stone-50 md:text-stone-50 text-slate-900 dark:text-stone-50'
              }`}>
                {RESTAURANT_INFO.name}
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1" id="nav-desktop-links">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                      isActive
                        ? 'text-amber-600 dark:text-amber-400 font-semibold'
                        : isScrolled
                        ? 'text-slate-600 hover:text-amber-600 dark:text-stone-300 dark:hover:text-amber-400'
                        : 'text-stone-50 hover:text-amber-300 dark:text-stone-300 dark:hover:text-amber-400'
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}
            </div>

            {/* Right CTAs / Theme Switcher */}
            <div className="hidden sm:flex items-center space-x-4" id="nav-ctas">
              {/* Dark/Light mode toggle */}
              <button
                id="theme-toggle-desktop"
                onClick={onToggleTheme}
                className={`p-2 rounded-full transition-all duration-200 hover:bg-slate-100 dark:hover:bg-stone-800 ${
                  isScrolled
                    ? 'text-slate-600 dark:text-stone-300'
                    : 'text-stone-50 hover:text-amber-400 dark:text-stone-300'
                }`}
                aria-label="Toggle theme"
              >
                {isDark ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
              </button>

              <a
                id="nav-order-now-btn"
                href="#order-online"
                className="inline-flex items-center justify-center bg-amber-500 hover:bg-amber-600 text-white font-semibold text-sm px-5 py-2.5 rounded-full transition-transform active:scale-95 duration-200 shadow-md hover:shadow-amber-500/20"
              >
                Order Now
              </a>
            </div>

            {/* Mobile Actions Overlay Trigger */}
            <div className="flex items-center space-x-2 lg:hidden">
              <button
                id="theme-toggle-mobile"
                onClick={onToggleTheme}
                className={`p-1.5 rounded-full ${
                  isScrolled ? 'text-slate-700 dark:text-stone-200' : 'text-stone-50 dark:text-stone-200'
                }`}
                aria-label="Toggle theme"
              >
                {isDark ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
              </button>

              <button
                id="mobile-menu-trigger"
                onClick={() => setIsOpen(!isOpen)}
                className={`p-1.5 rounded-lg transition-colors hover:bg-slate-100 dark:hover:bg-stone-800 focus:outline-none ${
                  isScrolled ? 'text-slate-800 dark:text-stone-100' : 'text-stone-50 dark:text-stone-100'
                }`}
                aria-label="Open primary menu"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Sidebar Backing Overlay */}
        {isOpen && (
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm lg:hidden z-40 transition-opacity"
            onClick={() => setIsOpen(false)}
          />
        )}

        {/* Mobile Navigation Drawer */}
        <div
          id="mobile-drawer"
          className={`fixed top-0 right-0 h-full w-4/5 max-w-sm bg-white dark:bg-[#141210] z-50 shadow-2xl p-6 transform transition-transform duration-300 ease-out lg:hidden ${
            isOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-200 dark:border-stone-800">
            <div className="flex items-center space-x-2">
              <Utensils className="w-5 h-5 text-amber-500" />
              <span className="font-serif font-bold text-lg text-slate-900 dark:text-stone-50">
                {RESTAURANT_INFO.name}
              </span>
            </div>
            <button
              id="mobile-drawer-close"
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 dark:text-stone-400 dark:hover:text-stone-100"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`px-4 py-3 text-base font-semibold rounded-lg transition-colors ${
                    isActive
                      ? 'bg-amber-50/70 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-amber-600 dark:text-stone-200 dark:hover:bg-stone-900'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </div>

          <div className="mt-8 pt-6 border-t border-slate-200 dark:border-stone-800 flex flex-col space-y-4">
            <a
              id="mobile-order-button"
              href="#order-online"
              onClick={() => setIsOpen(false)}
              className="w-full text-center py-3 bg-amber-500 text-white font-semibold rounded-lg hover:bg-amber-600 transition-colors shadow-md"
            >
              Order Now
            </a>
            <a
              id="mobile-reserve-button"
              href="#reservation"
              onClick={() => setIsOpen(false)}
              className="w-full text-center py-3 border border-amber-500 text-amber-500 font-semibold rounded-lg hover:bg-amber-50 dark:hover:bg-stone-900/40 transition-colors"
            >
              Reserve Table
            </a>
          </div>
        </div>
      </nav>
    </>
  );
}
