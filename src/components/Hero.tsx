import React from 'react';
import { ArrowRight, Flame, Shield, Star, Sparkles, MapPin, Compass } from 'lucide-react';
import { ParticleCanvas } from './ParticleCanvas';

interface HeroProps {
  onExploreMenu: () => void;
  onOrderNow: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreMenu, onOrderNow }) => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-16">
      {/* Cinematic Background Image with dark gradient overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1920&auto=format&fit=crop"
          alt="The Golden Food Feast in Agra"
          className="w-full h-full object-cover object-center scale-105 filter brightness-40 contrast-125 transition-transform duration-1000 ease-out"
        />
        {/* Cinematic Vignette & Radial Glows */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#101010] via-[#101010]/70 to-[#101010]/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#101010] via-transparent to-[#101010]" />
        
        {/* Dramatic Marvel Red & Golden Spotlights */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#E62429]/25 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-1/3 -right-32 w-[30rem] h-[30rem] bg-[#F5B82E]/20 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-40 bg-gradient-to-t from-[#101010] to-transparent pointer-events-none" />
      </div>

      {/* Floating Golden Ember Particles */}
      <ParticleCanvas />

      {/* Main Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        {/* Superhero Location & Brand Kicker */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1c1c1c]/90 border border-[#F5B82E]/40 text-xs sm:text-sm font-semibold tracking-widest uppercase text-gray-200 shadow-[0_0_15px_rgba(245,184,46,0.25)] mb-6 animate-pulse">
          <MapPin className="w-3.5 h-3.5 text-[#E62429]" />
          <span>Fatehabad Road · Agra, Uttar Pradesh</span>
          <span className="text-[#F5B82E]">·</span>
          <span className="text-[#F5B82E]">Marvel-Inspired Superhero Café</span>
        </div>

        {/* Brand Name Title */}
        <div className="relative mb-3">
          <span className="font-condensed text-xl sm:text-2xl lg:text-3xl font-bold tracking-[0.35em] text-[#E62429] uppercase drop-shadow-[0_0_12px_rgba(230,36,41,0.6)]">
            WELCOME TO
          </span>
          <h1 className="font-superhero text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-wider text-white font-black leading-none drop-shadow-[0_8px_30px_rgba(0,0,0,0.9)]">
            THE <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F5B82E] via-[#ffd56b] to-[#F5B82E] drop-shadow-[0_0_35px_rgba(245,184,46,0.6)]">GOLDEN</span> FOOD
          </h1>
        </div>

        {/* Main Heading & Subheading */}
        <div className="max-w-3xl mx-auto">
          <p className="font-condensed text-2xl sm:text-3xl md:text-4xl uppercase tracking-widest text-gray-100 font-semibold mb-3">
            "ENTER THE WORLD OF GREAT TASTE."
          </p>
          <p className="text-base sm:text-lg md:text-xl text-gray-300 font-light leading-relaxed max-w-2xl mx-auto">
            Every Bite Has a Superpower. Every Meal Is an Adventure.
          </p>
        </div>

        {/* Prominent CTA Buttons */}
        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full sm:w-auto">
          {/* Button 1: EXPLORE OUR MENU */}
          <button
            onClick={onExploreMenu}
            className="w-full sm:w-auto group relative inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-[#E62429] to-[#b81b20] hover:from-[#ff2b31] hover:to-[#E62429] text-white font-bold tracking-wider uppercase font-condensed text-xl rounded-md shadow-[0_0_25px_rgba(230,36,41,0.5)] hover:shadow-[0_0_40px_rgba(230,36,41,0.8)] transition-all duration-300 transform hover:-translate-y-1 active:translate-y-0 clip-badge"
          >
            <Flame className="w-5 h-5 text-[#F5B82E] transition-transform group-hover:scale-125" />
            <span>EXPLORE OUR MENU</span>
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </button>

          {/* Button 2: ORDER YOUR FOOD */}
          <button
            onClick={onOrderNow}
            className="w-full sm:w-auto group relative inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#181818]/90 hover:bg-[#202020] text-[#F5B82E] hover:text-white font-bold tracking-wider uppercase font-condensed text-xl rounded-md border-2 border-[#F5B82E] hover:border-[#ffd56b] shadow-[0_0_20px_rgba(245,184,46,0.3)] hover:shadow-[0_0_35px_rgba(245,184,46,0.6)] transition-all duration-300 transform hover:-translate-y-1 active:translate-y-0 clip-badge"
          >
            <Sparkles className="w-5 h-5 text-[#F5B82E] group-hover:rotate-12 transition-transform" />
            <span>ORDER YOUR FOOD</span>
          </button>
        </div>

        {/* Feature Badges Grid */}
        <div className="mt-12 sm:mt-16 pt-8 border-t border-gray-800/80 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-8 w-full max-w-4xl text-left">
          <div className="flex items-center gap-3 p-3 rounded-lg bg-[#141414]/80 border border-gray-800">
            <div className="p-2 rounded bg-[#E62429]/20 text-[#E62429]">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <div className="font-condensed text-lg font-bold text-white tracking-wide">100% FRESH</div>
              <div className="text-xs text-gray-400">Zero Frozen Patties</div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-lg bg-[#141414]/80 border border-gray-800">
            <div className="p-2 rounded bg-[#F5B82E]/20 text-[#F5B82E]">
              <Star className="w-5 h-5 fill-[#F5B82E]" />
            </div>
            <div>
              <div className="font-condensed text-lg font-bold text-white tracking-wide">4.9★ HERO TASTE</div>
              <div className="text-xs text-gray-400">Over 1,200+ Reviews</div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-lg bg-[#141414]/80 border border-gray-800">
            <div className="p-2 rounded bg-[#E62429]/20 text-[#E62429]">
              <Flame className="w-5 h-5" />
            </div>
            <div>
              <div className="font-condensed text-lg font-bold text-white tracking-wide">FIREWOOD & GRILL</div>
              <div className="text-xs text-gray-400">Crispy Stone Crusts</div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-lg bg-[#141414]/80 border border-gray-800">
            <div className="p-2 rounded bg-[#F5B82E]/20 text-[#F5B82E]">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <div className="font-condensed text-lg font-bold text-white tracking-wide">AGRA's FIRST</div>
              <div className="text-xs text-gray-400">Superhero Universe Cafe</div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Bottom Angled Transition */}
      <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-[#101010] to-transparent pointer-events-none" />
    </section>
  );
};
