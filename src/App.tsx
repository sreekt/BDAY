import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Volume2, VolumeX } from 'lucide-react';
import { FloatingHearts } from './components/FloatingHearts';
import { HeartCursorTrail } from './components/HeartCursorTrail';
import { WelcomeScreen } from './components/screens/WelcomeScreen';
import { BalloonsScreen } from './components/screens/BalloonsScreen';
import { CandleScreen } from './components/screens/CandleScreen';
import { BouquetScreen } from './components/screens/BouquetScreen';
import { PolaroidsScreen } from './components/screens/PolaroidsScreen';
import { LetterScreen } from './components/screens/LetterScreen';
import { GiftScreen } from './components/screens/GiftScreen';
import { musicPlayer } from './utils/music';

type ScreenStep = 1 | 2 | 3 | 4 | 5 | 6 | 7;

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 90 : -90,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -90 : 90,
    opacity: 0,
  }),
};

export default function App() {
  const [[screen, direction], setScreenState] = useState<[ScreenStep, number]>([1, 1]);
  const [isMusicOn, setIsMusicOn] = useState(false);

  useEffect(() => {
    return () => {
      musicPlayer.stop();
    };
  }, []);

  const handleToggleMusic = () => {
    const playing = musicPlayer.toggle();
    setIsMusicOn(playing);
  };

  const goToScreen = (next: ScreenStep, dir = 1) => {
    setScreenState([next, dir]);
  };

  const handleReplay = () => {
    goToScreen(1, -1);
  };

  return (
    <div className="min-h-dvh w-full bg-gradient-to-b from-[#FFF0F5] via-[#FFE4EE] to-[#FFD6E7] relative overflow-hidden flex justify-center">
      {/* Ambient Floating Translucent Pink Hearts */}
      <FloatingHearts />

      {/* Interactive Pink Heart Cursor & Touch Trail */}
      <HeartCursorTrail />

      {/* Mobile-First Centered Frame */}
      <motion.main
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-md min-h-dvh relative z-10 flex flex-col overflow-hidden shadow-none sm:shadow-2xl sm:shadow-[#E75480]/10 sm:bg-white/15 sm:backdrop-blur-[1px]"
      >
        {/* Top-Left Subtle Music Toggle Button */}
        <div className="fixed top-4 left-4 sm:absolute sm:top-5 sm:left-5 z-40">
          <button
            type="button"
            onClick={handleToggleMusic}
            aria-label={isMusicOn ? 'Mute background music' : 'Play background music'}
            title={isMusicOn ? 'Pause Music' : 'Play Birthday Music'}
            className="min-h-[44px] min-w-[44px] rounded-full bg-white/85 backdrop-blur-xs border border-[#FBCFE8] shadow-sm flex items-center justify-center text-[#B91C47] hover:bg-white transition-all cursor-pointer active:scale-95"
          >
            {isMusicOn ? (
              <Volume2 className="w-5 h-5 text-[#E75480]" />
            ) : (
              <VolumeX className="w-5 h-5 text-[#B91C47]/70" />
            )}
          </button>
        </div>

        {/* 7-Screen Horizontal Slide Flow */}
        <AnimatePresence mode="wait" custom={direction} initial={false}>
          <motion.div
            key={`screen-${screen}`}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="flex-1 flex flex-col w-full"
          >
            {screen === 1 && <WelcomeScreen onNext={() => goToScreen(2)} />}
            {screen === 2 && <BalloonsScreen onNext={() => goToScreen(3)} />}
            {screen === 3 && <CandleScreen onNext={() => goToScreen(4)} />}
            {screen === 4 && <BouquetScreen onNext={() => goToScreen(5)} />}
            {screen === 5 && <PolaroidsScreen onNext={() => goToScreen(6)} />}
            {screen === 6 && <LetterScreen onNext={() => goToScreen(7)} />}
            {screen === 7 && <GiftScreen onReplay={handleReplay} />}
          </motion.div>
        </AnimatePresence>
      </motion.main>
    </div>
  );
}
