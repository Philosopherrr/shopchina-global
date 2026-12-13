import { MARKETPLACES } from "@/lib/marketplaces";
import type { Condition, MarketplaceId } from "@/lib/products/types";

export function MarketplaceBadge({ id }: { id: MarketplaceId }) {
  const m = MARKETPLACES.find((x) => x.id === id);
  return (
    <span className="inline-flex items-center rounded-full bg-navy px-2.5 py-0.5 text-xs font-semibold text-white">
      {m?.name ?? id}
    </span>
  );
}

const CONDITION_LABEL: Record<Condition, string> = { new: "New", used: "Used", unknown: "Condition unknown" };

export function conditionLabel(c: Condition): string {
  return CONDITION_LABEL[c];
}

export function ConditionBadge({ condition }: { condition: Condition }) {
  const styles =
    condition === "new" ? "bg-emerald-50 text-emerald-800" : condition === "used" ? "bg-amber-50 text-amber-900" : "bg-mist text-charcoal/70";
  return <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${styles}`}>{conditionLabel(condition)}</span>;
}

export function DemoBadge() {
  return (
    <span className="inline-flex items-center rounded-full border border-gold bg-gold/15 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide text-charcoal">
      Demo item
    </span>
  );
}
