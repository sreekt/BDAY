import React, { useMemo } from 'react';

interface BubbleSpec {
  id: number;
  leftPercent: number;
  sizePx: number;
  durationSec: number;
  delaySec: number;
  swayPx: number;
  opacity: number;
  tint: 'gold' | 'blush';
}

interface SparkleSpec {
  id: number;
  leftPercent: number;
  topPercent: number;
  sizePx: number;
  durationSec: number;
  delaySec: number;
  color: string;
}

export const ChampagneSparkles: React.FC = () => {
  const bubbles = useMemo<BubbleSpec[]>(() => {
    return Array.from({ length: 18 }, (_, i) => ({
      id: i,
      leftPercent: 8 + ((i * 17) % 84),
      sizePx: 6 + ((i * 5) % 14),
      durationSec: 6.5 + ((i * 1.7) % 5),
      delaySec: -((i * 1.3) % 8),
      swayPx: (i % 2 === 0 ? 1 : -1) * (6 + (i % 4) * 4),
      opacity: 0.35 + ((i % 4) * 0.12),
      tint: i % 3 === 0 ? 'blush' : 'gold',
    }));
  }, []);

  const sparkles = useMemo<SparkleSpec[]>(() => {
    const colors = ['#FDE68A', '#FFFBEB', '#FBCFE8', '#FCD34D'];
    return Array.from({ length: 14 }, (_, i) => ({
      id: i,
      leftPercent: 10 + ((i * 23 + 9) % 80),
      topPercent: 14 + ((i * 19 + 5) % 68),
      sizePx: 10 + ((i * 3) % 10),
      durationSec: 2.2 + ((i * 0.6) % 1.8),
      delaySec: -((i * 0.7) % 3),
      color: colors[i % colors.length],
    }));
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-0"
    >
      {/* Subtle warm radial glow behind the bouquet */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full opacity-55 blur-2xl"
        style={{
          background:
            'radial-gradient(circle, rgba(254, 243, 199, 0.75) 0%, rgba(255, 228, 230, 0.35) 55%, transparent 75%)',
        }}
      />

      {/* Rising Champagne Bubbles */}
      {bubbles.map((b) => (
        <div
          key={`bubble-${b.id}`}
          className="animate-champagne-rise absolute bottom-0 rounded-full"
          style={{
            left: `${b.leftPercent}%`,
            width: `${b.sizePx}px`,
            height: `${b.sizePx}px`,
            background:
              b.tint === 'gold'
                ? 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.9), rgba(253,230,138,0.55) 60%, rgba(251,191,36,0.25))'
                : 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.9), rgba(251,207,232,0.55) 60%, rgba(244,114,182,0.22))',
            border: '1px solid rgba(255, 255, 255, 0.65)',
            boxShadow: '0 0 8px rgba(253, 230, 138, 0.35)',
            ['--bubble-duration' as string]: `${b.durationSec}s`,
            ['--bubble-delay' as string]: `${b.delaySec}s`,
            ['--bubble-sway' as string]: `${b.swayPx}px`,
            ['--bubble-opacity' as string]: b.opacity,
          }}
        />
      ))}

      {/* Gentle Twinkling Four-Point Sparkles */}
      {sparkles.map((s) => (
        <svg
          key={`sparkle-${s.id}`}
          viewBox="0 0 24 24"
          className="animate-sparkle-twinkle absolute"
          style={{
            left: `${s.leftPercent}%`,
            top: `${s.topPercent}%`,
            width: `${s.sizePx}px`,
            height: `${s.sizePx}px`,
            ['--twinkle-duration' as string]: `${s.durationSec}s`,
            ['--twinkle-delay' as string]: `${s.delaySec}s`,
          }}
        >
          <path
            d="M 12 1 L 14.4 9.6 L 23 12 L 14.4 14.4 L 12 23 L 9.6 14.4 L 1 12 L 9.6 9.6 Z"
            fill={s.color}
          />
        </svg>
      ))}
    </div>
  );
};
