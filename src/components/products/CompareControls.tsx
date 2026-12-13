"use client";

import Link from "next/link";
import { useState } from "react";
import { MAX_COMPARE, clearCompare, toggleCompare, useCompareList } from "@/lib/compare-store";

export function CompareButton({ productId }: { productId: string }) {
  const list = useCompareList();
  const [full, setFull] = useState(false);
  const active = list.includes(productId);

  return (
    <div>
      <button
        type="button"
        aria-pressed={active}
        onClick={() => setFull(toggleCompare(productId) === "full")}
        className={`inline-flex min-h-11 items-center gap-2 rounded-lg border px-3 text-sm font-semibold ${
          active ? "border-royal bg-royal/10 text-royal" : "border-navy/20 bg-white text-navy hover:bg-mist"
        }`}
      >
        <span
          aria-hidden
          className={`flex h-4 w-4 items-center justify-center rounded border text-[10px] ${
            active ? "border-royal bg-royal text-white" : "border-navy/40"
          }`}
        >
          {active ? "✓" : ""}
        </span>
        Compare
      </button>
      {full && !active && (
        <p role="status" className="mt-1 text-xs text-red-700">
          You can compare up to {MAX_COMPARE} products.
        </p>
      )}
    </div>
  );
}

/** Sticky bar shown once at least one product is selected. */
export function CompareBar() {
  const list = useCompareList();
  if (list.length === 0) return null;
  const href = `/compare?ids=${list.map(encodeURIComponent).join(",")}`;

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-navy/15 bg-white/95 p-3 shadow-[0_-4px_16px_rgba(18,59,112,.1)] backdrop-blur">
      <div className="container-page flex items-center justify-between gap-3">
        <p className="text-sm font-medium text-navy">
          {list.length} of {MAX_COMPARE} selected
        </p>
        <div className="flex gap-2">
          <button type="button" onClick={clearCompare} className="btn-outline">
            Clear
          </button>
          {list.length >= 2 ? (
            <Link href={href} className="btn-primary">
              Compare now
            </Link>
          ) : (
            <span className="btn border border-navy/10 bg-mist text-charcoal/50" aria-disabled>
              Pick one more
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
