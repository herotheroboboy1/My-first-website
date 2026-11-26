import React, { useState } from 'react';
import { Camera, Maximize2, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/restaurantData';
import { GalleryItem } from '../types';

export const FoodGallery: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);

  const categories = ['All', 'Burgers', 'Pizzas', 'Drinks', 'Desserts', 'Ambience'];

  const filteredGallery = GALLERY_ITEMS.filter((item) => {
    if (selectedCategory === 'All') return true;
    if (selectedCategory === 'Burgers') return item.category.toLowerCase().includes('burger');
    if (selectedCategory === 'Pizzas') return item.category.toLowerCase().includes('pizza');
    if (selectedCategory === 'Drinks') return item.category.toLowerCase().includes('drink') || item.category.toLowerCase().includes('shake');
    if (selectedCategory === 'Desserts') return item.category.toLowerCase().includes('dessert');
    if (selectedCategory === 'Ambience') return item.category.toLowerCase().includes('ambience');
    return true;
  });

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeImageIndex === null) return;
    setActiveImageIndex((activeImageIndex - 1 + filteredGallery.length) % filteredGallery.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeImageIndex === null) return;
    setActiveImageIndex((activeImageIndex + 1) % filteredGallery.length);
  };

  const activeItem = activeImageIndex !== null ? filteredGallery[activeImageIndex] : null;

  return (
    <section id="gallery" className="relative py-20 sm:py-28 bg-[#121212]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1e1e1e] border border-gray-800 text-[#E62429] text-xs font-bold uppercase tracking-widest mb-3">
            <Camera className="w-3.5 h-3.5" />
            <span>VISUAL CHRONICLES</span>
          </div>

          <h2 className="font-superhero text-5xl sm:text-6xl md:text-7xl text-white tracking-wider leading-none mb-4">
            FOOD &amp; CAFÉ <span className="text-[#F5B82E]">GALLERY</span>
          </h2>

          <p className="text-gray-300 text-base sm:text-lg font-light">
            Feast your eyes on the heroics of our kitchen and the cinematic atmosphere of our Agra café.
          </p>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-condensed tracking-wider uppercase font-bold transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#F5B82E] text-black shadow-[0_0_15px_rgba(245,184,46,0.4)]'
                    : 'bg-[#1e1e1e] text-gray-400 hover:text-white hover:bg-[#282828]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {filteredGallery.map((item, index) => (
            <div
              key={item.id}
              onClick={() => setActiveImageIndex(index)}
              className="group relative h-64 sm:h-72 rounded-xl overflow-hidden bg-black cursor-pointer border border-gray-800/80 hover:border-[#F5B82E]/60 transition-all duration-300 shadow-lg hover:shadow-[0_0_20px_rgba(245,184,46,0.25)]"
            >
              {/* Image */}
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

              {/* Hover Zoom Icon */}
              <div className="absolute top-3 right-3 p-2 rounded-full bg-black/60 text-white opacity-0 group-hover:opacity-100 transition-opacity transform group-hover:scale-105">
                <Maximize2 className="w-4 h-4 text-[#F5B82E]" />
              </div>

              {/* Bottom Details */}
              <div className="absolute bottom-3 left-4 right-4 transform group-hover:-translate-y-1 transition-transform">
                <span className="text-[10px] font-condensed tracking-widest uppercase font-bold text-[#E62429]">
                  {item.category}
                </span>
                <h3 className="font-superhero text-2xl text-white tracking-wide leading-tight">
                  {item.title}
                </h3>
                <p className="text-xs text-gray-300 line-clamp-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fadeIn"
          onClick={() => setActiveImageIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#181818] border border-[#F5B82E]/40 rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setActiveImageIndex(null)}
              aria-label="Close Lightbox"
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/70 text-white hover:bg-[#E62429] transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Left / Right Nav Buttons */}
            <button
              onClick={handlePrev}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-black/70 text-white hover:bg-[#F5B82E] hover:text-black transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={handleNext}
              aria-label="Next image"
              className="absolute right-3 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-black/70 text-white hover:bg-[#F5B82E] hover:text-black transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Image Preview */}
            <div className="relative max-h-[70vh] bg-black flex items-center justify-center overflow-hidden">
              <img
                src={activeItem.image}
                alt={activeItem.title}
                className="max-h-[70vh] w-auto max-w-full object-contain"
              />
            </div>

            {/* Caption Banner */}
            <div className="p-5 bg-[#141414] border-t border-gray-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-xs font-condensed tracking-wider uppercase text-[#E62429] font-bold">
                  {activeItem.category}
                </span>
                <h4 className="font-superhero text-3xl text-white tracking-wide">
                  {activeItem.title}
                </h4>
                <p className="text-xs text-gray-300 mt-0.5">
                  {activeItem.description}
                </p>
              </div>

              <div className="text-xs text-gray-500 font-condensed uppercase tracking-wider">
                Photo {activeImageIndex! + 1} of {filteredGallery.length}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
