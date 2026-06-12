/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Camera, Image as ImageIcon, Eye } from 'lucide-react';
import { GALLERY_ITEMS } from '../data';

export default function GallerySection() {
  const [filterCategory, setFilterCategory] = useState<'all' | 'food' | 'dining' | 'kitchen' | 'events'>('all');

  const categories = [
    { value: 'all', label: 'All Photos' },
    { value: 'food', label: 'Culinary Art' },
    { value: 'dining', label: 'Luxury Dining' },
    { value: 'kitchen', label: 'The Fire Kitchen' },
    { value: 'events', label: 'Historic Events' }
  ];

  const filteredItems = filterCategory === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === filterCategory);

  return (
    <section id="gallery" className="py-20 bg-white dark:bg-[#0c0a09] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-amber-600 dark:text-amber-400 font-semibold tracking-wider uppercase text-sm block mb-3">Snapshots of Luxury</span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 dark:text-stone-50 tracking-tight leading-tight">
            Our Atmosphere & Culinary Gallery
          </h2>
          <p className="text-slate-500 dark:text-stone-400 text-sm mt-3">
            Peek inside our pristine open-glass kitchen, cozy booths, luxury grand banquets, and award-winning preparations.
          </p>
          <div className="w-24 h-1 bg-amber-500 mx-auto mt-4 rounded" />
        </div>

        {/* Categories filters */}
        <div className="flex items-center justify-center flex-wrap gap-2.5 mb-12" id="gallery-filters-container">
          {categories.map((cat) => {
            const isActive = filterCategory === cat.value;
            return (
              <button
                key={cat.value}
                id={`gallery-filter-${cat.value}`}
                onClick={() => setFilterCategory(cat.value as any)}
                className={`px-4 py-2 text-xs font-semibold rounded-full uppercase tracking-wider transition-all duration-300 ${
                  isActive
                    ? 'bg-amber-500 text-stone-950 font-bold shadow-md'
                    : 'bg-stone-100 hover:bg-stone-200 text-slate-600 dark:bg-stone-900 dark:hover:bg-stone-850 dark:text-stone-300'
                }`}
              >
                {cat.value === 'all' ? <ImageIcon className="w-3.5 h-3.5 inline mr-1" /> : <Camera className="w-3.5 h-3.5 inline mr-1" />}
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Masonry Style Columns */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6" id="gallery-masonry-grid">
          {filteredItems.map((item, index) => {
            return (
              <div
                key={item.id}
                id={`gallery-card-${item.id}`}
                className="relative overflow-hidden rounded-2xl border border-slate-100 dark:border-stone-800 shadow-sm break-inside-avoid group cursor-pointer"
              >
                {/* Image element */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full object-cover rounded-2xl group-hover:scale-[1.03] transition-transform duration-500 bg-stone-150"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />

                {/* Cover Overlay holding labels */}
                <div className="absolute inset-0 bg-stone-950/80 rounded-2xl flex flex-col justify-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
                    <span className="text-[9px] uppercase font-bold tracking-widest text-amber-400 font-mono">
                      Category • {item.category}
                    </span>
                    
                    <h3 className="font-serif text-base sm:text-lg font-bold text-white mb-2 leading-tight">
                      {item.title}
                    </h3>

                    <span className="inline-flex items-center space-x-1 text-[10px] text-stone-400 font-sans font-medium">
                      <Eye className="w-3.5 h-3.5 mr-0.5" />
                      <span>Inspected Atmosphere</span>
                    </span>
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
