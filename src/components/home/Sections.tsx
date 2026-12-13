import Link from "next/link";
import { MARKETPLACES } from "@/lib/marketplaces";

export function MarketplaceCards() {
  return (
    <section className="section bg-mist" aria-labelledby="mk-h">
      <div className="container-page">
        <p className="eyebrow">Marketplaces</p>
        <h2 id="mk-h" className="h2 mt-2">
          Shop four of China&apos;s biggest marketplaces
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {MARKETPLACES.map((m) => (
            <Link
              key={m.id}
              href={`/marketplaces?source=${m.id}`}
              className="group rounded-xl border border-navy/10 bg-white p-5 shadow-card transition-colors hover:border-royal"
            >
              <div className="flex items-baseline justify-between">
                <h3 className="text-lg font-bold text-navy">{m.name}</h3>
                <span className="text-sm text-charcoal/60" lang="zh">
                  {m.chineseName}
                </span>
              </div>
              <p className="mt-3 text-sm text-charcoal/80">{m.tagline}</p>
              <p className="mt-4 text-sm font-semibold text-royal group-hover:underline">Browse →</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

const CATEGORIES = [
  "Electronics",
  "Fashion",
  "Home & Garden",
  "Beauty",
  "Toys & Baby",
  "Sports & Outdoor",
  "Auto Parts",
  "Machinery & Tools",
  "Phone Accessories",
  "Bags & Shoes",
  "Office & Stationery",
  "Pet Supplies",
];

export function Categories() {
  return (
    <section className="section" aria-labelledby="cat-h">
      <div className="container-page">
        <p className="eyebrow">Categories</p>
        <h2 id="cat-h" className="h2 mt-2">
          Browse by category
        </h2>
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {CATEGORIES.map((c) => (
            <li key={c}>
              <Link
                href={`/search?category=${encodeURIComponent(c)}`}
                className="flex min-h-14 items-center justify-center rounded-lg border border-navy/10 bg-white px-3 py-3 text-center text-sm font-semibold text-navy hover:border-royal hover:bg-mist"
              >
                {c}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/**
 * Deliberately NOT a list of fake products. Until an authorised marketplace
 * integration exists (Phase 9) this section shows popular search ideas only.
 */
const IDEAS = ["Wireless earbuds", "LED strip lights", "Phone cases", "Women's handbags", "Kitchen organisers", "Kids' toys", "Car accessories", "Sneakers"];

export function Trending() {
  return (
    <section className="section bg-mist" aria-labelledby="tr-h">
      <div className="container-page">
        <p className="eyebrow">Trending</p>
        <h2 id="tr-h" className="h2 mt-2">
          Popular searches
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-charcoal/70">
          Live product listings appear here once an authorised marketplace connection is enabled. Until then, search
          an idea or paste a product link and we&apos;ll quote it manually.
        </p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {IDEAS.map((i) => (
            <li key={i}>
              <Link
                href={`/search?q=${encodeURIComponent(i)}`}
                className="inline-flex min-h-11 items-center rounded-full border border-navy/15 bg-white px-4 text-sm font-medium text-navy hover:border-royal"
              >
                {i}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const STEPS = [
  ["Find or paste", "Search in English or paste a link from 1688, Taobao, Pinduoduo or Xianyu."],
  ["Get a quotation", "We confirm the product and send an itemised quote with an expiry date."],
  ["Pay and we buy", "Accept the quote and pay. We purchase from the seller on your behalf."],
  ["Inspect and ship", "Goods arrive at our China warehouse, are checked, then shipped to you."],
  ["Track to delivery", "Follow all 11 stages from purchase to your doorstep."],
];

export function HowItWorks() {
  return (
    <section className="section" aria-labelledby="how-h">
      <div className="container-page">
        <p className="eyebrow">How it works</p>
        <h2 id="how-h" className="h2 mt-2">
          Five simple steps
        </h2>
        <ol className="mt-8 grid gap-4 md:grid-cols-5">
          {STEPS.map(([title, body], i) => (
            <li key={title} className="rounded-xl border border-navy/10 p-5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold text-sm font-bold text-charcoal">
                {i + 1}
              </span>
              <h3 className="mt-3 font-bold text-navy">{title}</h3>
              <p className="mt-2 text-sm text-charcoal/80">{body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const WHY = [
  ["Transparent quotations", "Every fee is itemised. Estimates and confirmed charges are always labelled separately."],
  ["Inspection before shipping", "Goods reach our China warehouse and are checked before they leave."],
  ["English throughout", "Product titles, descriptions and seller messages handled in English."],
  ["Secure payments", "Orders are only marked paid after verified payment confirmation."],
  ["Worldwide delivery", "Ghana-based team shipping to customers around the world."],
  ["Real people on support", "Ask us before you pay. We'll check any listing manually."],
];

export function WhyUs() {
  return (
    <section className="section bg-navy text-white" aria-labelledby="why-h">
      <div className="container-page">
        <p className="eyebrow !text-gold">Why choose us</p>
        <h2 id="why-h" className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
          Buying from China, without the guesswork
        </h2>
        <dl className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WHY.map(([t, d]) => (
            <div key={t} className="border-l-2 border-gold pl-4">
              <dt className="font-bold">{t}</dt>
              <dd className="mt-1 text-sm text-white/75">{d}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function ShippingInfo() {
  return (
    <section className="section" aria-labelledby="ship-h">
      <div className="container-page grid gap-8 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="eyebrow">Shipping</p>
          <h2 id="ship-h" className="h2 mt-2">
            Shipping you can plan around
          </h2>
          <p className="mt-3 text-charcoal/80">
            Shipping cost depends on weight, volume, destination and method. We quote it per order, and you see it
            before you pay. Transit times are estimates and may change with customs and carrier conditions.
          </p>
          <Link href="/shipping" className="btn-outline mt-6">
            Shipping information
          </Link>
        </div>
        <ul className="space-y-3 text-sm">
          {[
            "Goods are consolidated at our China warehouse.",
            "Air and sea options, quoted per shipment.",
            "Duties and import taxes are set by your destination country and are not included unless stated.",
          ].map((t) => (
            <li key={t} className="rounded-lg bg-mist p-4 text-charcoal/85">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const FAQS = [
  ["Do you own the products listed?", "No. We act as a purchasing intermediary. We buy from the marketplace seller on your behalf."],
  ["How much will I pay?", "Your quotation lists the product price, China delivery, purchasing fee, inspection and international shipping. Nothing is hidden."],
  ["Can I buy something not found in search?", "Yes. Paste the product link or describe the item and we will verify and quote it manually."],
  ["How do I pay?", "Initially by manually reconciled payment after you accept a quotation. Online payment through Paystack is being prepared."],
  ["Can I cancel or get a refund?", "That depends on whether the item has been purchased. See our refund and cancellation policy."],
];

export function Faq() {
  return (
    <section className="section bg-mist" aria-labelledby="faq-h">
      <div className="container-page max-w-3xl">
        <p className="eyebrow">FAQ</p>
        <h2 id="faq-h" className="h2 mt-2">
          Frequently asked questions
        </h2>
        <div className="mt-8 space-y-3">
          {FAQS.map(([q, a]) => (
            <details key={q} className="group rounded-lg border border-navy/10 bg-white p-4">
              <summary className="flex min-h-8 cursor-pointer list-none items-center justify-between gap-4 font-semibold text-navy">
                {q}
                <span aria-hidden className="text-royal transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm text-charcoal/80">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
