/**
 * Price display helpers.
 *
 * CNY is always the authoritative marketplace price. Converted prices need an
 * exchange rate, which the admin sets in Phase 7. Until then `convertFromCny`
 * returns null and the UI shows a placeholder instead of a made-up number.
 */

export function formatCny(amount: number): string {
  return `¥${amount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function formatCnyRange(min: number | null, max?: number | null): string | null {
  if (min == null) return null;
  if (max != null && max > min) return `${formatCny(min)} – ${formatCny(max)}`;
  return formatCny(min);
}

/** `rate` = units of target currency per 1 CNY. Returns null when no rate is configured. */
export function convertFromCny(amountCny: number, rate: number | null | undefined): number | null {
  if (rate == null || !Number.isFinite(rate) || rate <= 0) return null;
  return Math.round(amountCny * rate * 100) / 100;
}
