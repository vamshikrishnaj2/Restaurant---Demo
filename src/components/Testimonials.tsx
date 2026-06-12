/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const timeoutRef = useRef<any>(null);
  const totalSlides = TESTIMONIALS.length;

  const resetTimeout = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  useEffect(() => {
    resetTimeout();
    timeoutRef.current = setTimeout(() => {
      setActiveIndex((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
    }, 4500);

    return () => {
      resetTimeout();
    };
  }, [activeIndex, totalSlides]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
  };

  return (
    <section id="reviews" className="py-20 bg-stone-50 dark:bg-stone-950 transition-colors relative overflow-hidden">
      
      {/* Absolute Decorative elements */}
      <div className="absolute right-10 top-10 text-slate-200/40 dark:text-stone-800/10 pointer-events-none">
        <Quote className="w-48 h-48 rotate-180" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-amber-600 dark:text-amber-400 font-semibold tracking-wider uppercase text-sm block mb-3">Diner Feedback</span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 dark:text-stone-50 tracking-tight leading-tight">
            Loved By Thousands of Epicureans
          </h2>
          <div className="w-24 h-1 bg-amber-500 mx-auto mt-4 rounded" />
        </div>

        {/* Carousel Holder */}
        <div className="max-w-4xl mx-auto" id="reviews-carousel-outer">
          <div
            className="relative bg-white dark:bg-stone-900 rounded-3xl p-8 sm:p-12 border border-slate-100 dark:border-stone-800 shadow-xl"
            onMouseEnter={resetTimeout}
            onMouseLeave={() => {
              resetTimeout();
              timeoutRef.current = setTimeout(() => {
                setActiveIndex((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
              }, 4500);
            }}
          >
            {/* Quote indicator */}
            <div className="absolute -top-5 left-10 p-3 bg-amber-500 text-stone-950 rounded-2xl shadow-md">
              <Quote className="w-6 h-6 fill-current" />
            </div>

            {/* Inner Slider contents */}
            <div className="min-h-[220px] flex flex-col justify-between" id="active-review-panel">
              <div>
                
                {/* Fixed Star rating row */}
                <div className="flex items-center space-x-1 mb-6">
                  {Array.from({ length: TESTIMONIALS[activeIndex].rating }).map((_, idx) => (
                    <Star key={idx} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Actual review message */}
                <blockquote className="font-serif text-lg sm:text-2xl text-slate-700 dark:text-stone-200 leading-relaxed italic mb-8">
                  &ldquo;{TESTIMONIALS[activeIndex].review}&rdquo;
                </blockquote>

              </div>

              {/* Author Info Column */}
              <div className="flex items-center justify-between flex-wrap gap-4 pt-6 border-t border-slate-100 dark:border-stone-800">
                <div className="flex items-center space-x-4">
                  <img
                    src={TESTIMONIALS[activeIndex].image}
                    alt={TESTIMONIALS[activeIndex].name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-amber-500 shadow-sm"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  <div>
                    <cite className="not-italic text-sm sm:text-base font-bold text-slate-900 dark:text-stone-100 block">
                      {TESTIMONIALS[activeIndex].name}
                    </cite>
                    <span className="text-[10px] sm:text-xs text-slate-400 dark:text-stone-400 block font-light font-mono">
                      {TESTIMONIALS[activeIndex].role}
                    </span>
                  </div>
                </div>

                {/* Navigation Handles */}
                <div className="flex items-center space-x-2">
                  <button
                    id="carousel-btn-prev"
                    onClick={handlePrev}
                    className="p-1.5 sm:p-2.5 rounded-lg border border-slate-200 dark:border-stone-800 text-slate-600 hover:text-amber-500 dark:text-stone-400 dark:hover:text-amber-400 active:scale-95 transition-all"
                    aria-label="Previous slice testimonial"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>

                  <button
                    id="carousel-btn-next"
                    onClick={handleNext}
                    className="p-1.5 sm:p-2.5 rounded-lg border border-slate-200 dark:border-stone-800 text-slate-600 hover:text-amber-500 dark:text-stone-400 dark:hover:text-amber-400 active:scale-95 transition-all"
                    aria-label="Next slice testimonial"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

          </div>

          {/* Pagination Indicators bottom index */}
          <div className="flex items-center justify-center space-x-2 mt-6">
            {TESTIMONIALS.map((_, index) => (
              <button
                key={index}
                id={`carousel-ind-${index}`}
                onClick={() => setActiveIndex(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  activeIndex === index ? 'w-8 bg-amber-500' : 'w-2 bg-slate-350 dark:bg-stone-800'
                }`}
                aria-label={`Go to slide #${index + 1}`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
