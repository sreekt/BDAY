import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { CONFIG } from '../../config';

interface PolaroidsScreenProps {
  onNext: () => void;
}

export const PolaroidsScreen: React.FC<PolaroidsScreenProps> = ({ onNext }) => {
  const total = CONFIG.polaroids.length;
  const [visibleCount, setVisibleCount] = useState(1);
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});
  const advancedRef = useRef(false);

  const handleFinish = () => {
    if (advancedRef.current) return;
    advancedRef.current = true;
    onNext();
  };

  useEffect(() => {
    if (visibleCount < total) {
      const dealTimer = window.setTimeout(() => {
        setVisibleCount((c) => Math.min(total, c + 1));
      }, 3000);
      return () => window.clearTimeout(dealTimer);
    } else {
      const doneTimer = window.setTimeout(() => {
        handleFinish();
      }, 3000);
      return () => window.clearTimeout(doneTimer);
    }
  }, [visibleCount, total]);

  const handleCardTap = () => {
    if (visibleCount < total) {
      setVisibleCount((c) => c + 1);
    } else {
      handleFinish();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="flex-1 flex flex-col items-center justify-center px-5 py-10 relative"
    >
      {/* Bold Serif Deep-Pink Heading */}
      <motion.h2
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="font-serif-display text-3xl sm:text-[2rem] font-bold text-[#B91C47] text-center mb-8 text-balance"
      >
        {CONFIG.polaroidsHeading}
      </motion.h2>

      {/* Interactive Polaroid Stack */}
      <div
        onClick={handleCardTap}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleCardTap();
          }
        }}
        aria-label="Tap to view next photo memory"
        className="relative w-full max-w-[300px] h-[390px] sm:h-[410px] flex items-center justify-center cursor-pointer focus:outline-none"
      >
        {CONFIG.polaroids.slice(0, visibleCount).map((item, idx) => {
          const isFallback = failedImages[item.id];
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: -50, scale: 1.08, rotate: item.tiltDeg * 2 }}
              animate={{
                opacity: 1,
                y: Math.min(idx * 1.2, 10),
                scale: 1,
                rotate: item.tiltDeg,
              }}
              transition={{
                type: 'spring',
                stiffness: 230,
                damping: 22,
              }}
              style={{ zIndex: idx + 1 }}
              className="absolute inset-x-0 mx-auto w-[280px] sm:w-[296px] bg-white rounded-xl p-3.5 pb-5 shadow-xl shadow-[#9D174D]/15 border border-[#FDE2EC]"
            >
              {/* Photo Frame */}
              <div className="w-full h-[285px] sm:h-[300px] rounded-md overflow-hidden bg-gradient-to-br from-[#FFE4F1] to-[#FFD6E7] flex items-center justify-center">
                {!isFallback ? (
                  <img
                    src={item.imageUrl}
                    alt={item.caption}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                    }
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-center p-4 text-[#B91C47]">
                    <span className="text-4xl mb-2" aria-hidden="true">
                      📸
                    </span>
                    <span className="font-serif-display text-sm font-medium">
                      {item.caption}
                    </span>
                  </div>
                )}
              </div>

              {/* Cursive Red Caption */}
              <p className="font-cursive text-2xl font-bold text-[#DC2626] text-center mt-3 leading-none">
                {item.caption}
              </p>
            </motion.div>
          );
        })}
      </div>

      {/* Quiet Progress Indicator & Tap Hint */}
      <div className="mt-7 flex items-center gap-3 text-xs font-medium text-[#9D174D]/75 tabular-nums">
        <span>
          {visibleCount} / {total}
        </span>
        <span aria-hidden="true">·</span>
        <span>Tap photo to continue</span>
      </div>
    </motion.div>
  );
};
