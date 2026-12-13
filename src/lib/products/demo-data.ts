/**
 * DEMONSTRATION DATA ONLY.
 *
 * These are fixtures so the catalogue UI can be reviewed before any authorised
 * marketplace integration exists. They are NOT real listings: titles start with
 * "Demo:", prices are arbitrary round numbers, there are no sellers or ratings,
 * and there is no source URL. The UI labels them everywhere they appear.
 *
 * Disabled by default in production (see isDemoEnabled in catalog.ts).
 */
import { makeProductId, type Condition, type MarketplaceId, type NormalizedProduct } from "./types.ts";

function placeholderImage(label: string, bg: string): string {
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">` +
    `<rect width="600" height="600" fill="${bg}"/>` +
    `<text x="300" y="285" font-family="Arial,sans-serif" font-size="30" font-weight="700" fill="#123B70" text-anchor="middle">DEMO IMAGE</text>` +
    `<text x="300" y="330" font-family="Arial,sans-serif" font-size="24" fill="#202B3C" text-anchor="middle">${label}</text>` +
    `</svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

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
  { n: 1, marketplace: "taobao", title: "Demo: Wireless earbuds", category: "Electronics", price: 50, condition: "new",
    variants: [{ name: "Colour", options: ["Black", "White"] }], specs: [{ label: "Connectivity", value: "Bluetooth" }, { label: "Type", value: "In-ear" }] },
  { n: 2, marketplace: "1688", title: "Demo: LED strip lights, 5 m roll", category: "Home & Garden", price: 12, priceMax: 20, condition: "new",
    variants: [{ name: "Colour", options: ["Warm white", "RGB"] }], specs: [{ label: "Length", value: "5 m" }, { label: "Power", value: "USB" }] },
  { n: 3, marketplace: "pinduoduo", title: "Demo: Phone case", category: "Phone Accessories", price: 10, condition: "new",
    variants: [{ name: "Size", options: ["Small", "Medium", "Large"] }], specs: [{ label: "Material", value: "Silicone" }] },
  { n: 4, marketplace: "xianyu", title: "Demo: Pre-owned smartwatch", category: "Electronics", price: 200, condition: "used",
    specs: [{ label: "Condition note", value: "Demo text only" }] },
  { n: 5, marketplace: "1688", title: "Demo: Canvas tote bag, bulk pack", category: "Bags & Shoes", price: 8, priceMax: 15, condition: "new",
    variants: [{ name: "Colour", options: ["Natural", "Black", "Navy"] }], specs: [{ label: "Material", value: "Cotton canvas" }] },
  { n: 6, marketplace: "taobao", title: "Demo: Running sneakers", category: "Bags & Shoes", price: 150, condition: "new",
    variants: [{ name: "Size", options: ["40", "41", "42", "43"] }, { name: "Colour", options: ["Grey", "Blue"] }] },
  { n: 7, marketplace: "pinduoduo", title: "Demo: Kitchen organiser rack", category: "Home & Garden", price: 30, condition: "new",
    specs: [{ label: "Material", value: "Steel" }] },
  { n: 8, marketplace: "xianyu", title: "Demo: Used mechanical keyboard", category: "Office & Stationery", price: 100, condition: "used" },
  { n: 9, marketplace: "1688", title: "Demo: Pet water fountain", category: "Pet Supplies", price: 25, priceMax: 40, condition: "new",
    specs: [{ label: "Capacity", value: "2 L" }] },
  { n: 10, marketplace: "taobao", title: "Demo: Kids building blocks set", category: "Toys & Baby", price: 60, condition: "new" },
  { n: 11, marketplace: "pinduoduo", title: "Demo: Yoga mat", category: "Sports & Outdoor", price: 35, condition: "new",
    variants: [{ name: "Colour", options: ["Purple", "Green"] }] },
  { n: 12, marketplace: "xianyu", title: "Demo: Pre-owned handbag", category: "Fashion", price: 300, condition: "used" },
  { n: 13, marketplace: "1688", title: "Demo: Car phone holder", category: "Auto Parts", price: 6, priceMax: 12, condition: "new" },
  { n: 14, marketplace: "taobao", title: "Demo: Skincare gift set", category: "Beauty", price: 80, condition: "new" },
];

const BACKGROUNDS = ["#E8F1FB", "#FFF3DE", "#EEF2F7"];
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
      "This is a demonstration item used to preview the catalogue layout. It is not a real marketplace listing, and its price is not real. Use Buy for Me to request a quotation for an actual product.",
    images: [1, 2, 3].map((i) => placeholderImage(`${s.title.replace("Demo: ", "")} ${i}`.slice(0, 34), BACKGROUNDS[i - 1])),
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
