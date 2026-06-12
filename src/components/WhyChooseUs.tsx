/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Leaf, Bike, ChefHat, BadgeIndianRupee, Heart, Sparkles } from 'lucide-react';
import { WHY_CHOOSE_US_CARDS } from '../data';

// Helper to resolve icon component dynamically
function renderIcon(iconName: string) {
  switch (iconName) {
    case 'Leaf':
      return <Leaf className="w-6 h-6" />;
    case 'Bike':
      return <Bike className="w-6 h-6" />;
    case 'ChefHat':
      return <ChefHat className="w-6 h-6" />;
    case 'BadgeIndianRupee':
      return <BadgeIndianRupee className="w-6 h-6" />;
    case 'Heart':
      return <Heart className="w-6 h-6" />;
    case 'Sparkles':
      return <Sparkles className="w-6 h-6" />;
    default:
      return <Sparkles className="w-6 h-6" />;
  }
}

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="py-20 bg-white dark:bg-[#0c0a09] transition-colors relative overflow-hidden">
      
      {/* Visual Ambient Circles */}
      <div className="absolute right-0 top-1/4 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl -z-10" />
      <div className="absolute left-0 bottom-1/4 w-80 h-80 bg-rose-500/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-amber-600 dark:text-amber-400 font-semibold tracking-wider uppercase text-sm block mb-3">Our Core Philosophy</span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 dark:text-stone-50 tracking-tight leading-tight">
            Why Food Enthusiasts Prefer Flavor Haven
          </h2>
          <p className="text-slate-500 dark:text-stone-400 text-sm sm:text-base mt-2">
            Every step we take, from sourcing to serving, is meticulously engineered around six uncompromised values.
          </p>
          <div className="w-24 h-1 bg-amber-500 mx-auto mt-4 rounded" />
        </div>

        {/* Feature Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="usps-grid">
          {WHY_CHOOSE_US_CARDS.map((card, idx) => {
            return (
              <div
                key={card.title}
                id={`usp-card-${idx}`}
                className="bg-stone-50 dark:bg-stone-900/65 rounded-2xl p-6 sm:p-8 hover:bg-white dark:hover:bg-stone-900 border border-slate-100 dark:border-stone-800/80 hover:border-amber-500/30 dark:hover:border-amber-400/30 hover:shadow-xl hover:shadow-slate-200/50 dark:hover:shadow-black/40 transition-all duration-300 group"
              >
                {/* Dynamically styled Icon wrapper */}
                <div className={`p-3 rounded-xl inline-block mb-6 shadow-sm group-hover:scale-110 transition-transform duration-300 ${card.colorClass}`}>
                  {renderIcon(card.iconName)}
                </div>

                <h3 className="text-lg sm:text-xl font-serif font-bold text-slate-800 dark:text-stone-100 mb-3 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                  {card.title}
                </h3>

                <p className="text-slate-500 dark:text-stone-400 text-sm leading-relaxed">
                  {card.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
