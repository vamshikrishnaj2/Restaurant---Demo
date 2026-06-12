/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ShieldCheck, Award, Eye, Heart } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-stone-50 dark:bg-stone-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-amber-600 dark:text-amber-400 font-semibold tracking-wider uppercase text-sm block mb-3">Our Legacy & Standards</span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-slate-950 dark:text-stone-50 tracking-tight leading-tight">
            Crafting Gastronomic Symphony Since 2012
          </h2>
          <div className="w-24 h-1 bg-amber-500 mx-auto mt-4 rounded" />
        </div>

        {/* Core Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Narrative Story */}
          <div className="space-y-6" id="about-story-text">
            <h3 className="font-serif text-2xl font-bold text-slate-900 dark:text-stone-200">
              Where Ancient Nizami Nizam Spice Meets Global Culinary Innovation
            </h3>
            <p className="text-slate-600 dark:text-stone-300 leading-relaxed">
              At <strong className="text-amber-600 dark:text-amber-400">Flavor Haven</strong>, our story is born out of a profound passion for culinary excellence.
              Rooted in the timeless biryani-making protocols of historic Hyderabad, we have blended slow-cooking wood-fired tandoor traditions with modern gastronomy to create sensory dining.
            </p>
            <p className="text-slate-600 dark:text-stone-300 leading-relaxed">
              Every dish is a carefully detailed manuscript. Our sauces simmer for hours, our grains of rice are meticulously hand-selected, and our custom paneer is prepared fresh inside our sterile dairy quarters daily.
            </p>

            {/* Icons highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4" id="about-pillars">
              <div className="flex items-start space-x-3 p-3 bg-white dark:bg-stone-900 rounded-xl shadow-sm border border-slate-100 dark:border-stone-800">
                <div className="p-2 bg-amber-100 dark:bg-amber-950/40 rounded-lg text-amber-600 dark:text-amber-400">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-800 dark:text-stone-200">WHO Hygiene Benchmarks</h4>
                  <p className="text-xs text-slate-500 dark:text-stone-400">Zero-contact cooking, deep sterilization hours, fresh glove protocols.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-3 bg-white dark:bg-stone-900 rounded-xl shadow-sm border border-slate-100 dark:border-stone-800">
                <div className="p-2 bg-rose-100 dark:bg-rose-950/40 rounded-lg text-rose-600 dark:text-rose-400">
                  <Heart className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-800 dark:text-stone-200">Family-Friendly Air</h4>
                  <p className="text-xs text-slate-500 dark:text-stone-400">Dedicated allergen guidelines, physical acoustics for cozy chats.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-3 bg-white dark:bg-stone-900 rounded-xl shadow-sm border border-slate-100 dark:border-stone-800">
                <div className="p-2 bg-teal-100 dark:bg-teal-950/40 rounded-lg text-teal-600 dark:text-teal-400">
                  <Eye className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-800 dark:text-stone-200">100% Open Kitchen Vision</h4>
                  <p className="text-xs text-slate-500 dark:text-stone-400">No hidden coloring, look inside the flames any time you dine with us.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-3 bg-white dark:bg-stone-900 rounded-xl shadow-sm border border-slate-100 dark:border-stone-800">
                <div className="p-2 bg-blue-100 dark:bg-blue-950/40 rounded-lg text-blue-600 dark:text-blue-400">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-800 dark:text-stone-200">Artisanal Sourcing</h4>
                  <p className="text-xs text-slate-500 dark:text-stone-400">Certified farm-reared meats, cold-pressed seed oils, freshly ground masalas.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Culinary Chef Bio Card */}
          <div className="relative group" id="about-chef-showcase">
            {/* Visual background framing badge */}
            <div className="absolute -inset-2 rounded-2xl bg-amber-500/20 opacity-40 blur-lg group-hover:opacity-65 transition-opacity" />
            
            <div className="relative bg-white dark:bg-stone-900 rounded-2xl overflow-hidden border border-slate-100 dark:border-stone-800 shadow-xl pl-1 sm:pl-0">
              <div className="grid grid-cols-1 sm:grid-cols-12">
                
                {/* Chef Photo */}
                <div className="sm:col-span-5 h-64 sm:h-auto min-h-[250px] relative">
                  <img
                    src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=650&auto=format&fit=crop"
                    alt="Head Culinary Chef Ranveer Kapoor"
                    className="w-full h-full object-cover object-top"
                    referrerPolicy="no-referrer"
                  />
                  {/* Decorative tag */}
                  <div className="absolute bottom-3 left-3 bg-amber-500 text-stone-950 font-bold text-[11px] px-2 py-1 rounded tracking-wide uppercase shadow">
                    Master Chef
                  </div>
                </div>

                {/* Chef Info */}
                <div className="sm:col-span-7 p-6 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-bold text-amber-500 tracking-wider block uppercase">Craft Architect</span>
                    <h4 className="font-serif text-xl font-bold text-slate-900 dark:text-stone-100 mt-1">Chef Ranveer Kapoor</h4>
                    <p className="text-xs font-mono text-slate-400 dark:text-stone-400 mt-0.5">18+ Years French & Hyderabadi Expertise</p>
                    
                    <p className="text-xs text-slate-500 dark:text-stone-300 italic mt-4 leading-relaxed">
                      &ldquo;Food is an ancient storytelling medium. At Flavor Haven, we treat traditional spices like syllables of a deep language. Our goal isn&apos;t just filling tables, but building memories.&rdquo;
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 dark:border-stone-800 grid grid-cols-3 gap-2 text-center">
                    <div>
                      <span className="block text-xl font-extrabold text-amber-500 font-serif">15+</span>
                      <span className="block text-[10px] text-slate-400 dark:text-stone-400 uppercase font-medium">Signature Spices</span>
                    </div>
                    <div>
                      <span className="block text-xl font-extrabold text-amber-500 font-serif">5★</span>
                      <span className="block text-[10px] text-slate-400 dark:text-stone-400 uppercase font-medium">Star Ratings</span>
                    </div>
                    <div>
                      <span className="block text-xl font-extrabold text-amber-500 font-serif">250K+</span>
                      <span className="block text-[10px] text-slate-400 dark:text-stone-400 uppercase font-medium">Served Diners</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
