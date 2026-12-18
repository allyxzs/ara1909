import { test } from "node:test";
import assert from "node:assert/strict";
import { buildPlan, demoRequest, yeastPct } from "../src/core.ts";
import { graficoSvg } from "../src/grafico.ts";

test("demo dough math adds up", () => {
  const r = buildPlan(demoRequest());
  const sum = r.flour_g + r.water_g + r.salt_g + r.yeast_g;
  assert.ok(Math.abs(sum - r.total_dough_g) < 0.6, sum + " vs " + r.total_dough_g);
  assert.ok(Math.abs(r.water_g / r.flour_g - 0.65) < 0.01);
  assert.equal(r.pizzas, 4);
});
test("yeast drops with longer/colder ferment", () => {
  assert.ok(yeastPct(48, 20) < yeastPct(24, 20));
  assert.ok(yeastPct(24, 10) > yeastPct(24, 20));
  assert.ok(yeastPct(8, 24) > yeastPct(24, 20));
});
test("toppings scale by area", () => {
  const r = buildPlan(demoRequest()); // 32 cm vs 30 cm reference
  assert.equal(r.area_factor, 1.14);
  const mozz = r.toppings.find((t) => t.name === "mozzarella")!;
  assert.equal(mozz.grams_per_pizza, 114);
  assert.equal(mozz.total_g, 456);
  const small = buildPlan({ ...demoRequest(), diameter_cm: 30 });
  assert.equal(small.area_factor, 1);
});
test("schedule wraps and style by hydration", () => {
  const r = buildPlan(demoRequest());
  assert.equal(r.schedule.length, 4);
  assert.equal(r.schedule[3].clock, "18:00"); // start 18:00 + 24h
  assert.ok(buildPlan({ ...demoRequest(), hydration_pct: 60 }).style.includes("Neapolitan"));
  assert.ok(buildPlan({ ...demoRequest(), hydration_pct: 80 }).style.includes("high-hydration"));
});
test("validation rejects bad input", () => {
  assert.throws(() => buildPlan({ ...demoRequest(), pizzas: 0 }));
  assert.throws(() => buildPlan({ ...demoRequest(), hydration_pct: 120 }));
  assert.throws(() => buildPlan({ ...demoRequest(), start_at: "9pm" }));
});
test("grafico deterministic with toppings", () => {
  const a = graficoSvg(buildPlan(demoRequest()));
  assert.equal(a, graficoSvg(buildPlan(demoRequest())));
  assert.ok(a.includes("<svg") && a.includes("mozzarella"));
});
