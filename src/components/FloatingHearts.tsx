import React, { useMemo } from 'react';

interface HeartSpec {
  id: number;
  leftPercent: number;
  sizePx: number;
  durationSec: number;
  delaySec: number;
  opacity: number;
  swayPx: number;
  color: string;
}

const HEART_COLORS = [
  '#F472B6',
  '#FB7185',
  '#F9A8D4',
  '#EC4899',
  '#FDA4AF',
];

export const FloatingHearts: React.FC = () => {
  const hearts = useMemo<HeartSpec[]>(() => {
    return Array.from({ length: 18 }, (_, i) => ({
      id: i,
      leftPercent: (i * 19 + 7) % 94,
      sizePx: 14 + ((i * 7) % 18),
      durationSec: 10 + ((i * 3) % 8),
      delaySec: -((i * 1.9) % 14),
      opacity: 0.16 + ((i % 4) * 0.05),
      swayPx: (i % 2 === 0 ? 1 : -1) * (10 + (i % 5) * 4),
      color: HEART_COLORS[i % HEART_COLORS.length],
    }));
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
    >
      {hearts.map((h) => (
        <div
          key={h.id}
          className="animate-float-heart absolute top-0"
          style={{
            left: `${h.leftPercent}%`,
            width: `${h.sizePx}px`,
            height: `${h.sizePx}px`,
            ['--heart-duration' as string]: `${h.durationSec}s`,
            ['--heart-delay' as string]: `${h.delaySec}s`,
            ['--heart-opacity' as string]: h.opacity,
            ['--heart-sway' as string]: `${h.swayPx}px`,
          }}
        >
          <svg
            viewBox="0 0 24 24"
            fill={h.color}
            className="w-full h-full drop-shadow-xs"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </div>
      ))}
    </div>
  );
};
