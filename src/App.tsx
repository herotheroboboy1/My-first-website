/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { SuperheroSpecials } from './components/SuperheroSpecials';
import { MenuSection } from './components/MenuSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { FoodGallery } from './components/FoodGallery';
import { ReviewsSection } from './components/ReviewsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { ItemDetailModal } from './components/ItemDetailModal';
import { SuperheroIntro } from './components/SuperheroIntro';
import { CartItem, MenuItem, ComboItem } from './types';
import { RESTAURANT_INFO } from './data/restaurantData';
import { soundManager } from './utils/soundEffects';
import {
  ShoppingBag,
  PhoneCall,
  MessageCircle,
  Volume2,
  VolumeX,
  Sparkles,
  Zap,
  Check
} from 'lucide-react';

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('the_golden_food_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Sync cart to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('the_golden_food_cart', JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  // Toast Helper
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 2500);
  };

  // Sound toggle
  const toggleSound = () => {
    const muted = soundManager.toggleMute();
    setIsMuted(muted);
    showToast(muted ? 'Sound FX Muted' : 'Sound FX Activated ⚡');
  };

  // Add standard menu item
  const handleAddToCart = (item: MenuItem, quantity: number = 1, customization?: string) => {
    soundManager.playHeroChime();
    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (ci) => ci.itemId === item.id && ci.customization === (customization || undefined)
      );

      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += quantity;
        return updated;
      } else {
        const newEntry: CartItem = {
          id: `cart-${item.id}-${Date.now()}`,
          itemId: item.id,
          name: item.name,
          price: item.price,
          quantity,
          image: item.image,
          isVeg: item.isVeg,
          customization
        };
        return [...prev, newEntry];
      }
    });

    showToast(`Added "${item.name}" to tray!`);
  };

  // Add superhero combo
  const handleAddComboToCart = (combo: ComboItem) => {
    soundManager.playHeroChime();
    setCart((prev) => {
      const existingIdx = prev.findIndex((ci) => ci.itemId === combo.id);
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += 1;
        return updated;
      } else {
        const newEntry: CartItem = {
          id: `cart-${combo.id}-${Date.now()}`,
          itemId: combo.id,
          name: combo.name,
          price: combo.price,
          quantity: 1,
          image: combo.image,
          isVeg: combo.isVeg,
          isCombo: true
        };
        return [...prev, newEntry];
      }
    });

    showToast(`Assembled "${combo.name}"!`);
  };

  // Update item quantity in cart
  const handleUpdateQuantity = (cartEntryIdOrItemId: string, delta: number) => {
    soundManager.playClick();
    setCart((prev) => {
      return prev
        .map((item) => {
          if (item.id === cartEntryIdOrItemId || item.itemId === cartEntryIdOrItemId) {
            const nextQty = item.quantity + delta;
            return nextQty > 0 ? { ...item, quantity: nextQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[];
    });
  };

  const handleRemoveItem = (cartEntryId: string) => {
    soundManager.playClick();
    setCart((prev) => prev.filter((item) => item.id !== cartEntryId));
    showToast('Item removed from tray');
  };

  const handleClearCart = () => {
    soundManager.playClick();
    setCart([]);
    showToast('Tray cleared');
  };

  // Get current quantity of an item across the cart
  const getCartQuantity = (itemId: string): number => {
    return cart
      .filter((ci) => ci.itemId === itemId)
      .reduce((sum, ci) => sum + ci.quantity, 0);
  };

  const totalCartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  // Smooth scroll handler
  const handleNavigate = (sectionId: string) => {
    soundManager.playClick();
    const elem = document.getElementById(sectionId);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#101010] text-white flex flex-col selection:bg-[#E62429] selection:text-white">
      {/* Cinematic Intro Splash Screen */}
      {showIntro && <SuperheroIntro onComplete={() => setShowIntro(false)} />}

      {/* Top Heroic Announcement Ticker */}
      <div className="bg-gradient-to-r from-[#9b1317] via-[#E62429] to-[#b31418] text-white text-[11px] sm:text-xs font-semibold py-1.5 px-4 text-center tracking-wider flex items-center justify-center gap-3 shadow-md z-40 relative">
        <div className="flex items-center gap-1.5 font-condensed uppercase tracking-widest text-white">
          <Zap className="w-3.5 h-3.5 fill-[#F5B82E] text-[#F5B82E]" />
          <span>HERO SPECIAL:</span>
        </div>
        <span className="hidden sm:inline">
          Order Online &amp; Get FREE Delivery in Agra Above ₹499! Use Code: <strong className="underline decoration-[#F5B82E] font-bold">HERO20</strong> for 20% OFF
        </span>
        <span className="sm:hidden">
          Use Code <strong className="underline">HERO20</strong> for 20% OFF in Agra!
        </span>
        <a
          href="tel:9090909090"
          className="ml-2 font-mono font-bold bg-black/30 px-2 py-0.5 rounded text-[10px] sm:text-xs hover:bg-black/50 transition-colors"
        >
          Call 9090909090
        </a>
      </div>

      {/* Sticky Navigation Bar */}
      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onNavigate={handleNavigate}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* 1. Hero Section */}
        <Hero
          onExploreMenu={() => handleNavigate('menu')}
          onOrderNow={() => {
            if (cart.length > 0) {
              setIsCartOpen(true);
            } else {
              handleNavigate('menu');
            }
          }}
        />

        {/* 2. About Us Section */}
        <AboutSection />

        {/* 3. Superhero Specials (Combos) */}
        <SuperheroSpecials
          onAddComboToCart={handleAddComboToCart}
          isInCart={(id) => getCartQuantity(id) > 0}
        />

        {/* 4. Our Superhero Menu */}
        <MenuSection
          onAddToCart={handleAddToCart}
          onUpdateQuantity={handleUpdateQuantity}
          getCartQuantity={getCartQuantity}
          onSelectItem={(item) => setSelectedItem(item)}
        />

        {/* 5. Why Choose The Golden Food */}
        <WhyChooseUs />

        {/* 6. Food & Cafe Gallery */}
        <FoodGallery />

        {/* 7. Customer Reviews */}
        <ReviewsSection />

        {/* 8. Contact & Table Bookings */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Slide-over Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Item Detail & Customization Modal */}
      <ItemDetailModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onAddToCart={handleAddToCart}
        currentCartQty={selectedItem ? getCartQuantity(selectedItem.id) : 0}
      />

      {/* Toast Notification Banner */}
      {toastMessage && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-full bg-[#1b1b1b] border border-[#F5B82E] text-white text-xs sm:text-sm font-semibold tracking-wide shadow-[0_0_25px_rgba(245,184,46,0.5)] flex items-center gap-2 animate-bounce">
          <Check className="w-4 h-4 text-[#F5B82E]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Floating Action Controls on Bottom-Right */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 pointer-events-none">
        {/* Floating Sound Toggle */}
        <button
          onClick={toggleSound}
          aria-label={isMuted ? 'Unmute Sound FX' : 'Mute Sound FX'}
          className="pointer-events-auto p-2.5 rounded-full bg-[#1c1c1c]/90 hover:bg-[#252525] text-gray-300 hover:text-[#F5B82E] border border-gray-700 shadow-lg backdrop-blur-md transition-all group"
          title={isMuted ? 'Unmute Sound' : 'Mute Sound'}
        >
          {isMuted ? (
            <VolumeX className="w-4 h-4" />
          ) : (
            <Volume2 className="w-4 h-4 text-[#F5B82E]" />
          )}
        </button>

        {/* Floating WhatsApp Quick Action */}
        <a
          href={`https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=Hi%20The%20Golden%20Food,%20I%20would%20like%20to%20order%20food!`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Direct WhatsApp Order"
          className="pointer-events-auto p-3.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-[0_0_20px_rgba(16,185,129,0.5)] transition-all transform hover:scale-110 active:scale-95 group"
          title="Direct WhatsApp Order"
        >
          <MessageCircle className="w-6 h-6 fill-white" />
        </a>

        {/* Floating Cart Button (when items present) */}
        {totalCartCount > 0 && (
          <button
            onClick={() => setIsCartOpen(true)}
            aria-label="Open Cart"
            className="pointer-events-auto relative p-3.5 rounded-full bg-gradient-to-r from-[#E62429] to-[#bf181d] text-white shadow-[0_0_25px_rgba(230,36,41,0.6)] transition-all transform hover:scale-110 active:scale-95 animate-pulse"
          >
            <ShoppingBag className="w-6 h-6" />
            <span className="absolute -top-1.5 -right-1.5 bg-[#F5B82E] text-black font-extrabold text-xs w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#101010]">
              {totalCartCount}
            </span>
          </button>
        )}
      </div>
    </div>
  );
}
