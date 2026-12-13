import type { Metadata } from "next";
import Link from "next/link";
import { CompareBar } from "@/components/products/CompareControls";
import { EmptyState } from "@/components/products/EmptyState";
import { FilterPanel } from "@/components/products/FilterPanel";
import { Pagination } from "@/components/products/Pagination";
import { ProductCard } from "@/components/products/ProductCard";
import { searchCatalog } from "@/lib/products/catalog";
import { hasActiveFilters, parseSearchParams, type RawParams } from "@/lib/products/search";

export const metadata: Metadata = { title: "Explore products" };

export default async function SearchPage({ searchParams }: { searchParams: Promise<RawParams> }) {
  const params = parseSearchParams(await searchParams);
  const result = await searchCatalog(params);

  const noSource = !result.demoActive && !result.liveActive;
  const activeCount =
    params.marketplaces.length +
    (params.category ? 1 : 0) +
    (params.condition ? 1 : 0) +
    (params.minPrice != null || params.maxPrice != null ? 1 : 0) +
    (params.q ? 1 : 0);

  return (
    <div className="container-page pb-28 pt-8 sm:pt-12">
      <header className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight text-navy">
          {params.q ? <>Results for &ldquo;{params.q}&rdquo;</> : "Explore products"}
        </h1>
        <p className="mt-2 text-sm text-charcoal/70">
          Search 1688, Taobao, Pinduoduo and Xianyu in English. Prices are the original marketplace prices in CNY.
        </p>
      </header>

      {result.demoActive && (
        <div role="note" className="mb-6 rounded-lg border border-gold bg-gold/10 p-4 text-sm text-charcoal">
          <strong>Demonstration data.</strong> The items below are sample fixtures for previewing the layout. They are not real
          marketplace listings and their prices are not real.{" "}
          <Link href="/buy-for-me" className="font-semibold text-royal underline">
            Request a quotation for a real product
          </Link>
          .
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <aside aria-label="Filters">
          <FilterPanel params={params} activeCount={activeCount} />
        </aside>

        <section aria-label="Search results">
          {noSource ? (
            <EmptyState kind="noSource" params={params} />
          ) : result.total === 0 ? (
            <EmptyState kind="noMatch" params={params} />
          ) : (
            <>
              <p className="mb-4 text-sm text-charcoal/70" aria-live="polite">
                {result.total} {result.total === 1 ? "product" : "products"}
                {hasActiveFilters(params) ? " match your filters" : ""} · page {result.page} of {result.pageCount}
              </p>
              <ul className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 xl:grid-cols-3">
                {result.items.map((p) => (
                  <li key={p.id}>
                    <ProductCard product={p} />
                  </li>
                ))}
              </ul>
              <Pagination params={params} page={result.page} pageCount={result.pageCount} />
            </>
          )}
        </section>
      </div>
      <CompareBar />
    </div>
  );
}
