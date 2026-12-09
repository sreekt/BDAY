import React from 'react';

/* 1. Welcome Screen: Brown Bear & White Panda with Cake & Bunting */
export const WelcomeBearPandaScene: React.FC = () => (
  <svg
    viewBox="0 0 340 250"
    className="w-full max-w-[320px] h-auto drop-shadow-sm select-none"
    role="img"
    aria-label="Cute brown bear and panda celebrating with a birthday cake"
  >
    <defs>
      <radialGradient id="candleAura" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FFE066" stopOpacity="0.85" />
        <stop offset="60%" stopColor="#FFA94D" stopOpacity="0.25" />
        <stop offset="100%" stopColor="#FFA94D" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="cakeFrosting" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFE3EC" />
        <stop offset="100%" stopColor="#FFB3C6" />
      </linearGradient>
    </defs>

    {/* Bunting Banner String */}
    <path
      d="M 18 28 Q 170 58 322 28"
      fill="none"
      stroke="#7A2E45"
      strokeWidth="2"
      strokeLinecap="round"
    />
    {/* Bunting Flags */}
    {[
      { x1: 30, y1: 31, x2: 56, y2: 35, tx: 40, ty: 56, fill: '#FF758F' },
      { x1: 64, y1: 36, x2: 90, y2: 39, tx: 75, ty: 61, fill: '#FFD166' },
      { x1: 98, y1: 40, x2: 124, y2: 42, tx: 110, ty: 64, fill: '#72EFDD' },
      { x1: 132, y1: 43, x2: 158, y2: 44, tx: 145, ty: 66, fill: '#A0C4FF' },
      { x1: 166, y1: 44, x2: 192, y2: 43, tx: 179, ty: 66, fill: '#FF9EBB' },
      { x1: 200, y1: 42, x2: 226, y2: 40, tx: 214, ty: 64, fill: '#BDB2FF' },
      { x1: 234, y1: 39, x2: 260, y2: 36, tx: 248, ty: 60, fill: '#FFD166' },
      { x1: 268, y1: 35, x2: 294, y2: 31, tx: 282, ty: 55, fill: '#FF758F' },
    ].map((flag, i) => (
      <polygon
        key={i}
        points={`${flag.x1},${flag.y1} ${flag.x2},${flag.y2} ${flag.tx},${flag.ty}`}
        fill={flag.fill}
        stroke="#5E2336"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    ))}

    {/* Decorative Sparkles & Tiny Hearts */}
    <path d="M 34 95 l 3 6 6 3 -6 3 -3 6 -3 -6 -6 -3 6 -3 z" fill="#FFD166" />
    <path d="M 306 90 l 2.5 5 5 2.5 -5 2.5 -2.5 5 -2.5 -5 -5 -2.5 5 -2.5 z" fill="#FFD166" />
    <path
      d="M 170 68 c -2 -4 -8 -4 -8 1 c 0 4 8 8 8 8 s 8 -4 8 -8 c 0 -5 -6 -5 -8 -1 z"
      fill="#FF758F"
    />
    <circle cx="48" cy="148" r="3" fill="#FF9EBB" />
    <circle cx="294" cy="145" r="3.5" fill="#A0C4FF" />

    {/* Left: Cute Brown Bear */}
    <g transform="translate(52, 82)">
      {/* Ears */}
      <circle cx="18" cy="36" r="14" fill="#B57B52" stroke="#4A2C1D" strokeWidth="2.4" />
      <circle cx="18" cy="36" r="7" fill="#E6B89C" />
      <circle cx="72" cy="36" r="14" fill="#B57B52" stroke="#4A2C1D" strokeWidth="2.4" />
      <circle cx="72" cy="36" r="7" fill="#E6B89C" />

      {/* Body */}
      <ellipse cx="45" cy="108" rx="34" ry="30" fill="#B57B52" stroke="#4A2C1D" strokeWidth="2.4" />
      <ellipse cx="45" cy="112" rx="20" ry="18" fill="#E6B89C" />

      {/* Waving Left Paw */}
      <ellipse
        cx="8"
        cy="96"
        rx="11"
        ry="15"
        transform="rotate(-25 8 96)"
        fill="#B57B52"
        stroke="#4A2C1D"
        strokeWidth="2.4"
      />

      {/* Head */}
      <ellipse cx="45" cy="60" rx="36" ry="31" fill="#B57B52" stroke="#4A2C1D" strokeWidth="2.4" />

      {/* Party Hat */}
      <polygon points="30,31 45,-6 60,31" fill="#FF758F" stroke="#4A2C1D" strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="45" cy="-7" r="5" fill="#FFD166" stroke="#4A2C1D" strokeWidth="1.8" />
      <circle cx="41" cy="16" r="2.5" fill="#FFF" />
      <circle cx="49" cy="22" r="2.5" fill="#FFD166" />
      <circle cx="45" cy="8" r="2" fill="#FFF" />

      {/* Face */}
      <ellipse cx="45" cy="67" rx="12" ry="9" fill="#F7DFCE" />
      <ellipse cx="45" cy="63" rx="4.2" ry="3" fill="#4A2C1D" />
      <path d="M 41 69 Q 45 73 49 69" fill="none" stroke="#4A2C1D" strokeWidth="2" strokeLinecap="round" />
      {/* Eyes */}
      <circle cx="29" cy="57" r="3.8" fill="#4A2C1D" />
      <circle cx="27.8" cy="55.8" r="1.2" fill="#FFF" />
      <circle cx="61" cy="57" r="3.8" fill="#4A2C1D" />
      <circle cx="59.8" cy="55.8" r="1.2" fill="#FFF" />
      {/* Cheeks */}
      <ellipse cx="21" cy="65" rx="5.5" ry="3.2" fill="#FF8FA3" opacity="0.7" />
      <ellipse cx="69" cy="65" rx="5.5" ry="3.2" fill="#FF8FA3" opacity="0.7" />
    </g>

    {/* Right: Cute White Panda */}
    <g transform="translate(198, 82)">
      {/* Dark Ears */}
      <circle cx="18" cy="36" r="14" fill="#3D3137" stroke="#2D2228" strokeWidth="2.4" />
      <circle cx="72" cy="36" r="14" fill="#3D3137" stroke="#2D2228" strokeWidth="2.4" />

      {/* Body */}
      <ellipse cx="45" cy="108" rx="34" ry="30" fill="#FFFFFF" stroke="#2D2228" strokeWidth="2.4" />
      <path d="M 16 95 Q 45 108 74 95" fill="none" stroke="#3D3137" strokeWidth="10" strokeLinecap="round" />

      {/* Waving Right Paw */}
      <ellipse
        cx="82"
        cy="96"
        rx="11"
        ry="15"
        transform="rotate(25 82 96)"
        fill="#3D3137"
        stroke="#2D2228"
        strokeWidth="2.4"
      />

      {/* Head */}
      <ellipse cx="45" cy="60" rx="36" ry="31" fill="#FFFFFF" stroke="#2D2228" strokeWidth="2.4" />

      {/* Party Hat */}
      <polygon points="30,31 45,-6 60,31" fill="#72EFDD" stroke="#2D2228" strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="45" cy="-7" r="5" fill="#FF758F" stroke="#2D2228" strokeWidth="1.8" />
      <line x1="36" y1="18" x2="54" y2="18" stroke="#FFF" strokeWidth="2.5" />
      <line x1="40" y1="8" x2="50" y2="8" stroke="#FFD166" strokeWidth="2.5" />

      {/* Eye Patches */}
      <ellipse cx="29" cy="58" rx="9" ry="7.5" transform="rotate(-15 29 58)" fill="#3D3137" />
      <ellipse cx="61" cy="58" rx="9" ry="7.5" transform="rotate(15 61 58)" fill="#3D3137" />

      {/* Happy Eyes */}
      <path d="M 25 57 Q 29 53 33 57" fill="none" stroke="#FFF" strokeWidth="2" strokeLinecap="round" />
      <path d="M 57 57 Q 61 53 65 57" fill="none" stroke="#FFF" strokeWidth="2" strokeLinecap="round" />

      {/* Nose & Smile */}
      <ellipse cx="45" cy="64" rx="4" ry="2.8" fill="#2D2228" />
      <path d="M 40 69 Q 45 74 50 69" fill="none" stroke="#2D2228" strokeWidth="2" strokeLinecap="round" />

      {/* Rosy Cheeks */}
      <ellipse cx="20" cy="67" rx="5.5" ry="3.2" fill="#FF8FA3" opacity="0.75" />
      <ellipse cx="70" cy="67" rx="5.5" ry="3.2" fill="#FF8FA3" opacity="0.75" />
    </g>

    {/* Center Foreground: Two-Tier Birthday Cake */}
    <g transform="translate(108, 134)">
      {/* Plate */}
      <ellipse cx="62" cy="96" rx="64" ry="11" fill="#FFF" stroke="#E5B8C7" strokeWidth="2" />

      {/* Bottom Tier */}
      <rect x="14" y="54" width="96" height="40" rx="10" fill="url(#cakeFrosting)" stroke="#5E2336" strokeWidth="2.3" />
      {/* Top Tier */}
      <rect x="26" y="24" width="72" height="32" rx="9" fill="#FFF5F8" stroke="#5E2336" strokeWidth="2.3" />

      {/* Cream Drips on Top Tier */}
      <path
        d="M 27 32 Q 36 42 44 33 Q 52 43 62 33 Q 72 42 80 33 Q 89 41 97 32 L 97 26 Q 97 24 93 24 L 31 24 Q 27 24 27 28 Z"
        fill="#FF8FA3"
      />

      {/* HAPPY BIRTHDAY text */}
      <text
        x="62"
        y="71"
        textAnchor="middle"
        fontSize="9.5"
        fontWeight="700"
        fill="#9D174D"
        letterSpacing="0.8"
      >
        HAPPY
      </text>
      <text
        x="62"
        y="83"
        textAnchor="middle"
        fontSize="9.5"
        fontWeight="700"
        fill="#9D174D"
        letterSpacing="0.6"
      >
        BIRTHDAY
      </text>

      {/* Center Candle & Flame */}
      <rect x="58" y="4" width="8" height="20" rx="3" fill="#FF4D6D" stroke="#5E2336" strokeWidth="1.8" />
      <circle cx="62" cy="-6" r="18" fill="url(#candleAura)" />
      <path
        className="animate-flame"
        d="M 62 -17 C 66 -11 67 -5 62 -2 C 57 -5 58 -11 62 -17 Z"
        fill="#FF9F1C"
      />
      <path
        className="animate-flame"
        d="M 62 -13 C 64 -9 64 -5 62 -3 C 60 -5 60 -9 62 -13 Z"
        fill="#FFF3B0"
      />
    </g>
  </svg>
);

/* 2. Watercolor Glossy Pastel Balloon */
export const WatercolorBalloon: React.FC<{
  colorScheme: 'blue' | 'pink' | 'mint' | 'lavender';
  delay?: number;
}> = ({ colorScheme, delay = 0 }) => {
  const palette = {
    blue: {
      light: '#DCF2FF',
      mid: '#93C5FD',
      deep: '#60A5FA',
      ribbon: '#3B82F6',
    },
    pink: {
      light: '#FFE4F1',
      mid: '#F9A8D4',
      deep: '#F472B6',
      ribbon: '#EC4899',
    },
    mint: {
      light: '#D1FAE5',
      mid: '#6EE7B7',
      deep: '#34D399',
      ribbon: '#10B981',
    },
    lavender: {
      light: '#EDE9FE',
      mid: '#C4B5FD',
      deep: '#A78BFA',
      ribbon: '#8B5CF6',
    },
  }[colorScheme];

  const gradId = `balloonGrad-${colorScheme}`;

  return (
    <div
      className="animate-balloon-bob relative flex flex-col items-center cursor-pointer"
      style={{
        ['--bob-delay' as string]: `${delay}s`,
        ['--bob-duration' as string]: `${3.3 + delay * 0.4}s`,
      }}
    >
      <svg viewBox="0 0 130 185" className="w-28 sm:w-32 h-auto drop-shadow-md overflow-visible">
        <defs>
          <radialGradient id={gradId} cx="35%" cy="30%" r="68%">
            <stop offset="0%" stopColor={palette.light} />
            <stop offset="52%" stopColor={palette.mid} />
            <stop offset="100%" stopColor={palette.deep} />
          </radialGradient>
        </defs>

        {/* Curly String */}
        <path
          d="M 65 130 Q 54 146 66 158 Q 76 170 62 184"
          fill="none"
          stroke={palette.ribbon}
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.75"
        />

        {/* Ribbon Bow */}
        <path
          d="M 65 126 C 53 121 48 131 59 133 Z"
          fill={palette.ribbon}
          opacity="0.9"
        />
        <path
          d="M 65 126 C 77 121 82 131 71 133 Z"
          fill={palette.ribbon}
          opacity="0.9"
        />
        <path d="M 64 128 L 57 143 M 66 128 L 73 143" stroke={palette.ribbon} strokeWidth="2.2" strokeLinecap="round" />

        {/* Balloon Knot */}
        <polygon points="59,125 71,125 65,118" fill={palette.deep} />

        {/* Balloon Body */}
        <path
          d="M 65 10 C 31 10 14 38 14 68 C 14 96 38 119 65 121 C 92 119 116 96 116 68 C 116 38 99 10 65 10 Z"
          fill={`url(#${gradId})`}
          stroke="rgba(255,255,255,0.65)"
          strokeWidth="1.5"
        />

        {/* Watercolor Soft Highlight */}
        <ellipse
          cx="43"
          cy="40"
          rx="14"
          ry="22"
          transform="rotate(-24 43 40)"
          fill="rgba(255,255,255,0.52)"
        />
        <circle cx="34" cy="64" r="4.5" fill="rgba(255,255,255,0.45)" />

        {/* Subtle Tap Hand Pill Inside Balloon */}
        <circle cx="65" cy="72" r="14" fill="rgba(255,255,255,0.75)" />
        <text x="65" y="77" textAnchor="middle" fontSize="15">
          👆
        </text>
      </svg>
    </div>
  );
};

/* 3. Chocolate Drip Cake with Candle */
export const CandleCakeIllustration: React.FC<{ lit: boolean }> = ({ lit }) => (
  <svg
    viewBox="0 0 260 220"
    className="w-60 sm:w-64 h-auto mx-auto select-none"
    role="img"
    aria-label="Birthday chocolate cake with dripping white frosting and red candle"
  >
    <defs>
      <radialGradient id="flameGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FFE066" stopOpacity="0.95" />
        <stop offset="45%" stopColor="#FF9F1C" stopOpacity="0.4" />
        <stop offset="100%" stopColor="#FF9F1C" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="chocoBase" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#5C3A21" />
        <stop offset="100%" stopColor="#3E2514" />
      </linearGradient>
    </defs>

    {/* Plate */}
    <ellipse cx="130" cy="190" rx="108" ry="18" fill="#E9D5DF" opacity="0.5" />
    <ellipse cx="130" cy="186" rx="104" ry="16" fill="#FFFFFF" stroke="#F3D9E5" strokeWidth="2" />

    {/* Cake Body */}
    <path
      d="M 48 118 L 48 175 C 48 184 212 184 212 175 L 212 118 Z"
      fill="url(#chocoBase)"
    />

    {/* White Dripping Frosting */}
    <path
      d="M 48 118 C 48 105 212 105 212 118 L 212 132 C 204 134 202 152 194 152 C 186 152 184 132 174 132 C 166 132 162 146 154 146 C 145 146 142 128 130 128 C 118 128 114 150 105 150 C 96 150 94 132 84 132 C 74 132 72 145 64 145 C 55 145 53 130 48 130 Z"
      fill="#FFF9F5"
    />
    {/* Frosting Top Ellipse */}
    <ellipse cx="130" cy="116" rx="82" ry="15" fill="#FFFDFB" stroke="#F4E3DA" strokeWidth="1.5" />

    {/* Red Candle */}
    <rect x="122" y="54" width="16" height="60" rx="4" fill="#E11D48" />
    <rect x="125" y="56" width="4" height="54" rx="2" fill="#FB7185" opacity="0.55" />
    {/* Wick */}
    <line x1="130" y1="54" x2="130" y2="45" stroke="#442B1E" strokeWidth="2.5" strokeLinecap="round" />

    {lit ? (
      <g>
        <circle cx="130" cy="30" r="34" fill="url(#flameGlow)" />
        <path
          className="animate-flame"
          d="M 130 12 C 138 22 140 34 130 42 C 120 34 122 22 130 12 Z"
          fill="#FF9F1C"
        />
        <path
          className="animate-flame"
          d="M 130 20 C 134 27 135 35 130 40 C 125 35 126 27 130 20 Z"
          fill="#FFF3B0"
        />
      </g>
    ) : (
      <g className="animate-smoke">
        <path
          d="M 130 44 Q 124 34 132 25 Q 139 17 129 6"
          fill="none"
          stroke="#CBD5E1"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <circle cx="132" cy="22" r="5" fill="#E2E8F0" opacity="0.65" />
        <circle cx="127" cy="11" r="7" fill="#E2E8F0" opacity="0.45" />
      </g>
    )}
  </svg>
);

/* 4. Lush Red Rose Bouquet wrapped in Cream Paper with Red Bow */
export const RoseBouquetIllustration: React.FC = () => (
  <svg
    viewBox="0 0 280 280"
    className="w-56 sm:w-64 h-auto mx-auto drop-shadow-md select-none"
    role="img"
    aria-label="A lush bouquet of red roses tied with a red satin bow"
  >
    <defs>
      <linearGradient id="paperBack" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#F5E6D3" />
        <stop offset="100%" stopColor="#DFC6A8" />
      </linearGradient>
      <linearGradient id="paperFront" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFF6EC" />
        <stop offset="100%" stopColor="#EAD2B5" />
      </linearGradient>
      <radialGradient id="roseGrad" cx="40%" cy="35%" r="65%">
        <stop offset="0%" stopColor="#FB7185" />
        <stop offset="55%" stopColor="#E11D48" />
        <stop offset="100%" stopColor="#881337" />
      </radialGradient>
    </defs>

    {/* Back Paper Cone */}
    <path d="M 55 95 L 140 250 L 225 95 Q 140 70 55 95 Z" fill="url(#paperBack)" stroke="#C8A988" strokeWidth="2" />

    {/* Greenery Leaves */}
    {[
      { cx: 74, cy: 102, rot: -45 },
      { cx: 206, cy: 102, rot: 45 },
      { cx: 105, cy: 66, rot: -20 },
      { cx: 175, cy: 66, rot: 20 },
      { cx: 140, cy: 52, rot: 0 },
    ].map((leaf, idx) => (
      <ellipse
        key={idx}
        cx={leaf.cx}
        cy={leaf.cy}
        rx="22"
        ry="11"
        transform={`rotate(${leaf.rot} ${leaf.cx} ${leaf.cy})`}
        fill="#3F7D4C"
        stroke="#295733"
        strokeWidth="1.5"
      />
    ))}

    {/* Cluster of 9 Red Roses */}
    {[
      { x: 102, y: 76, r: 22 },
      { x: 142, y: 66, r: 24 },
      { x: 180, y: 78, r: 22 },
      { x: 82, y: 108, r: 21 },
      { x: 120, y: 98, r: 24 },
      { x: 162, y: 98, r: 24 },
      { x: 198, y: 108, r: 21 },
      { x: 106, y: 126, r: 22 },
      { x: 142, y: 128, r: 24 },
      { x: 174, y: 126, r: 21 },
    ].map((rose, i) => (
      <g key={i} transform={`translate(${rose.x}, ${rose.y})`}>
        <circle r={rose.r} fill="url(#roseGrad)" stroke="#7F1D1D" strokeWidth="1.2" />
        <path
          d={`M ${-rose.r * 0.55} 0 C ${-rose.r * 0.55} ${-rose.r * 0.55}, ${rose.r * 0.55} ${-rose.r * 0.55}, ${rose.r * 0.55} 0 C ${rose.r * 0.55} ${rose.r * 0.4}, ${-rose.r * 0.3} ${rose.r * 0.45}, ${-rose.r * 0.35} 0`}
          fill="none"
          stroke="#FFE4E6"
          strokeWidth="1.8"
          opacity="0.7"
          strokeLinecap="round"
        />
        <path
          d={`M ${-rose.r * 0.22} ${-rose.r * 0.1} Q 0 ${-rose.r * 0.32} ${rose.r * 0.22} ${-rose.r * 0.05} Q 0 ${rose.r * 0.22} ${-rose.r * 0.15} 0`}
          fill="none"
          stroke="#FDA4AF"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </g>
    ))}

    {/* Front Paper Wrap Folds */}
    <path
      d="M 60 124 L 140 252 L 154 148 Q 105 148 60 124 Z"
      fill="url(#paperFront)"
      stroke="#D4B595"
      strokeWidth="1.8"
    />
    <path
      d="M 220 124 L 140 252 L 126 148 Q 175 148 220 124 Z"
      fill="url(#paperFront)"
      stroke="#D4B595"
      strokeWidth="1.8"
      opacity="0.96"
    />

    {/* Red Satin Ribbon & Bow */}
    <path d="M 114 196 Q 140 206 166 196 L 160 212 Q 140 220 120 212 Z" fill="#DC2626" />
    <path d="M 136 204 C 102 184 96 218 134 210 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="1.5" />
    <path d="M 144 204 C 178 184 184 218 146 210 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="1.5" />
    <path d="M 135 208 L 116 248 L 128 242 L 138 210 Z" fill="#DC2626" />
    <path d="M 145 208 L 164 248 L 152 242 L 142 210 Z" fill="#DC2626" />
    <circle cx="140" cy="206" r="7" fill="#B91C1C" stroke="#FEE2E2" strokeWidth="1" />
  </svg>
);

/* 5. Pink Heart-Leaf Blossom Tree (for Screen 4 corners) */
export const HeartBlossomTree: React.FC<{ flip?: boolean }> = ({ flip = false }) => (
  <svg
    viewBox="0 0 140 160"
    className={`w-28 sm:w-32 h-auto opacity-85 pointer-events-none select-none ${
      flip ? '-scale-x-100' : ''
    }`}
    aria-hidden="true"
  >
    {/* Trunk & Branches */}
    <path
      d="M 65 160 Q 67 115 68 85 Q 52 65 36 52 M 68 85 Q 88 64 104 52 M 68 95 Q 68 62 70 35"
      fill="none"
      stroke="#9C6B5B"
      strokeWidth="5.5"
      strokeLinecap="round"
    />
    {/* Pink Heart Blossoms */}
    {[
      { x: 32, y: 48, s: 1.0, c: '#F472B6' },
      { x: 52, y: 34, s: 1.1, c: '#FB7185' },
      { x: 70, y: 26, s: 1.25, c: '#F9A8D4' },
      { x: 92, y: 36, s: 1.05, c: '#F472B6' },
      { x: 108, y: 52, s: 1.0, c: '#FDA4AF' },
      { x: 46, y: 58, s: 0.9, c: '#FDA4AF' },
      { x: 74, y: 54, s: 1.15, c: '#FB7185' },
      { x: 94, y: 66, s: 0.9, c: '#F9A8D4' },
      { x: 24, y: 66, s: 0.85, c: '#F9A8D4' },
      { x: 60, y: 74, s: 0.85, c: '#F472B6' },
      { x: 114, y: 72, s: 0.8, c: '#FB7185' },
    ].map((h, i) => (
      <path
        key={i}
        transform={`translate(${h.x}, ${h.y}) scale(${h.s})`}
        d="M 0 4 C -3 -3 -12 -3 -12 4 C -12 10 0 16 0 16 C 0 16 12 10 12 4 C 12 -3 3 -3 0 4 Z"
        fill={h.c}
        opacity="0.9"
      />
    ))}
  </svg>
);

/* 6. Pastel Pink Envelope with Gold Trim */
export const PinkEnvelopeIllustration: React.FC<{ isOpen?: boolean }> = ({ isOpen = false }) => (
  <svg
    viewBox="0 0 260 190"
    className="w-60 sm:w-64 h-auto mx-auto drop-shadow-lg select-none overflow-visible"
    role="img"
    aria-label="Pastel pink envelope with gold trim"
  >
    <defs>
      <linearGradient id="envBody" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFD6E7" />
        <stop offset="100%" stopColor="#FFB3D1" />
      </linearGradient>
      <linearGradient id="envFlap" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFE5F0" />
        <stop offset="100%" stopColor="#FFC2DC" />
      </linearGradient>
    </defs>

    {/* Envelope Back */}
    <rect x="20" y="34" width="220" height="140" rx="14" fill="#FFC2DC" stroke="#D4AF37" strokeWidth="2.5" />

    {/* Side & Bottom Folds */}
    <path d="M 22 40 L 130 112 L 238 40 L 238 166 Q 238 174 228 174 L 32 174 Q 22 174 22 166 Z" fill="url(#envBody)" stroke="#D4AF37" strokeWidth="2" />
    <path d="M 25 170 L 100 108 M 235 170 L 160 108" stroke="#D4AF37" strokeWidth="1.5" opacity="0.6" />

    {/* Top Flap */}
    <g
      style={{
        transformOrigin: '130px 36px',
        transform: isOpen ? 'rotateX(165deg)' : 'rotateX(0deg)',
        transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      <path
        d="M 22 40 Q 22 34 32 34 L 228 34 Q 238 34 238 40 L 130 116 Z"
        fill="url(#envFlap)"
        stroke="#D4AF37"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Heart Wax Seal */}
      <circle cx="130" cy="108" r="18" fill="#E75480" stroke="#FDE68A" strokeWidth="2" />
      <path
        d="M 130 116 C 130 116 121 110 121 104 C 121 100 125 98 128 101 C 129 102 130 103 130 103 C 130 103 131 102 132 101 C 135 98 139 100 139 104 C 139 110 130 116 130 116 Z"
        fill="#FFFFFF"
      />
    </g>
  </svg>
);

/* 7. Tiny White Bunnies Corner Illustration (Letter Card) */
export const TinyBunniesCorner: React.FC = () => (
  <svg
    viewBox="0 0 90 66"
    className="w-16 h-12 pointer-events-none select-none"
    aria-hidden="true"
  >
    {/* Left Bunny */}
    <g transform="translate(8, 8)">
      <ellipse cx="14" cy="14" rx="5" ry="12" fill="#FFF" stroke="#E5C1CD" strokeWidth="1.6" />
      <ellipse cx="14" cy="14" rx="2.3" ry="7" fill="#FFD6E7" />
      <ellipse cx="26" cy="14" rx="5" ry="12" fill="#FFF" stroke="#E5C1CD" strokeWidth="1.6" />
      <ellipse cx="26" cy="14" rx="2.3" ry="7" fill="#FFD6E7" />
      <ellipse cx="20" cy="33" rx="14" ry="12" fill="#FFF" stroke="#E5C1CD" strokeWidth="1.6" />
      <ellipse cx="20" cy="48" rx="12" ry="9" fill="#FFF" stroke="#E5C1CD" strokeWidth="1.6" />
      <circle cx="15" cy="32" r="1.7" fill="#4A2C37" />
      <circle cx="25" cy="32" r="1.7" fill="#4A2C37" />
      <ellipse cx="12" cy="36" rx="3" ry="1.8" fill="#FDA4AF" />
      <ellipse cx="28" cy="36" rx="3" ry="1.8" fill="#FDA4AF" />
    </g>

    {/* Right Bunny holding heart */}
    <g transform="translate(42, 8)">
      <ellipse cx="14" cy="14" rx="5" ry="12" fill="#FFF" stroke="#E5C1CD" strokeWidth="1.6" />
      <ellipse cx="14" cy="14" rx="2.3" ry="7" fill="#FFD6E7" />
      <ellipse cx="26" cy="14" rx="5" ry="12" fill="#FFF" stroke="#E5C1CD" strokeWidth="1.6" />
      <ellipse cx="26" cy="14" rx="2.3" ry="7" fill="#FFD6E7" />
      <ellipse cx="20" cy="33" rx="14" ry="12" fill="#FFF" stroke="#E5C1CD" strokeWidth="1.6" />
      <ellipse cx="20" cy="48" rx="12" ry="9" fill="#FFF" stroke="#E5C1CD" strokeWidth="1.6" />
      <circle cx="15" cy="32" r="1.7" fill="#4A2C37" />
      <circle cx="25" cy="32" r="1.7" fill="#4A2C37" />
      <ellipse cx="12" cy="36" rx="3" ry="1.8" fill="#FDA4AF" />
      <ellipse cx="28" cy="36" rx="3" ry="1.8" fill="#FDA4AF" />
      {/* Tiny Heart */}
      <path
        d="M 10 47 c -2 -3 -6 -3 -6 1 c 0 3 6 7 6 7 s 6 -4 6 -7 c 0 -4 -4 -4 -6 -1 z"
        fill="#E11D48"
      />
    </g>
  </svg>
);

/* 8. Cute Pink Gift Box with Striped Ribbon Bow */
export const GiftBoxIllustration: React.FC = () => (
  <svg
    viewBox="0 0 180 180"
    className="w-40 sm:w-44 h-auto select-none drop-shadow-md"
    role="img"
    aria-label="Pink wrapped birthday gift box"
  >
    <defs>
      <pattern id="stripedRibbon" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="8" height="8" fill="#F472B6" />
        <rect width="4" height="8" fill="#FFE4F1" />
      </pattern>
    </defs>

    {/* Soft Ground Shadow */}
    <ellipse cx="90" cy="158" rx="56" ry="10" fill="#F472B6" opacity="0.2" />

    {/* Gift Box Body */}
    <rect x="34" y="72" width="112" height="82" rx="12" fill="#FFC2DC" stroke="#831843" strokeWidth="2.6" />
    {/* Vertical Ribbon */}
    <rect x="78" y="72" width="24" height="82" fill="url(#stripedRibbon)" stroke="#831843" strokeWidth="2.2" />

    {/* Gift Box Lid */}
    <rect x="26" y="50" width="128" height="28" rx="9" fill="#FF9EC6" stroke="#831843" strokeWidth="2.6" />
    <rect x="78" y="50" width="24" height="28" fill="url(#stripedRibbon)" stroke="#831843" strokeWidth="2.2" />

    {/* Striped Ribbon Bow */}
    <path
      d="M 88 50 C 56 14 36 42 74 52 Z"
      fill="url(#stripedRibbon)"
      stroke="#831843"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    <path
      d="M 92 50 C 124 14 144 42 106 52 Z"
      fill="url(#stripedRibbon)"
      stroke="#831843"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    <circle cx="90" cy="48" r="10" fill="#F472B6" stroke="#831843" strokeWidth="2.4" />
  </svg>
);

/* 9. Final Reveal: White Bunny with Cake + Brown Bear with Gift + "HBD" */
export const FinalBunnyBearIllustration: React.FC = () => (
  <svg
    viewBox="0 0 260 210"
    className="w-full h-auto select-none"
    role="img"
    aria-label="Cute bunny holding a birthday cake and bear holding a gift box"
  >
    {/* Colorful "HBD" Letters */}
    <g fontWeight="800" fontSize="28" textAnchor="middle">
      <text x="98" y="34" fill="#F43F5E" stroke="#7A2342" strokeWidth="1" transform="rotate(-10 98 34)">
        H
      </text>
      <text x="130" y="29" fill="#F59E0B" stroke="#7A2342" strokeWidth="1">
        B
      </text>
      <text x="162" y="34" fill="#EC4899" stroke="#7A2342" strokeWidth="1" transform="rotate(10 162 34)">
        D
      </text>
    </g>

    {/* Left: Cute White Bunny holding Birthday Cake */}
    <g transform="translate(22, 34)">
      {/* Ears */}
      <ellipse cx="32" cy="24" rx="9" ry="22" fill="#FFFFFF" stroke="#3D262D" strokeWidth="2.5" />
      <ellipse cx="32" cy="24" rx="4.5" ry="14" fill="#FFD6E7" />
      <ellipse cx="62" cy="24" rx="9" ry="22" fill="#FFFFFF" stroke="#3D262D" strokeWidth="2.5" />
      <ellipse cx="62" cy="24" rx="4.5" ry="14" fill="#FFD6E7" />

      {/* Body */}
      <ellipse cx="47" cy="126" rx="28" ry="30" fill="#FFFFFF" stroke="#3D262D" strokeWidth="2.5" />
      {/* Feet */}
      <ellipse cx="34" cy="154" rx="10" ry="6" fill="#FFFFFF" stroke="#3D262D" strokeWidth="2.3" />
      <ellipse cx="60" cy="154" rx="10" ry="6" fill="#FFFFFF" stroke="#3D262D" strokeWidth="2.3" />

      {/* Head */}
      <ellipse cx="47" cy="70" rx="34" ry="29" fill="#FFFFFF" stroke="#3D262D" strokeWidth="2.5" />
      <circle cx="34" cy="68" r="3.4" fill="#3D262D" />
      <circle cx="60" cy="68" r="3.4" fill="#3D262D" />
      <ellipse cx="26" cy="75" rx="5.5" ry="3.2" fill="#FF8FA3" opacity="0.75" />
      <ellipse cx="68" cy="75" rx="5.5" ry="3.2" fill="#FF8FA3" opacity="0.75" />
      <ellipse cx="47" cy="73" rx="3.2" ry="2.2" fill="#FF758F" />
      <path d="M 43 78 Q 47 82 51 78" fill="none" stroke="#3D262D" strokeWidth="2" strokeLinecap="round" />

      {/* Cake Held in Paws */}
      <g transform="translate(22, 96)">
        <rect x="4" y="14" width="42" height="24" rx="6" fill="#FFE5EC" stroke="#3D262D" strokeWidth="2.2" />
        <path d="M 4 19 Q 12 27 20 19 Q 28 27 36 19 Q 42 25 46 19 L 46 14 L 4 14 Z" fill="#FF758F" />
        <circle cx="16" cy="11" r="4" fill="#E11D48" />
        <circle cx="25" cy="10" r="4" fill="#E11D48" />
        <circle cx="34" cy="11" r="4" fill="#E11D48" />
      </g>
    </g>

    {/* Right: Cute Brown Bear holding Yellow Gift Box */}
    <g transform="translate(136, 42)">
      {/* Ears */}
      <circle cx="22" cy="30" r="12" fill="#8D5B4C" stroke="#3D262D" strokeWidth="2.5" />
      <circle cx="22" cy="30" r="6" fill="#D4A38E" />
      <circle cx="72" cy="30" r="12" fill="#8D5B4C" stroke="#3D262D" strokeWidth="2.5" />
      <circle cx="72" cy="30" r="6" fill="#D4A38E" />

      {/* Body */}
      <ellipse cx="47" cy="118" rx="28" ry="30" fill="#8D5B4C" stroke="#3D262D" strokeWidth="2.5" />
      {/* Feet */}
      <ellipse cx="34" cy="146" rx="10" ry="6" fill="#8D5B4C" stroke="#3D262D" strokeWidth="2.3" />
      <ellipse cx="60" cy="146" rx="10" ry="6" fill="#8D5B4C" stroke="#3D262D" strokeWidth="2.3" />

      {/* Head */}
      <ellipse cx="47" cy="62" rx="34" ry="29" fill="#8D5B4C" stroke="#3D262D" strokeWidth="2.5" />
      <ellipse cx="47" cy="68" rx="11" ry="8" fill="#F2D7C4" />
      <ellipse cx="47" cy="64" rx="3.8" ry="2.6" fill="#3D262D" />
      <path d="M 43 70 Q 47 74 51 70" fill="none" stroke="#3D262D" strokeWidth="2" strokeLinecap="round" />
      <circle cx="33" cy="59" r="3.4" fill="#3D262D" />
      <circle cx="61" cy="59" r="3.4" fill="#3D262D" />
      <ellipse cx="25" cy="66" rx="5.5" ry="3.2" fill="#FF8FA3" opacity="0.7" />
      <ellipse cx="69" cy="66" rx="5.5" ry="3.2" fill="#FF8FA3" opacity="0.7" />

      {/* Yellow Gift Box Held */}
      <g transform="translate(22, 92)">
        <rect x="4" y="8" width="42" height="32" rx="6" fill="#FCD34D" stroke="#3D262D" strokeWidth="2.2" />
        <rect x="20" y="8" width="10" height="32" fill="#F472B6" stroke="#3D262D" strokeWidth="1.8" />
        <path d="M 25 8 C 14 -2 10 8 23 10 Z" fill="#F472B6" stroke="#3D262D" strokeWidth="1.8" />
        <path d="M 25 8 C 36 -2 40 8 27 10 Z" fill="#F472B6" stroke="#3D262D" strokeWidth="1.8" />
      </g>
    </g>
  </svg>
);
