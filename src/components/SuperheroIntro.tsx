import React, { useEffect, useState } from 'react';
import { SuperheroLogo } from './SuperheroLogo';

interface IntroProps {
  onComplete: () => void;
}

export const SuperheroIntro: React.FC<IntroProps> = ({ onComplete }) => {
  const [fading, setFading] = useState(false);

  useEffect(() => {
    // Show intro for 1.4s then smoothly fade out
    const timer = setTimeout(() => {
      setFading(true);
      const finishTimer = setTimeout(() => {
        onComplete();
      }, 500);
      return () => clearTimeout(finishTimer);
    }, 1200);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 bg-[#101010] flex flex-col items-center justify-center transition-opacity duration-500 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Background radial flash */}
      <div className="absolute w-96 h-96 bg-[#E62429]/30 rounded-full blur-[100px] animate-pulse" />
      <div className="absolute w-80 h-80 bg-[#F5B82E]/30 rounded-full blur-[90px] animate-ping" />

      {/* Center Crest */}
      <div className="relative z-10 flex flex-col items-center animate-scaleUp">
        <SuperheroLogo size="lg" />
        <div className="mt-6 flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[#E62429] animate-bounce" />
          <div className="w-2 h-2 rounded-full bg-[#F5B82E] animate-bounce delay-100" />
          <div className="w-2 h-2 rounded-full bg-white animate-bounce delay-200" />
        </div>
        <p className="mt-3 font-condensed tracking-[0.3em] uppercase text-xs text-gray-400 font-bold">
          INITIALIZING CULINARY UNIVERSE...
        </p>
      </div>
    </div>
  );
};
