import React from 'react';
import { Flame, Sparkles, Plus, Check, Zap, ShoppingBag } from 'lucide-react';
import { SUPERHERO_COMBOS } from '../data/restaurantData';
import { ComboItem } from '../types';

interface SuperheroSpecialsProps {
  onAddComboToCart: (combo: ComboItem) => void;
  isInCart: (id: string) => boolean;
}

export const SuperheroSpecials: React.FC<SuperheroSpecialsProps> = ({
  onAddComboToCart,
  isInCart
}) => {
  return (
    <section id="specials" className="relative py-20 sm:py-28 bg-[#101010] overflow-hidden">
      {/* Cinematic Red & Gold Stage Lighting */}
      <div className="absolute top-0 left-1/4 w-[35rem] h-[35rem] bg-[#E62429]/15 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[35rem] h-[35rem] bg-[#F5B82E]/15 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1e1e1e] border border-[#E62429]/40 text-[#E62429] text-xs font-bold uppercase tracking-widest mb-3">
            <Zap className="w-3.5 h-3.5 fill-[#E62429]" />
            <span>ORIGINAL SUPERHERO COMBOS</span>
          </div>
          
          <h2 className="font-superhero text-5xl sm:text-6xl md:text-7xl text-white tracking-wider leading-none mb-4">
            ASSEMBLE YOUR <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F5B82E] via-[#ffd56b] to-[#E62429]">HUNGER!</span>
          </h2>
          
          <p className="text-gray-300 text-base sm:text-lg font-light max-w-2xl mx-auto">
            Epic combinations engineered for maximum flavor synergy, unbeatable crunch, and heroic value. One click to assemble your meal.
          </p>
        </div>

        {/* Combos Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SUPERHERO_COMBOS.map((combo) => {
            const added = isInCart(combo.id);

            // Styling accents by theme
            const borderGlow =
              combo.colorTheme === 'red'
                ? 'border-[#E62429]/60 hover:border-[#E62429] hover:shadow-[0_0_30px_rgba(230,36,41,0.4)]'
                : combo.colorTheme === 'gold'
                ? 'border-[#F5B82E]/60 hover:border-[#F5B82E] hover:shadow-[0_0_30px_rgba(245,184,46,0.35)]'
                : 'border-gray-700 hover:border-[#F5B82E]/80 hover:shadow-[0_0_30px_rgba(245,184,46,0.25)]';

            const badgeBg =
              combo.colorTheme === 'red'
                ? 'bg-[#E62429] text-white'
                : 'bg-[#F5B82E] text-black font-extrabold';

            return (
              <div
                key={combo.id}
                className={`group relative rounded-xl bg-[#181818] border-2 ${borderGlow} transition-all duration-300 flex flex-col justify-between overflow-hidden`}
              >
                {/* Top Image Banner */}
                <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-black">
                  <img
                    src={combo.image}
                    alt={combo.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-transparent to-black/40" />

                  {/* Savings / Super Badge */}
                  <div className={`absolute top-3 left-3 px-3 py-1 rounded text-xs font-condensed tracking-wider uppercase font-bold shadow-lg ${badgeBg}`}>
                    {combo.badge}
                  </div>

                  {/* Veg Indicator */}
                  <div className="absolute top-3 right-3 p-1.5 rounded bg-black/70 backdrop-blur-sm border border-gray-700">
                    <div className="w-3.5 h-3.5 border-2 border-emerald-500 flex items-center justify-center p-0.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    </div>
                  </div>

                  {/* Codename Tag */}
                  <div className="absolute bottom-3 left-4 right-4">
                    <span className="text-[11px] font-condensed tracking-widest text-[#F5B82E] uppercase font-bold drop-shadow">
                      {combo.heroCodename}
                    </span>
                    <h3 className="font-superhero text-3xl sm:text-4xl text-white tracking-wide leading-none drop-shadow-md">
                      {combo.name}
                    </h3>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="text-xs font-semibold text-gray-400 mb-2 italic">
                      "{combo.tagline}"
                    </div>

                    <p className="text-xs sm:text-sm text-gray-300 leading-relaxed mb-4">
                      {combo.description}
                    </p>

                    {/* What's Included Checklist */}
                    <div className="p-3 rounded-lg bg-[#141414] border border-gray-800">
                      <span className="text-[11px] font-condensed tracking-wider uppercase text-gray-400 font-bold block mb-1.5">
                        Arsenal Contents:
                      </span>
                      <ul className="space-y-1">
                        {combo.itemsIncluded.map((item, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-xs text-gray-200">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#E62429]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Pricing & Assemble CTA */}
                  <div className="pt-3 border-t border-gray-800/80 flex items-center justify-between">
                    <div>
                      <div className="flex items-baseline gap-2">
                        <span className="font-superhero text-3xl sm:text-4xl text-white font-bold">
                          ₹{combo.price}
                        </span>
                        <span className="text-sm text-gray-500 line-through">
                          ₹{combo.originalPrice}
                        </span>
                      </div>
                      <span className="text-[10px] text-[#F5B82E] font-semibold tracking-wider uppercase">
                        All taxes included
                      </span>
                    </div>

                    <button
                      onClick={() => onAddComboToCart(combo)}
                      className={`relative inline-flex items-center gap-2 px-5 py-2.5 rounded-md font-condensed text-base font-bold uppercase tracking-wider transition-all transform active:scale-95 shadow-md ${
                        added
                          ? 'bg-emerald-600 text-white hover:bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.4)]'
                          : 'bg-gradient-to-r from-[#E62429] to-[#bf181d] hover:from-[#ff2b31] hover:to-[#E62429] text-white shadow-[0_0_20px_rgba(230,36,41,0.35)]'
                      }`}
                    >
                      {added ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>Assembled (+1)</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-4 h-4" />
                          <span>Assemble</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
