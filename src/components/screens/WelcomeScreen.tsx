import React, { useState, useCallback } from 'react';
import { motion } from 'motion/react';
import { CONFIG } from '../../config';
import { WelcomeBearPandaScene } from '../Illustrations';

interface WelcomeScreenProps {
  onNext: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onNext }) => {
  const [noOffset, setNoOffset] = useState({ x: 0, y: 0, rotate: 0 });
  const [dodgeCount, setDodgeCount] = useState(0);

  const dodgeNoButton = useCallback(() => {
    const angle = Math.random() * Math.PI * 2;
    const distance = 68 + Math.random() * 62;
    const nextX = Math.max(-110, Math.min(85, Math.cos(angle) * distance));
    const nextY = Math.max(-130, Math.min(75, Math.sin(angle) * distance));
    const nextRotate = (Math.random() - 0.5) * 28;
    setNoOffset({ x: nextX, y: nextY, rotate: nextRotate });
    setDodgeCount((c) => c + 1);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.5 }}
      className="flex-1 flex flex-col items-center justify-center text-center px-5 py-10 relative"
    >
      {/* Cursive Deep-Rose Heading */}
      <motion.h1
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="font-cursive text-5xl sm:text-[3.25rem] font-bold text-[#B91C47] leading-tight drop-shadow-xs text-balance"
      >
        Happy Birthday,
        <br />
        {CONFIG.recipientName}
      </motion.h1>

      {/* Centerpiece Bear & Panda Illustration */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.65, delay: 0.35 }}
        className="mt-6 mb-5 w-full flex justify-center"
      >
        <WelcomeBearPandaScene />
      </motion.div>

      {/* Prompt Question */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="font-serif-display text-lg sm:text-xl text-[#831843] font-medium mb-6"
      >
        {CONFIG.welcomePrompt}
      </motion.p>

      {/* Yes / No Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="flex items-center justify-center gap-4 relative w-full max-w-xs"
      >
        <button
          type="button"
          onClick={onNext}
          className="min-h-[48px] min-w-[118px] px-7 py-3 rounded-2xl bg-gradient-to-r from-[#E75480] to-[#F06292] text-white font-semibold text-base shadow-lg shadow-[#E75480]/30 hover:shadow-xl hover:scale-[1.03] active:scale-[0.97] transition-all cursor-pointer whitespace-nowrap"
        >
          {CONFIG.yesButtonLabel}
        </button>

        <motion.button
          type="button"
          onMouseEnter={dodgeNoButton}
          onTouchStart={(e) => {
            e.preventDefault();
            dodgeNoButton();
          }}
          onClick={dodgeNoButton}
          animate={{
            x: noOffset.x,
            y: noOffset.y,
            rotate: noOffset.rotate,
          }}
          transition={{
            type: 'spring',
            stiffness: 420,
            damping: 22,
          }}
          aria-label="No (playfully dodges)"
          className="min-h-[48px] min-w-[112px] px-7 py-3 rounded-2xl bg-white/95 text-[#E75480] font-semibold text-base shadow-md border border-[#FBCFE8] cursor-pointer whitespace-nowrap select-none"
        >
          {dodgeCount > 4 ? 'Nice try 😜' : CONFIG.noButtonLabel}
        </motion.button>
      </motion.div>
    </motion.div>
  );
};
