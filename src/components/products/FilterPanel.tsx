"use client";

import Link from "next/link";
import { useState } from "react";
import { MARKETPLACES } from "@/lib/marketplaces";
import { CATEGORIES } from "@/lib/products/categories";
import type { SearchParams } from "@/lib/products/search";

/**
 * A plain GET form, so filtering works without JavaScript. JS is only used to
 * collapse the panel on small screens.
 */
export function FilterPanel({ params, activeCount }: { params: SearchParams; activeCount: number }) {
  const [open, setOpen] = useState(false);
  const label = "mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal/60";

  return (
    <div className="rounded-xl border border-navy/10 bg-white p-4 shadow-card lg:sticky lg:top-20">
      <button
        type="button"
        className="flex w-full min-h-11 items-center justify-between text-left font-bold text-navy lg:hidden"
        aria-expanded={open}
        aria-controls="filters-form"
        onClick={() => setOpen((v) => !v)}
      >
        Filters &amp; sort{activeCount > 0 ? ` (${activeCount})` : ""}
        <span aria-hidden>{open ? "−" : "+"}</span>
      </button>
      <h2 className="hidden font-bold text-navy lg:block">Filters &amp; sort</h2>

      <form id="filters-form" action="/search" method="get" className={`${open ? "block" : "hidden"} mt-4 space-y-5 lg:block`}>
        <div>
          <label htmlFor="f-q" className={label}>
            Keywords
          </label>
          <input id="f-q" name="q" defaultValue={params.q} maxLength={120} placeholder="e.g. earbuds" className="input" />
        </div>

        <fieldset>
          <legend className={label}>Marketplace</legend>
          <div className="space-y-1">
            {MARKETPLACES.map((m) => (
              <label key={m.id} className="flex min-h-11 items-center gap-3 text-sm">
                <input
                  type="checkbox"
                  name="marketplace"
                  value={m.id}
                  defaultChecked={params.marketplaces.includes(m.id)}
                  className="h-5 w-5 accent-[#1677C8]"
                />
                {m.name}
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <label htmlFor="f-cat" className={label}>
            Category
          </label>
          <select id="f-cat" name="category" defaultValue={params.category} className="input">
            <option value="">All categories</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="f-cond" className={label}>
            Condition
          </label>
          <select id="f-cond" name="condition" defaultValue={params.condition} className="input">
            <option value="">Any condition</option>
            <option value="new">New</option>
            <option value="used">Used</option>
            <option value="unknown">Unknown</option>
          </select>
        </div>

        <fieldset>
          <legend className={label}>Price (CNY)</legend>
          <div className="grid grid-cols-2 gap-2">
            <input name="minPrice" type="number" inputMode="decimal" min={0} step="any" placeholder="Min" aria-label="Minimum price in CNY" defaultValue={params.minPrice ?? ""} className="input" />
            <input name="maxPrice" type="number" inputMode="decimal" min={0} step="any" placeholder="Max" aria-label="Maximum price in CNY" defaultValue={params.maxPrice ?? ""} className="input" />
          </div>
        </fieldset>

        <div>
          <label htmlFor="f-sort" className={label}>
            Sort by
          </label>
          <select id="f-sort" name="sort" defaultValue={params.sort} className="input">
            <option value="relevance">Relevance</option>
            <option value="price_asc">Price: low to high</option>
            <option value="price_desc">Price: high to low</option>
            <option value="title">Name: A to Z</option>
          </select>
        </div>

        <div className="flex gap-2">
          <button type="submit" className="btn-primary flex-1">
            Apply
          </button>
          <Link href="/search" className="btn-outline">
            Reset
          </Link>
        </div>
      </form>
    </div>
  );
}
