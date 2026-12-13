import { test } from "node:test";
import assert from "node:assert/strict";
import { detectMarketplace } from "./marketplaces.ts";

const id = (s: string) => {
  const r = detectMarketplace(s);
  return r.ok ? r.marketplace.id : r.reason;
};

test("detects supported marketplaces", () => {
  assert.equal(id("https://detail.1688.com/offer/123.html"), "1688");
  assert.equal(id("https://item.taobao.com/item.htm?id=1"), "taobao");
  assert.equal(id("https://detail.tmall.com/item.htm?id=1"), "taobao");
  assert.equal(id("https://mobile.yangkeduo.com/goods.html?goods_id=1"), "pinduoduo");
  assert.equal(id("https://www.goofish.com/item?id=1"), "xianyu");
  assert.equal(id("https://2.taobao.com/item.htm?id=1"), "xianyu");
});

test("accepts links without a scheme", () => {
  assert.equal(id("item.taobao.com/item.htm?id=1"), "taobao");
});

test("rejects look-alike and unsupported hosts", () => {
  assert.equal(id("https://taobao.com.evil.example/x"), "unsupported");
  assert.equal(id("https://eviltaobao.com/x"), "unsupported");
  assert.equal(id("https://example.com"), "unsupported");
});

test("rejects bad input", () => {
  assert.equal(id(""), "empty");
  assert.equal(id("javascript:alert(1)"), "invalid");
  assert.equal(id("https://user:pw@item.taobao.com/x"), "invalid");
  assert.equal(id("not a url"), "invalid");
});
