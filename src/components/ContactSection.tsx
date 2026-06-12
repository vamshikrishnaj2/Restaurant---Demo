/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, CheckCircle, Smartphone } from 'lucide-react';
import { RESTAURANT_INFO } from '../data';

export default function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  
  const [showToast, setShowToast] = useState(false);

  const handleMessageSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    const feedbackItem = {
      id: 'fb_' + Date.now(),
      name,
      email,
      subject: subject || 'General Query',
      message,
      submittedAt: new Date().toISOString()
    };

    // Stashing feedback locally (Admin Ready schema sync)
    const existing = localStorage.getItem('flavor_haven_feedback');
    let dataList = [];
    if (existing) {
      try {
        dataList = JSON.parse(existing);
      } catch (err) {}
    }
    dataList.unshift(feedbackItem);
    localStorage.setItem('flavor_haven_feedback', JSON.stringify(dataList));

    setShowToast(true);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');

    setTimeout(() => {
      setShowToast(false);
    }, 4000);
  };

  return (
    <section id="contact" className="py-20 bg-stone-50 dark:bg-stone-950 transition-colors relative overflow-hidden">
      
      {/* Decorative Blur and toast element */}
      {showToast && (
        <div id="contact-success-toast" className="fixed bottom-6 right-6 z-50 bg-slate-900 border border-slate-800 text-stone-100 p-4 rounded-xl shadow-2xl flex items-center space-x-3 max-w-sm animate-fade-in-up">
          <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
          <div>
            <span className="font-bold text-xs block">Message Sent Successfully!</span>
            <span className="text-[10px] block text-stone-300">We have recorded your query locally. Flavor Haven hospitality will respond shortly!</span>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-amber-600 dark:text-amber-400 font-semibold tracking-wider uppercase text-sm block mb-3">Reach Our Desk</span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 dark:text-stone-50 tracking-tight leading-tight">
            We Would Love to Hear From You
          </h2>
          <div className="w-24 h-1 bg-amber-500 mx-auto mt-4 rounded" />
        </div>

        {/* Double Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch" id="contact-outer-grid">
          
          {/* Left Column: Direct contact info & Active Iframe Map */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6" id="contact-info-map-col">
            
            {/* Meta Cards Info Container */}
            <div className="bg-white dark:bg-stone-900 p-6 sm:p-8 rounded-3xl border border-slate-100 dark:border-stone-800 shadow-sm space-y-6">
              <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-stone-100 pb-3 border-b border-slate-100 dark:border-stone-800">
                Contact Metadata
              </h3>

              {/* Physical Address */}
              <div className="flex items-start space-x-3.5">
                <div className="p-2 bg-amber-100 dark:bg-amber-950/40 rounded-lg text-amber-600 dark:text-amber-400 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-[9px] uppercase tracking-wider text-slate-400 font-bold">Address Location</span>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-stone-300 font-medium leading-relaxed mt-0.5">
                    {RESTAURANT_INFO.location}
                  </p>
                </div>
              </div>

              {/* Phones details */}
              <div className="flex items-start space-x-3.5">
                <div className="p-2 bg-teal-100 dark:bg-teal-950/40 rounded-lg text-teal-600 dark:text-teal-400 shrink-0">
                  <Smartphone className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-[9px] uppercase tracking-wider text-slate-400 font-bold">Hotlines Connection</span>
                  <a href={`tel:${RESTAURANT_INFO.phone}`} className="block text-xs sm:text-sm text-slate-700 dark:text-stone-300 font-medium hover:text-amber-500 transition-colors mt-0.5">
                    Phone: {RESTAURANT_INFO.displayPhone}
                  </a>
                </div>
              </div>

              {/* Email details */}
              <div className="flex items-start space-x-3.5">
                <div className="p-2 bg-blue-100 dark:bg-blue-950/40 rounded-lg text-blue-600 dark:text-blue-400 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-[9px] uppercase tracking-wider text-slate-400 font-bold">Electronic Mail</span>
                  <a href={`mailto:${RESTAURANT_INFO.email}`} className="block text-xs sm:text-sm text-slate-700 dark:text-stone-300 font-medium hover:text-amber-500 transition-colors mt-0.5">
                    {RESTAURANT_INFO.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Embedded Google Maps Container */}
            <div className="rounded-3xl overflow-hidden border border-slate-150 dark:border-stone-800 shadow-xl h-72 lg:h-auto min-h-[280px]" id="google-maps-box">
              <iframe
                title="Flavor Haven Location Map in Hyderabad"
                src={RESTAURANT_INFO.googleMapsEmbed}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full grayscale dark:invert dark:opacity-85"
              />
            </div>

          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7 bg-white dark:bg-stone-900 border border-slate-100 dark:border-stone-800 p-6 sm:p-10 rounded-3xl shadow-sm">
            <h3 className="font-serif text-2xl font-bold text-slate-900 dark:text-stone-100 mb-2">
              Send a Message
            </h3>
            <p className="text-xs text-slate-400 dark:text-stone-400 mb-8 leading-normal font-sans">
              Connect for corporate bulk bookings, catering requests, custom feedback suggestions, or template customization inquiries.
            </p>

            <form onSubmit={handleMessageSubmit} className="space-y-6" id="contact-feedback-form">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Name */}
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-stone-300 mb-2">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    required
                    type="text"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-stone-50 dark:bg-stone-950 border border-slate-200 dark:border-stone-850 rounded-xl px-4 py-3.5 text-xs sm:text-sm focus:ring-2 focus:ring-amber-500/20 focus:outline-none focus:border-amber-500 text-slate-800 dark:text-stone-100"
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-stone-300 mb-2">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    required
                    type="email"
                    placeholder="vamshi@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-stone-50 dark:bg-stone-950 border border-slate-200 dark:border-stone-850 rounded-xl px-4 py-3.5 text-xs sm:text-sm focus:ring-2 focus:ring-amber-500/20 focus:outline-none focus:border-amber-500 text-slate-800 dark:text-stone-100"
                  />
                </div>
              </div>

              {/* Subject */}
              <div>
                <label htmlFor="contact-subject" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-stone-300 mb-2">
                  Subject Line
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  placeholder="e.g. Bulk Catering Quote, Template customized request..."
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full bg-stone-50 dark:bg-stone-950 border border-slate-200 dark:border-stone-850 rounded-xl px-4 py-3.5 text-xs sm:text-sm focus:ring-2 focus:ring-amber-500/20 focus:outline-none focus:border-amber-500 text-slate-800 dark:text-stone-100"
                />
              </div>

              {/* Message */}
              <div>
                <label htmlFor="contact-message" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-stone-300 mb-2">
                  Detailed Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  placeholder="Write your suggestions or inquiries inside this block..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-stone-50 dark:bg-stone-950 border border-slate-200 dark:border-stone-850 rounded-xl px-4 py-3.5 text-xs sm:text-sm focus:ring-2 focus:ring-amber-500/20 focus:outline-none focus:border-amber-500 text-slate-800 dark:text-stone-100"
                />
              </div>

              <div className="pt-2">
                <button
                  id="contact-send-btn"
                  type="submit"
                  className="w-full inline-flex items-center justify-center bg-[#0c0a09] dark:bg-amber-500 hover:bg-stone-800 dark:hover:bg-amber-600 text-white dark:text-stone-950 font-bold text-sm px-6 py-4 rounded-xl transition-all shadow active:scale-98"
                >
                  <Send className="w-4.5 h-4.5 mr-2" />
                  <span>Transmit Message</span>
                </button>
              </div>

            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
