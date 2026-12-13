import type { Metadata } from "next";
import Link from "next/link";
import { ConditionBadge, DemoBadge, MarketplaceBadge } from "@/components/products/Badges";
import { PriceBlock } from "@/components/products/PriceBlock";
import { getProductsByIds } from "@/lib/products/catalog";
import { detectMarketplace } from "@/lib/marketplaces";

export const metadata: Metadata = { title: "Compare products", robots: { index: false } };

type Props = { searchParams: Promise<{ ids?: string | string[] }> };

export default async function ComparePage({ searchParams }: Props) {
  const { ids } = await searchParams;
  const raw = (Array.isArray(ids) ? ids[0] : ids) ?? "";
  const list = Array.from(new Set(raw.split(",").map((s) => s.trim()).filter((s) => s && s.length < 200))).slice(0, 4);
  const products = await getProductsByIds(list);

  if (products.length < 2) {
    return (
      <div className="container-page py-16 text-center">
        <h1 className="text-2xl font-bold text-navy">Pick at least two products to compare</h1>
        <p className="mt-2 text-sm text-charcoal/70">Use the Compare button on product cards, then open the compare bar.</p>
        <Link href="/search" className="btn-primary mt-6">
          Browse products
        </Link>
      </div>
    );
  }

  const specLabels = Array.from(new Set(products.flatMap((p) => p.specs.map((s) => s.label))));
  const row = "border-t border-navy/10 p-3 align-top text-sm";
  const head = `${row} w-36 bg-mist font-semibold text-navy sm:w-44`;

  return (
    <div className="container-page py-8 sm:py-12">
      <h1 className="text-3xl font-bold tracking-tight text-navy">Compare products</h1>
      <p className="mt-2 text-sm text-charcoal/70">Prices are original marketplace prices, before fees and shipping.</p>

      <div className="mt-6 overflow-x-auto rounded-xl border border-navy/10 bg-white shadow-card">
        <table className="w-full min-w-[640px] border-collapse text-left">
          <caption className="sr-only">Product comparison</caption>
          <thead>
            <tr>
              <th scope="col" className="w-36 bg-mist p-3 sm:w-44">
                <span className="sr-only">Attribute</span>
              </th>
              {products.map((p) => (
                <th key={p.id} scope="col" className="p-3 align-top">
                  <Link href={`/products/${encodeURIComponent(p.id)}`} className="block">
                    {p.images[0] && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={p.images[0]} alt="" referrerPolicy="no-referrer" className="aspect-square w-full max-w-[160px] rounded-lg object-cover" />
                    )}
                    <span className="mt-2 block text-sm font-semibold text-charcoal hover:text-royal">{p.title}</span>
                  </Link>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row" className={head}>Marketplace</th>
              {products.map((p) => (
                <td key={p.id} className={row}>
                  <div className="flex flex-wrap gap-1.5">
                    <MarketplaceBadge id={p.marketplace} />
                    {p.isDemo && <DemoBadge />}
                  </div>
                </td>
              ))}
            </tr>
            <tr>
              <th scope="row" className={head}>Price (CNY)</th>
              {products.map((p) => (
                <td key={p.id} className={row}>
                  <PriceBlock product={p} />
                </td>
              ))}
            </tr>
            <tr>
              <th scope="row" className={head}>Condition</th>
              {products.map((p) => (
                <td key={p.id} className={row}>
                  <ConditionBadge condition={p.condition} />
                </td>
              ))}
            </tr>
            <tr>
              <th scope="row" className={head}>Category</th>
              {products.map((p) => (
                <td key={p.id} className={row}>{p.category}</td>
              ))}
            </tr>
            <tr>
              <th scope="row" className={head}>Variants</th>
              {products.map((p) => (
                <td key={p.id} className={row}>
                  {p.variants.length ? p.variants.map((v) => `${v.name}: ${v.options.join(", ")}`).join(" · ") : "—"}
                </td>
              ))}
            </tr>
            <tr>
              <th scope="row" className={head}>Seller</th>
              {products.map((p) => (
                <td key={p.id} className={row}>{p.seller?.name ?? "Not available"}</td>
              ))}
            </tr>
            {specLabels.map((label) => (
              <tr key={label}>
                <th scope="row" className={head}>{label}</th>
                {products.map((p) => (
                  <td key={p.id} className={row}>{p.specs.find((s) => s.label === label)?.value ?? "—"}</td>
                ))}
              </tr>
            ))}
            <tr>
              <th scope="row" className={head}>Original listing</th>
              {products.map((p) => {
                const c = p.sourceUrl ? detectMarketplace(p.sourceUrl) : null;
                return (
                  <td key={p.id} className={row}>
                    {c && c.ok && c.marketplace.id === p.marketplace ? (
                      <a href={c.url} target="_blank" rel="noopener noreferrer nofollow" className="text-royal underline">
                        View listing
                      </a>
                    ) : (
                      "Not available"
                    )}
                  </td>
                );
              })}
            </tr>
          </tbody>
        </table>
      </div>
      <Link href="/search" className="btn-outline mt-6">
        Back to products
      </Link>
    </div>
  );
}
