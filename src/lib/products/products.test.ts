import { test } from "node:test";
import assert from "node:assert/strict";
import { DEMO_PRODUCTS } from "./demo-data.ts";
import { PAGE_SIZE, parseSearchParams, searchProducts, toQueryString } from "./search.ts";
import { makeProductId, parseProductId } from "./types.ts";
import { validateAdapterProducts } from "./schema.ts";
import { convertFromCny, formatCny, formatCnyRange } from "../currency.ts";

const run = (raw: Record<string, string | string[] | undefined>) => searchProducts(DEMO_PRODUCTS, parseSearchParams(raw));

test("demo fixtures are clearly labelled and never invent sellers/ratings/links", () => {
  assert.ok(DEMO_PRODUCTS.length >= 12);
  for (const p of DEMO_PRODUCTS) {
    assert.equal(p.isDemo, true);
    assert.match(p.title, /^Demo:/);
    assert.equal(p.sourceUrl, null);
    assert.equal(p.seller, undefined);
    assert.equal(p.id, makeProductId(p.marketplace, p.externalId));
  }
  assert.equal(new Set(DEMO_PRODUCTS.map((p) => p.id)).size, DEMO_PRODUCTS.length);
});

test("parseSearchParams sanitises hostile and malformed input", () => {
  const p = parseSearchParams({
    q: "  " + "x".repeat(500),
    marketplace: ["taobao", "evil", "taobao", "1688"],
    condition: "broken",
    sort: "drop table",
    page: "-3",
    minPrice: "abc",
    maxPrice: "-1",
  });
  assert.equal(p.q.length, 120);
  assert.deepEqual(p.marketplaces, ["taobao", "1688"]);
  assert.equal(p.condition, "");
  assert.equal(p.sort, "relevance");
  assert.equal(p.page, 1);
  assert.equal(p.minPrice, null);
  assert.equal(p.maxPrice, null);
});

test("swaps min/max when reversed", () => {
  const p = parseSearchParams({ minPrice: "100", maxPrice: "10" });
  assert.equal(p.minPrice, 10);
  assert.equal(p.maxPrice, 100);
});

test("keyword search matches and ranks title above description", () => {
  const r = run({ q: "earbuds" });
  assert.equal(r.total, 1);
  assert.equal(r.items[0].externalId, "demo-001");
  assert.equal(run({ q: "zzzz-no-match" }).total, 0);
});

test("all keyword terms must match", () => {
  assert.equal(run({ q: "wireless earbuds" }).total, 1);
  assert.equal(run({ q: "wireless sneakers" }).total, 0);
});

test("marketplace, category and condition filters", () => {
  const xy = run({ marketplace: "xianyu" });
  assert.ok(xy.total > 0 && xy.items.every((p) => p.marketplace === "xianyu"));
  const multi = run({ marketplace: ["xianyu", "1688"] });
  assert.ok(multi.items.every((p) => p.marketplace === "xianyu" || p.marketplace === "1688"));
  const cat = run({ category: "Electronics" });
  assert.ok(cat.total >= 2 && cat.items.every((p) => p.category === "Electronics"));
  const used = run({ condition: "used" });
  assert.ok(used.total > 0 && used.items.every((p) => p.condition === "used"));
});

test("price filters and sorting", () => {
  const r = run({ minPrice: "10", maxPrice: "60", sort: "price_asc" });
  const prices = r.items.map((p) => p.priceCny as number);
  assert.ok(prices.every((x) => x >= 10 && x <= 60));
  assert.deepEqual(prices, [...prices].sort((a, b) => a - b));
  const desc = run({ sort: "price_desc" }).items.map((p) => p.priceCny as number);
  assert.deepEqual(desc, [...desc].sort((a, b) => b - a));
});

test("unknown prices sort last and are excluded by price filters", () => {
  const withNull = [{ ...DEMO_PRODUCTS[0], id: "taobao-null", externalId: "null", priceCny: null }, ...DEMO_PRODUCTS];
  const asc = searchProducts(withNull, parseSearchParams({ sort: "price_asc" }), 100).items;
  assert.equal(asc[asc.length - 1].id, "taobao-null");
  assert.ok(!searchProducts(withNull, parseSearchParams({ minPrice: "0" }), 100).items.some((p) => p.id === "taobao-null"));
});

test("pagination clamps page and counts pages", () => {
  const r1 = run({});
  assert.equal(r1.items.length, PAGE_SIZE);
  assert.equal(r1.pageCount, Math.ceil(DEMO_PRODUCTS.length / PAGE_SIZE));
  const last = run({ page: "999" });
  assert.equal(last.page, last.pageCount);
  assert.equal(last.items.length, DEMO_PRODUCTS.length - PAGE_SIZE * (last.pageCount - 1));
});

test("toQueryString round-trips and omits defaults", () => {
  const p = parseSearchParams({ q: "bag", marketplace: ["1688", "xianyu"], sort: "price_asc", page: "2" });
  assert.equal(toQueryString(parseSearchParams({})), "");
  const again = parseSearchParams(Object.fromEntries(new URLSearchParams(toQueryString(p, { page: 1 }))));
  assert.equal(again.q, "bag");
  assert.equal(again.sort, "price_asc");
  assert.ok(!toQueryString(p, { page: 1 }).includes("page="));
});

test("product id helpers", () => {
  assert.deepEqual(parseProductId("taobao-demo-001"), { marketplace: "taobao", externalId: "demo-001" });
  assert.equal(parseProductId("amazon-1"), null);
  assert.equal(parseProductId("taobao-"), null);
  assert.equal(parseProductId("nohyphen"), null);
});

test("currency helpers never invent a converted price", () => {
  assert.equal(formatCny(1234.5), "¥1,234.50");
  assert.equal(formatCnyRange(10, 20), "¥10.00 – ¥20.00");
  assert.equal(formatCnyRange(null), null);
  assert.equal(convertFromCny(100, null), null);
  assert.equal(convertFromCny(100, 0), null);
  assert.equal(convertFromCny(100, 2.1), 210);
});

test("adapter output validation drops bad data", () => {
  const good = {
    id: "taobao-123",
    externalId: "123",
    marketplace: "taobao",
    title: "Real item",
    titleTranslation: "machine",
    images: ["https://img.example.com/a.jpg"],
    priceCny: 10,
    condition: "new",
    category: "Electronics",
    variants: [],
    specs: [],
    sourceUrl: "https://item.taobao.com/item.htm?id=123",
    isDemo: false,
    fetchedAt: "2026-11-27T10:00:00.000Z",
  };
  const bad = [
    { ...good, sourceUrl: "https://evil.example/item" }, // wrong marketplace host
    { ...good, id: "taobao-999" }, // id mismatch
    { ...good, images: ["http://insecure.example/a.jpg"] }, // not https
    { ...good, images: ["javascript:alert(1)"] },
    { ...good, isDemo: true }, // demo never passes the live validator
    { ...good, priceCny: -5 },
  ];
  const { valid, rejected } = validateAdapterProducts([good, ...bad]);
  assert.equal(valid.length, 1);
  assert.equal(rejected, bad.length);
});

test("sourceUrl is optional/nullable but validated when supplied", () => {
  const base = {
    id: "1688-55", externalId: "55", marketplace: "1688", title: "Item", titleTranslation: "machine",
    images: [], priceCny: null, condition: "unknown", category: "Electronics", variants: [], specs: [],
    isDemo: false, fetchedAt: "2026-11-27T10:00:00.000Z",
  };
  const { sourceUrl: _omit, ...withoutKey } = { ...base, sourceUrl: "" };
  const cases: { p: Record<string, unknown>; ok: boolean }[] = [
    { p: withoutKey, ok: true }, // omitted
    { p: { ...base, sourceUrl: null }, ok: true }, // null
    { p: { ...base, sourceUrl: "https://detail.1688.com/offer/55.html" }, ok: true },
    { p: { ...base, sourceUrl: "http://detail.1688.com/offer/55.html" }, ok: false }, // not https
    { p: { ...base, sourceUrl: "https://item.taobao.com/item.htm?id=55" }, ok: false }, // wrong marketplace
    { p: { ...base, sourceUrl: "https://1688.com.evil.example/x" }, ok: false }, // look-alike
    { p: { ...base, sourceUrl: "not a url" }, ok: false },
    { p: { ...base, sourceUrl: "" }, ok: false }, // empty string is not null
  ];
  for (const { p, ok } of cases) {
    assert.equal(validateAdapterProducts([p]).valid.length, ok ? 1 : 0, JSON.stringify(p.sourceUrl));
  }
});
