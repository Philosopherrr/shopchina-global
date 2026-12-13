import Link from "next/link";
import type { SearchParams } from "@/lib/products/search";

/**
 * Two cases:
 *  - noSource: no live marketplace data AND no demo data. Explain and send to Buy for Me.
 *  - noMatch:  data exists but nothing matches the filters.
 */
export function EmptyState({ kind, params }: { kind: "noSource" | "noMatch"; params: SearchParams }) {
  const buyHref = params.q ? `/buy-for-me?${new URLSearchParams({ q: params.q })}` : "/buy-for-me";
  return (
    <div className="rounded-2xl border border-dashed border-navy/25 bg-mist p-8 text-center sm:p-12">
      <h2 className="text-xl font-bold text-navy">
        {kind === "noSource" ? "Live product search isn't connected yet" : "No products match your search"}
      </h2>
      <p className="mx-auto mt-3 max-w-xl text-sm text-charcoal/80">
        {kind === "noSource"
          ? "We don't show marketplace products until we have authorised access to their data. You can still buy any item: paste the product link from 1688, Taobao, Pinduoduo or Xianyu and we'll verify it and send you an itemised quotation."
          : "Try fewer keywords or clear a filter. If you already found the item on a Chinese marketplace, paste its link and we'll quote it for you."}
      </p>
      <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
        <Link href={buyHref} className="btn-gold">
          Request a quotation (Buy for Me)
        </Link>
        {kind === "noMatch" && (
          <Link href="/search" className="btn-outline">
            Clear all filters
          </Link>
        )}
      </div>
    </div>
  );
}
