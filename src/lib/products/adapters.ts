/**
 * Marketplace adapter contract.
 *
 * One adapter per marketplace, each independent. An adapter is only "configured"
 * when the credentials for an AUTHORISED API are present in the environment.
 * Nothing here scrapes marketplace websites or bypasses their protections.
 *
 * Until credentials exist, adapters report `not_configured` and the catalogue
 * shows the Buy for Me manual quotation fallback instead of products.
 *
 * To connect a real API later: implement `search` and `getProduct` for that
 * marketplace, map the response into NormalizedProduct, and return it. Output
 * is validated with Zod in catalog.ts, so invalid items are dropped safely.
 * See docs/MARKETPLACE_ADAPTERS.md.
 */
import type { MarketplaceId, NormalizedProduct } from "./types.ts";

export type AdapterStatus = "not_configured" | "ok" | "error";

export interface AdapterSearchQuery {
  keyword: string;
  page: number;
  pageSize: number;
}

export interface AdapterSearchResult {
  status: AdapterStatus;
  products: NormalizedProduct[];
  message?: string;
}

export interface MarketplaceAdapter {
  marketplace: MarketplaceId;
  /** Environment variables that must all be set for this adapter to run. */
  requiredEnv: string[];
  isConfigured(): boolean;
  search(query: AdapterSearchQuery): Promise<AdapterSearchResult>;
  getProduct(externalId: string): Promise<NormalizedProduct | null>;
}

function createUnconfiguredAdapter(marketplace: MarketplaceId, requiredEnv: string[]): MarketplaceAdapter {
  const isConfigured = () => requiredEnv.every((k) => Boolean(process.env[k]));
  return {
    marketplace,
    requiredEnv,
    isConfigured,
    async search() {
      // Phase 9: replace with a real, authorised API call.
      return {
        status: "not_configured",
        products: [],
        message: isConfigured()
          ? "Credentials present but the integration is not implemented yet."
          : "No authorised API credentials configured.",
      };
    },
    async getProduct() {
      return null;
    },
  };
}

/** Env var names are placeholders until each provider/program is chosen in Phase 9. */
export const ADAPTERS: Record<MarketplaceId, MarketplaceAdapter> = {
  "1688": createUnconfiguredAdapter("1688", ["MARKETPLACE_1688_APP_KEY", "MARKETPLACE_1688_APP_SECRET"]),
  taobao: createUnconfiguredAdapter("taobao", ["MARKETPLACE_TAOBAO_APP_KEY", "MARKETPLACE_TAOBAO_APP_SECRET"]),
  pinduoduo: createUnconfiguredAdapter("pinduoduo", ["MARKETPLACE_PINDUODUO_CLIENT_ID", "MARKETPLACE_PINDUODUO_CLIENT_SECRET"]),
  xianyu: createUnconfiguredAdapter("xianyu", ["MARKETPLACE_XIANYU_APP_KEY", "MARKETPLACE_XIANYU_APP_SECRET"]),
};
