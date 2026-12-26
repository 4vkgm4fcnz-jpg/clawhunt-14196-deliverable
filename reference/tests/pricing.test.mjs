import test from "node:test";
import assert from "node:assert/strict";
import {
  TIER_KEYS,
  TIERS,
  DEFAULT_TIER,
  DEFAULT_QTY,
  QTY_MIN,
  QTY_MAX,
  isTierKey,
  formatCNY,
  parseQty,
  clampQty,
  computeTotal,
  totalLabel,
  nextTierKey
} from "../js/pricing.js";

test("三档价格与名称固定：一合 98 / 五谷 168 / 满仓 268", () => {
  assert.deepEqual(TIER_KEYS, ["yihe", "wugu", "mancang"]);
  assert.equal(TIERS.yihe.price, 98);
  assert.equal(TIERS.wugu.price, 168);
  assert.equal(TIERS.mancang.price, 268);
  assert.equal(TIERS.wugu.name, "五谷");
  assert.equal(isTierKey("wugu"), true);
  assert.equal(isTierKey("toString"), false);
  assert.equal(isTierKey(""), false);
});

test("computeTotal：单价 × 数量为整数元合计", () => {
  assert.equal(computeTotal("wugu", 1).total, 168);
  assert.equal(computeTotal("yihe", 2).total, 196);
  assert.equal(computeTotal("mancang", 20).total, 5360);
  assert.deepEqual(computeTotal("yihe", 3), {
    key: "yihe",
    name: "一合",
    price: 98,
    qty: 3,
    total: 294
  });
});

test("totalLabel 文案精确（含千分位与全角括号）", () => {
  assert.equal(totalLabel("wugu", 1), "合计 ¥168（五谷 ×1）");
  assert.equal(totalLabel("yihe", 2), "合计 ¥196（一合 ×2）");
  assert.equal(totalLabel("mancang", 20), "合计 ¥5,360（满仓 ×20）");
});

test("clampQty 钳制到 1–20，非法值回落到 1", () => {
  assert.equal(clampQty(-3), 1);
  assert.equal(clampQty(0), 1);
  assert.equal(clampQty(1), 1);
  assert.equal(clampQty(20), 20);
  assert.equal(clampQty(21), 20);
  assert.equal(clampQty(8.9), 8);
  assert.equal(clampQty("abc"), 1);
  assert.equal(clampQty(undefined), 1);
  assert.equal(QTY_MIN, 1);
  assert.equal(QTY_MAX, 20);
});

test("parseQty 只接受纯数字字符串（去首尾空格）", () => {
  assert.equal(parseQty("07"), 7);
  assert.equal(parseQty(" 12 "), 12);
  assert.equal(parseQty("20"), 20);
  assert.equal(parseQty("1.5"), null);
  assert.equal(parseQty("-1"), null);
  assert.equal(parseQty("2盒"), null);
  assert.equal(parseQty(""), null);
  assert.equal(parseQty(null), null);
});

test("未知档位返回 null，默认常量为五谷 ×1", () => {
  assert.equal(computeTotal("unknown", 1), null);
  assert.equal(computeTotal("", 1), null);
  assert.equal(totalLabel("unknown", 1), "");
  assert.equal(DEFAULT_TIER, "wugu");
  assert.equal(DEFAULT_QTY, 1);
});

test("formatCNY 千分位与 nextTierKey 循环切换", () => {
  assert.equal(formatCNY(5360), "5,360");
  assert.equal(formatCNY(168), "168");
  assert.equal(nextTierKey("wugu", 1), "mancang");
  assert.equal(nextTierKey("mancang", 1), "yihe");
  assert.equal(nextTierKey("yihe", -1), "mancang");
  assert.equal(nextTierKey("unknown", 1), "wugu");
});
