"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { detectMarketplace } from "@/lib/marketplaces";

const URL_ERRORS = {
  invalid: "That doesn't look like a valid link. Paste the full product URL.",
  unsupported: "We support links from 1688, Taobao (Tmall), Pinduoduo and Xianyu only.",
} as const;

export function HeroSearch() {
  const router = useRouter();
  const [keyword, setKeyword] = useState("");
  const [link, setLink] = useState("");
  const [error, setError] = useState<string | null>(null);

  function searchKeywords(e: React.FormEvent) {
    e.preventDefault();
    const q = keyword.trim();
    if (!q) return;
    router.push(`/search?q=${encodeURIComponent(q.slice(0, 120))}`);
  }

  function submitLink(e: React.FormEvent) {
    e.preventDefault();
    const result = detectMarketplace(link);
    if (!result.ok) {
      setError(result.reason === "empty" ? "Paste a product link first." : URL_ERRORS[result.reason]);
      return;
    }
    setError(null);
    const params = new URLSearchParams({ marketplace: result.marketplace.id, url: result.url });
    router.push(`/buy-for-me?${params.toString()}`);
  }

  return (
    <div className="rounded-2xl bg-white p-4 shadow-card sm:p-6">
      <form onSubmit={searchKeywords} className="flex flex-col gap-3 sm:flex-row" role="search">
        <label htmlFor="hero-q" className="sr-only">
          Search products in English
        </label>
        <input
          id="hero-q"
          className="input sm:flex-1"
          placeholder="Search in English, e.g. wireless earbuds"
          value={keyword}
          maxLength={120}
          onChange={(e) => setKeyword(e.target.value)}
        />
        <button type="submit" className="btn-primary">
          Explore Products
        </button>
      </form>

      <div className="my-4 flex items-center gap-3 text-xs font-medium uppercase tracking-wider text-charcoal/50">
        <span className="h-px flex-1 bg-navy/10" />
        or paste a product link
        <span className="h-px flex-1 bg-navy/10" />
      </div>

      <form onSubmit={submitLink} className="flex flex-col gap-3 sm:flex-row" noValidate>
        <label htmlFor="hero-url" className="sr-only">
          Chinese marketplace product URL
        </label>
        <input
          id="hero-url"
          className="input sm:flex-1"
          inputMode="url"
          autoComplete="off"
          placeholder="Paste a 1688, Taobao, Pinduoduo or Xianyu link"
          value={link}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "hero-url-error" : undefined}
          onChange={(e) => {
            setLink(e.target.value);
            if (error) setError(null);
          }}
        />
        <button type="submit" className="btn-gold">
          Buy for Me
        </button>
      </form>
      {error && (
        <p id="hero-url-error" role="alert" className="mt-2 text-sm font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
