import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  className?: string;
}

export const SuperheroLogo: React.FC<LogoProps> = ({
  size = 'md',
  showText = true,
  className = ''
}) => {
  const iconSizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-16 h-16'
  };

  const textSizes = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-3xl'
  };

  return (
    <div className={`flex items-center gap-2.5 group cursor-pointer select-none ${className}`}>
      {/* Superhero Shield & Crest */}
      <div className={`relative ${iconSizes[size]} flex items-center justify-center shrink-0`}>
        {/* Glowing backdrop halo */}
        <div className="absolute inset-0 bg-gradient-to-tr from-[#E62429] to-[#F5B82E] rounded-lg blur-md opacity-70 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Shield Icon SVG */}
        <svg
          viewBox="0 0 100 100"
          className="relative w-full h-full drop-shadow-[0_0_12px_rgba(245,184,46,0.6)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Outer Shield Outline */}
          <polygon
            points="50,4 92,20 80,78 50,96 20,78 8,20"
            fill="#101010"
            stroke="#F5B82E"
            strokeWidth="4"
          />
          {/* Inner Red Core */}
          <polygon
            points="50,12 84,24 74,72 50,88 26,72 16,24"
            fill="url(#shieldGrad)"
            stroke="#E62429"
            strokeWidth="2"
          />
          {/* Golden Heroic 'G' Crest with Chef Fork Wing */}
          <path
            d="M66,35 C61,28 50,26 40,32 C28,40 28,60 40,68 C52,76 65,68 65,54 L48,54 L48,46 L74,46 C75,64 62,84 38,82 C18,80 14,54 26,38 C36,24 58,20 72,30 Z"
            fill="#F5B82E"
          />
          {/* Center Energy Spark */}
          <circle cx="50" cy="50" r="3.5" fill="#FFFFFF" />

          {/* Gradients */}
          <defs>
            <linearGradient id="shieldGrad" x1="16" y1="12" x2="84" y2="88" gradientUnits="userSpaceOnUse">
              <stop stopColor="#E62429" />
              <stop offset="0.6" stopColor="#B5181C" />
              <stop offset="1" stopColor="#1A0506" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Brand Typography */}
      {showText && (
        <div className="flex flex-col leading-none">
          <div className="flex items-center gap-1.5">
            <span className={`font-superhero tracking-wider text-white font-bold ${textSizes[size]}`}>
              THE <span className="text-[#F5B82E] drop-shadow-[0_0_10px_rgba(245,184,46,0.4)]">GOLDEN</span> FOOD
            </span>
          </div>
          <span className="text-[10px] font-semibold tracking-[0.25em] text-[#E62429] uppercase">
            Superhero Café · Agra
          </span>
        </div>
      )}
    </div>
  );
};
