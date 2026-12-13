/**
 * Catalogue service: the single entry point the pages use.
 * Server-only (reads environment variables).
 */
import { ADAPTERS, type AdapterStatus } from "./adapters.ts";
import { DEMO_PRODUCTS } from "./demo-data.ts";
import { validateAdapterProducts } from "./schema.ts";
import { searchProducts, type SearchParams, type SearchResult } from "./search.ts";
import { parseProductId, type MarketplaceId, type NormalizedProduct } from "./types.ts";

/**
 * Demo fixtures: on by default in development, OFF in production unless
 * ENABLE_DEMO_DATA=true is set explicitly (e.g. for a Vercel preview).
 */
export function isDemoEnabled(): boolean {
  const flag = process.env.ENABLE_DEMO_DATA;
  if (flag === "true") return true;
  if (flag === "false") return false;
  return process.env.NODE_ENV !== "production";
}

export interface CatalogResult extends SearchResult {
  demoActive: boolean;
  /** True if at least one marketplace adapter returned live data. */
  liveActive: boolean;
  adapterStatus: Record<MarketplaceId, AdapterStatus>;
}

async function loadLiveProducts(
  params: SearchParams,
): Promise<{ products: NormalizedProduct[]; status: Record<MarketplaceId, AdapterStatus> }> {
  const ids = (Object.keys(ADAPTERS) as MarketplaceId[]).filter(
    (id) => !params.marketplaces.length || params.marketplaces.includes(id),
  );
  const status = { "1688": "not_configured", taobao: "not_configured", pinduoduo: "not_configured", xianyu: "not_configured" } as Record<
    MarketplaceId,
    AdapterStatus
  >;
  const products: NormalizedProduct[] = [];

  await Promise.all(
    ids.map(async (id) => {
      const adapter = ADAPTERS[id];
      if (!adapter.isConfigured()) return;
      try {
        const r = await adapter.search({ keyword: params.q, page: 1, pageSize: 50 });
        status[id] = r.status;
        if (r.status === "ok") products.push(...(validateAdapterProducts(r.products).valid as NormalizedProduct[]));
      } catch {
        status[id] = "error"; // never leak upstream errors to customers
      }
    }),
  );
  return { products, status };
}

export async function searchCatalog(params: SearchParams): Promise<CatalogResult> {
  const live = await loadLiveProducts(params);
  const demoActive = isDemoEnabled();
  const pool = [...live.products, ...(demoActive ? DEMO_PRODUCTS : [])];
  return {
    ...searchProducts(pool, params),
    demoActive,
    liveActive: live.products.length > 0,
    adapterStatus: live.status,
  };
}

export async function getProductById(id: string): Promise<NormalizedProduct | null> {
  const parsed = parseProductId(id);
  if (!parsed) return null;

  const adapter = ADAPTERS[parsed.marketplace];
  if (adapter.isConfigured()) {
    try {
      const p = await adapter.getProduct(parsed.externalId);
      if (p) {
        const { valid } = validateAdapterProducts([p]);
        if (valid[0]) return valid[0] as NormalizedProduct;
      }
    } catch {
      /* fall through */
    }
  }
  if (isDemoEnabled()) return DEMO_PRODUCTS.find((p) => p.id === id) ?? null;
  return null;
}

export async function getProductsByIds(ids: string[]): Promise<NormalizedProduct[]> {
  const found = await Promise.all(ids.slice(0, 4).map(getProductById));
  return found.filter((p): p is NormalizedProduct => p !== null);
}
