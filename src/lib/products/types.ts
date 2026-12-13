/**
 * Normalised product model.
 *
 * Every marketplace adapter (1688, Taobao, Pinduoduo, Xianyu) must map its
 * raw response into this one shape. The UI only ever sees NormalizedProduct,
 * so connecting an authorised API later never requires UI changes.
 *
 * Rules:
 *  - Never fabricate values. Unknown data is `null` / omitted, not guessed.
 *  - `isDemo: true` products are fixtures and must always be labelled as such.
 *  - `sourceUrl` preserves the original marketplace link when the API supplies one.
 *    It may be null/omitted; if present, adapters output is validated as https and on the
 *    product's own marketplace (see schema.ts).
 */
import type { MarketplaceId } from "../marketplaces.ts";

export type { MarketplaceId };

export type Condition = "new" | "used" | "unknown";
export const CONDITIONS: Condition[] = ["new", "used", "unknown"];

export type TranslationStatus = "original_english" | "machine" | "human" | "not_translated";

export interface ProductVariant {
  /** e.g. "Colour", "Size" */
  name: string;
  options: string[];
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductSeller {
  name: string;
  location?: string;
}

export interface NormalizedProduct {
  /** Globally unique: `${marketplace}-${externalId}` */
  id: string;
  /** The marketplace's own item identifier. */
  externalId: string;
  marketplace: MarketplaceId;

  /** English display title. */
  title: string;
  /** Original Chinese title, kept for verification. */
  originalTitle?: string;
  titleTranslation: TranslationStatus;
  description?: string;
  originalDescription?: string;

  /** Absolute https image URLs (or data URIs for demo fixtures). */
  images: string[];

  /** Original marketplace price in CNY. `null` when unknown. */
  priceCny: number | null;
  /** Upper bound when the listing shows a price range. */
  priceCnyMax?: number | null;

  condition: Condition;
  category: string;
  variants: ProductVariant[];
  specs: ProductSpec[];
  /** Only when the marketplace provides it. Never invented. */
  seller?: ProductSeller;

  /** Original product link on the marketplace, when available. */
  sourceUrl?: string | null;

  isDemo: boolean;
  /** ISO timestamp of when this data was retrieved. */
  fetchedAt: string;
}

export function makeProductId(marketplace: MarketplaceId, externalId: string): string {
  return `${marketplace}-${externalId}`;
}

/** Split an id built by makeProductId. Marketplace ids contain no hyphen. */
export function parseProductId(id: string): { marketplace: MarketplaceId; externalId: string } | null {
  const i = id.indexOf("-");
  if (i < 1) return null;
  const marketplace = id.slice(0, i);
  const externalId = id.slice(i + 1);
  if (!externalId) return null;
  if (!["1688", "taobao", "pinduoduo", "xianyu"].includes(marketplace)) return null;
  return { marketplace: marketplace as MarketplaceId, externalId };
}
