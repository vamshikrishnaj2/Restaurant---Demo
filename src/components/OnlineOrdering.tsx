/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ShoppingBag, MessageSquare, ShieldCheck, ChevronRight, Truck } from 'lucide-react';
import { RESTAURANT_INFO } from '../data';

export default function OnlineOrdering() {
  return (
    <section id="order-online" className="py-20 bg-stone-50 dark:bg-stone-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-white dark:bg-stone-900 rounded-3xl border border-slate-100 dark:border-stone-800 shadow-xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Left Column: Core Description & CTAs */}
            <div className="lg:col-span-7 p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
              <span className="text-amber-600 dark:text-amber-400 font-bold tracking-wider uppercase text-xs block mb-3">Convenient Home Delivery</span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 dark:text-stone-50 mb-6 tracking-tight leading-tight">
                Hungry? Order Flavor Haven Directly to Your Doorstep
              </h2>
              
              <p className="text-slate-600 dark:text-stone-300 text-sm sm:text-base leading-relaxed mb-8">
                Indulge in our famous wood-fired tandoori starters, aromatic Nizami Hyderabadi Dum Biryanis, or decandent Shahi desserts right from the comfort of your living room. We partner with India’s leading logistics and host direct WhatsApp-to-kitchen routing options.
              </p>

              {/* USP mini columns */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10" id="order-delivery-features">
                <div className="flex items-center space-x-2.5">
                  <div className="p-1.5 bg-amber-100 dark:bg-amber-950/30 rounded-lg text-amber-600 dark:text-amber-400">
                    <Truck className="w-4 h-4" />
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-stone-200">
                    30-Minute Hot Food Guarantee
                  </span>
                </div>

                <div className="flex items-center space-x-2.5">
                  <div className="p-1.5 bg-emerald-100 dark:bg-emerald-950/30 rounded-lg text-emerald-600 dark:text-emerald-400">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-stone-200">
                    Double Tamper-Proof Seals
                  </span>
                </div>
              </div>

              {/* Dynamic Branded Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4" id="order-partner-ctas">
                {/* ZOMATO BTN */}
                <a
                  id="order-zomato-link"
                  href={RESTAURANT_INFO.zomatoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center bg-[#CB202D] hover:bg-[#b01b26] text-white font-bold px-6 py-4 rounded-xl transition-all shadow-md shadow-[#CB202D]/15 active:scale-97 group text-sm shrink-0"
                >
                  <ShoppingBag className="w-4.5 h-4.5 mr-2" />
                  <span>Order on Zomato</span>
                  <ChevronRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-0.5" />
                </a>

                {/* SWIGGY BTN */}
                <a
                  id="order-swiggy-link"
                  href={RESTAURANT_INFO.swiggyLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center bg-[#FC8019] hover:bg-[#e47012] text-white font-bold px-6 py-4 rounded-xl transition-all shadow-md shadow-[#FC8019]/15 active:scale-97 group text-sm shrink-0"
                >
                  <ShoppingBag className="w-4.5 h-4.5 mr-2" />
                  <span>Order on Swiggy</span>
                  <ChevronRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-0.5" />
                </a>

                {/* WHATSAPP CHEAT DIRECT */}
                <a
                  id="order-whatsapp-direct"
                  href={`https://wa.me/${RESTAURANT_INFO.whatsappPhone}?text=Hi%20Flavor%20Haven,%20I'd%20like%20to%20place%20a%20direct%20home%20delivery%20order.%20Please%20share%20the%20daily%20special%20menu.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold px-6 py-4 rounded-xl transition-all shadow-md shadow-[#25D366]/15 active:scale-97 group text-sm shrink-0"
                >
                  <MessageSquare className="w-4.5 h-4.5 mr-2 fill-current" />
                  <span>Order on WhatsApp</span>
                  <ChevronRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>

            {/* Right Column: Visual Mockup Design */}
            <div className="lg:col-span-5 bg-gradient-to-br from-amber-500/20 via-amber-500/5 to-rose-500/10 p-8 sm:p-12 flex items-center justify-center border-t lg:border-t-0 lg:border-l border-slate-100 dark:border-stone-800">
              <div className="relative bg-[#0c0a09] border border-stone-800 rounded-3xl p-6 shadow-2xl max-w-sm w-full font-mono text-[11px] text-stone-300">
                
                {/* Header phone notches */}
                <div className="flex justify-between items-center mb-6 pb-4 border-b border-stone-800">
                  <div className="flex items-center space-x-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                    <span className="text-[10px] text-stone-400 uppercase font-semibold">Live Kitchen Terminal</span>
                  </div>
                  <span className="text-[10px] text-stone-400">#040-HAVEN</span>
                </div>

                <div className="space-y-4">
                  <div className="bg-stone-900/90 rounded-lg p-3 border border-stone-800">
                    <span className="text-amber-500 block font-bold mb-1">🔥 LIVE INCOMING ORDER #2414</span>
                    <p className="text-[10px]">1x Nizami Hyderabadi Chicken Biryani (Dum)</p>
                    <p className="text-[10px]">1x Tandoori Malai Brocolli (Starter)</p>
                    <p className="text-[10px]">1x Smoked Lavender Mojito (Beverage)</p>
                  </div>

                  <div className="bg-stone-900/90 rounded-lg p-3 border border-stone-800">
                    <span className="text-emerald-400 block font-bold mb-1">🚚 RIDER ASSIGNED</span>
                    <p className="text-[10px]">Rider: Swiggy Instapack Express</p>
                    <p className="text-[10px]">Eta: 21 Minutes remain</p>
                  </div>

                  {/* Interactive status stamp bar */}
                  <div className="grid grid-cols-4 gap-2 text-center text-[8px] font-sans h-12 pt-2">
                    <div className="bg-amber-500 text-stone-950 font-bold rounded flex items-center justify-center p-1 uppercase">
                      Placed
                    </div>
                    <div className="bg-amber-500 text-stone-950 font-bold rounded flex items-center justify-center p-1 uppercase">
                      Prep
                    </div>
                    <div className="bg-stone-900 border border-stone-800 rounded flex items-center justify-center p-1 uppercase text-stone-500">
                      Rider
                    </div>
                    <div className="bg-stone-900 border border-stone-800 rounded flex items-center justify-center p-1 uppercase text-stone-500">
                      Done
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-stone-800 text-center text-[10px] text-stone-400 font-sans">
                  * 5-Star packaging used globally
                </div>

              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
