
/**
 * DEMONSTRATION DATA ONLY.
 *
 * These are illustrative sample products, not real marketplace listings.
 * Prices are sample prices and must not be treated as seller quotations.
 *
 * Disabled by default in production (see isDemoEnabled in catalog.ts).
 */
import {
  makeProductId,
  type Condition,
  type MarketplaceId,
  type NormalizedProduct,
} from "./types.ts";

interface Seed {
  n: number;
  marketplace: MarketplaceId;
  title: string;
  category: string;
  price: number;
  priceMax?: number;
  condition: Condition;
  variants?: { name: string; options: string[] }[];
  specs?: { label: string; value: string }[];
}

const SEEDS: Seed[] = [
  {
    n: 1, marketplace: "taobao", title: "Demo: Wireless earbuds",
    category: "Electronics", price: 50, condition: "new",
    variants: [{ name: "Colour", options: ["Black", "White"] }],
    specs: [
      { label: "Connectivity", value: "Bluetooth" },
      { label: "Type", value: "In-ear" },
    ],
  },
  {
    n: 2, marketplace: "1688", title: "Demo: LED strip lights, 5 m roll",
    category: "Home & Garden", price: 12, priceMax: 20, condition: "new",
    variants: [{ name: "Colour", options: ["Warm white", "RGB"] }],
    specs: [
      { label: "Length", value: "5 m" },
      { label: "Power", value: "USB" },
    ],
  },
  {
    n: 3, marketplace: "pinduoduo", title: "Demo: Phone case",
    category: "Phone Accessories", price: 10, condition: "new",
    variants: [{ name: "Size", options: ["Small", "Medium", "Large"] }],
    specs: [{ label: "Material", value: "Silicone" }],
  },
  {
    n: 4, marketplace: "xianyu", title: "Demo: Pre-owned smartwatch",
    category: "Electronics", price: 200, condition: "used",
    specs: [{ label: "Condition note", value: "Demo text only" }],
  },
  {
    n: 5, marketplace: "1688", title: "Demo: Canvas tote bag, bulk pack",
    category: "Bags & Shoes", price: 8, priceMax: 15, condition: "new",
    variants: [{ name: "Colour", options: ["Natural", "Black", "Navy"] }],
    specs: [{ label: "Material", value: "Cotton canvas" }],
  },
  {
    n: 6, marketplace: "taobao", title: "Demo: Running sneakers",
    category: "Bags & Shoes", price: 150, condition: "new",
    variants: [
      { name: "Size", options: ["40", "41", "42", "43"] },
      { name: "Colour", options: ["Grey", "Blue"] },
    ],
  },
  {
    n: 7, marketplace: "pinduoduo", title: "Demo: Kitchen organiser rack",
    category: "Home & Garden", price: 30, condition: "new",
    specs: [{ label: "Material", value: "Steel" }],
  },
  {
    n: 8, marketplace: "xianyu", title: "Demo: Used mechanical keyboard",
    category: "Office & Stationery", price: 100, condition: "used",
  },
  {
    n: 9, marketplace: "1688", title: "Demo: Pet water fountain",
    category: "Pet Supplies", price: 25, priceMax: 40, condition: "new",
    specs: [{ label: "Capacity", value: "2 L" }],
  },
  {
    n: 10, marketplace: "taobao", title: "Demo: Kids building blocks set",
    category: "Toys & Baby", price: 60, condition: "new",
  },
  {
    n: 11, marketplace: "pinduoduo", title: "Demo: Yoga mat",
    category: "Sports & Outdoor", price: 35, condition: "new",
    variants: [{ name: "Colour", options: ["Purple", "Green"] }],
  },
  {
    n: 12, marketplace: "xianyu", title: "Demo: Pre-owned handbag",
    category: "Fashion", price: 300, condition: "used",
  },
  {
    n: 13, marketplace: "1688", title: "Demo: Car phone holder",
    category: "Auto Parts", price: 6, priceMax: 12, condition: "new",
  },
  {
    n: 14, marketplace: "taobao", title: "Demo: Skincare gift set",
    category: "Beauty", price: 80, condition: "new",
  },
];

const DEMO_IMAGE_FILES: Record<number, string> = {
  1: "wireless-earbuds.png",
  2: "led-strip-lights.png",
  3: "phone-case.png",
  4: "preowned-smartwatch.png",
  5: "canvas-tote-bag.png",
  6: "running-sneakers.png",
  7: "kitchen-organiser-rack.png",
  8: "mechanical-keyboard.png",
  9: "pet-water-fountain.png",
  10: "building-blocks.png",
  11: "yoga-mat.png",
  12: "preowned-handbag.png",
  13: "car-phone-holder.png",
  14: "skincare-gift-set.png",
};

const FETCHED_AT = "2026-01-01T00:00:00.000Z";

export const DEMO_PRODUCTS: NormalizedProduct[] = SEEDS.map((s) => {
  const externalId = `demo-${String(s.n).padStart(3, "0")}`;

  return {
    id: makeProductId(s.marketplace, externalId),
    externalId,
    marketplace: s.marketplace,
    title: s.title,
    titleTranslation: "original_english",
    description:
      "This is an illustrative demonstration item used to preview the catalogue layout. It is not a real marketplace listing, and its price is not real. Use Buy for Me to request a quotation for an actual product.",
    images: [`/demo-products/${DEMO_IMAGE_FILES[s.n]}`],
    priceCny: s.price,
    priceCnyMax: s.priceMax ?? null,
    condition: s.condition,
    category: s.category,
    variants: s.variants ?? [],
    specs: s.specs ?? [],
    sourceUrl: null,
    isDemo: true,
    fetchedAt: FETCHED_AT,
  };
});
