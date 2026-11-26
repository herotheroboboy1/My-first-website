import React from 'react';
import { ShieldCheck, Flame, Zap, Sparkles, Award } from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/restaurantData';

export const WhyChooseUs: React.FC = () => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'ShieldCheck':
        return <ShieldCheck className="w-8 h-8 text-[#F5B82E]" />;
      case 'Flame':
        return <Flame className="w-8 h-8 text-[#E62429]" />;
      case 'Zap':
        return <Zap className="w-8 h-8 text-[#F5B82E]" />;
      case 'Sparkles':
      default:
        return <Sparkles className="w-8 h-8 text-[#E62429]" />;
    }
  };

  return (
    <section className="relative py-20 sm:py-28 bg-[#101010] overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl h-96 bg-gradient-to-r from-[#E62429]/10 via-[#F5B82E]/5 to-[#E62429]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1b1b1b] border border-gray-800 text-[#F5B82E] text-xs font-bold uppercase tracking-widest mb-3">
            <Award className="w-3.5 h-3.5" />
            <span>OUR HEROIC STANDARD</span>
          </div>

          <h2 className="font-superhero text-5xl sm:text-6xl md:text-7xl text-white tracking-wider leading-none mb-4">
            WHY CHOOSE <span className="text-[#F5B82E]">THE GOLDEN FOOD?</span>
          </h2>

          <p className="text-gray-300 text-base sm:text-lg font-light">
            We don't settle for ordinary café standards. Every dish is engineered for greatness.
          </p>
        </div>

        {/* 4 Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_US.map((feature, idx) => (
            <div
              key={feature.id}
              className="group relative bg-[#171717] rounded-xl p-6 sm:p-7 border border-gray-800/80 hover:border-[#F5B82E]/60 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1.5 shadow-lg hover:shadow-[0_0_25px_rgba(245,184,46,0.2)]"
            >
              {/* Corner superhero accent */}
              <div className="absolute top-0 right-0 w-12 h-12 overflow-hidden pointer-events-none">
                <div className="absolute transform rotate-45 bg-gradient-to-r from-transparent to-[#F5B82E]/30 w-16 h-2 -top-1 -right-4" />
              </div>

              <div>
                {/* Icon Container with glowing aura */}
                <div className="relative mb-5 inline-block">
                  <div className="w-16 h-16 rounded-xl bg-[#202020] border border-gray-700/80 flex items-center justify-center group-hover:scale-110 group-hover:border-[#F5B82E] transition-all duration-300 shadow-md">
                    {getIcon(feature.iconName)}
                  </div>
                  <div
                    className="absolute inset-0 rounded-xl blur-lg opacity-0 group-hover:opacity-60 transition-opacity duration-300 -z-10"
                    style={{ backgroundColor: feature.glowColor }}
                  />
                </div>

                {/* Metric Badge */}
                <div className="text-[11px] font-condensed tracking-widest uppercase font-bold text-[#E62429] mb-1">
                  {feature.metric}
                </div>

                {/* Title */}
                <h3 className="font-superhero text-2xl sm:text-3xl text-white tracking-wide mb-2 group-hover:text-[#F5B82E] transition-colors leading-tight">
                  {feature.title}
                </h3>

                {/* Subtitle */}
                <div className="text-xs font-semibold text-gray-300 mb-3">
                  {feature.subtitle}
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>

              {/* Bottom Decorative Index */}
              <div className="mt-6 pt-4 border-t border-gray-800/80 flex items-center justify-between text-xs text-gray-500 font-condensed tracking-wider">
                <span>SECTOR 0{idx + 1}</span>
                <span className="text-[#F5B82E] font-bold">100% VERIFIED</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
