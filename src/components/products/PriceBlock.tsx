import { convertFromCny, formatCnyRange } from "@/lib/currency";
import type { NormalizedProduct } from "@/lib/products/types";

/**
 * Shows the original CNY price. The converted price is a placeholder until
 * exchange rates are configured by an administrator (Phase 7); we never
 * display an invented rate.
 */
export function PriceBlock({ product, size = "md" }: { product: NormalizedProduct; size?: "md" | "lg" }) {
  const cny = formatCnyRange(product.priceCny, product.priceCnyMax);
  const rate: number | null = null; // Phase 7: load from exchange_rates table
  const converted = product.priceCny != null ? convertFromCny(product.priceCny, rate) : null;

  return (
    <div>
      <p className={`${size === "lg" ? "text-3xl" : "text-lg"} font-bold text-navy`}>
        {cny ?? "Price on request"}
        {cny && <span className="ml-1.5 text-xs font-semibold text-charcoal/60">CNY</span>}
      </p>
      <p className="mt-0.5 text-xs text-charcoal/65">
        {converted != null ? `≈ ${converted}` : "Converted price shown once exchange rates are enabled"}
        {product.isDemo && cny ? " · demo price" : ""}
      </p>
    </div>
  );
}
