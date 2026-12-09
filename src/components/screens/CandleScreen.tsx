import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CONFIG } from '../../config';
import { CandleCakeIllustration } from '../Illustrations';

interface CandleScreenProps {
  onNext: () => void;
}

export const CandleScreen: React.FC<CandleScreenProps> = ({ onNext }) => {
  const [isBlown, setIsBlown] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleBlow = () => {
    if (isBlown) return;
    setIsBlown(true);
    timerRef.current = window.setTimeout(() => {
      onNext();
    }, 6000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.55 }}
      className="flex-1 flex flex-col items-center justify-center px-5 py-10 relative"
    >
      {/* Centered Soft-Pink Card */}
      <div className="w-full max-w-sm bg-gradient-to-b from-[#FFEAF2] to-[#FFD9E8] rounded-3xl shadow-xl shadow-[#E75480]/15 border border-white/70 px-6 py-9 flex flex-col items-center justify-between min-h-[470px] relative overflow-hidden">
        {/* Heading */}
        <h2 className="font-serif-display text-2xl sm:text-[1.7rem] font-semibold text-[#9D174D] text-center text-balance">
          Blow the candle, {CONFIG.recipientName}
        </h2>

        {/* Cake & Candle */}
        <div className="my-4 w-full flex justify-center">
          <CandleCakeIllustration lit={!isBlown} />
        </div>

        {/* Bottom Button */}
        <button
          type="button"
          onClick={handleBlow}
          disabled={isBlown}
          className={`min-h-[50px] w-full rounded-2xl font-medium text-base shadow-md transition-all px-5 py-3 ${
            isBlown
              ? 'bg-white/75 text-[#E75480]/80 cursor-default shadow-none'
              : 'bg-white text-[#9D174D] hover:bg-[#FFF5F8] hover:scale-[1.02] active:scale-[0.98] cursor-pointer border border-[#FBCFE8]'
          }`}
        >
          {isBlown ? CONFIG.candleWishLabel : CONFIG.candleButtonLabel}
        </button>
      </div>

      {/* Romantic Dark Dimming Overlay when blown */}
      <AnimatePresence>
        {isBlown && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            className="fixed inset-0 z-30 bg-[#240B15]/78 backdrop-blur-[2px] flex items-center justify-center px-6 pointer-events-none"
          >
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-serif-display italic text-white text-2xl sm:text-3xl text-center leading-relaxed whitespace-pre-line drop-shadow-md"
            >
              {CONFIG.candleOverlayText}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
