/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FAQS } from '../data';

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>('faq1');

  const toggleFAQ = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-20 bg-white dark:bg-[#0c0a09] transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-amber-600 dark:text-amber-400 font-semibold tracking-wider uppercase text-sm block mb-3">Any Questions?</span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 dark:text-stone-50 tracking-tight leading-tight">
            Frequently Answered Inquiries
          </h2>
          <p className="text-slate-500 dark:text-stone-400 text-sm mt-3">
            Everything you need to know about catering, delivery zones, cancelations, and billing options.
          </p>
          <div className="w-24 h-1 bg-amber-500 mx-auto mt-4 rounded" />
        </div>

        {/* Accordions List container */}
        <div className="space-y-4" id="faq-accordions-group">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                id={`faq-accordion-item-${faq.id}`}
                className="bg-stone-50 dark:bg-stone-900/40 rounded-2xl border border-slate-100 dark:border-stone-850 overflow-hidden transition-all duration-300"
              >
                {/* Accordion header clickbar */}
                <button
                  id={`faq-btn-${faq.id}`}
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center space-x-3.5 pr-4">
                    <HelpCircle className="w-5 h-5 text-amber-500 shrink-0" />
                    <span className="font-serif font-bold text-slate-800 dark:text-stone-200 text-sm sm:text-base leading-snug">
                      {faq.question}
                    </span>
                  </div>
                  
                  <div className={`p-1 bg-white dark:bg-stone-800 rounded-lg text-slate-400 dark:text-stone-300 transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {/* Animated collapsible answer */}
                <div
                  className={`transition-all duration-300 ease-in-out ${
                    isOpen ? 'max-h-[300px] border-t border-slate-200/50 dark:border-stone-800/60' : 'max-h-0'
                  } overflow-hidden`}
                >
                  <div className="p-6 text-xs sm:text-sm text-slate-500 dark:text-stone-400 leading-relaxed bg-white/40 dark:bg-stone-950/20 font-sans">
                    {faq.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
