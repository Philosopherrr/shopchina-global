import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CompareBar, CompareButton } from "@/components/products/CompareControls";
import { ConditionBadge, DemoBadge, MarketplaceBadge } from "@/components/products/Badges";
import { Gallery } from "@/components/products/Gallery";
import { PriceBlock } from "@/components/products/PriceBlock";
import { getProductById } from "@/lib/products/catalog";
import { detectMarketplace, MARKETPLACES } from "@/lib/marketplaces";

type Props = { params: Promise<{ id: string }> };

function safeDecode(s: string): string {
  try {
    return decodeURIComponent(s);
  } catch {
    return s;
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await getProductById(safeDecode((await params).id));
  return { title: product ? product.title : "Product not found", robots: product?.isDemo ? { index: false } : undefined };
}

export default async function ProductPage({ params }: Props) {
  const product = await getProductById(safeDecode((await params).id));
  if (!product) notFound();

  const marketplace = MARKETPLACES.find((m) => m.id === product.marketplace);

  // Only show the original link if it validates and belongs to the product's marketplace.
  const check = product.sourceUrl ? detectMarketplace(product.sourceUrl) : null;
  const sourceUrl = check && check.ok && check.marketplace.id === product.marketplace ? check.url : null;

  const buyParams = new URLSearchParams({ marketplace: product.marketplace });
  if (sourceUrl) buyParams.set("url", sourceUrl);
  buyParams.set("product", product.id);

  return (
    <div className="container-page pb-28 pt-6 sm:pt-10">
      <nav aria-label="Breadcrumb" className="mb-5 text-sm text-charcoal/70">
        <Link href="/search" className="hover:text-royal">
          Products
        </Link>{" "}
        / <span>{product.category}</span>
      </nav>

      {product.isDemo && (
        <div role="note" className="mb-6 rounded-lg border border-gold bg-gold/10 p-4 text-sm text-charcoal">
          <strong>Demonstration item.</strong> This is a sample fixture, not a real listing. The price, images and details are
          placeholders and there is no seller or source link.
        </div>
      )}

      <div className="grid gap-8 lg:grid-cols-2">
        <Gallery images={product.images} alt={product.title} />

        <div>
          <div className="flex flex-wrap gap-2">
            <MarketplaceBadge id={product.marketplace} />
            <ConditionBadge condition={product.condition} />
            {product.isDemo && <DemoBadge />}
          </div>
          <h1 className="mt-3 text-2xl font-bold tracking-tight text-navy sm:text-3xl">{product.title}</h1>

          {product.originalTitle && (
            <p className="mt-2 text-sm text-charcoal/70">
              <span className="font-semibold">Original title:</span> <span lang="zh">{product.originalTitle}</span>
              {product.titleTranslation === "machine" && <span className="ml-2 text-xs">(machine translated)</span>}
            </p>
          )}

          <div className="mt-5 rounded-xl bg-mist p-4">
            <PriceBlock product={product} size="lg" />
            <p className="mt-3 text-xs text-charcoal/70">
              This is the marketplace price only. Your quotation adds China delivery, purchasing fee, inspection and
              international shipping, itemised and confirmed before you pay.
            </p>
          </div>

          {product.variants.length > 0 && (
            <div className="mt-6 space-y-4">
              {product.variants.map((v) => (
                <div key={v.name}>
                  <h2 className="text-sm font-semibold text-navy">Available {v.name.toLowerCase()}</h2>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {v.options.map((o) => (
                      <li key={o} className="rounded-lg border border-navy/15 px-3 py-1.5 text-sm">
                        {o}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <p className="text-xs text-charcoal/60">You choose colour, size and quantity when you request a quotation.</p>
            </div>
          )}

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link href={`/buy-for-me?${buyParams}`} className="btn-gold">
              Request a quotation
            </Link>
            <CompareButton productId={product.id} />
          </div>

          <dl className="mt-8 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 border-t border-navy/10 pt-6 text-sm">
            <dt className="font-semibold text-navy">Marketplace</dt>
            <dd>{marketplace?.name}</dd>
            <dt className="font-semibold text-navy">Category</dt>
            <dd>{product.category}</dd>
            {product.seller && (
              <>
                <dt className="font-semibold text-navy">Seller</dt>
                <dd>
                  {product.seller.name}
                  {product.seller.location ? `, ${product.seller.location}` : ""}
                </dd>
              </>
            )}
            <dt className="font-semibold text-navy">Original listing</dt>
            <dd className="break-all">
              {sourceUrl ? (
                <a href={sourceUrl} target="_blank" rel="noopener noreferrer nofollow" className="text-royal underline">
                  View on {marketplace?.name}
                </a>
              ) : (
                <span className="text-charcoal/60">Not available</span>
              )}
            </dd>
          </dl>
        </div>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        {product.description && (
          <section aria-labelledby="desc-h">
            <h2 id="desc-h" className="text-lg font-bold text-navy">
              Description
            </h2>
            <p className="mt-2 whitespace-pre-line text-sm text-charcoal/85">{product.description}</p>
          </section>
        )}
        {product.specs.length > 0 && (
          <section aria-labelledby="spec-h">
            <h2 id="spec-h" className="text-lg font-bold text-navy">
              Specifications
            </h2>
            <dl className="mt-2 divide-y divide-navy/10 rounded-lg border border-navy/10 text-sm">
              {product.specs.map((s) => (
                <div key={s.label} className="grid grid-cols-2 gap-4 p-3">
                  <dt className="font-medium text-charcoal/70">{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}
      </div>
      <CompareBar />
    </div>
  );
}
