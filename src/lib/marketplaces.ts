/**
 * Supported marketplaces and safe URL detection.
 *
 * Detection is hostname-based using the URL parser (never substring matching
 * on the raw string), and only http(s) links are accepted. This is the first
 * layer of protection against malicious or look-alike URLs such as
 * "https://taobao.com.evil.example/".
 */

export type MarketplaceId = "1688" | "taobao" | "pinduoduo" | "xianyu";

export interface Marketplace {
  id: MarketplaceId;
  name: string;
  chineseName: string;
  tagline: string;
  /** Registrable domains. A host matches if it equals or is a subdomain of one. */
  domains: string[];
}

export const MARKETPLACES: Marketplace[] = [
  {
    id: "1688",
    name: "1688",
    chineseName: "阿里巴巴1688",
    tagline: "Wholesale and factory-direct pricing for bulk orders.",
    domains: ["1688.com"],
  },
  {
    id: "taobao",
    name: "Taobao",
    chineseName: "淘宝",
    tagline: "China's largest consumer marketplace, including Tmall listings.",
    domains: ["taobao.com", "tmall.com", "tb.cn"],
  },
  {
    id: "pinduoduo",
    name: "Pinduoduo",
    chineseName: "拼多多",
    tagline: "Value-focused deals on everyday products.",
    domains: ["pinduoduo.com", "yangkeduo.com"],
  },
  {
    id: "xianyu",
    name: "Xianyu (Goofish)",
    chineseName: "闲鱼",
    tagline: "Second-hand and pre-owned items from individual sellers.",
    domains: ["goofish.com", "xianyu.com", "2.taobao.com"],
  },
];

export type UrlCheck =
  | { ok: true; marketplace: Marketplace; url: string }
  | { ok: false; reason: "empty" | "invalid" | "unsupported" };

function hostMatches(host: string, domain: string): boolean {
  return host === domain || host.endsWith(`.${domain}`);
}

/** Validate a pasted product link and identify which marketplace it belongs to. */
export function detectMarketplace(input: string): UrlCheck {
  const raw = input.trim();
  if (!raw) return { ok: false, reason: "empty" };

  let parsed: URL;
  try {
    parsed = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
  } catch {
    return { ok: false, reason: "invalid" };
  }

  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    return { ok: false, reason: "invalid" };
  }
  if (parsed.username || parsed.password) {
    return { ok: false, reason: "invalid" };
  }

  const host = parsed.hostname.toLowerCase();

  // Xianyu's legacy host lives under taobao.com, so check the most specific domains first.
  const ordered = [...MARKETPLACES].sort(
    (a, b) => Math.max(...b.domains.map((d) => d.length)) - Math.max(...a.domains.map((d) => d.length)),
  );
  for (const m of ordered) {
    if (m.domains.some((d) => hostMatches(host, d))) {
      return { ok: true, marketplace: m, url: parsed.toString() };
    }
  }
  return { ok: false, reason: "unsupported" };
}
