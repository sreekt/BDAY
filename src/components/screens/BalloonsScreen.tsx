import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { CONFIG } from '../../config';
import { WatercolorBalloon } from '../Illustrations';

interface BalloonsScreenProps {
  onNext: () => void;
}

export const BalloonsScreen: React.FC<BalloonsScreenProps> = ({ onNext }) => {
  const [poppedIds, setPoppedIds] = useState<string[]>([]);
  const [mergedCenter, setMergedCenter] = useState(false);
  const timerRefs = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timerRefs.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const handlePop = (id: string, e: React.MouseEvent<HTMLButtonElement>) => {
    if (poppedIds.includes(id)) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const originX = (rect.left + rect.width / 2) / window.innerWidth;
    const originY = (rect.top + rect.height / 2) / window.innerHeight;

    confetti({
      particleCount: 38,
      spread: 68,
      startVelocity: 26,
      ticks: 90,
      origin: { x: originX, y: originY },
      colors: ['#E75480', '#FF4D6D', '#FFD166', '#F472B6', '#FB7185', '#A78BFA'],
    });

    const nextPopped = [...poppedIds, id];
    setPoppedIds(nextPopped);

    if (nextPopped.length === CONFIG.balloons.length) {
      const mergeTimer = window.setTimeout(() => {
        setMergedCenter(true);
      }, 450);
      const nextTimer = window.setTimeout(() => {
        onNext();
      }, 2800);
      timerRefs.current.push(mergeTimer, nextTimer);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="flex-1 flex flex-col items-center justify-center px-5 py-12 relative"
    >
      {/* Top-right Counter Pill */}
      <div className="fixed top-4 right-4 sm:absolute sm:top-5 sm:right-5 z-20">
        <div className="bg-white/95 backdrop-blur-xs px-3.5 py-1.5 rounded-full shadow-sm border border-[#FBCFE8] text-xs font-bold tracking-wide text-[#B91C47] tabular-nums">
          {poppedIds.length}/{CONFIG.balloons.length} POPPED
        </div>
      </div>

      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="font-serif-display text-3xl sm:text-[2rem] font-bold text-[#C2185B] text-center mb-8 text-balance"
      >
        {CONFIG.balloonsHeading}
      </motion.h2>

      {/* Main Content Area: 2x2 Grid or Merged Phrase */}
      <div className="w-full max-w-xs min-h-[340px] flex items-center justify-center relative">
        <AnimatePresence mode="wait">
          {!mergedCenter ? (
            <motion.div
              key="grid"
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-2 gap-x-6 gap-y-5 w-full place-items-center"
            >
              {CONFIG.balloons.map((balloon, index) => {
                const isPopped = poppedIds.includes(balloon.id);
                return (
                  <div
                    key={balloon.id}
                    className="w-32 h-40 flex items-center justify-center relative"
                  >
                    {!isPopped ? (
                      <motion.button
                        type="button"
                        onClick={(e) => handlePop(balloon.id, e)}
                        whileHover={{ scale: 1.06 }}
                        whileTap={{ scale: 0.88 }}
                        aria-label={`Pop balloon ${index + 1}`}
                        className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E75480] rounded-full p-1"
                      >
                        <WatercolorBalloon
                          colorScheme={balloon.colorScheme}
                          delay={index * 0.45}
                        />
                      </motion.button>
                    ) : (
                      <motion.span
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                        className="font-cursive text-3xl sm:text-4xl font-bold text-[#BE185D] select-none drop-shadow-xs"
                      >
                        {balloon.word}
                      </motion.span>
                    )}
                  </div>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key="merged"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 220, damping: 18 }}
              className="text-center px-3"
            >
              <p className="font-cursive text-4xl sm:text-[2.75rem] font-bold text-[#BE185D] leading-snug drop-shadow-sm text-balance">
                {CONFIG.balloonsFinalMessage}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};
