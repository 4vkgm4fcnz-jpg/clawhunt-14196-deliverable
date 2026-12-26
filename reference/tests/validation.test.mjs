import test from "node:test";
import assert from "node:assert/strict";
import {
  FORM_MESSAGES,
  normalizeName,
  normalizePhone,
  validateName,
  validatePhone,
  validateTier,
  validateQty,
  validateReserveForm
} from "../js/validation.js";

const VALID = { name: "陈小麦", phone: "13000000000", tier: "wugu", qty: "1" };

test("合法表单通过校验，errors 为空对象", () => {
  const result = validateReserveForm(VALID);
  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
});

test("姓名需为 2–20 个字（去首尾空格后计）", () => {
  assert.equal(validateName("陈小麦"), null);
  assert.equal(validateName("  陈小麦  "), null);
  assert.equal(validateName("陈"), FORM_MESSAGES.name);
  assert.equal(validateName("  "), FORM_MESSAGES.name);
  assert.equal(validateName(""), FORM_MESSAGES.name);
  assert.equal(validateName("一二三四五六七八九十一二三四五六七八九十"), null);
  assert.equal(validateName("一二三四五六七八九十一二三四五六七八九十一"), FORM_MESSAGES.name);
  assert.equal(normalizeName("  陈小麦  "), "陈小麦");
});

test("手机号需为 1 开头的 11 位数字", () => {
  assert.equal(validatePhone("13000000000"), null);
  assert.equal(validatePhone("130 0000 0000"), null);
  assert.equal(validatePhone("130-0000-0000"), null);
  assert.equal(validatePhone("1300000000"), FORM_MESSAGES.phone);
  assert.equal(validatePhone("130000000001"), FORM_MESSAGES.phone);
  assert.equal(validatePhone("23000000000"), FORM_MESSAGES.phone);
  assert.equal(validatePhone("12000000000"), FORM_MESSAGES.phone);
  assert.equal(validatePhone("1300000000a"), FORM_MESSAGES.phone);
  assert.equal(validatePhone(""), FORM_MESSAGES.phone);
  assert.equal(normalizePhone(" 130-0000 0000 "), "13000000000");
});

test("档位只接受 yihe / wugu / mancang", () => {
  assert.equal(validateTier("yihe"), null);
  assert.equal(validateTier("wugu"), null);
  assert.equal(validateTier("mancang"), null);
  assert.equal(validateTier(""), FORM_MESSAGES.tier);
  assert.equal(validateTier("unknown"), FORM_MESSAGES.tier);
});

test("数量需为 1–20 的整数", () => {
  assert.equal(validateQty("1"), null);
  assert.equal(validateQty("20"), null);
  assert.equal(validateQty("07"), null);
  assert.equal(validateQty("0"), FORM_MESSAGES.qty);
  assert.equal(validateQty("21"), FORM_MESSAGES.qty);
  assert.equal(validateQty("1.5"), FORM_MESSAGES.qty);
  assert.equal(validateQty("-1"), FORM_MESSAGES.qty);
  assert.equal(validateQty("abc"), FORM_MESSAGES.qty);
  assert.equal(validateQty(""), FORM_MESSAGES.qty);
});

test("多个字段同时出错时逐字段返回文案", () => {
  const result = validateReserveForm({ name: "", phone: "12345", tier: "", qty: "0" });
  assert.equal(result.valid, false);
  assert.deepEqual(Object.keys(result.errors).sort(), ["name", "phone", "qty", "tier"]);
  assert.equal(result.errors.name, FORM_MESSAGES.name);
  assert.equal(result.errors.phone, FORM_MESSAGES.phone);
  assert.equal(result.errors.tier, FORM_MESSAGES.tier);
  assert.equal(result.errors.qty, FORM_MESSAGES.qty);
});

test("错误文案与文案表逐字一致（供页面直接展示）", () => {
  assert.deepEqual(FORM_MESSAGES, {
    name: "请填写 2–20 个字的称呼",
    phone: "请填写 11 位有效手机号",
    tier: "请选择礼盒档位（一合、五谷或满仓）",
    qty: "数量需在 1–20 之间"
  });
});
