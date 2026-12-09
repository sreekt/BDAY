import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { Heart, RotateCcw } from 'lucide-react';
import { CONFIG } from '../../config';
import { GiftBoxIllustration, FinalBunnyBearIllustration } from '../Illustrations';

interface GiftScreenProps {
  onReplay: () => void;
}

export const GiftScreen: React.FC<GiftScreenProps> = ({ onReplay }) => {
  const [tapCount, setTapCount] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);
  const timerRef = useRef<number | null>(null);
  const waveTimersRef = useRef<number[]>([]);
  const celebrationRafRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      waveTimersRef.current.forEach((id) => window.clearTimeout(id));
      if (celebrationRafRef.current !== null) {
        window.cancelAnimationFrame(celebrationRafRef.current);
      }
    };
  }, []);

  const launchCelebrationConfetti = () => {
    const colors = [
      '#E75480',
      '#FF4D6D',
      '#FCD34D',
      '#F472B6',
      '#FB7185',
      '#A78BFA',
      '#60A5FA',
      '#34D399',
      '#FB923C',
      '#FFFFFF',
    ];

    // Wave 1: Grand 360-degree center explosion + multi-point viewport bursts
    confetti({
      particleCount: 160,
      spread: 360,
      startVelocity: 48,
      origin: { x: 0.5, y: 0.5 },
      colors,
      ticks: 220,
      scalar: 1.15,
      shapes: ['circle', 'square'],
    });

    confetti({
      particleCount: 70,
      spread: 110,
      startVelocity: 42,
      origin: { x: 0.2, y: 0.35 },
      colors,
      ticks: 200,
      scalar: 0.95,
    });

    confetti({
      particleCount: 70,
      spread: 110,
      startVelocity: 42,
      origin: { x: 0.8, y: 0.35 },
      colors,
      ticks: 200,
      scalar: 0.95,
    });

    // Wave 2: Delayed secondary starbursts across bottom corners & upper center
    const wave2 = window.setTimeout(() => {
      confetti({
        particleCount: 85,
        angle: 55,
        spread: 85,
        startVelocity: 58,
        origin: { x: 0.02, y: 0.85 },
        colors,
        ticks: 220,
        scalar: 1.2,
      });
      confetti({
        particleCount: 85,
        angle: 125,
        spread: 85,
        startVelocity: 58,
        origin: { x: 0.98, y: 0.85 },
        colors,
        ticks: 220,
        scalar: 1.2,
      });
      confetti({
        particleCount: 90,
        spread: 180,
        startVelocity: 38,
        origin: { x: 0.5, y: 0.2 },
        colors,
        ticks: 210,
        scalar: 1.0,
      });
    }, 360);
    waveTimersRef.current.push(wave2);

    // Sustained full-viewport multi-colored shower + alternating side cannons for ~3.0s
    const endTime = Date.now() + 3000;
    let lastFrame = 0;

    const frame = (now: number) => {
      if (now - lastFrame > 85) {
        lastFrame = now;
        confetti({
          particleCount: 12,
          angle: 60,
          spread: 75,
          startVelocity: 54,
          origin: { x: 0, y: 0.45 + Math.random() * 0.4 },
          colors,
          ticks: 190,
          scalar: 0.85 + Math.random() * 0.45,
        });
        confetti({
          particleCount: 12,
          angle: 120,
          spread: 75,
          startVelocity: 54,
          origin: { x: 1, y: 0.45 + Math.random() * 0.4 },
          colors,
          ticks: 190,
          scalar: 0.85 + Math.random() * 0.45,
        });
        confetti({
          particleCount: 10,
          spread: 140,
          startVelocity: 26,
          origin: { x: Math.random(), y: 0.02 },
          colors,
          ticks: 180,
          scalar: 0.9 + Math.random() * 0.4,
          drift: (Math.random() - 0.5) * 1.2,
        });
      }

      if (Date.now() < endTime) {
        celebrationRafRef.current = window.requestAnimationFrame(frame);
      } else {
        celebrationRafRef.current = null;
      }
    };

    celebrationRafRef.current = window.requestAnimationFrame(frame);
  };

  const handleGiftTap = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (revealed || tapCount >= CONFIG.giftTapsRequired) return;

    const nextCount = tapCount + 1;
    setTapCount(nextCount);
    setShakeKey((k) => k + 1);

    const rect = e.currentTarget.getBoundingClientRect();
    const ox = (rect.left + rect.width / 2) / window.innerWidth;
    const oy = (rect.top + rect.height / 2) / window.innerHeight;

    confetti({
      particleCount: 45,
      spread: 80,
      startVelocity: 30,
      origin: { x: ox, y: oy },
      colors: ['#E75480', '#FF4D6D', '#FCD34D', '#F472B6', '#A78BFA'],
    });

    if (nextCount >= CONFIG.giftTapsRequired) {
      timerRef.current = window.setTimeout(() => {
        setRevealed(true);
        launchCelebrationConfetti();
      }, 520);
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
      <AnimatePresence mode="wait">
        {!revealed ? (
          <motion.div
            key="gift-tap"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.88 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col items-center text-center"
          >
            <h2 className="font-cursive text-4xl sm:text-5xl font-bold text-[#D65A83] mb-1">
              {CONFIG.giftHeading}
            </h2>
            <p className="font-serif-display italic text-base text-[#B9466E] mb-8">
              {CONFIG.giftSubtitle}
            </p>

            {/* Gift Box + Counter Badge */}
            <div className="relative flex items-center justify-center">
              {/* Soft Rhythmic Pulse Halo Behind Gift */}
              <motion.div
                aria-hidden="true"
                animate={{
                  scale: [0.95, 1.12, 0.98, 1.08, 0.95],
                  opacity: [0.28, 0.52, 0.32, 0.48, 0.28],
                }}
                transition={{
                  duration: 2.0,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="pointer-events-none absolute w-36 h-36 rounded-full bg-[#F472B6]/35 blur-xl"
              />

              {/* Continuous Rhythmic Pulse Wrapper */}
              <motion.div
                animate={{
                  scale: [1, 1.055, 1, 1.035, 1],
                  y: [0, -5, 0, -2, 0],
                }}
                transition={{
                  duration: 2.0,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <motion.button
                  key={shakeKey}
                  type="button"
                  onClick={handleGiftTap}
                  whileHover={{ scale: 1.05 }}
                  initial={shakeKey > 0 ? { scale: 1, rotate: 0 } : false}
                  animate={
                    shakeKey > 0
                      ? {
                          scale: [1, 1.14, 0.94, 1.06, 1],
                          rotate: [0, -10, 10, -6, 0],
                        }
                      : undefined
                  }
                  transition={{ duration: 0.45 }}
                  aria-label={`Tap the gift box (${tapCount} of ${CONFIG.giftTapsRequired})`}
                  className="cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E75480] rounded-3xl p-2 relative z-10"
                >
                  <GiftBoxIllustration />
                </motion.button>
              </motion.div>

              {/* Pulsing Circular Pink Counter Badge */}
              <AnimatePresence>
                {tapCount > 0 && (
                  <motion.div
                    key={tapCount}
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: [1.25, 1], opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 16 }}
                    className="absolute -right-8 sm:-right-10 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-gradient-to-br from-[#F43F5E] to-[#E75480] text-white font-bold text-lg shadow-md flex items-center justify-center border-2 border-white tabular-nums"
                  >
                    {tapCount}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="final-reveal"
            initial={{ opacity: 0, scale: 0.88, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center text-center w-full max-w-xs"
          >
            {/* White Rounded Square Card with Floating Heart Badge */}
            <div className="relative w-full bg-white rounded-3xl p-5 shadow-xl shadow-[#E75480]/18 border border-[#FBCFE8]">
              <div
                aria-hidden="true"
                className="absolute -top-3.5 -right-3 w-11 h-11 rounded-full bg-gradient-to-br from-[#FB7185] to-[#E11D48] shadow-md flex items-center justify-center text-white border-2 border-white"
              >
                <Heart className="w-5 h-5 fill-white" />
              </div>

              <FinalBunnyBearIllustration />
            </div>

            {/* Final Cursive Heading */}
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.5 }}
              className="font-cursive text-4xl sm:text-[2.6rem] font-bold text-[#E11D48] mt-7 leading-tight"
            >
              {CONFIG.finalHeading}
            </motion.h2>

            {/* Clean Serif Subtitle */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45, duration: 0.5 }}
              className="font-serif-display text-base sm:text-lg text-[#7A2342] mt-3 leading-relaxed max-w-[290px]"
            >
              {CONFIG.finalSubtitle}
            </motion.p>

            {/* Subtle Replay Button */}
            <motion.button
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.5 }}
              onClick={onReplay}
              className="mt-8 inline-flex items-center gap-2 min-h-[44px] px-5 py-2 rounded-full bg-white/85 hover:bg-white text-[#B91C47] text-xs font-semibold shadow-xs border border-[#FBCFE8] transition-all cursor-pointer active:scale-95"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Replay Surprise</span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
