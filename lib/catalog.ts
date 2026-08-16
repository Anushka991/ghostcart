export type ModeId = "swift" | "bites" | "threads" | "glow";

export type Product = {
  id: string;
  name: string;
  price: number;
  mrp?: number;
  unit?: string;
  rating: number;
  reviews: number;
  emoji: string;
  tag?: string;
};

export type ModeConfig = {
  id: ModeId;
  label: string;
  tagline: string;
  accent: string; // tailwind color class suffix, e.g. "mode-swift"
  etaMinutesRange: [number, number];
  courierLabel: string;
  categories: string[];
  products: Product[];
};

export const MODES: Record<ModeId, ModeConfig> = {
  swift: {
    id: "swift",
    label: "Swift",
    tagline: "10-minute groceries that never leave the warehouse",
    accent: "mode-swift",
    etaMinutesRange: [8, 12],
    courierLabel: "delivery partner",
    categories: ["Fruits & Veg", "Snacks", "Dairy", "Late-Night Cravings"],
    products: [
      { id: "sw1", name: "Bananas, 6pc", price: 48, mrp: 60, unit: "1 dozen", rating: 4.3, reviews: 812, emoji: "🍌" },
      { id: "sw2", name: "Amul Milk", price: 33, unit: "500 ml", rating: 4.6, reviews: 3021, emoji: "🥛" },
      { id: "sw3", name: "Maggi Noodles", price: 56, mrp: 70, unit: "pack of 4", rating: 4.7, reviews: 5522, emoji: "🍜", tag: "midnight fave" },
      { id: "sw4", name: "Lay's Chips", price: 20, unit: "52g", rating: 4.4, reviews: 1980, emoji: "🍟" },
      { id: "sw5", name: "Onions", price: 32, unit: "1 kg", rating: 4.1, reviews: 640, emoji: "🧅" },
      { id: "sw6", name: "Ice Cream Tub", price: 199, mrp: 249, unit: "700 ml", rating: 4.8, reviews: 2210, emoji: "🍨", tag: "3am mood" },
      { id: "sw7", name: "Eggs, 6pc", price: 42, unit: "tray", rating: 4.5, reviews: 990, emoji: "🥚" },
      { id: "sw8", name: "Cold Coffee Can", price: 60, unit: "180 ml", rating: 4.2, reviews: 410, emoji: "☕" },
    ],
  },
  bites: {
    id: "bites",
    label: "Bites",
    tagline: "Order dinner. Watch it arrive. Eat nothing.",
    accent: "mode-bites",
    etaMinutesRange: [22, 38],
    courierLabel: "your rider",
    categories: ["Biryani", "Pizza", "Rolls", "Desserts"],
    products: [
      { id: "bt1", name: "Chicken Biryani", price: 249, unit: "serves 1", rating: 4.5, reviews: 4210, emoji: "🍛", tag: "bestseller" },
      { id: "bt2", name: "Margherita Pizza", price: 219, unit: "medium", rating: 4.3, reviews: 1830, emoji: "🍕" },
      { id: "bt3", name: "Paneer Roll", price: 129, unit: "2 pc", rating: 4.6, reviews: 990, emoji: "🌯" },
      { id: "bt4", name: "Gulab Jamun", price: 89, unit: "4 pc", rating: 4.7, reviews: 720, emoji: "🍮" },
      { id: "bt5", name: "Butter Chicken + Naan", price: 289, unit: "combo", rating: 4.6, reviews: 2010, emoji: "🍗" },
      { id: "bt6", name: "Momos", price: 109, unit: "8 pc steamed", rating: 4.4, reviews: 1420, emoji: "🥟", tag: "late-night" },
      { id: "bt7", name: "Cold Brew", price: 149, unit: "300 ml", rating: 4.2, reviews: 355, emoji: "🧋" },
      { id: "bt8", name: "Masala Dosa", price: 99, unit: "1 pc", rating: 4.5, reviews: 1180, emoji: "🫓" },
    ],
  },
  threads: {
    id: "threads",
    label: "Threads",
    tagline: "Add to bag. Feel the win. Cart stays empty.",
    accent: "mode-threads",
    etaMinutesRange: [15, 25],
    courierLabel: "logistics partner",
    categories: ["Oversized Tees", "Denim", "Sneakers", "Accessories"],
    products: [
      { id: "th1", name: "Oversized Graphic Tee", price: 599, mrp: 1299, rating: 4.2, reviews: 640, emoji: "👕", tag: "54% off" },
      { id: "th2", name: "Straight Fit Jeans", price: 1499, mrp: 2999, rating: 4.4, reviews: 1120, emoji: "👖", tag: "50% off" },
      { id: "th3", name: "Chunky Sneakers", price: 2199, mrp: 3999, rating: 4.5, reviews: 2210, emoji: "👟" },
      { id: "th4", name: "Canvas Tote", price: 399, rating: 4.1, reviews: 210, emoji: "👜" },
      { id: "th5", name: "Bomber Jacket", price: 2599, mrp: 4499, rating: 4.6, reviews: 780, emoji: "🧥", tag: "trending" },
      { id: "th6", name: "Chain Necklace", price: 349, rating: 4.0, reviews: 155, emoji: "📿" },
      { id: "th7", name: "Wired Earphones", price: 249, mrp: 599, rating: 3.9, reviews: 90, emoji: "🎧" },
      { id: "th8", name: "Baseball Cap", price: 299, rating: 4.3, reviews: 340, emoji: "🧢" },
    ],
  },
  glow: {
    id: "glow",
    label: "Glow",
    tagline: "Skincare haul, zero skin in the game",
    accent: "mode-glow",
    etaMinutesRange: [18, 30],
    courierLabel: "beauty box courier",
    categories: ["Skincare", "Makeup", "Haircare", "Fragrance"],
    products: [
      { id: "gl1", name: "Vitamin C Serum", price: 649, mrp: 999, rating: 4.4, reviews: 3310, emoji: "🧴" },
      { id: "gl2", name: "Matte Lipstick", price: 399, mrp: 599, rating: 4.3, reviews: 1780, emoji: "💄" },
      { id: "gl3", name: "SPF 50 Sunscreen", price: 449, rating: 4.6, reviews: 2890, emoji: "🧴", tag: "must-have" },
      { id: "gl4", name: "Hair Serum", price: 349, mrp: 499, rating: 4.2, reviews: 640, emoji: "💧" },
      { id: "gl5", name: "Eyeshadow Palette", price: 899, mrp: 1499, rating: 4.5, reviews: 1120, emoji: "🎨" },
      { id: "gl6", name: "Perfume Mini", price: 599, unit: "20 ml", rating: 4.1, reviews: 410, emoji: "🌸" },
      { id: "gl7", name: "Sheet Mask Set", price: 299, unit: "pack of 5", rating: 4.4, reviews: 990, emoji: "🧖" },
      { id: "gl8", name: "Jade Roller", price: 249, rating: 3.9, reviews: 210, emoji: "🪨" },
    ],
  },
};

export const MODE_LIST: ModeId[] = ["swift", "bites", "threads", "glow"];
