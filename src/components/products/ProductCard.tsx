import Link from "next/link";
import type { NormalizedProduct } from "@/lib/products/types";
import { CompareButton } from "./CompareControls";
import { ConditionBadge, DemoBadge, MarketplaceBadge } from "./Badges";
import { PriceBlock } from "./PriceBlock";

export function ProductCard({ product }: { product: NormalizedProduct }) {
  const image = product.images[0];
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-navy/10 bg-white shadow-card">
      <Link href={`/products/${encodeURIComponent(product.id)}`} className="block" aria-label={product.title}>
        <div className="relative aspect-square bg-mist">
          {image ? (
            // Plain <img>: marketplace CDN hosts are not known until Phase 9. Revisit with next/image then.
            // eslint-disable-next-line @next/next/no-img-element
            <img src={image} alt={product.title} loading="lazy" referrerPolicy="no-referrer" className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-charcoal/50">No image</div>
          )}
          <div className="absolute left-2 top-2 flex flex-wrap gap-1.5">
            <MarketplaceBadge id={product.marketplace} />
            {product.isDemo && <DemoBadge />}
          </div>
        </div>
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex-1">
          <h3 className="line-clamp-2 text-sm font-semibold text-charcoal">
            <Link href={`/products/${encodeURIComponent(product.id)}`} className="hover:text-royal">
              {product.title}
            </Link>
          </h3>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <ConditionBadge condition={product.condition} />
            <span className="text-xs text-charcoal/60">{product.category}</span>
          </div>
        </div>
        <PriceBlock product={product} />
        <CompareButton productId={product.id} />
      </div>
    </article>
  );
}
