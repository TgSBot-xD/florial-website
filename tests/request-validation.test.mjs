import assert from "node:assert/strict";
import { test } from "node:test";
import { formatPhoneInput, formatYearInput, normalizePhone, readRequest, validateRequest } from "../src/components/request-validation.ts";

const valid = { customerName: "Анна", phone: "+7 900 123-45-67", car: "Toyota Camry", year: "2018", colorCode: "", details: "", consent: true };

test("valid request and optional fields", () => {
  assert.deepEqual(validateRequest(valid, 2026), {});
  assert.deepEqual(validateRequest({ ...valid, year: "" }, 2026), {});
});
test("normalizes local and international numbers", () => {
  for (const phone of ["+7 (900) 123-45-67", "8 900 123-45-67", "79001234567", "9001234567"]) {
    assert.equal(normalizePhone(phone), "+79001234567");
  }
  assert.equal(normalizePhone("+358 40 1234567"), "+358401234567");
});
test("rejects malformed numbers", () => {
  for (const phone of ["", "abc", "+7 123", "+7900123456", "123", "9001234567abc", "+0123456789", "++79001234567"]) {
    assert.equal(normalizePhone(phone), null, phone);
  }
});
test("rejects blank required fields and absent consent", () => {
  const data = new FormData();
  data.set("customerName", "   ");
  const errors = validateRequest(readRequest(data), 2026);
  assert.deepEqual(Object.keys(errors), ["customerName", "phone", "car", "consent"]);
});
test("checks years and text lengths", () => {
  for (const year of ["1885", "2028", "20a6", "12345"]) assert.ok(validateRequest({ ...valid, year }, 2026).year);
  for (const year of ["1886", "2027"]) assert.equal(validateRequest({ ...valid, year }, 2026).year, undefined);
  const errors = validateRequest({ ...valid, customerName: "a".repeat(101), car: "a".repeat(121), colorCode: "a".repeat(51), details: "a".repeat(1001) }, 2026);
  assert.deepEqual(Object.keys(errors), ["customerName", "car", "colorCode", "details"]);
});

test("formats Russian phone progressively and accepts pasted numbers", () => {
  for (const [raw, expected] of [
    ["", "+7"], ["abc", "+7"], ["+79", "+7 9"], ["+7 9001", "+7 900 1"],
    ["+7 900 1234", "+7 900 123-4"], ["+7 900 123-456", "+7 900 123-45-6"],
    ["8 (900) 123-45-67", "+7 900 123-45-67"], ["9001234567", "+7 900 123-45-67"],
    ["+7900123456789", "+7 900 123-45-67"], ["+7 900 abc", "+7 900"],
  ]) assert.equal(formatPhoneInput(raw), expected);
  assert.ok(validateRequest({ ...valid, phone: "+7 900" }, 2026).phone);
  assert.ok(validateRequest({ ...valid, phone: "+358 40 1234567" }, 2026).phone);
});
test("year accepts digits only", () => {
  assert.equal(formatYearInput("ыфа"), "");
  assert.equal(formatYearInput("20а26"), "2026");
  assert.equal(formatYearInput("12345"), "1234");
});
