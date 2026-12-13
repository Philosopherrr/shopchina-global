import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ADAPTERS } from "@/lib/products/adapters";
import { MARKETPLACES } from "@/lib/marketplaces";

export const metadata: Metadata = { title: "Marketplaces" };

type Props = { searchParams: Promise<{ source?: string | string[] }> };

export default async function MarketplacesPage({ searchParams }: Props) {
  const { source } = await searchParams;
  const s = Array.isArray(source) ? source[0] : source;
  // Homepage marketplace cards link here with ?source=<id>; send them straight to filtered results.
  if (s && MARKETPLACES.some((m) => m.id === s)) redirect(`/search?marketplace=${s}`);

  return (
    <div className="container-page py-10 sm:py-14">
      <p className="eyebrow">Marketplaces</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-navy">Browse by marketplace</h1>
      <p className="mt-2 max-w-2xl text-sm text-charcoal/70">
        We source from four Chinese marketplaces. Live listings need authorised API access for each one; where that isn&apos;t
        connected yet, you can still buy any item by pasting its link.
      </p>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {MARKETPLACES.map((m) => {
          const connected = ADAPTERS[m.id].isConfigured();
          return (
            <li key={m.id} className="rounded-xl border border-navy/10 bg-white p-6 shadow-card">
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="text-xl font-bold text-navy">{m.name}</h2>
                <span lang="zh" className="text-sm text-charcoal/60">
                  {m.chineseName}
                </span>
              </div>
              <p className="mt-2 text-sm text-charcoal/80">{m.tagline}</p>
              <p className="mt-3 text-xs font-semibold">
                <span className={connected ? "text-emerald-700" : "text-charcoal/60"}>
                  Live catalogue: {connected ? "connected" : "not connected yet"}
                </span>
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href={`/search?marketplace=${m.id}`} className="btn-primary">
                  View products
                </Link>
                <Link href={`/buy-for-me?marketplace=${m.id}`} className="btn-outline">
                  Buy for Me
                </Link>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
