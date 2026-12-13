export const SITE = {
  name: "ShopChina Global",
  slogan: "From China to Your Doorstep.",
  description:
    "Discover products on 1688, Taobao, Pinduoduo and Xianyu. We buy, inspect and ship them to you with transparent quotations.",
  country: "Ghana",
};

export const NAV_LINKS = [
  { href: "/search", label: "Explore Products" },
  { href: "/marketplaces", label: "Marketplaces" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/shipping", label: "Shipping" },
  { href: "/track", label: "Track Order" },
  { href: "/contact", label: "Support" },
];

export const FOOTER_GROUPS = [
  {
    title: "Shop",
    links: [
      { href: "/search", label: "Product search" },
      { href: "/marketplaces", label: "Marketplaces" },
      { href: "/buy-for-me", label: "Buy for me" },
      { href: "/quotation", label: "Get a quotation" },
    ],
  },
  {
    title: "Help",
    links: [
      { href: "/how-it-works", label: "How it works" },
      { href: "/shipping", label: "Shipping information" },
      { href: "/track", label: "Order tracking" },
      { href: "/contact", label: "Contact and support" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy", label: "Privacy policy" },
      { href: "/terms", label: "Terms and conditions" },
      { href: "/refunds", label: "Refund and cancellation" },
    ],
  },
];

/** Routes planned for later phases. Rendered by the catch-all page until built. */
export const PLANNED_PAGES: Record<string, { title: string; phase: number }> = {
  "buy-for-me": { title: "Buy for me", phase: 3 },
  quotation: { title: "Get a quotation", phase: 3 },
  login: { title: "Login and registration", phase: 4 },
  register: { title: "Login and registration", phase: 4 },
  admin: { title: "Admin dashboard", phase: 5 },
  dashboard: { title: "Customer dashboard", phase: 6 },
  track: { title: "Order tracking", phase: 6 },
  "how-it-works": { title: "How it works", phase: 1 },
  shipping: { title: "Shipping information", phase: 7 },
  contact: { title: "Contact and support", phase: 7 },
  privacy: { title: "Privacy policy", phase: 10 },
  terms: { title: "Terms and conditions", phase: 10 },
  refunds: { title: "Refund and cancellation policy", phase: 10 },
};
