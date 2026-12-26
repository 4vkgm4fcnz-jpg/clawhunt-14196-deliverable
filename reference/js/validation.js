/**
 * 预订表单校验（纯函数，零 DOM 依赖）。
 * 规则与文案取自 assets/content/copy.json → reserve.errors。
 */

import { isTierKey } from "./pricing.js";

export const FORM_MESSAGES = Object.freeze({
  name: "请填写 2–20 个字的称呼",
  phone: "请填写 11 位有效手机号",
  tier: "请选择礼盒档位（一合、五谷或满仓）",
  qty: "数量需在 1–20 之间"
});

const PHONE_PATTERN = /^1[3-9]\d{9}$/;
const NAME_MIN = 2;
const NAME_MAX = 20;
const QTY_MIN = 1;
const QTY_MAX = 20;

export function normalizeName(raw) {
  return String(raw ?? "").trim();
}

/** 手机号去除空格与连字符后再判断。 */
export function normalizePhone(raw) {
  return String(raw ?? "").replace(/[\s-]/g, "");
}

export function validateName(raw) {
  const value = normalizeName(raw);
  if (value.length < NAME_MIN || value.length > NAME_MAX) {
    return FORM_MESSAGES.name;
  }
  return null;
}

export function validatePhone(raw) {
  const value = normalizePhone(raw);
  if (!PHONE_PATTERN.test(value)) {
    return FORM_MESSAGES.phone;
  }
  return null;
}

export function validateTier(raw) {
  return isTierKey(String(raw ?? "").trim()) ? null : FORM_MESSAGES.tier;
}

export function validateQty(raw) {
  const text = String(raw ?? "").trim();
  if (!/^\d+$/.test(text)) {
    return FORM_MESSAGES.qty;
  }
  const value = Number(text);
  if (value < QTY_MIN || value > QTY_MAX) {
    return FORM_MESSAGES.qty;
  }
  return null;
}

/**
 * 校验整张预订表单。
 * 返回 { valid, errors }；errors 只包含未通过的字段（键为 name / phone / tier / qty）。
 */
export function validateReserveForm(input) {
  const errors = {};
  const nameError = validateName(input?.name);
  const phoneError = validatePhone(input?.phone);
  const tierError = validateTier(input?.tier);
  const qtyError = validateQty(input?.qty);
  if (nameError) {
    errors.name = nameError;
  }
  if (phoneError) {
    errors.phone = phoneError;
  }
  if (tierError) {
    errors.tier = tierError;
  }
  if (qtyError) {
    errors.qty = qtyError;
  }
  return { valid: Object.keys(errors).length === 0, errors };
}
