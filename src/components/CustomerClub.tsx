/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Award, Gift, Sparkles, Check, CheckCircle2, Star, CreditCard, Mail, Phone, CalendarDays } from 'lucide-react';
import { ClubMember } from '../types';

export default function CustomerClub() {
  // Membership Signup states
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [dob, setDob] = useState('');
  const [member, setMember] = useState<ClubMember | null>(null);
  const [showFormSuccess, setShowFormSuccess] = useState(false);

  // Loyalty Program stamp cards states
  const [stamps, setStamps] = useState(0);
  const maxStamps = 10;

  // Load and sync states
  useEffect(() => {
    const savedMember = localStorage.getItem('flavor_haven_club_member');
    if (savedMember) {
      try {
        setMember(JSON.parse(savedMember));
      } catch (e) {
        // Safe fail
      }
    }

    const savedStamps = localStorage.getItem('flavor_haven_loyalty_stamps');
    if (savedStamps) {
      setStamps(Number(savedStamps));
    }
  }, []);

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !mobile || !email || !dob) return;

    const newMember: ClubMember = {
      id: 'member_' + Date.now().toString().substring(8),
      name,
      phone: mobile,
      email,
      dob,
      createdAt: new Date().toLocaleDateString('en-IN')
    };

    localStorage.setItem('flavor_haven_club_member', JSON.stringify(newMember));
    setMember(newMember);
    setShowFormSuccess(true);
    
    // Automatically award 1 complimentary stamp for signing up
    const newStamps = Math.min(stamps + 1, maxStamps);
    localStorage.setItem('flavor_haven_loyalty_stamps', String(newStamps));
    setStamps(newStamps);

    // Fade success message out
    setTimeout(() => {
      setShowFormSuccess(false);
    }, 4500);

    // Clear form inputs
    setName('');
    setMobile('');
    setEmail('');
    setDob('');
  };

  const handleSimulateVisitValue = () => {
    const newStamps = stamps >= maxStamps ? 1 : stamps + 1;
    localStorage.setItem('flavor_haven_loyalty_stamps', String(newStamps));
    setStamps(newStamps);
  };

  const handleResetStamps = () => {
    localStorage.setItem('flavor_haven_loyalty_stamps', '0');
    setStamps(0);
  };

  // Check rewards statuses
  const hasFreeDessert = stamps >= 5;
  const hasSpecialDiscount = stamps >= 10;

  return (
    <section id="club" className="py-20 bg-stone-50 dark:bg-stone-950 transition-colors relative overflow-hidden">
      
      {/* Visual vector grids */}
      <div className="absolute right-1/4 top-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-amber-600 dark:text-amber-400 font-semibold tracking-wider uppercase text-sm block mb-3">Loyalty & Rewards</span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 dark:text-stone-50 tracking-tight leading-tight">
            The Flavor Haven Customer Club
          </h2>
          <p className="text-slate-500 dark:text-stone-400 text-sm mt-3">
            Register below or simulate virtual dine visits right on your screen to collect digital stamps, unlocking massive dining vouchers.
          </p>
          <div className="w-24 h-1 bg-amber-500 mx-auto mt-4 rounded" />
        </div>

        {/* Form and Stamps Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch" id="club-grid">
          
          {/* Section 9: Customer Club Signup Form */}
          <div className="lg:col-span-6 bg-white dark:bg-stone-900 p-6 sm:p-10 rounded-3xl border border-slate-100 dark:border-stone-800 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-2.5 mb-6">
                <div className="p-2 bg-amber-100 dark:bg-amber-950/40 rounded-xl text-amber-600 dark:text-amber-400">
                  <CreditCard className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-slate-800 dark:text-stone-100">Membership Enrollment</h3>
                  <span className="text-xs text-slate-400 dark:text-stone-400 block font-light">Takes 15 seconds to redeem instant welcome rewards</span>
                </div>
              </div>

              {/* Success Notification Alert */}
              {showFormSuccess && member && (
                <div id="club-form-success" className="mb-6 p-4 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200/50 dark:border-emerald-900/60 rounded-2xl flex items-start space-x-3 text-emerald-800 dark:text-emerald-400 font-sans">
                  <CheckCircle2 className="w-5 h-5 mt-0.5 shrink-0" />
                  <div>
                    <span className="text-xs font-bold block">Congratulations, Welcome aboard!</span>
                    <span className="text-[11px] block text-emerald-600 dark:text-emerald-500 font-light">
                      We locked in Member {member.id} for {member.name}. You were awarded +1 free digital Stamp instantly to claim rewards!
                    </span>
                  </div>
                </div>
              )}

              {/* Already registered check */}
              {member && !showFormSuccess ? (
                <div className="bg-stone-50 dark:bg-[#0c0a09]/50 rounded-2xl p-4 border border-slate-200/50 dark:border-stone-800 mb-6 flex items-center justify-between">
                  <div className="font-sans text-xs">
                    <span className="block text-[8px] uppercase tracking-widest text-slate-400 font-bold">Registered Profile</span>
                    <span className="font-serif font-bold text-slate-800 dark:text-stone-200 block text-sm mt-0.5">{member.name}</span>
                    <span className="text-slate-400 block text-[10px]">{member.email}</span>
                  </div>
                  <button
                    id="club-clear-profile"
                    onClick={() => {
                      localStorage.removeItem('flavor_haven_club_member');
                      setMember(null);
                    }}
                    className="text-[10px] font-bold text-rose-500 hover:underline hover:text-rose-600 uppercase tracking-widest bg-rose-500/5 px-2.5 py-1 rounded-md"
                  >
                    Unregister
                  </button>
                </div>
              ) : null}

              {/* Signup Form */}
              <form onSubmit={handleSignup} className="space-y-4" id="member-signup-form">
                <div>
                  <label htmlFor="club-name" className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-stone-400 mb-1">
                    Your Full Name
                  </label>
                  <input
                    id="club-name"
                    type="text"
                    required
                    placeholder="e.g. Vamshi Indira"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-stone-50 dark:bg-stone-950 border border-slate-200/80 dark:border-stone-850 rounded-xl px-4 py-2.5 text-xs focus:ring-2 focus:ring-amber-500/20 focus:outline-none focus:border-amber-500 text-slate-800 dark:text-stone-100 placeholder-slate-400"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="club-mobile" className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-stone-400 mb-1">
                      <Phone className="w-3 h-3 inline mr-1 text-slate-400" />
                      Mobile Number
                    </label>
                    <input
                      id="club-mobile"
                      type="tel"
                      required
                      placeholder="e.g. +91 9876543210"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      className="w-full bg-stone-50 dark:bg-stone-950 border border-slate-200/80 dark:border-stone-855 rounded-xl px-4 py-2.5 text-xs focus:ring-2 focus:ring-amber-500/20 focus:outline-none focus:border-amber-500 text-slate-800 dark:text-stone-100 placeholder-slate-400"
                    />
                  </div>

                  <div>
                    <label htmlFor="club-email" className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-stone-400 mb-1">
                      <Mail className="w-3 h-3 inline mr-1 text-slate-400" />
                      Email Address
                    </label>
                    <input
                      id="club-email"
                      type="email"
                      required
                      placeholder="vamshi@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-stone-50 dark:bg-stone-950 border border-slate-200/80 dark:border-stone-860 rounded-xl px-4 py-2.5 text-xs focus:ring-2 focus:ring-amber-500/20 focus:outline-none focus:border-amber-500 text-slate-800 dark:text-stone-100 placeholder-slate-400"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="club-dob" className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-stone-400 mb-1">
                    <CalendarDays className="w-3 h-3 inline mr-1 text-slate-400" />
                    Date of Birth (For Birthday Mud Cake rewards!)
                  </label>
                  <input
                    id="club-dob"
                    type="date"
                    required
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    className="w-full bg-stone-50 dark:bg-stone-950 border border-slate-200/80 dark:border-stone-860 rounded-xl px-4 py-2.5 text-xs focus:ring-2 focus:ring-amber-500/20 focus:outline-none focus:border-amber-500 text-slate-800 dark:text-stone-100 text-slate-600 dark:text-stone-400"
                  />
                </div>

                <div className="pt-2">
                  <button
                    id="club-signup-submit"
                    type="submit"
                    className="w-full inline-flex items-center justify-center bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold text-xs px-4 py-3 rounded-xl transition-all active:scale-97"
                  >
                    <Award className="w-4 h-4 mr-1.5" />
                    <span>Join Club & Get +1 Stamp Free</span>
                  </button>
                </div>
              </form>
            </div>

            <p className="text-[10px] text-slate-400 dark:text-stone-500 mt-6 leading-relaxed font-sans block text-center sm:text-left">
              * Active membership data complies with transparent storage. Collected solely for birthday celebrations and local reward multipliers.
            </p>
          </div>

          {/* Section 10: LOYALTY STAMPS SECTION CARD */}
          <div className="lg:col-span-6 bg-[#0c0a09] border border-stone-800 p-6 sm:p-10 rounded-3xl text-white flex flex-col justify-between shadow-xl">
            
            {/* Stamp Card Header block */}
            <div className="flex justify-between items-start mb-6 pb-4 border-b border-stone-800">
              <div className="flex items-center space-x-2">
                <Gift className="w-5 h-5 text-amber-400" />
                <div>
                  <h3 className="font-serif text-lg font-bold">Your Digital Loyalty Card</h3>
                  <span className="block text-[9px] text-stone-400 uppercase tracking-widest font-mono">Status: Bronze Tier</span>
                </div>
              </div>

              <div className="text-right bg-stone-900 border border-stone-800 px-3 py-1.5 rounded-lg font-mono">
                <span className="text-[9px] text-stone-400 block uppercase font-bold">Stamps</span>
                <span className="text-base font-extrabold text-amber-400">{stamps} / {maxStamps}</span>
              </div>
            </div>

            {/* Visual Stamping Circle grids */}
            <div className="mb-6">
              <span className="block text-[9px] uppercase tracking-widest text-stone-400 font-bold mb-4 font-mono">Dine Stamps Metres</span>
              <div className="grid grid-cols-5 gap-3.5" id="loyalty-stamps-grid">
                {Array.from({ length: maxStamps }).map((_, index) => {
                  const stampIndex = index + 1;
                  const isStamped = stamps >= stampIndex;
                  const isMilestone = stampIndex === 5 || stampIndex === 10;
                  
                  return (
                    <div
                      key={index}
                      id={`stamp-slot-${stampIndex}`}
                      className={`relative aspect-square rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                        isStamped
                          ? 'bg-gradient-to-r from-amber-500 to-orange-500 border-amber-400 shadow-md shadow-amber-500/20 text-stone-950 scale-102 font-bold'
                          : isMilestone
                          ? 'bg-stone-900 border-dashed border-amber-500/40 text-amber-400/60'
                          : 'bg-stone-900/65 border-stone-800 text-stone-600'
                      }`}
                    >
                      {isStamped ? (
                        <Check className="w-4 h-4 text-stone-950 stroke-[3]" />
                      ) : isMilestone ? (
                        <span className="text-[10px] font-bold font-mono">🎁</span>
                      ) : (
                        <span className="text-xs font-mono font-medium">{stampIndex}</span>
                      )}
                      
                      {/* Sub labels for milestones */}
                      {isMilestone && (
                        <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 text-[7px] text-stone-400 font-bold uppercase tracking-wider">
                          {stampIndex === 5 ? 'Free Dessert' : 'Grand Coupon'}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Dynamic Active Perks Checker */}
            <div className="bg-stone-900/90 border border-stone-800 rounded-2xl p-4 space-y-3.5 mb-8 font-sans">
              
              {/* Visit 5 check */}
              <div className="flex items-center justify-between text-xs pb-2 border-b border-stone-800/60">
                <div className="flex items-center space-x-2">
                  <div className={`p-1 rounded ${hasFreeDessert ? 'text-emerald-400 bg-emerald-500/10' : 'text-stone-500 bg-stone-800'}`}>
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span className={`${hasFreeDessert ? 'text-stone-100 font-medium' : 'text-stone-500'}`}>Visit 5 Times → Free Belgian Chocolate Mud Cake</span>
                </div>
                <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${hasFreeDessert ? 'bg-emerald-500/20 text-emerald-400' : 'bg-stone-800 text-stone-500'}`}>
                  {hasFreeDessert ? 'Unlocked!' : 'Locked'}
                </span>
              </div>

              {/* Visit 10 check */}
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center space-x-2">
                  <div className={`p-1 rounded ${hasSpecialDiscount ? 'text-emerald-400 bg-emerald-500/10' : 'text-stone-500 bg-stone-800'}`}>
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span className={`${hasSpecialDiscount ? 'text-stone-100 font-medium' : 'text-stone-500'}`}>Visit 10 Times → Special Flat 50% Billing Discount</span>
                </div>
                <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${hasSpecialDiscount ? 'bg-emerald-500/20 text-emerald-400' : 'bg-stone-800 text-stone-500'}`}>
                  {hasSpecialDiscount ? 'Unlocked!' : 'Locked'}
                </span>
              </div>

            </div>

            {/* Simulated actions bar */}
            <div className="grid grid-cols-2 gap-4 pt-1" id="loyalty-simulate-actions">
              <button
                id="simulate-visit-btn"
                onClick={handleSimulateVisitValue}
                className="inline-flex items-center justify-center bg-transparent border border-stone-700 hover:border-amber-400 text-stone-100 font-semibold text-xs px-4 py-3 rounded-xl transition-all active:scale-97"
              >
                <Sparkles className="w-3.5 h-3.5 mr-1.5 text-amber-400" />
                <span>Simulate Dine Visit</span>
              </button>

              <button
                id="reset-loyalty-stamps"
                onClick={handleResetStamps}
                className="inline-flex items-center justify-center bg-stone-900 hover:bg-stone-850/80 text-stone-400 hover:text-stone-300 text-xs px-4 py-3 rounded-xl transition-all active:scale-97"
              >
                <span>Reset Card</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
