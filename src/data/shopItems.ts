export type ShopCategory = 'theme' | 'lights' | 'desk' | 'pet' | 'avatar_hair' | 'avatar_outfit';

export interface ShopItem {
  id: string;
  name: string;
  category: ShopCategory;
  priceCoins: number;
  priceGems?: number;
  description: string;
  emoji: string;
  previewColor: string;
}

export const SHOP_ITEMS: ShopItem[] = [
  // Room Themes (Wallpapers)
  {
    id: 'theme-lofi',
    name: 'Lo-Fi Sunset',
    category: 'theme',
    priceCoins: 0,
    description: 'Warm violet & dusk city glow',
    emoji: '🌆',
    previewColor: '#6d28d9',
  },
  {
    id: 'theme-cyber',
    name: 'Cyber Neon',
    category: 'theme',
    priceCoins: 180,
    description: 'Electric cyan & magenta grid',
    emoji: '⚡',
    previewColor: '#06b6d4',
  },
  {
    id: 'theme-matcha',
    name: 'Matcha Loft',
    category: 'theme',
    priceCoins: 220,
    description: 'Cozy sage green & cream aesthetic',
    emoji: '🍵',
    previewColor: '#10b981',
  },
  {
    id: 'theme-starry',
    name: 'Galaxy Penthouse',
    category: 'theme',
    priceCoins: 0,
    priceGems: 8,
    description: 'Deep midnight sky with shooting stars',
    emoji: '🌌',
    previewColor: '#4f46e5',
  },

  // Lights / Wall Decor
  {
    id: 'lights-fairy',
    name: 'Warm Fairy Lights',
    category: 'lights',
    priceCoins: 0,
    description: 'Soft golden string lights',
    emoji: '✨',
    previewColor: '#fde047',
  },
  {
    id: 'lights-neon-heart',
    name: 'Neon Heart Sign',
    category: 'lights',
    priceCoins: 150,
    description: 'Glowing pink LED wall sign',
    emoji: '💖',
    previewColor: '#ec4899',
  },
  {
    id: 'lights-led-strip',
    name: 'RGB Cloud LEDs',
    category: 'lights',
    priceCoins: 260,
    description: 'Color-shifting ceiling aura',
    emoji: '🌈',
    previewColor: '#a855f7',
  },
  {
    id: 'lights-moon',
    name: 'Crescent Moon Lamp',
    category: 'lights',
    priceCoins: 0,
    priceGems: 5,
    description: 'Floating lunar wall glow',
    emoji: '🌙',
    previewColor: '#fbbf24',
  },

  // Desk / Studio Setup
  {
    id: 'desk-starter',
    name: 'Cozy Study Desk',
    category: 'desk',
    priceCoins: 0,
    description: 'Clean laptop & notebook setup',
    emoji: '💻',
    previewColor: '#64748b',
  },
  {
    id: 'desk-boba',
    name: 'Boba & Sketchpad',
    category: 'desk',
    priceCoins: 140,
    description: 'Iced brown sugar boba + tablet',
    emoji: '🧋',
    previewColor: '#f59e0b',
  },
  {
    id: 'desk-streamer',
    name: 'Dual-Monitor Rig',
    category: 'desk',
    priceCoins: 320,
    description: 'RGB keyboard, mic & dual screens',
    emoji: '🎧',
    previewColor: '#ec4899',
  },
  {
    id: 'desk-vinyl',
    name: 'Vinyl & Plant Nook',
    category: 'desk',
    priceCoins: 0,
    priceGems: 6,
    description: 'Turntable, monstera & warm lamp',
    emoji: '🪴',
    previewColor: '#22c55e',
  },

  // Pets
  {
    id: 'pet-none',
    name: 'No Pet Yet',
    category: 'pet',
    priceCoins: 0,
    description: 'Adopt your first study buddy!',
    emoji: '🐾',
    previewColor: '#475569',
  },
  {
    id: 'pet-cat',
    name: 'Mochi the Calico',
    category: 'pet',
    priceCoins: 200,
    description: 'Purrs louder when you hit 5x Fever',
    emoji: '🐱',
    previewColor: '#fb923c',
  },
  {
    id: 'pet-shiba',
    name: 'Yuzu the Shiba',
    category: 'pet',
    priceCoins: 300,
    description: 'Wears a tiny bandana and cheers you on',
    emoji: '🐶',
    previewColor: '#facc15',
  },
  {
    id: 'pet-axolotl',
    name: 'Bubbles the Axolotl',
    category: 'pet',
    priceCoins: 0,
    priceGems: 10,
    description: 'Rare glowing pink water buddy',
    emoji: '🩷',
    previewColor: '#f472b6',
  },

  // Avatar Hair
  {
    id: 'hair-bob',
    name: 'Sleek Bob',
    category: 'avatar_hair',
    priceCoins: 0,
    description: 'Classic chin-length cut',
    emoji: '💇‍♀️',
    previewColor: '#312e81',
  },
  {
    id: 'hair-buns',
    name: 'Space Buns',
    category: 'avatar_hair',
    priceCoins: 120,
    description: 'Double buns with lavender tips',
    emoji: '🎀',
    previewColor: '#c084fc',
  },
  {
    id: 'hair-waves',
    name: 'Neon Waves',
    category: 'avatar_hair',
    priceCoins: 240,
    description: 'Long flowing waves with cyan streak',
    emoji: '🌊',
    previewColor: '#22d3ee',
  },

  // Avatar Outfits
  {
    id: 'outfit-hoodie',
    name: 'Oversized Hoodie',
    category: 'avatar_outfit',
    priceCoins: 0,
    description: 'Comfy pastel purple hoodie',
    emoji: '🧥',
    previewColor: '#8b5cf6',
  },
  {
    id: 'outfit-varsity',
    name: 'Cyber Varsity Jacket',
    category: 'avatar_outfit',
    priceCoins: 190,
    description: 'Streetwear jacket with star patch',
    emoji: '⭐',
    previewColor: '#ec4899',
  },
  {
    id: 'outfit-headphones',
    name: 'DJ Cat-Ear Set',
    category: 'avatar_outfit',
    priceCoins: 0,
    priceGems: 7,
    description: 'Glowing cat-ear headphones + bomber',
    emoji: '🎧',
    previewColor: '#06b6d4',
  },
];

export const DEFAULT_OWNED_ITEMS = [
  'theme-lofi',
  'lights-fairy',
  'desk-starter',
  'pet-none',
  'hair-bob',
  'outfit-hoodie',
];
