import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { test } from "node:test";

const script = readFileSync(new URL("../public/theme-init.js", import.meta.url), "utf8");

function initialize({ stored, systemDark = false, blocked = false } = {}) {
  const dataset = {};
  let color;
  runInNewContext(script, {
    localStorage: { getItem(key) {
      assert.equal(key, "florial-theme");
      if (blocked) throw new Error("Storage blocked");
      return stored;
    } },
    window: { matchMedia: () => ({ matches: systemDark }) },
    document: {
      documentElement: { dataset },
      querySelector: () => ({ setAttribute(name, value) { color = value; } }),
    },
  });
  return { theme: dataset.theme, color };
}

test("initial theme follows the system without a valid saved choice", () => {
  assert.deepEqual(initialize({ systemDark: true }), { theme: "dark", color: "#211e1c" });
  assert.deepEqual(initialize({ stored: "invalid" }), { theme: "light", color: "#f6f1ed" });
});

test("saved light or dark choice takes precedence over system settings", () => {
  assert.equal(initialize({ stored: "light", systemDark: true }).theme, "light");
  assert.equal(initialize({ stored: "dark" }).theme, "dark");
});

test("blocked storage does not prevent initial theme selection", () => {
  assert.equal(initialize({ blocked: true, systemDark: true }).theme, "dark");
});
