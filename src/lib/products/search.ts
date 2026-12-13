/**
 * Pure search / filter / sort / pagination logic. No I/O, fully unit-tested.
 * All user input is sanitised in parseSearchParams.
 */
import type { Condition, MarketplaceId, NormalizedProduct } from "./types.ts";

export const PAGE_SIZE = 12;
export const SORTS = ["relevance", "price_asc", "price_desc", "title"] as const;
export type Sort = (typeof SORTS)[number];

const MARKETPLACE_IDS: MarketplaceId[] = ["1688", "taobao", "pinduoduo", "xianyu"];

export interface SearchParams {
  q: string;
  marketplaces: MarketplaceId[];
  category: string;
  condition: Condition | "";
  minPrice: number | null;
  maxPrice: number | null;
  sort: Sort;
  page: number;
}

export type RawParams = Record<string, string | string[] | undefined>;

function first(v: string | string[] | undefined): string {
  return (Array.isArray(v) ? v[0] : v) ?? "";
}
function many(v: string | string[] | undefined): string[] {
  if (v === undefined) return [];
  return Array.isArray(v) ? v : [v];
}
function num(v: string | string[] | undefined): number | null {
  const s = first(v).trim();
  if (!s) return null;
  const n = Number(s);
  return Number.isFinite(n) && n >= 0 && n < 1e9 ? n : null;
}

export function parseSearchParams(raw: RawParams): SearchParams {
  const marketplaces = Array.from(
    new Set(many(raw.marketplace).filter((m): m is MarketplaceId => (MARKETPLACE_IDS as string[]).includes(m))),
  );
  const condition = first(raw.condition);
  const sort = first(raw.sort);
  const page = Math.floor(Number(first(raw.page)));
  let minPrice = num(raw.minPrice);
  let maxPrice = num(raw.maxPrice);
  if (minPrice != null && maxPrice != null && minPrice > maxPrice) [minPrice, maxPrice] = [maxPrice, minPrice];

  return {
    q: first(raw.q).trim().slice(0, 120),
    marketplaces,
    category: first(raw.category).trim().slice(0, 60),
    condition: condition === "new" || condition === "used" || condition === "unknown" ? condition : "",
    minPrice,
    maxPrice,
    sort: (SORTS as readonly string[]).includes(sort) ? (sort as Sort) : "relevance",
    page: Number.isFinite(page) && page >= 1 && page <= 10000 ? page : 1,
  };
}

function relevance(p: NormalizedProduct, terms: string[]): number {
  const title = `${p.title} ${p.originalTitle ?? ""}`.toLowerCase();
  const rest = `${p.category} ${p.description ?? ""}`.toLowerCase();
  let score = 0;
  for (const t of terms) {
    if (title.includes(t)) score += 3;
    else if (rest.includes(t)) score += 1;
    else return -1; // every term must match somewhere
  }
  return score;
}

export interface SearchResult {
  items: NormalizedProduct[];
  total: number;
  page: number;
  pageCount: number;
}

export function searchProducts(all: NormalizedProduct[], params: SearchParams, pageSize = PAGE_SIZE): SearchResult {
  const terms = params.q.toLowerCase().split(/\s+/).filter(Boolean);

  let scored = all.map((p) => ({ p, score: terms.length ? relevance(p, terms) : 0 })).filter((x) => x.score >= 0);

  scored = scored.filter(({ p }) => {
    if (params.marketplaces.length && !params.marketplaces.includes(p.marketplace)) return false;
    if (params.category && p.category !== params.category) return false;
    if (params.condition && p.condition !== params.condition) return false;
    if (params.minPrice != null && (p.priceCny == null || p.priceCny < params.minPrice)) return false;
    if (params.maxPrice != null && (p.priceCny == null || p.priceCny > params.maxPrice)) return false;
    return true;
  });

  const byPrice = (dir: 1 | -1) => (a: { p: NormalizedProduct }, b: { p: NormalizedProduct }) => {
    if (a.p.priceCny == null && b.p.priceCny == null) return 0;
    if (a.p.priceCny == null) return 1; // unknown prices always last
    if (b.p.priceCny == null) return -1;
    return (a.p.priceCny - b.p.priceCny) * dir;
  };

  if (params.sort === "price_asc") scored.sort(byPrice(1));
  else if (params.sort === "price_desc") scored.sort(byPrice(-1));
  else if (params.sort === "title") scored.sort((a, b) => a.p.title.localeCompare(b.p.title));
  else if (terms.length) scored.sort((a, b) => b.score - a.score); // stable for ties

  const total = scored.length;
  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  const page = Math.min(params.page, pageCount);
  const items = scored.slice((page - 1) * pageSize, page * pageSize).map((x) => x.p);
  return { items, total, page, pageCount };
}

/** Build a query string from params, with optional overrides. Omits defaults. */
export function toQueryString(params: SearchParams, overrides: Partial<SearchParams> = {}): string {
  const p = { ...params, ...overrides };
  const sp = new URLSearchParams();
  if (p.q) sp.set("q", p.q);
  for (const m of p.marketplaces) sp.append("marketplace", m);
  if (p.category) sp.set("category", p.category);
  if (p.condition) sp.set("condition", p.condition);
  if (p.minPrice != null) sp.set("minPrice", String(p.minPrice));
  if (p.maxPrice != null) sp.set("maxPrice", String(p.maxPrice));
  if (p.sort !== "relevance") sp.set("sort", p.sort);
  if (p.page > 1) sp.set("page", String(p.page));
  const s = sp.toString();
  return s ? `?${s}` : "";
}

export function hasActiveFilters(p: SearchParams): boolean {
  return Boolean(
    p.q || p.marketplaces.length || p.category || p.condition || p.minPrice != null || p.maxPrice != null,
  );
}
