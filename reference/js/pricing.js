/**
 * 档位与计价（纯函数，零 DOM 依赖，可在浏览器与 Node 中直接测试）。
 * 口径：礼盒按盒整数计价（单位：元），合计 = 档位单价 × 数量；
 * 数量限 1–20 的整数；金额带千分位、无小数。
 */

export const TIER_KEYS = Object.freeze(["yihe", "wugu", "mancang"]);

export const TIERS = Object.freeze({
  yihe: Object.freeze({ key: "yihe", name: "一合", price: 98 }),
  wugu: Object.freeze({ key: "wugu", name: "五谷", price: 168 }),
  mancang: Object.freeze({ key: "mancang", name: "满仓", price: 268 })
});

export const QTY_MIN = 1;
export const QTY_MAX = 20;
export const DEFAULT_TIER = "wugu";
export const DEFAULT_QTY = 1;

export function isTierKey(key) {
  return Object.prototype.hasOwnProperty.call(TIERS, key);
}

export function formatCNY(value) {
  return new Intl.NumberFormat("zh-CN", { maximumFractionDigits: 0 }).format(value);
}

/** 解析数量输入：只接受纯数字字符串（自动去首尾空格），否则返回 null。 */
export function parseQty(raw) {
  const text = String(raw ?? "").trim();
  if (!/^\d+$/.test(text)) {
    return null;
  }
  return Number(text);
}

/** 把任意数值钳制到 [QTY_MIN, QTY_MAX]；非法值回落到 DEFAULT_QTY。 */
export function clampQty(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) {
    return DEFAULT_QTY;
  }
  const int = Math.trunc(n);
  if (int < QTY_MIN) {
    return QTY_MIN;
  }
  if (int > QTY_MAX) {
    return QTY_MAX;
  }
  return int;
}

/** 计算合计：返回 { key, name, price, qty, total }；档位未知时返回 null。 */
export function computeTotal(tierKey, qty) {
  if (!isTierKey(tierKey)) {
    return null;
  }
  const tier = TIERS[tierKey];
  const count = clampQty(qty);
  return {
    key: tier.key,
    name: tier.name,
    price: tier.price,
    qty: count,
    total: tier.price * count
  };
}

/** 合计文案，例如：合计 ¥168（五谷 ×1） / 合计 ¥1,340（满仓 ×5）。 */
export function totalLabel(tierKey, qty) {
  const view = computeTotal(tierKey, qty);
  if (!view) {
    return "";
  }
  return `合计 ¥${formatCNY(view.total)}（${view.name} ×${view.qty}）`;
}

/** 档位循环切换（方向键）：step 为 +1 / -1。 */
export function nextTierKey(current, step) {
  const index = TIER_KEYS.indexOf(current);
  const from = index === -1 ? 0 : index;
  const size = TIER_KEYS.length;
  const next = ((from + step) % size + size) % size;
  return TIER_KEYS[next];
}
