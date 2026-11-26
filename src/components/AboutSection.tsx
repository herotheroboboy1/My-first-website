import React, { useState } from 'react';
import { Sparkles, Utensils, HeartHandshake, Award, X, MapPin, CheckCircle2, ShieldAlert } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

export const AboutSection: React.FC = () => {
  const [showStoryModal, setShowStoryModal] = useState(false);

  return (
    <section id="about" className="relative py-20 sm:py-28 bg-[#121212] overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/2 -left-40 w-96 h-96 bg-[#E62429]/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-[#F5B82E]/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Visual Imagery Grid (Left Column) */}
          <div className="lg:col-span-6 relative">
            {/* Superhero glowing border backdrop */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-[#E62429] via-transparent to-[#F5B82E] rounded-2xl opacity-30 blur-xl" />

            <div className="relative grid grid-cols-2 gap-4">
              {/* Image 1: Gourmet Burger preparation */}
              <div className="space-y-4">
                <div className="relative overflow-hidden rounded-xl border border-gray-800 shadow-2xl group">
                  <img
                    src="https://images.unsplash.com/photo-1586190848861-99aa4a171e90?q=80&w=800&auto=format&fit=crop"
                    alt="Cheesy Burger at The Golden Food"
                    className="w-full h-56 sm:h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />
                  <div className="absolute bottom-3 left-3 text-xs font-condensed tracking-wider uppercase font-bold text-[#F5B82E]">
                    Handcrafted Artisan Buns
                  </div>
                </div>

                {/* Stat Box */}
                <div className="p-5 rounded-xl bg-[#1A1A1A] border border-[#F5B82E]/30 shadow-lg flex flex-col justify-center">
                  <div className="flex items-center gap-2 text-[#E62429] mb-1">
                    <Sparkles className="w-5 h-5 text-[#F5B82E]" />
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-300">Agra Landmark</span>
                  </div>
                  <div className="font-superhero text-3xl sm:text-4xl text-white tracking-wide">
                    SUPERHERO CAFÉ
                  </div>
                  <p className="text-xs text-gray-400 mt-1">
                    Where Marvel cinematic energy meets modern culinary craftsmanship.
                  </p>
                </div>
              </div>

              {/* Image 2: Stone fired pizza & Cafe Vibe */}
              <div className="space-y-4 pt-6 sm:pt-10">
                <div className="p-5 rounded-xl bg-gradient-to-br from-[#E62429]/20 to-[#1A1A1A] border border-[#E62429]/40 shadow-lg">
                  <div className="font-superhero text-4xl sm:text-5xl text-[#F5B82E] leading-none mb-1">
                    100%
                  </div>
                  <div className="font-condensed text-base font-bold text-white uppercase tracking-wider">
                    Fresh & Preservative Free
                  </div>
                  <p className="text-xs text-gray-400 mt-1">
                    Fresh ingredients sourced daily from local Agra markets.
                  </p>
                </div>

                <div className="relative overflow-hidden rounded-xl border border-gray-800 shadow-2xl group">
                  <img
                    src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800&auto=format&fit=crop"
                    alt="The Golden Food Cafe Interior Ambience"
                    className="w-full h-56 sm:h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />
                  <div className="absolute bottom-3 left-3 text-xs font-condensed tracking-wider uppercase font-bold text-[#E62429]">
                    Cinematic Dark Ambiance
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Text Content (Right Column) */}
          <div className="lg:col-span-6 space-y-6">
            {/* Kicker */}
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.25em] text-[#E62429] uppercase">
              <span className="w-8 h-0.5 bg-[#E62429]" />
              <span>THE GOLDEN FOOD CHRONICLES</span>
            </div>

            {/* Main Heading */}
            <h2 className="font-superhero text-4xl sm:text-5xl md:text-6xl text-white tracking-wide leading-tight">
              NOT JUST FOOD. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F5B82E] via-[#ffd700] to-[#E62429]">
                IT'S A SUPER EXPERIENCE.
              </span>
            </h2>

            {/* Brand Story Body */}
            <div className="space-y-4 text-gray-300 text-sm sm:text-base leading-relaxed">
              <p>
                Nestled on the vibrant <strong className="text-white">Fatehabad Road in Agra</strong>, just minutes away from the iconic Taj Mahal corridor, <strong className="text-[#F5B82E]">THE GOLDEN FOOD</strong> was born from a singular heroic mission: to rescue food lovers from mundane dining and deliver an adrenaline-pumping comic-verse experience.
              </p>
              <p>
                Every recipe in our kitchen is crafted like a superpower formula—from our towering stacked smash burgers and crispy hand-stretched stone pizzas to our electrifying mocktails and decadent molten lava cakes.
              </p>
              <p>
                We believe great meals bring people together. Whether you're assembling your friend squad for a late-night feast, hanging out after sightseeing in historic Agra, or celebrating a family victory, we guarantee legendary flavors and superhero hospitality.
              </p>
            </div>

            {/* Core Values Bullet Points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded bg-[#F5B82E]/10 text-[#F5B82E] shrink-0 mt-0.5">
                  <Utensils className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-condensed text-base font-bold text-white uppercase tracking-wider">Secret Spice Alchemy</h4>
                  <p className="text-xs text-gray-400">Custom in-house spice rubs & slow-cooked sauces.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded bg-[#E62429]/10 text-[#E62429] shrink-0 mt-0.5">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-condensed text-base font-bold text-white uppercase tracking-wider">Superfresh Promise</h4>
                  <p className="text-xs text-gray-400">No frozen shortcuts. Pure butter & artisan breads.</p>
                </div>
              </div>
            </div>

            {/* Learn More Button */}
            <div className="pt-4 flex items-center gap-4">
              <button
                onClick={() => setShowStoryModal(true)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#1E1E1E] hover:bg-[#252525] border border-[#F5B82E]/50 text-[#F5B82E] hover:text-white font-condensed text-lg uppercase tracking-wider font-bold transition-all shadow-[0_0_15px_rgba(245,184,46,0.2)] hover:shadow-[0_0_25px_rgba(245,184,46,0.4)]"
              >
                <span>LEARN MORE ABOUT US</span>
                <Sparkles className="w-4 h-4 text-[#F5B82E]" />
              </button>

              <span className="text-xs text-gray-400">
                Open Daily: 11:00 AM – 11:30 PM
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Learn More Modal Dialog */}
      {showStoryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="relative w-full max-w-2xl bg-[#161616] border border-[#F5B82E]/40 rounded-xl p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
            {/* Close Button */}
            <button
              onClick={() => setShowStoryModal(false)}
              className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white bg-[#222] rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Content */}
            <div className="flex items-center gap-2 text-[#E62429] text-xs font-bold tracking-widest uppercase mb-2">
              <Sparkles className="w-4 h-4 text-[#F5B82E]" />
              <span>THE ORIGIN STORY</span>
            </div>

            <h3 className="font-superhero text-3xl sm:text-4xl text-white tracking-wide mb-4">
              HOW THE GOLDEN FOOD WAS BORN IN AGRA
            </h3>

            <div className="space-y-4 text-gray-300 text-sm leading-relaxed border-t border-gray-800 pt-4">
              <p>
                In 2024, our founders noticed that while Agra was globally renowned for its heritage monuments and traditional sweets, the city lacked a high-octane modern dining universe for youth, families, and superhero fans.
              </p>
              <p>
                We set out to create a sanctuary where the spirit of heroism isn't just painted on the walls—it's infused into every single ingredient.
              </p>

              <div className="p-4 rounded-lg bg-[#202020] border-l-4 border-[#F5B82E] my-4">
                <h5 className="font-condensed text-lg text-[#F5B82E] font-bold uppercase tracking-wider mb-1">
                  Our Culinary Creed
                </h5>
                <p className="text-xs text-gray-300 italic">
                  "With great taste comes great responsibility. We will never serve a meal we wouldn't proudly serve to our own superhero family."
                </p>
              </div>

              <h4 className="font-condensed text-xl text-white font-bold uppercase tracking-wider pt-2">
                What Makes Our Kitchen Legendary:
              </h4>

              <ul className="space-y-2 text-xs sm:text-sm text-gray-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#F5B82E] shrink-0 mt-0.5" />
                  <span><strong>100% Zero-Preservative Sauces:</strong> Our garlic aioli, peri-peri shakes, and marinara are simmered fresh daily in small batches.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#F5B82E] shrink-0 mt-0.5" />
                  <span><strong>Pure Dairy Mozzarella:</strong> We use authentic whole milk mozzarella for that heroic golden cheese pull you see in our pizzas.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#F5B82E] shrink-0 mt-0.5" />
                  <span><strong>Family & Squad Friendly:</strong> Spacious superhero booths, kid-friendly treats, and customized party combos.</span>
                </li>
              </ul>

              <div className="pt-4 flex items-center justify-between border-t border-gray-800">
                <div className="flex items-center gap-1.5 text-xs text-gray-400">
                  <MapPin className="w-4 h-4 text-[#E62429]" />
                  <span>Fatehabad Road, Agra, UP</span>
                </div>
                <button
                  onClick={() => setShowStoryModal(false)}
                  className="px-5 py-2 rounded bg-[#E62429] text-white font-condensed font-bold uppercase text-sm tracking-wider hover:bg-[#c7181c] transition-colors"
                >
                  Close Story
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
