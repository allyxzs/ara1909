export interface Topping { name: string; grams_per_pizza: number; }
export interface PlanRequest {
  pizzas: number; ball_weight_g: number; hydration_pct: number; salt_pct: number;
  ferment_hours: number; temp_c: number; diameter_cm: number; start_at?: string;
  toppings: Topping[];
}
export function demoRequest(): PlanRequest {
  return { pizzas: 4, ball_weight_g: 280, hydration_pct: 65, salt_pct: 2.5,
    ferment_hours: 24, temp_c: 20, diameter_cm: 32, start_at: "18:00",
    toppings: [
      { name: "tomato sauce", grams_per_pizza: 80 },
      { name: "mozzarella", grams_per_pizza: 100 },
      { name: "basil", grams_per_pizza: 5 },
      { name: "olive oil", grams_per_pizza: 8 },
    ] };
}
const r1 = (v: number) => Math.round(v * 10) / 10;
// Instant dry yeast % for a room-temperature ferment: longer/colder needs less.
export function yeastPct(fermentHours: number, tempC: number): number {
  const base = 2.2 / fermentHours;
  const tempFactor = Math.pow(2, (20 - tempC) / 10);
  return Math.round(Math.min(2, Math.max(0.02, base * tempFactor)) * 1000) / 1000;
}
function parseClock(s: string): number {
  const m = s.match(/^(\d{1,2}):(\d{2})$/);
  if (!m) throw new Error("bad clock " + s + " (use HH:MM)");
  const h = +m[1], min = +m[2];
  if (h > 23 || min > 59) throw new Error("bad clock " + s);
  return h * 60 + min;
}
const fmtClock = (min: number) => {
  const m = ((Math.round(min) % 1440) + 1440) % 1440;
  return String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0");
};
export function buildPlan(req: PlanRequest) {
  if (!(req.pizzas >= 1 && req.pizzas <= 100)) throw new Error("pizzas must be 1..100");
  if (!(req.ball_weight_g >= 100 && req.ball_weight_g <= 1000)) throw new Error("ball_weight_g must be 100..1000");
  if (!(req.hydration_pct >= 45 && req.hydration_pct <= 90)) throw new Error("hydration_pct must be 45..90");
  if (!(req.salt_pct > 0 && req.salt_pct <= 5)) throw new Error("salt_pct must be 0..5");
  if (!(req.ferment_hours >= 1 && req.ferment_hours <= 120)) throw new Error("ferment_hours must be 1..120");
  if (!(req.temp_c >= 0 && req.temp_c <= 40)) throw new Error("temp_c must be 0..40");
  if (!(req.diameter_cm >= 15 && req.diameter_cm <= 60)) throw new Error("diameter_cm must be 15..60");
  if (!Array.isArray(req.toppings)) throw new Error("toppings must be a list");
  const yeast_pct = yeastPct(req.ferment_hours, req.temp_c);
  const total_dough_g = req.pizzas * req.ball_weight_g;
  const flour_g = total_dough_g / (1 + req.hydration_pct / 100 + req.salt_pct / 100 + yeast_pct / 100);
  const style = req.hydration_pct < 58 ? "firm, cracker-leaning crust"
    : req.hydration_pct < 63 ? "classic Neapolitan range"
    : req.hydration_pct < 70 ? "soft, airy cornicione range"
    : "high-hydration, pan/roman style";
  // toppings scale by pizza area relative to a 30 cm reference
  const area_factor = Math.round(Math.pow(req.diameter_cm / 30, 2) * 100) / 100;
  const toppings = req.toppings.map((t) => {
    if (!(t.grams_per_pizza >= 0)) throw new Error("topping grams must be >= 0: " + t.name);
    const per = r1(t.grams_per_pizza * area_factor);
    return { name: String(t.name), grams_per_pizza: per, total_g: r1(per * req.pizzas) };
  });
  const bake_min = req.diameter_cm >= 35 ? 9 : req.hydration_pct >= 70 ? 8 : 7;
  const bake_temp_c = req.hydration_pct >= 70 ? 275 : 300;
  const startMin = parseClock(req.start_at ?? "18:00");
  const totalMin = req.ferment_hours * 60;
  const schedule = [
    { clock: fmtClock(startMin), step: "mix and knead" },
    { clock: fmtClock(startMin + 30), step: "bulk ferment" },
    { clock: fmtClock(startMin + totalMin - 120), step: "ball and proof" },
    { clock: fmtClock(startMin + totalMin), step: "stretch, top and bake" },
  ];
  return { pizzas: req.pizzas, ball_weight_g: req.ball_weight_g, total_dough_g,
    flour_g: r1(flour_g), water_g: r1(flour_g * req.hydration_pct / 100),
    salt_g: r1(flour_g * req.salt_pct / 100), yeast_g: r1(flour_g * yeast_pct / 100),
    yeast_pct, hydration_pct: req.hydration_pct, style,
    ferment_hours: req.ferment_hours, temp_c: req.temp_c, diameter_cm: req.diameter_cm,
    area_factor, toppings, bake_min, bake_temp_c, schedule };
}
export type PlanResult = ReturnType<typeof buildPlan>;
