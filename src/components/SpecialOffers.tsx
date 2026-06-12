/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Copy, Check, Gift, Tag, Sparkles, Clock } from 'lucide-react';
import { SPECIAL_OFFERS } from '../data';

export default function SpecialOffers() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedId(id);
      setTimeout(() => {
        setCopiedId(null);
      }, 2000);
    }).catch(() => {
      // Fallback
    });
  };

  return (
    <section id="offers" className="py-20 bg-white dark:bg-[#0c0a09] transition-colors relative overflow-hidden">
      
      {/* Decorative Blur Vectors */}
      <div className="absolute left-1/3 top-1/2 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-amber-600 dark:text-amber-400 font-semibold tracking-wider uppercase text-sm block mb-3">Limited Promotions</span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 dark:text-stone-50 tracking-tight leading-tight">
            Special Gastronomic Deals & Combos
          </h2>
          <p className="text-slate-500 dark:text-stone-400 text-sm mt-3">
            Copy the premium voucher promo code and apply it during your online order or table billing to claim rewards.
          </p>
          <div className="w-24 h-1 bg-amber-500 mx-auto mt-4 rounded" />
        </div>

        {/* Offers Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8" id="offers-grid">
          {SPECIAL_OFFERS.map((offer, idx) => {
            const isCopied = copiedId === offer.id;
            return (
              <div
                key={offer.id}
                id={`offer-card-${offer.id}`}
                className={`relative rounded-3xl p-6 sm:p-8 text-white overflow-hidden bg-gradient-to-br ${offer.bgGradient} shadow-lg shadow-stone-900/10 hover:shadow-2xl transition-all duration-300 group hover:scale-[1.01]`}
              >
                {/* Embedded decorative elements */}
                <div className="absolute right-0 bottom-0 opacity-10 select-none pointer-events-none translate-x-8 translate-y-8 transition-transform group-hover:scale-110">
                  <Gift className="w-48 h-48" />
                </div>

                {/* Badges bar */}
                <div className="flex items-center justify-between mb-6">
                  <span className="bg-white/20 dark:bg-stone-950/20 text-white font-sans text-xs font-semibold px-3 py-1 rounded-full border border-white/20 backdrop-blur-sm uppercase tracking-wider">
                    {offer.badge}
                  </span>
                  
                  <div className="flex items-center space-x-1 text-white/80 text-xs">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Limited Slots</span>
                  </div>
                </div>

                {/* Pricing reduction / Reward value */}
                <div className="mb-4">
                  <span className="text-amber-300 font-bold text-lg font-mono tracking-widest block uppercase text-xs">Discount Value</span>
                  <p className="font-serif text-3xl sm:text-4xl font-extrabold leading-tight tracking-tight">
                    {offer.discount}
                  </p>
                </div>

                {/* Primary Narrative */}
                <h3 className="font-serif text-xl font-bold mb-2 text-stone-100">{offer.title}</h3>
                <p className="text-xs sm:text-sm text-stone-100/90 leading-relaxed max-w-md mb-8">
                  {offer.description}
                </p>

                {/* Coupon Code copy bar */}
                <div className="mt-auto pt-4 border-t border-white/20 flex flex-col sm:flex-row gap-4 items-stretch sm:items-center justify-between">
                  <div className="bg-black/35 rounded-xl px-4 py-2.5 flex items-center justify-between border border-white/10">
                    <div className="mr-4">
                      <span className="block text-[8px] uppercase tracking-widest text-stone-400 font-bold">Use Coupon Code</span>
                      <span className="font-mono font-bold text-sm sm:text-base tracking-wider text-amber-300">{offer.code}</span>
                    </div>

                    <button
                      id={`copy-offer-${offer.id}`}
                      onClick={() => copyToClipboard(offer.code, offer.id)}
                      className={`p-1.5 rounded-lg transition-all duration-200 ${
                        isCopied ? 'bg-emerald-500 text-white' : 'hover:bg-white/10 text-stone-300 hover:text-white'
                      }`}
                      aria-label="Copy promotion code to clipboard"
                    >
                      {isCopied ? <Check className="w-4.5 h-4.5" /> : <Copy className="w-4.5 h-4.5" />}
                    </button>
                  </div>

                  {/* Redeem Action Hint */}
                  <a
                    id={`redeem-offer-btn-${offer.id}`}
                    href="#order-online"
                    className="inline-flex items-center justify-center bg-white text-stone-900 font-bold px-5 py-3 rounded-xl transition-all hover:bg-amber-400 hover:text-stone-900 shadow-md text-xs sm:text-sm uppercase tracking-wider"
                  >
                    <span>Claim Now</span>
                  </a>
                </div>

                {/* Floating clipboard toast feedback inside the card itself */}
                {isCopied && (
                  <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-slate-900 border border-slate-800 text-stone-100 text-xs px-3 py-1 rounded-full flex items-center space-x-1.5 shadow-md">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span>Promo code copied!</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
