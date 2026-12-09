import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'motion/react';
import { CONFIG } from '../../config';
import { RoseBouquetIllustration, HeartBlossomTree } from '../Illustrations';
import { ChampagneSparkles } from '../ChampagneSparkles';

interface BouquetScreenProps {
  onNext: () => void;
}

export const BouquetScreen: React.FC<BouquetScreenProps> = ({ onNext }) => {
  const [showContinue, setShowContinue] = useState(false);
  const advancedRef = useRef(false);

  const handleAdvance = () => {
    if (advancedRef.current) return;
    advancedRef.current = true;
    onNext();
  };

  useEffect(() => {
    // Last quote tile starts at 2.1s and finishes animating at ~2.55s; wait 5s after all tiles appear
    const showBtnTimer = window.setTimeout(() => {
      setShowContinue(true);
    }, 2600);

    const autoTimer = window.setTimeout(() => {
      handleAdvance();
    }, 7600);

    return () => {
      window.clearTimeout(showBtnTimer);
      window.clearTimeout(autoTimer);
    };
  }, []);

  const leftQuotes = CONFIG.bouquetQuotes.filter((q) => q.side === 'left');
  const rightQuotes = CONFIG.bouquetQuotes.filter((q) => q.side === 'right');

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="flex-1 flex flex-col items-center justify-between px-4 pt-12 pb-8 relative overflow-hidden bg-gradient-to-b from-[#FFEBD6] via-[#FFDCE8] to-[#FFC4DA]"
    >
      {/* Gentle Champagne Bubbles & Twinkling Sparkles Behind Bouquet */}
      <ChampagneSparkles />

      {/* Symmetrical Bottom Blossom Trees */}
      <div className="pointer-events-none absolute bottom-0 left-0 z-0">
        <HeartBlossomTree />
      </div>
      <div className="pointer-events-none absolute bottom-0 right-0 z-0">
        <HeartBlossomTree flip />
      </div>

      {/* Cursive Deep-Red Heading */}
      <motion.h2
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="font-cursive text-4xl sm:text-[2.65rem] font-bold text-[#B91C1C] text-center z-10 drop-shadow-xs"
      >
        {CONFIG.bouquetHeading}
      </motion.h2>

      {/* Center Bouquet + Surrounding Floating Quote Cards */}
      <div className="relative w-full max-w-sm my-auto py-4 z-10 flex flex-col items-center">
        {/* Top Row Quotes */}
        <div className="w-full flex items-start justify-between gap-2 mb-1 px-1">
          {leftQuotes[0] && (
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.35 }}
              className="animate-gentle-float max-w-[46%] bg-white/95 rounded-2xl px-3.5 py-2 shadow-md border border-[#FFE4E6] text-xs sm:text-[13px] font-medium text-[#7A2342] text-center"
            >
              {leftQuotes[0].text}
            </motion.div>
          )}
          {rightQuotes[0] && (
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.7 }}
              className="animate-gentle-float max-w-[48%] bg-white/95 rounded-2xl px-3.5 py-2 shadow-md border border-[#FFE4E6] text-xs sm:text-[13px] font-medium text-[#7A2342] text-center"
              style={{ animationDelay: '0.6s' }}
            >
              {rightQuotes[0].text}
            </motion.div>
          )}
        </div>

        {/* Middle Row Quotes flanking Bouquet */}
        <div className="relative w-full flex items-center justify-center my-1">
          <div className="w-full max-w-[235px] sm:max-w-[250px]">
            <RoseBouquetIllustration />
          </div>

          {leftQuotes[1] && (
            <motion.div
              initial={{ opacity: 0, x: -12, scale: 0.85 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.45, delay: 1.05 }}
              className="animate-gentle-float absolute left-0 top-[44%] -translate-y-1/2 max-w-[42%] bg-white/95 rounded-2xl px-3 py-2 shadow-md border border-[#FFE4E6] text-xs sm:text-[13px] font-medium text-[#7A2342] text-center z-20"
              style={{ animationDelay: '0.3s' }}
            >
              {leftQuotes[1].text}
            </motion.div>
          )}

          {rightQuotes[1] && (
            <motion.div
              initial={{ opacity: 0, x: 12, scale: 0.85 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.45, delay: 1.4 }}
              className={`animate-gentle-float absolute right-0 top-[44%] -translate-y-1/2 max-w-[44%] bg-white/95 rounded-2xl px-3 py-2 shadow-md border border-[#FBCFE8] text-xs sm:text-[13px] font-semibold text-center z-20 ${
                rightQuotes[1].highlight ? 'text-[#E11D48]' : 'text-[#7A2342]'
              }`}
              style={{ animationDelay: '0.9s' }}
            >
              {rightQuotes[1].text}
            </motion.div>
          )}
        </div>

        {/* Bottom Row Quotes */}
        <div className="w-full flex items-end justify-between gap-2 mt-1 px-1">
          {leftQuotes[2] && (
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 1.75 }}
              className="animate-gentle-float max-w-[46%] bg-white/95 rounded-2xl px-3.5 py-2 shadow-md border border-[#FFE4E6] text-xs sm:text-[13px] font-medium text-[#7A2342] text-center"
              style={{ animationDelay: '0.45s' }}
            >
              {leftQuotes[2].text}
            </motion.div>
          )}
          {rightQuotes[2] && (
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 2.1 }}
              className="animate-gentle-float max-w-[48%] bg-white/95 rounded-2xl px-3.5 py-2 shadow-md border border-[#FFE4E6] text-xs sm:text-[13px] font-medium text-[#7A2342] text-center"
              style={{ animationDelay: '1.1s' }}
            >
              {rightQuotes[2].text}
            </motion.div>
          )}
        </div>
      </div>

      {/* Subtle Continue Button */}
      <div className="z-20 h-12 flex items-center justify-center">
        {showContinue && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={handleAdvance}
            className="min-h-[44px] px-6 py-2 rounded-full bg-white/90 hover:bg-white text-[#B91C47] text-sm font-semibold shadow-sm border border-[#FBCFE8] transition-all cursor-pointer active:scale-95"
          >
            Continue →
          </motion.button>
        )}
      </div>
    </motion.div>
  );
};
