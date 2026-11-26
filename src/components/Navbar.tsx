import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu as MenuIcon, X, PhoneCall, Zap, Search } from 'lucide-react';
import { SuperheroLogo } from './SuperheroLogo';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onNavigate: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  onOpenCart,
  onNavigate
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [prevCount, setPrevCount] = useState(cartCount);
  const [animateCart, setAnimateCart] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Trigger bounce animation when cart count increases
  useEffect(() => {
    if (cartCount > prevCount) {
      setAnimateCart(true);
      const timer = setTimeout(() => setAnimateCart(false), 600);
      return () => clearTimeout(timer);
    }
    setPrevCount(cartCount);
  }, [cartCount, prevCount]);

  const navLinks = [
    { label: 'Home', id: 'hero' },
    { label: 'About Us', id: 'about' },
    { label: 'Our Menu', id: 'menu' },
    { label: 'Superhero Specials', id: 'specials' },
    { label: 'Gallery', id: 'gallery' },
    { label: 'Reviews', id: 'reviews' },
    { label: 'Contact', id: 'contact' },
  ];

  const handleLinkClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#101010]/95 backdrop-blur-md border-b border-[#F5B82E]/20 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.8)]'
            : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div onClick={() => handleLinkClick('hero')}>
              <SuperheroLogo size="md" />
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-7">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className="text-sm font-medium text-gray-300 hover:text-[#F5B82E] transition-colors relative group py-1 tracking-wider uppercase font-condensed text-base"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-[#E62429] to-[#F5B82E] transition-all duration-300 group-hover:w-full" />
                </button>
              ))}
            </nav>

            {/* Action Buttons & Cart */}
            <div className="flex items-center gap-3 sm:gap-4">
              {/* Call Hotline Quick Link */}
              <a
                href="tel:9090909090"
                className="hidden sm:flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border border-gray-700 bg-[#1A1A1A] hover:border-[#E62429] hover:text-[#F5B82E] transition-all"
                title="Call The Golden Food"
              >
                <PhoneCall className="w-3.5 h-3.5 text-[#E62429]" />
                <span>9090909090</span>
              </a>

              {/* Quick Search Menu button */}
              <button
                onClick={() => {
                  handleLinkClick('menu');
                  setTimeout(() => {
                    const input = document.querySelector('input[placeholder*="Search"]') as HTMLInputElement;
                    if (input) input.focus();
                  }, 300);
                }}
                aria-label="Search Menu"
                className="p-2.5 rounded-lg bg-[#1c1c1c] border border-gray-700/80 hover:border-[#F5B82E] text-gray-300 hover:text-[#F5B82E] transition-all"
                title="Search Menu"
              >
                <Search className="w-4 h-4" />
              </button>

              {/* Cart Button */}
              <button
                onClick={onOpenCart}
                aria-label={`View cart with ${cartCount} items`}
                className={`relative p-2.5 rounded-lg bg-[#1c1c1c] border border-gray-700/80 hover:border-[#F5B82E] hover:text-[#F5B82E] text-white transition-all group ${
                  animateCart ? 'scale-110 border-[#F5B82E] glow-gold' : ''
                }`}
              >
                <ShoppingBag className="w-5 h-5 transition-transform group-hover:scale-105" />
                {cartCount > 0 && (
                  <span
                    className={`absolute -top-2 -right-2 bg-gradient-to-r from-[#E62429] to-[#c7181c] text-white font-bold text-xs min-w-5 h-5 px-1 rounded-full flex items-center justify-center border border-[#101010] shadow-[0_0_10px_rgba(230,36,41,0.8)] ${
                      animateCart ? 'animate-bounce' : ''
                    }`}
                  >
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Order Now CTA Button */}
              <button
                onClick={() => handleLinkClick('menu')}
                className="relative hidden sm:inline-flex items-center justify-center gap-1.5 px-5 py-2.5 text-sm font-bold tracking-wider uppercase text-black bg-gradient-to-r from-[#F5B82E] to-[#f7c858] hover:from-[#f7c858] hover:to-[#F5B82E] rounded-md shadow-[0_0_20px_rgba(245,184,46,0.35)] hover:shadow-[0_0_28px_rgba(245,184,46,0.55)] transition-all transform hover:-translate-y-0.5 active:translate-y-0 font-condensed text-base"
              >
                <Zap className="w-4 h-4 fill-black" />
                <span>Order Now</span>
              </button>

              {/* Mobile Hamburger Toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle navigation menu"
                className="lg:hidden p-2 text-gray-300 hover:text-white focus:outline-none focus:ring-1 focus:ring-[#F5B82E] rounded"
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6 text-[#E62429]" />
                ) : (
                  <MenuIcon className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Menu Panel */}
          <div className="fixed top-0 right-0 bottom-0 w-72 bg-[#121212] border-l border-[#F5B82E]/30 p-6 flex flex-col justify-between shadow-2xl z-50">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-gray-800">
                <SuperheroLogo size="sm" />
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 text-gray-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-6 flex flex-col gap-2">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => handleLinkClick(link.id)}
                    className="text-left px-3 py-3 rounded-lg text-lg font-condensed tracking-wider uppercase text-gray-300 hover:bg-[#1E1E1E] hover:text-[#F5B82E] border-l-2 border-transparent hover:border-[#E62429] transition-all"
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-gray-800 flex flex-col gap-3">
              <a
                href="tel:9090909090"
                className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#1a1a1a] text-gray-200 border border-gray-700 text-sm font-medium"
              >
                <PhoneCall className="w-4 h-4 text-[#E62429]" />
                <span>Call Hotline: 9090909090</span>
              </a>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCart();
                }}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-md bg-[#E62429] hover:bg-[#c7181c] text-white font-bold tracking-wider uppercase font-condensed text-base shadow-[0_0_15px_rgba(230,36,41,0.4)]"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>View Cart ({cartCount})</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
