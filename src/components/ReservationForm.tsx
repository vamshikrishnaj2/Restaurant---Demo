/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { CalendarRange, Clock, Users, CheckCircle, History, Trash2, Heart, ShieldAlert } from 'lucide-react';
import { Reservation } from '../types';

export default function ReservationForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [guests, setGuests] = useState(2);
  const [specialRequests, setSpecialRequests] = useState('');
  
  const [savedReservations, setSavedReservations] = useState<Reservation[]>([]);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [latestBooking, setLatestBooking] = useState<Reservation | null>(null);

  // Load existing reservations from local storage on load
  useEffect(() => {
    const data = localStorage.getItem('flavor_haven_reservations');
    if (data) {
      try {
        setSavedReservations(JSON.parse(data));
      } catch (e) {
        // Safe fail
      }
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !phone || !date || !time) return;

    const newBooking: Reservation = {
      id: 'res_' + Date.now(),
      name,
      phone,
      date,
      time,
      guests,
      specialRequests,
      createdAt: new Date().toLocaleString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    };

    const updated = [newBooking, ...savedReservations];
    localStorage.setItem('flavor_haven_reservations', JSON.stringify(updated));
    setSavedReservations(updated);
    setLatestBooking(newBooking);
    setShowSuccessModal(true);

    // Reset Form Fields
    setName('');
    setPhone('');
    setDate('');
    setTime('');
    setGuests(2);
    setSpecialRequests('');
  };

  const deleteReservation = (id: string) => {
    const updated = savedReservations.filter((res) => res.id !== id);
    localStorage.setItem('flavor_haven_reservations', JSON.stringify(updated));
    setSavedReservations(updated);
  };

  return (
    <section id="reservation" className="py-20 bg-white dark:bg-[#0c0a09] transition-colors relative overflow-hidden">
      
      {/* Symmetrical glowing orbs */}
      <div className="absolute right-0 bottom-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-amber-600 dark:text-amber-400 font-semibold tracking-wider uppercase text-sm block mb-3">Royal Reservations</span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 dark:text-stone-50 tracking-tight leading-tight">
            Reserve Your Culinary Sanctuary
          </h2>
          <p className="text-slate-500 dark:text-stone-400 text-sm mt-3">
            Secure prime seating for candlelit dinners, festive corporate celebrations, or intimate family reunions.
          </p>
          <div className="w-24 h-1 bg-amber-500 mx-auto mt-4 rounded" />
        </div>

        {/* Master Flex Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch" id="reservation-main-grid">
          
          {/* Reservation Card Form Column */}
          <div className="lg:col-span-7 bg-stone-50 dark:bg-stone-900/40 border border-slate-100 dark:border-stone-800/80 p-6 sm:p-10 rounded-3xl shadow-sm flex flex-col justify-between">
            <form onSubmit={handleSubmit} className="space-y-6" id="table-reservation-form">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Full name input */}
                <div>
                  <label htmlFor="res-name-input" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-stone-300 mb-2">
                    Dina Name
                  </label>
                  <input
                    id="res-name-input"
                    type="text"
                    required
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-white dark:bg-stone-900 border border-slate-200 dark:border-stone-800 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-amber-500/20 focus:outline-none focus:border-amber-500 text-slate-800 dark:text-stone-100 placeholder-slate-400"
                  />
                </div>

                {/* Secure Cell phone */}
                <div>
                  <label htmlFor="res-phone-input" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-stone-300 mb-2">
                    Phone line
                  </label>
                  <input
                    id="res-phone-input"
                    type="tel"
                    required
                    placeholder="+91 XXXXXXXXXX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-white dark:bg-stone-900 border border-slate-200 dark:border-stone-800 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-amber-500/20 focus:outline-none focus:border-amber-500 text-slate-800 dark:text-stone-100 placeholder-slate-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {/* Date Selection */}
                <div>
                  <label htmlFor="res-date-input" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-stone-300 mb-2">
                    <CalendarRange className="w-3.5 h-3.5 inline mr-1 text-amber-500" />
                    Select Date
                  </label>
                  <input
                    id="res-date-input"
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-white dark:bg-stone-900 border border-slate-200 dark:border-stone-800 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-amber-500/20 focus:outline-none focus:border-amber-500 text-slate-800 dark:text-stone-100"
                  />
                </div>

                {/* Clock Preferred Hour */}
                <div>
                  <label htmlFor="res-time-input" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-stone-300 mb-2">
                    <Clock className="w-3.5 h-3.5 inline mr-1 text-amber-500" />
                    Preferred Hour
                  </label>
                  <input
                    id="res-time-input"
                    type="time"
                    required
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full bg-white dark:bg-stone-900 border border-slate-200 dark:border-stone-800 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-amber-500/20 focus:outline-none focus:border-amber-500 text-slate-800 dark:text-stone-100"
                  />
                </div>

                {/* Number of Guests */}
                <div>
                  <label htmlFor="res-guest-select" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-stone-300 mb-2">
                    <Users className="w-3.5 h-3.5 inline mr-1 text-amber-500" />
                    Guest Count
                  </label>
                  <select
                    id="res-guest-select"
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="w-full bg-white dark:bg-stone-900 border border-slate-200 dark:border-stone-800 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-amber-500/20 focus:outline-none focus:border-amber-500 text-slate-700 dark:text-stone-200"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15].map((num) => (
                      <option key={num} value={num}>
                        {num} {num === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Special dietary/seating notes */}
              <div>
                <label htmlFor="res-req-textarea" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-stone-300 mb-2">
                  Special requests & Dietary instructions (Colloquial)
                </label>
                <textarea
                  id="res-req-textarea"
                  rows={3}
                  placeholder="e.g. Near-window booth, nut allergies alerts, wheel-chair spatial seating, baby high-chair, warm flower centerpieces..."
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  className="w-full bg-white dark:bg-stone-900 border border-slate-200 dark:border-stone-800 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-amber-500/20 focus:outline-none focus:border-amber-500 text-slate-800 dark:text-stone-100 placeholder-slate-400"
                />
              </div>

              <div className="pt-2">
                <button
                  id="res-submit-btn"
                  type="submit"
                  className="w-full inline-flex items-center justify-center bg-amber-500 hover:bg-amber-600 text-stone-950 font-extrabold text-base px-6 py-4 rounded-xl shadow-md transition-all active:scale-98"
                >
                  <CalendarRange className="w-5 h-5 mr-2" />
                  <span>Reserve Table Instantly</span>
                </button>
              </div>

            </form>
          </div>

          {/* Admin Historic Log & Side banner Columns */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6" id="reservation-history-column">
            
            {/* Elegant Callout Widget */}
            <div className="relative bg-[#0c0a09] text-white p-6 sm:p-8 rounded-3xl border border-stone-800 shadow overflow-hidden">
              <div className="absolute right-0 top-0 opacity-10 select-none -translate-y-8 translate-x-8">
                <Heart className="w-44 h-44 text-amber-500 fill-current" />
              </div>
              
              <span className="text-[10px] uppercase font-bold tracking-widest text-amber-400 block mb-2 font-mono">★★★★★ Private Dining</span>
              <h3 className="font-serif text-xl font-bold mb-3">Chef&apos;s Bespoke Counter</h3>
              <p className="text-xs text-stone-300 leading-relaxed font-sans mb-6">
                Planning an anniversary, custom wine pairings, or high-luxury catering? Call our bespoke hospitality desk directly. We set up isolated private gazebos with live acoustic backgrounds on request.
              </p>
              
              <div className="pt-2">
                <span className="block text-[8px] font-mono text-stone-400 tracking-wider">Direct Concierge Hotline</span>
                <span className="font-serif text-lg font-bold text-amber-400">+91 98765 43210</span>
              </div>
            </div>

            {/* Local Storage Historic Bookings Viewer */}
            <div className="bg-stone-50 dark:bg-stone-900/20 border border-slate-100 dark:border-stone-900 p-6 rounded-3xl flex-grow flex flex-col">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200/60 dark:border-stone-800/80 mb-4 shrink-0">
                <div className="flex items-center space-x-2">
                  <History className="w-4 h-4 text-amber-500" />
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-stone-300">
                    Your Bookings ({savedReservations.length})
                  </span>
                </div>
                {savedReservations.length > 0 && (
                  <button
                    id="clear-all-bookings"
                    onClick={() => {
                      localStorage.removeItem('flavor_haven_reservations');
                      setSavedReservations([]);
                    }}
                    className="text-[10px] text-rose-500 hover:text-rose-600 font-semibold uppercase tracking-wider"
                  >
                    Clear Log
                  </button>
                )}
              </div>

              {/* Horizontal / Scrollable Bookings logs */}
              <div className="flex-grow max-h-[190px] overflow-y-auto pr-1 no-scrollbar space-y-3" id="saved-bookings-list">
                {savedReservations.length > 0 ? (
                  savedReservations.map((res) => {
                    return (
                      <div
                        key={res.id}
                        id={`reservation-log-${res.id}`}
                        className="bg-white dark:bg-stone-900 rounded-xl p-3 border border-slate-100 dark:border-stone-800 flex items-start justify-between shadow-xs"
                      >
                        <div>
                          <div className="flex items-center space-x-1.5 font-sans text-xs">
                            <span className="font-bold text-slate-800 dark:text-stone-200">{res.name}</span>
                            <span className="text-[10px] text-slate-400 dark:text-stone-500">• {res.guests} Guests</span>
                          </div>
                          
                          <div className="text-[10px] text-slate-500 dark:text-stone-400 mt-1 font-mono">
                            📅 {res.date} on ⏰ {res.time}
                          </div>
                          {res.specialRequests && (
                            <div className="text-[9px] text-amber-600 dark:text-amber-400 mt-1 italic line-clamp-1 max-w-[200px]">
                              &ldquo;{res.specialRequests}&rdquo;
                            </div>
                          )}
                        </div>

                        <button
                          id={`delete-btn-${res.id}`}
                          onClick={() => deleteReservation(res.id)}
                          className="p-1 text-slate-400 hover:text-rose-500 rounded transition-colors"
                          aria-label="Cancel this reservation log"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    );
                  })
                ) : (
                  <div className="h-full flex flex-col items-center justify-center py-6 text-center" id="saved-bookings-empty">
                    <ShieldAlert className="w-8 h-8 text-slate-300 dark:text-stone-700 mb-2" />
                    <span className="block text-[10px] text-slate-400 dark:text-stone-500 leading-normal max-w-[220px]">
                      No local reservations logged during this browser session. Book a slot to view receipt.
                    </span>
                  </div>
                )}
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Dynamic Success Prompt Modal */}
      {showSuccessModal && latestBooking && (
        <div id="reservation-success-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowSuccessModal(false)} />
          <div className="relative bg-white dark:bg-stone-900 rounded-3xl p-6 sm:p-10 max-w-md w-full border border-slate-100 dark:border-stone-800 shadow-2xl animate-fade-in-up">
            
            <div className="text-center">
              <div className="mx-auto flex items-center justify-center h-14 w-14 rounded-full bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 mb-6">
                <CheckCircle className="h-8 w-8" />
              </div>

              <h3 className="font-serif text-2xl font-bold text-slate-900 dark:text-stone-50 mb-3">
                Reservation Confirmed!
              </h3>
              
              <p className="text-xs sm:text-sm text-slate-500 dark:text-stone-400 leading-relaxed mb-6">
                Thank you, <strong className="text-slate-800 dark:text-stone-200">{latestBooking.name}</strong>. We have saved a signature {latestBooking.guests}-guest setting under your name. Your luxury table is securely locked in.
              </p>

              {/* Receipt Summary panel */}
              <div className="bg-stone-50 dark:bg-[#0c0a09]/60 rounded-2xl p-4 text-left border border-slate-200/50 dark:border-stone-800 mb-8 font-sans">
                <div className="grid grid-cols-2 gap-y-2.5 text-xs">
                  <div>
                    <span className="block text-[9px] uppercase tracking-wider text-slate-400 dark:text-stone-500 font-bold">Booking ID</span>
                    <span className="font-mono text-slate-800 dark:text-stone-200 font-semibold">{latestBooking.id}</span>
                  </div>
                  <div>
                    <span className="block text-[9px] uppercase tracking-wider text-slate-400 dark:text-stone-500 font-bold">Guests Setting</span>
                    <span className="text-slate-800 dark:text-stone-200 font-semibold">{latestBooking.guests} People</span>
                  </div>
                  <div>
                    <span className="block text-[9px] uppercase tracking-wider text-slate-400 dark:text-stone-500 font-bold">Target Date</span>
                    <span className="text-slate-800 dark:text-stone-200 font-semibold">{latestBooking.date}</span>
                  </div>
                  <div>
                    <span className="block text-[9px] uppercase tracking-wider text-slate-400 dark:text-stone-500 font-bold">Target Hours</span>
                    <span className="text-slate-800 dark:text-stone-200 font-semibold">{latestBooking.time}</span>
                  </div>
                </div>

                {latestBooking.specialRequests && (
                  <div className="mt-4 pt-3 border-t border-slate-200/60 dark:border-stone-800">
                    <span className="block text-[9px] uppercase tracking-wider text-slate-400 dark:text-stone-500 font-bold">Chef request Notes</span>
                    <p className="text-[10px] text-amber-600 dark:text-amber-400 leading-normal italic mt-0.5">&ldquo;{latestBooking.specialRequests}&rdquo;</p>
                  </div>
                )}
              </div>

              {/* Close Button & WhatsApp query helper */}
              <div className="flex flex-col space-y-3">
                <button
                  id="close-success-modal"
                  onClick={() => setShowSuccessModal(false)}
                  className="w-full bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold text-sm px-4 py-3 rounded-xl transition-colors"
                >
                  Return to Website
                </button>
                
                <a
                  id="res-whatsapp-assist"
                  href={`https://wa.me/919876543210?text=Hi%20Flavor%20Haven,%20I'd%20like%20to%20confirm%20my%2520booking%20${latestBooking.id}%20for%20${latestBooking.guests}%20guests%20on%20${latestBooking.date}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#25D366] hover:underline font-bold inline-block"
                >
                  Need modifications? WhatsApp assist
                </a>
              </div>

            </div>

          </div>
        </div>
      )}

    </section>
  );
}
