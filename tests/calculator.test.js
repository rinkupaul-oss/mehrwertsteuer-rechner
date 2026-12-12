import test from "node:test";
import assert from "node:assert/strict";
import { calculateVat } from "../src/calculator.js";

test("adds 19 percent VAT to a net amount", () => {
  assert.deepEqual(calculateVat({ amount: 100, rate: 19 }), {
    net: 100, vat: 19, gross: 119, rate: 19, direction: "net-to-gross"
  });
});

test("removes 7 percent VAT from a gross amount", () => {
  const result = calculateVat({ amount: 107, rate: 7, direction: "gross-to-net" });
  assert.equal(result.net, 100);
  assert.equal(result.vat, 7);
  assert.equal(result.gross, 107);
});

test("supports custom rates", () => {
  const result = calculateVat({ amount: 100, rate: 10 });
  assert.equal(result.gross, 110);
  assert.equal(result.vat, 10);
});

test("rejects zero or negative amounts", () => {
  assert.throws(() => calculateVat({ amount: 0, rate: 19 }), /größer als 0/);
  assert.throws(() => calculateVat({ amount: -5, rate: 19 }));
});

test("rejects invalid VAT rates", () => {
  assert.throws(() => calculateVat({ amount: 100, rate: 101 }), /Steuersatz/);
});

test("can return unrounded values", () => {
  const result = calculateVat({ amount: 10, rate: 19, round: false });
  assert.ok(Math.abs(result.gross - 11.9) < 1e-10);
});
