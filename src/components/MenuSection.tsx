import React, { useState, useMemo, useRef } from 'react';
import {
  Search,
  Flame,
  Star,
  Clock,
  Plus,
  Minus,
  Check,
  Filter,
  UtensilsCrossed,
  X,
  Sparkles,
  ShoppingBag
} from 'lucide-react';
import { MENU_ITEMS, MENU_CATEGORIES, SUPERHERO_COMBOS } from '../data/restaurantData';
import { MenuItem, CategoryType } from '../types';

interface MenuSectionProps {
  onAddToCart: (item: MenuItem, quantity?: number) => void;
  onUpdateQuantity: (itemId: string, delta: number) => void;
  getCartQuantity: (itemId: string) => number;
  onSelectItem: (item: MenuItem) => void;
}

// Convert combos into searchable menu items so searching "combo", "iron crunch", etc. returns them seamlessly!
const COMBO_MENU_ITEMS: MenuItem[] = SUPERHERO_COMBOS.map((combo) => ({
  id: combo.id,
  name: combo.name,
  category: combo.name.toLowerCase().includes('pizza') ? 'Pizza' : 'Burgers',
  price: combo.price,
  originalPrice: combo.originalPrice,
  description: `${combo.tagline}: ${combo.description}`,
  image: combo.image,
  isVeg: combo.isVeg,
  rating: 4.9,
  reviewCount: 310,
  preparationTime: '15 min',
  badge: combo.badge,
  ingredients: combo.itemsIncluded,
  tags: ['combo', 'specials', 'meal', combo.heroCodename.toLowerCase()]
}));

const ALL_SEARCHABLE_ITEMS: MenuItem[] = [...MENU_ITEMS, ...COMBO_MENU_ITEMS];

const POPULAR_SEARCH_KEYWORDS = [
  'Burger',
  'Pizza',
  'Peri Peri Fries',
  'Cold Coffee',
  'Oreo Shake',
  'Momos',
  'Lava Cake',
  'Combos',
  'Garlic Bread'
];

export const MenuSection: React.FC<MenuSectionProps> = ({
  onAddToCart,
  onUpdateQuantity,
  getCartQuantity,
  onSelectItem
}) => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyVeg, setOnlyVeg] = useState(false);
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');
  const searchInputRef = useRef<HTMLInputElement>(null);

  const cleanQuery = searchQuery.trim().toLowerCase();
  const isSearching = cleanQuery.length > 0;

  // Filtered & Sorted items
  const filteredItems = useMemo(() => {
    // If not searching, use standard items; if searching, include combos as well
    const pool = isSearching ? ALL_SEARCHABLE_ITEMS : MENU_ITEMS;

    return pool.filter((item) => {
      // Veg check
      if (onlyVeg && !item.isVeg) return false;

      // Category check:
      // When searching, search across ALL categories by default so user is never blocked by a previously selected tab.
      // If user wants to filter their search, they can still pick a category, but if it was left on a specific tab,
      // search searches across all items.
      if (!isSearching && selectedCategory !== 'All') {
        if (item.category !== selectedCategory) return false;
      }

      // Search check
      if (isSearching) {
        const queryTerms = cleanQuery.split(/\s+/).filter(Boolean);

        const itemCorpus = [
          item.name,
          item.category,
          item.description,
          item.badge || '',
          ...(item.ingredients || []),
          ...(item.tags || [])
        ].join(' ').toLowerCase();

        // Every term in the query must match something in the item corpus (or common variations)
        const allTermsMatch = queryTerms.every((term) => {
          if (itemCorpus.includes(term)) return true;

          // Stemming & synonym support
          // e.g. "burgers" -> "burger", "pizzas" -> "pizza", "fries" -> "fry" / "french fries"
          if (term.endsWith('s') && itemCorpus.includes(term.slice(0, -1))) return true;
          if (term.endsWith('es') && itemCorpus.includes(term.slice(0, -2))) return true;
          if (term === 'fries' && (itemCorpus.includes('fry') || itemCorpus.includes('french fries'))) return true;
          if (term === 'fry' && itemCorpus.includes('fries')) return true;
          if ((term === 'drink' || term === 'drinks' || term === 'beverage' || term === 'cold drink') &&
              (itemCorpus.includes('mocktail') || itemCorpus.includes('coffee') || itemCorpus.includes('shake') || itemCorpus.includes('drink'))) {
            return true;
          }
          if ((term === 'cake' || term === 'dessert') &&
              (itemCorpus.includes('lava') || itemCorpus.includes('brownie') || itemCorpus.includes('dessert'))) {
            return true;
          }
          if ((term === 'dumpling' || term === 'dumplings') && itemCorpus.includes('momo')) return true;
          if ((term === 'coffee' || term === 'frappe') && itemCorpus.includes('coffee')) return true;
          if ((term === 'combo' || term === 'combos' || term === 'meal') &&
              (itemCorpus.includes('combo') || itemCorpus.includes('meal') || itemCorpus.includes('special'))) {
            return true;
          }

          return false;
        });

        if (!allTermsMatch) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0; // featured default
    });
  }, [selectedCategory, cleanQuery, isSearching, onlyVeg, sortBy]);

  const handleQuickKeywordClick = (keyword: string) => {
    setSearchQuery(keyword);
    setSelectedCategory('All');
    if (searchInputRef.current) {
      searchInputRef.current.focus();
    }
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    if (searchInputRef.current) {
      searchInputRef.current.focus();
    }
  };

  return (
    <section id="menu" className="relative py-20 sm:py-28 bg-[#121212] border-t border-b border-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1e1e1e] border border-[#F5B82E]/30 text-[#F5B82E] text-xs font-bold uppercase tracking-widest mb-3">
            <UtensilsCrossed className="w-3.5 h-3.5" />
            <span>CHEF CRAFTED HEROIC SELECTIONS</span>
          </div>

          <h2 className="font-superhero text-5xl sm:text-6xl md:text-7xl text-white tracking-wider leading-none mb-4">
            OUR SUPERHERO <span className="text-[#F5B82E]">MENU</span>
          </h2>

          <p className="text-gray-300 text-base sm:text-lg font-light">
            Ten legendary categories, fresh farm-sourced ingredients, and unmistakable flavor power.
          </p>
        </div>

        {/* Filter Controls Bar: Search, Category Pills, Veg toggle, Sort */}
        <div className="space-y-4 mb-10">
          
          {/* Search Bar & Secondary Controls */}
          <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
            {/* Search Input Box */}
            <div className="relative flex-1 max-w-xl">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#F5B82E]" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search any food (e.g. burger, pizza, peri peri, cold coffee, momos)..."
                className="w-full pl-10 pr-10 py-3 rounded-xl bg-[#1a1a1a] border border-gray-700 hover:border-gray-600 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-[#F5B82E] focus:ring-1 focus:ring-[#F5B82E] transition-all shadow-inner"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-white bg-gray-800 hover:bg-gray-700 rounded-full transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Quick Filters: Veg Toggle & Sort */}
            <div className="flex items-center gap-3 justify-end shrink-0">
              {/* Veg Toggle */}
              <button
                type="button"
                onClick={() => setOnlyVeg(!onlyVeg)}
                className={`inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all border ${
                  onlyVeg
                    ? 'bg-emerald-950/70 border-emerald-500 text-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.3)]'
                    : 'bg-[#1a1a1a] border-gray-800 text-gray-300 hover:border-gray-700'
                }`}
              >
                <div className="w-3 h-3 border border-emerald-500 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                </div>
                <span>Veg Only</span>
              </button>

              {/* Sort Dropdown */}
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="appearance-none bg-[#1a1a1a] border border-gray-800 text-gray-300 text-xs font-semibold uppercase tracking-wider px-4 py-2.5 pr-8 rounded-xl focus:outline-none focus:border-[#F5B82E] cursor-pointer"
                >
                  <option value="featured">Featured First</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Top Rated (4.9+)</option>
                </select>
                <Filter className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Popular Search Keyword Pills */}
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            <span className="text-[11px] font-condensed tracking-wider uppercase text-gray-400 font-bold mr-1 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-[#F5B82E]" />
              Quick Search:
            </span>
            {POPULAR_SEARCH_KEYWORDS.map((keyword) => {
              const isSelected = cleanQuery.includes(keyword.toLowerCase());
              return (
                <button
                  key={keyword}
                  type="button"
                  onClick={() => handleQuickKeywordClick(keyword)}
                  className={`px-2.5 py-1 rounded-full text-xs transition-all ${
                    isSelected
                      ? 'bg-[#F5B82E] text-black font-bold shadow-[0_0_10px_rgba(245,184,46,0.5)]'
                      : 'bg-[#1e1e1e] text-gray-300 hover:text-white hover:bg-[#282828] border border-gray-800'
                  }`}
                >
                  {keyword}
                </button>
              );
            })}
          </div>

          {/* 10 Category Tabs */}
          <div className="pt-2">
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none border-b border-gray-800/60 -mx-4 px-4 sm:mx-0 sm:px-0">
              {MENU_CATEGORIES.map((cat) => {
                const active = !isSearching && selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => {
                      setSelectedCategory(cat);
                      if (isSearching) {
                        setSearchQuery(''); // clear query when switching categories explicitly
                      }
                    }}
                    className={`px-4 py-2 rounded-lg text-sm font-condensed tracking-wider uppercase font-bold whitespace-nowrap transition-all duration-200 ${
                      active
                        ? 'bg-gradient-to-r from-[#E62429] to-[#bf181d] text-white shadow-[0_0_15px_rgba(230,36,41,0.4)] scale-105'
                        : 'bg-[#1a1a1a] text-gray-400 hover:text-white hover:bg-[#222]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Results Banner & Active Filters Feedback */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-gray-400 mb-6 bg-[#161616] p-3 rounded-lg border border-gray-800/80">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-semibold text-white">
              Found {filteredItems.length} {filteredItems.length === 1 ? 'dish' : 'dishes'}
            </span>
            {isSearching && (
              <>
                <span className="text-gray-500">·</span>
                <span className="text-gray-300">
                  matching "<strong className="text-[#F5B82E]">{searchQuery}</strong>" (across all categories)
                </span>
              </>
            )}
            {!isSearching && selectedCategory !== 'All' && (
              <>
                <span className="text-gray-500">·</span>
                <span>in <strong className="text-[#F5B82E]">{selectedCategory}</strong></span>
              </>
            )}
            {onlyVeg && (
              <>
                <span className="text-gray-500">·</span>
                <span className="text-emerald-400 font-semibold">Veg Only</span>
              </>
            )}
          </div>

          {(isSearching || selectedCategory !== 'All' || onlyVeg) && (
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
                setOnlyVeg(false);
              }}
              className="text-[#E62429] hover:text-[#ff383f] font-semibold underline text-xs transition-colors shrink-0"
            >
              Clear all filters &amp; view full menu
            </button>
          )}
        </div>

        {/* Menu Cards Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 px-4 bg-[#161616] rounded-2xl border border-gray-800 shadow-xl max-w-2xl mx-auto">
            <div className="w-16 h-16 rounded-full bg-[#202020] border border-gray-700 flex items-center justify-center text-gray-500 mx-auto mb-4">
              <Search className="w-8 h-8 text-[#E62429]" />
            </div>
            <h3 className="font-superhero text-3xl text-white tracking-wide mb-2">
              NO DISHES MATCHED "{searchQuery}"
            </h3>
            <p className="text-xs sm:text-sm text-gray-400 leading-relaxed max-w-md mx-auto mb-6">
              Our superhero kitchen in Agra offers over 50+ legendary items. Try clicking one of our popular favorites below to find your meal:
            </p>

            {/* Recovery Keyword Suggestions */}
            <div className="flex flex-wrap justify-center gap-2 mb-6">
              {['Burgers', 'Pizza', 'French Fries', 'Momos', 'Cold Coffee', 'Shakes', 'Lava Cake'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setSearchQuery(cat);
                    setSelectedCategory('All');
                  }}
                  className="px-3.5 py-1.5 rounded-lg bg-[#222] hover:bg-[#F5B82E] hover:text-black text-xs font-semibold uppercase tracking-wider text-gray-300 transition-colors"
                >
                  {cat}
                </button>
              ))}
            </div>

            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
                setOnlyVeg(false);
              }}
              className="px-6 py-2.5 rounded-md bg-[#E62429] hover:bg-[#c7181c] text-white font-condensed text-base font-bold uppercase tracking-wider shadow-lg transition-transform active:scale-95"
            >
              View Full Menu
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item) => {
              const qtyInCart = getCartQuantity(item.id);

              return (
                <div
                  key={item.id}
                  className="group relative bg-[#181818] rounded-xl border border-gray-800/90 hover:border-[#F5B82E]/60 transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-lg hover:shadow-[0_0_20px_rgba(245,184,46,0.2)]"
                >
                  {/* Food Photograph - Clickable to open detail */}
                  <div
                    onClick={() => onSelectItem(item)}
                    className="relative h-48 w-full overflow-hidden bg-black cursor-pointer"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-transparent to-black/40" />

                    {/* Veg Indicator Top-Left */}
                    <div className="absolute top-2.5 left-2.5 p-1 rounded bg-black/75 backdrop-blur-sm border border-gray-700">
                      <div className="w-3.5 h-3.5 border-2 border-emerald-500 flex items-center justify-center p-0.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      </div>
                    </div>

                    {/* Optional Badge */}
                    {item.badge && (
                      <div className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded bg-[#F5B82E] text-black text-[10px] font-condensed font-bold uppercase shadow">
                        {item.badge}
                      </div>
                    )}

                    {/* Prep Time pill */}
                    <div className="absolute bottom-2 right-2.5 flex items-center gap-1 text-[11px] text-gray-300 bg-black/70 px-2 py-0.5 rounded backdrop-blur-sm">
                      <Clock className="w-3 h-3 text-[#F5B82E]" />
                      <span>{item.preparationTime}</span>
                    </div>
                  </div>

                  {/* Card Info */}
                  <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      {/* Rating & Category */}
                      <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
                        <span className="font-condensed uppercase tracking-wider text-[#E62429] font-bold text-[11px]">
                          {item.category}
                        </span>
                        <div className="flex items-center gap-1 text-[#F5B82E]">
                          <Star className="w-3 h-3 fill-[#F5B82E]" />
                          <span className="font-bold text-xs">{item.rating}</span>
                        </div>
                      </div>

                      {/* Item Name */}
                      <h3
                        onClick={() => onSelectItem(item)}
                        className="font-superhero text-2xl text-white tracking-wide hover:text-[#F5B82E] cursor-pointer transition-colors line-clamp-1"
                      >
                        {item.name}
                      </h3>

                      {/* Description */}
                      <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed mt-1">
                        {item.description}
                      </p>
                    </div>

                    {/* Price & Add to Cart Controls */}
                    <div className="pt-2 border-t border-gray-800/80 flex items-center justify-between">
                      <div>
                        <div className="flex items-baseline gap-1.5">
                          <span className="font-superhero text-2xl text-white font-bold">
                            ₹{item.price}
                          </span>
                          {item.originalPrice && (
                            <span className="text-xs text-gray-500 line-through">
                              ₹{item.originalPrice}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Quantity Controls / Add Button */}
                      {qtyInCart > 0 ? (
                        <div className="flex items-center bg-[#242424] border border-[#F5B82E]/50 rounded-md overflow-hidden">
                          <button
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            aria-label={`Decrease ${item.name}`}
                            className="p-1.5 text-gray-300 hover:text-white hover:bg-gray-700 transition-colors"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-2 text-xs font-bold text-white min-w-6 text-center">
                            {qtyInCart}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            aria-label={`Increase ${item.name}`}
                            className="p-1.5 text-gray-300 hover:text-white hover:bg-gray-700 transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => onAddToCart(item)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#E62429] hover:bg-[#c7181c] text-white text-xs font-condensed tracking-wider font-bold uppercase transition-all shadow-[0_0_12px_rgba(230,36,41,0.3)] transform active:scale-95"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Add</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
