import Link from "next/link";
import { HeroSearch } from "@/components/home/HeroSearch";
import {
  Categories,
  Faq,
  HowItWorks,
  MarketplaceCards,
  ShippingInfo,
  Trending,
  WhyUs,
} from "@/components/home/Sections";
import { SITE } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <section className="bg-gradient-to-b from-mist to-white">
        <div className="container-page grid gap-10 py-12 sm:py-20 lg:grid-cols-5 lg:items-center">
          <div className="lg:col-span-3">
            <p className="eyebrow">{SITE.slogan}</p>
            <h1 className="mt-3 text-4xl font-extrabold leading-tight tracking-tight text-navy sm:text-5xl">
              Discover Millions of Products from China.
            </h1>
            <p className="mt-4 max-w-xl text-lg text-charcoal/80">
              We source from 1688, Taobao, Pinduoduo and Xianyu, translate the listings, and handle buying, inspection
              and shipping to your door.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/search" className="btn-primary">
                Explore Products
              </Link>
              <Link href="/buy-for-me" className="btn-gold">
                Buy for Me
              </Link>
            </div>
          </div>
          <div className="lg:col-span-2">
            <HeroSearch />
          </div>
        </div>
      </section>
      <MarketplaceCards />
      <Categories />
      <Trending />
      <HowItWorks />
      <WhyUs />
      <ShippingInfo />
      <Faq />
    </>
  );
}
