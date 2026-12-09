import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart } from 'lucide-react';
import { CONFIG } from '../../config';
import { PinkEnvelopeIllustration, TinyBunniesCorner } from '../Illustrations';

interface LetterScreenProps {
  onNext: () => void;
}

export const LetterScreen: React.FC<LetterScreenProps> = ({ onNext }) => {
  const [step, setStep] = useState<'envelope' | 'letter'>('envelope');
  const [envelopeOpening, setEnvelopeOpening] = useState(false);
  const fullText = CONFIG.letterParagraphs.join('\n\n');
  const [charIndex, setCharIndex] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const isTypingComplete = charIndex >= fullText.length;

  const handleOpenEnvelope = () => {
    if (envelopeOpening) return;
    setEnvelopeOpening(true);
    window.setTimeout(() => {
      setStep('letter');
    }, 600);
  };

  useEffect(() => {
    if (step !== 'letter') return;
    if (charIndex >= fullText.length) return;

    const timer = window.setTimeout(() => {
      setCharIndex((prev) => prev + 1);
    }, 24);

    return () => window.clearTimeout(timer);
  }, [step, charIndex, fullText.length]);

  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({
        top: scrollContainerRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [charIndex]);

  const handleFinishTypingEarly = () => {
    if (!isTypingComplete) {
      setCharIndex(fullText.length);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.55 }}
      className="flex-1 flex flex-col items-center justify-center px-5 py-10 relative bg-gradient-to-b from-[#FFEBD6] via-[#FFE0EC] to-[#FFC8DC]"
    >
      {/* Serif Deep-Rose Heading */}
      <motion.h2
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="font-serif-display text-2xl sm:text-[1.85rem] font-bold text-[#9D174D] text-center mb-6 text-balance"
      >
        {CONFIG.letterHeading}
      </motion.h2>

      <AnimatePresence mode="wait">
        {step === 'envelope' ? (
          <motion.div
            key="envelope"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, y: -20 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col items-center justify-center my-8"
          >
            <motion.button
              type="button"
              onClick={handleOpenEnvelope}
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              whileTap={{ scale: 0.95 }}
              aria-label="Open birthday letter envelope"
              className="cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E75480] rounded-2xl p-2"
            >
              <PinkEnvelopeIllustration isOpen={envelopeOpening} />
            </motion.button>
            <p className="mt-5 font-serif-display italic text-sm text-[#9D174D]/80">
              {CONFIG.envelopePrompt}
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="letter"
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-sm relative"
          >
            {/* Floating Circular Hot-Pink Heart Badge */}
            <div
              aria-hidden="true"
              className="absolute -top-3.5 -right-2.5 z-20 w-11 h-11 rounded-full bg-gradient-to-br from-[#FB7185] to-[#E11D48] shadow-md flex items-center justify-center text-white border-2 border-white"
            >
              <Heart className="w-5 h-5 fill-white" />
            </div>

            {/* Warm Cream Stationery Card */}
            <div
              onClick={handleFinishTypingEarly}
              className="bg-[#FFFDF7] rounded-3xl border border-[#F5E1D8] shadow-xl shadow-[#9D174D]/10 p-6 pb-12 relative overflow-hidden"
            >
              <div
                ref={scrollContainerRef}
                className="letter-scroll max-h-[54vh] min-h-[300px] overflow-y-auto pr-1"
              >
                <p className="font-handwritten text-[1.35rem] sm:text-[1.45rem] leading-[1.65] text-[#4A2535] whitespace-pre-wrap">
                  {fullText.slice(0, charIndex)}
                  {!isTypingComplete && (
                    <span className="inline-block w-0.5 h-5 bg-[#E75480] ml-0.5 align-middle animate-pulse" />
                  )}
                </p>
              </div>

              {/* Cute Pair of Tiny White Bunnies */}
              <div className="absolute bottom-2 right-3">
                <TinyBunniesCorner />
              </div>
            </div>

            {/* Continue Button revealed once typing finishes */}
            <div className="mt-5 h-12 flex items-center justify-center">
              {isTypingComplete ? (
                <motion.button
                  type="button"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45 }}
                  onClick={onNext}
                  className="min-h-[46px] px-7 py-2.5 rounded-full bg-gradient-to-r from-[#E75480] to-[#F06292] text-white font-semibold text-sm shadow-lg shadow-[#E75480]/25 hover:scale-[1.03] active:scale-[0.97] transition-all cursor-pointer"
                >
                  One last thing... →
                </motion.button>
              ) : (
                <p className="text-xs text-[#9D174D]/60 italic">
                  Tap card to reveal full message
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
