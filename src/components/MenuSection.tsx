/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Search, Star, Flame, UtensilsCrossed, AlertCircle, ShoppingCart } from 'lucide-react';
import { MENU_ITEMS, MENU_CATEGORIES } from '../data';

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<'default' | 'price-low' | 'price-high' | 'rating'>('default');

  // Filter items based on active category and search input
  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Sort items
  const sortedItems = [...filteredItems].sort((a, b) => {
    if (sortOrder === 'price-low') return a.price - b.price;
    if (sortOrder === 'price-high') return b.price - a.price;
    if (sortOrder === 'rating') return b.rating - a.rating;
    return 0; // Default ordering
  });

  return (
    <section id="menu" className="py-20 bg-stone-50 dark:bg-stone-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-amber-600 dark:text-amber-400 font-semibold tracking-wider uppercase text-sm block mb-3">Symphony of Flavors</span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 dark:text-stone-50 tracking-tight">
            Explore Flavor Haven Menu
          </h2>
          <p className="text-slate-500 dark:text-stone-400 text-sm mt-2">
            Filter by category or query any item dynamically. Swipe tabs to uncover regional delicacies.
          </p>
          <div className="w-24 h-1 bg-amber-500 mx-auto mt-4 rounded" />
        </div>

        {/* Toolbar: Category Filters, Search Bar & Sorter */}
        <div className="space-y-6 mb-12">
          {/* Search + Sort Container */}
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between" id="menu-controls">
            {/* Elegant Search Input */}
            <div className="relative w-full md:max-w-md">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 dark:text-stone-500">
                <Search className="w-5 h-5" />
              </span>
              <input
                id="menu-search-input"
                type="text"
                placeholder="Search starters, main courses, biryanis..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white dark:bg-stone-900 rounded-xl border border-slate-200 dark:border-stone-800 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 text-slate-800 dark:text-stone-100 placeholder-slate-400 dark:placeholder-stone-500 transition-all shadow-sm"
              />
            </div>

            {/* Price/Rating Sorting Select */}
            <div className="w-full md:w-auto flex items-center space-x-3">
              <span className="text-xs font-semibold text-slate-500 dark:text-stone-400 uppercase tracking-wider shrink-0">Sort By:</span>
              <select
                id="menu-sort-select"
                value={sortOrder}
                onChange={(e: any) => setSortOrder(e.target.value)}
                className="w-full md:w-auto bg-white dark:bg-stone-900 border border-slate-200 dark:border-stone-800 px-4 py-2.5 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 text-slate-700 dark:text-stone-200"
              >
                <option value="default">In-House Recommended</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Diner Rating: 4.5+ ★</option>
              </select>
            </div>
          </div>

          {/* Premium Horizontal Scrollable Filter Tabs */}
          <div className="flex overflow-x-auto pb-2 no-scrollbar border-b border-slate-200 dark:border-stone-800 -mx-4 px-4 sm:mx-0 sm:px-0">
            <div className="flex space-x-2 md:space-x-3 shrink-0" id="category-tabs-container">
              {MENU_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    id={`tab-${category.toLowerCase().replace(/\s+/g, '-')}`}
                    onClick={() => {
                      setActiveCategory(category);
                      // Clear search query to not conflict
                      setSearchQuery('');
                    }}
                    className={`px-5 py-2.5 font-sans font-medium text-sm rounded-full tracking-wide transition-all duration-300 ${
                      isActive
                        ? 'bg-amber-500 text-[#0c0a09] font-bold shadow-md shadow-amber-500/15'
                        : 'bg-white hover:bg-stone-100 text-slate-700 dark:bg-stone-900 dark:hover:bg-stone-800 dark:text-stone-300 border border-slate-200/60 dark:border-stone-800'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Dynamic Cards Grid */}
        {sortedItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="menu-items-grid">
            {sortedItems.map((item, index) => {
              return (
                <div
                  key={item.id}
                  id={`menu-item-card-${item.id}`}
                  className="bg-white dark:bg-stone-900 rounded-2xl overflow-hidden shadow-sm border border-slate-100 dark:border-stone-800/80 hover:shadow-xl hover:border-amber-500/20 dark:hover:border-amber-400/20 transition-all duration-300 flex flex-col h-full group"
                >
                  {/* Image Holder */}
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Dark gradient blur over image top */}
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950/40 via-transparent to-stone-950/20" />

                    {/* Veg/Non-veg Dot Indicator Badge */}
                    <div className="absolute top-4 left-4 bg-white/90 dark:bg-[#0c0a09]/90 px-2.5 py-1 rounded-md flex items-center space-x-1.5 shadow-sm border border-slate-200/50 dark:border-stone-800/50 z-10">
                      <span className={`w-2.5 h-2.5 rounded-full ${item.isVeg ? 'bg-emerald-500' : 'bg-red-500'}`} />
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-700 dark:text-stone-300">
                        {item.isVeg ? 'Veg' : 'Non-Veg'}
                      </span>
                    </div>

                    {/* Spicy Level Heat Indicators */}
                    {item.spicyLevel !== undefined && item.spicyLevel > 0 && (
                      <div className="absolute top-4 right-4 bg-orange-600/90 text-white px-2 py-1 rounded-md flex items-center space-x-0.5 shadow-sm z-10">
                        {Array.from({ length: item.spicyLevel }).map((_, i) => (
                          <Flame key={i} className="w-3.5 h-3.5 fill-current" />
                        ))}
                      </div>
                    )}

                    {/* Popular Tag Overlay Badge */}
                    {item.isPopular && (
                      <div className="absolute bottom-4 left-4 bg-amber-500 text-stone-950 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow z-10">
                        🔥 Popular Selection
                      </div>
                    )}
                  </div>

                  {/* Pricing and Details Body */}
                  <div className="p-6 flex-grow flex flex-col justify-between">
                    <div>
                      {/* Name & Stars row */}
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-serif text-lg sm:text-xl font-bold text-slate-900 dark:text-stone-100 leading-tight group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                          {item.name}
                        </h3>
                        <div className="flex items-center space-x-1 shrink-0 bg-stone-50 dark:bg-stone-800/60 px-2 py-1 rounded-md border border-slate-100 dark:border-stone-800">
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                          <span className="text-xs font-bold text-slate-700 dark:text-stone-200">{item.rating}</span>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-slate-500 dark:text-stone-400 text-xs sm:text-sm leading-relaxed mb-6">
                        {item.description}
                      </p>
                    </div>

                    {/* Costing & Easy Checkout CTA */}
                    <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-stone-800">
                      <div>
                        <span className="text-slate-400 dark:text-stone-500 text-[10px] uppercase font-bold tracking-wider block">Price</span>
                        <span className="text-lg sm:text-xl font-serif font-extrabold text-slate-900 dark:text-stone-50 font-mono">
                          ₹{item.price}
                        </span>
                      </div>
                      
                      <a
                        id={`menu-order-${item.id}`}
                        href="#order-online"
                        className="inline-flex items-center space-x-1 text-xs font-bold bg-amber-500/10 hover:bg-amber-500 hover:text-[#0c0a09] text-amber-600 dark:text-amber-400 dark:hover:text-[#0c0a09] px-4 py-2.5 rounded-lg transition-all duration-200 border border-amber-500/20 hover:border-amber-500 group-hover:scale-102"
                      >
                        <ShoppingCart className="w-3.5 h-3.5" />
                        <span>Order Now</span>
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* Empty Search Fallback */
          <div className="text-center bg-white dark:bg-stone-900 py-16 px-6 rounded-2xl border border-slate-100 dark:border-stone-800 max-w-md mx-auto shadow-sm" id="menu-empty-fallback">
            <UtensilsCrossed className="w-12 h-12 text-slate-300 dark:text-stone-700 mx-auto mb-4" />
            <h3 className="text-slate-800 dark:text-stone-200 font-serif text-lg font-bold">No Delicious Matches</h3>
            <p className="text-slate-500 dark:text-stone-400 text-xs mt-2 leading-relaxed">
              We couldn&apos;t find any dishes matching &ldquo;{searchQuery}&rdquo;. Try another word or tap on the tab categories above.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('All');
              }}
              className="mt-6 inline-flex items-center space-x-1 bg-amber-500 text-white font-semibold text-xs px-4 py-2.5 rounded-full"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
