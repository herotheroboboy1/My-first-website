import React from 'react';
import { MapPin, PhoneCall, Mail, Instagram, Facebook, Youtube, Heart, ArrowUp } from 'lucide-react';
import { SuperheroLogo } from './SuperheroLogo';
import { RESTAURANT_INFO, MENU_CATEGORIES } from '../data/restaurantData';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#0d0d0d] text-gray-300 border-t border-[#F5B82E]/25 pt-16 pb-8 overflow-hidden">
      {/* Decorative top ambient glow line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#F5B82E] to-transparent opacity-60" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-gray-800">
          
          {/* Brand Column (Col 1-5) */}
          <div className="lg:col-span-5 space-y-4">
            <div onClick={scrollToTop} className="cursor-pointer">
              <SuperheroLogo size="lg" />
            </div>

            <p className="text-xs sm:text-sm text-gray-400 leading-relaxed max-w-sm">
              Agra's premier Marvel-inspired superhero theme café. Delivering legendary crunch, molten cheese pizzas, artisan burgers, and refreshing potions on Fatehabad Road.
            </p>

            {/* Tagline Badge */}
            <div className="inline-block p-2.5 rounded-lg bg-[#141414] border border-[#E62429]/40 text-[#F5B82E] font-condensed tracking-wider uppercase font-bold text-sm">
              "POWERED BY TASTE. UNITED BY FOOD."
            </div>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={RESTAURANT_INFO.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-[#1c1c1c] border border-gray-800 flex items-center justify-center text-gray-400 hover:text-[#E62429] hover:border-[#E62429] transition-all"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={RESTAURANT_INFO.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-[#1c1c1c] border border-gray-800 flex items-center justify-center text-gray-400 hover:text-[#F5B82E] hover:border-[#F5B82E] transition-all"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={RESTAURANT_INFO.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-full bg-[#1c1c1c] border border-gray-800 flex items-center justify-center text-gray-400 hover:text-red-500 hover:border-red-500 transition-all"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Nav Links (Col 6-7) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-condensed text-base font-bold uppercase tracking-widest text-[#F5B82E]">
              Quick Jumps
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <button
                  onClick={() => onNavigate('hero')}
                  className="hover:text-white transition-colors"
                >
                  Home Universe
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="hover:text-white transition-colors"
                >
                  About The Origin
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('menu')}
                  className="hover:text-white transition-colors"
                >
                  Our Superhero Menu
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('specials')}
                  className="hover:text-white transition-colors"
                >
                  Superhero Specials
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('gallery')}
                  className="hover:text-white transition-colors"
                >
                  Visual Gallery
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('reviews')}
                  className="hover:text-white transition-colors"
                >
                  Hero Reviews
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('contact')}
                  className="hover:text-white transition-colors"
                >
                  Contact &amp; Bookings
                </button>
              </li>
            </ul>
          </div>

          {/* Menu Categories Highlight (Col 8-9) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-condensed text-base font-bold uppercase tracking-widest text-[#E62429]">
              Featured Dishes
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <button onClick={() => onNavigate('menu')} className="hover:text-white transition-colors">
                  Golden Classic Burger
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('menu')} className="hover:text-white transition-colors">
                  Golden Special Pizza
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('menu')} className="hover:text-white transition-colors">
                  Peri Peri Shaker Fries
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('menu')} className="hover:text-white transition-colors">
                  Blue Lagoon Mocktail
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('menu')} className="hover:text-white transition-colors">
                  Oreo Overload Shake
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('menu')} className="hover:text-white transition-colors">
                  Molten Chocolate Lava
                </button>
              </li>
            </ul>
          </div>

          {/* Headquarters Info (Col 10-12) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-condensed text-base font-bold uppercase tracking-widest text-[#F5B82E]">
              Agra Headquarters
            </h4>
            
            <div className="space-y-2.5 text-xs text-gray-400">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#E62429] shrink-0 mt-0.5" />
                <span>Fatehabad Road, Near Taj Nagri Phase-1, Agra, Uttar Pradesh - 282001, India</span>
              </div>

              <div className="flex items-center gap-2">
                <PhoneCall className="w-4 h-4 text-[#F5B82E] shrink-0" />
                <a href="tel:9090909090" className="hover:text-white font-mono font-bold">
                  +91 9090909090
                </a>
              </div>

              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-gray-400 shrink-0" />
                <span>thegoldenfoodagra@gmail.com</span>
              </div>

              <div className="pt-2 text-[11px] text-gray-500">
                Opening Hours: 11:00 AM – 11:30 PM (Mon - Sun)
              </div>
            </div>

            {/* Back to Top */}
            <div className="pt-3">
              <button
                onClick={scrollToTop}
                className="inline-flex items-center gap-1.5 text-xs text-[#F5B82E] hover:text-white transition-colors"
              >
                <ArrowUp className="w-3.5 h-3.5" />
                <span>Back to Top of Citadel</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <div>
            &copy; {new Date().getFullYear()} <strong className="text-gray-300">THE GOLDEN FOOD</strong>, Agra. All rights reserved.
          </div>
          <div className="flex items-center gap-1">
            <span>Original Superhero-Inspired Dining Experience in Uttar Pradesh</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
