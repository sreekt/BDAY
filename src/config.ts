export interface BalloonConfig {
  id: string;
  word: string;
  colorScheme: 'blue' | 'pink' | 'mint' | 'lavender';
}

export interface BouquetQuote {
  id: number;
  text: string;
  side: 'left' | 'right';
  highlight?: boolean;
}

export interface PolaroidItem {
  id: number;
  imageUrl: string;
  caption: string;
  tiltDeg: number;
}

export const CONFIG = {
  // Recipient
  recipientName: 'Laya',

  // Screen 1: Welcome
  welcomePrompt: "Are you excited for what's next?",
  yesButtonLabel: 'Yes',
  noButtonLabel: 'No',

  // Screen 2: Pop All 4 Balloons
  balloonsHeading: 'Pop all 4 balloons',
  balloonsFinalMessage: 'You are so special my dear maradala pilla',
  balloons: [
    { id: 'b1', word: 'You', colorScheme: 'blue' },
    { id: 'b2', word: 'are', colorScheme: 'pink' },
    { id: 'b3', word: 'so', colorScheme: 'mint' },
    { id: 'b4', word: 'special', colorScheme: 'lavender' },
  ] as BalloonConfig[],

  // Screen 3: Blow the Candle
  candleButtonLabel: '💨 Tap to blow the candle',
  candleWishLabel: 'Make a wish...',
  candleOverlayText: 'Close your eyes\n& make a wish',

  // Screen 4: Rose Bouquet
  bouquetHeading: 'Your Rose Bouquet 🌹',
  bouquetQuotes: [
    { id: 1, text: 'Forever yours 🤍', side: 'left' },
    { id: 2, text: 'You make my world beautiful', side: 'right' },
    { id: 3, text: 'You are my sunshine ☀️', side: 'left' },
    { id: 4, text: 'Happy Birthday Laya 💗', side: 'right', highlight: true },
    { id: 5, text: "I'm lucky to have you 🥺", side: 'left' },
    { id: 6, text: 'You are my favorite person 💕', side: 'right' },
  ] as BouquetQuote[],

  // Screen 5: Some Sweet Moments (Polaroid Stack)
  // Swap any photo URL below to customize your Polaroids.
  // Extra uploaded photo available: '/assets/aistudio/IMG_20261107_165843_3ff39d30.jpg'
  polaroidsHeading: 'Some Sweet Moments',
  polaroids: [
    {
      id: 1,
      imageUrl: '/assets/aistudio/IMG-20261031-WA0027__2__6fb1e4ca.jpg',
      caption: 'Happy Birthday! 🎂',
      tiltDeg: -3,
    },
    {
      id: 2,
      imageUrl: '/assets/aistudio/IMG_20261124_153239_0e301d2f.jpg',
      caption: 'Celebrating you 🎉',
      tiltDeg: 2.5,
    },
    {
      id: 3,
      imageUrl: '/assets/aistudio/IMG_20261124_143523_efdafb56.jpg',
      caption: 'Make a wish 🎈',
      tiltDeg: -2,
    },
    {
      id: 4,
      imageUrl: '/assets/aistudio/IMG_20261120_121144_960241bd.jpg',
      caption: 'Happy Birthday! 🎂',
      tiltDeg: 3,
    },
    {
      id: 5,
      imageUrl: '/assets/aistudio/Gemini_Generated_Image_p4z7kap4z7kap4z7_75dd1007.png',
      caption: 'Celebrating you 🎉',
      tiltDeg: -1.5,
    },
    {
      id: 6,
      imageUrl: '/assets/aistudio/IMG-20261205-WA0061_2a3eb607.jpg',
      caption: 'Forever & always 💕',
      tiltDeg: 2.5,
    },
    {
      id: 7,
      imageUrl: '/assets/aistudio/IMG_20261204_191716_b152dc99.jpg',
      caption: 'So radiant ✨',
      tiltDeg: -2.5,
    },
    {
      id: 8,
      imageUrl: '/assets/aistudio/IMG_20261204_162134_a42a40e7.jpg',
      caption: 'Pure grace 🌸',
      tiltDeg: 2,
    },
    {
      id: 9,
      imageUrl: '/assets/aistudio/IMG_20261204_162919_1_84b1684f.jpg',
      caption: 'Roses for you 🌹',
      tiltDeg: -2,
    },
    {
      id: 10,
      imageUrl: '/assets/aistudio/IMG_20261204_181507_8628498a.jpg',
      caption: 'My favorite smile 🥰',
      tiltDeg: 1.5,
    },
  ] as PolaroidItem[],

  // Screen 6: Envelope & Letter
  letterHeading: 'A Message From My Heart',
  envelopePrompt: 'Tap to open your letter',
  letterParagraphs: [
    'Dear Laya,',
    'Happy Birthday to someone truly special! 🎂',
    "You are Sweet Soul, Super Loyal, My Rock, and I'm so grateful to have you in my life.",
    'You bring so much warmth and sweetness into my life. Every moment with you is precious.',
    'On your special day, I wish you all the happiness, love, and joy that you deserve. May this year bring you countless beautiful moments and wonderful memories.',
    "Here's to celebrating you today and always! 🎉",
    'With love and best wishes,\nYour Lovely 💝',
  ],

  // Screen 7: Final Gift & Reveal
  giftHeading: 'One Last Thing...',
  giftSubtitle: 'Tap the gift',
  giftTapsRequired: 3,
  finalHeading: 'Lots of love for you ❤️',
  finalSubtitle: 'Once again, Happy Birthday Laya ! Hope you loved your surprise.',
};
