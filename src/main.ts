import { readFileSync, writeFileSync } from "node:fs";
import { buildPlan, demoRequest, type PlanRequest, type PlanResult } from "./core.ts";
import { graficoSvg } from "./grafico.ts";
import { serve } from "./servidor.ts";

function printPlan(res: PlanResult): void {
  console.log(res.pizzas + " pizzas x " + res.ball_weight_g + "g balls = " + res.total_dough_g +
    "g dough · " + res.hydration_pct + "% hydration · " + res.style);
  console.log("flour " + res.flour_g + "g · water " + res.water_g + "g · salt " + res.salt_g +
    "g · instant yeast " + res.yeast_g + "g (" + res.yeast_pct + "% for " + res.ferment_hours + "h at " + res.temp_c + " C)");
  console.log("diameter " + res.diameter_cm + " cm · topping area factor x" + res.area_factor +
    " · bake ~" + res.bake_min + " min at " + res.bake_temp_c + " C");
  for (const t of res.toppings)
    console.log(t.name.padEnd(16) + t.grams_per_pizza + "g/pizza · " + t.total_g + "g total");
  for (const s of res.schedule) console.log(s.clock + " " + s.step);
}
const cmd = process.argv[2] ?? "demo";
try {
  if (cmd === "--version" || cmd === "version") console.log("ara1909 1.0.0");
  else if (cmd === "demo") {
    console.log("ARA 1909 — Pizza Dough Lab (demo, 2026-12-18)");
    printPlan(buildPlan(demoRequest()));
  } else if (cmd === "plan") {
    const file = process.argv[3];
    if (!file) { console.error("usage: ara1909 plan exemplo/pizza.json"); process.exit(2); }
    printPlan(buildPlan(JSON.parse(readFileSync(file, "utf8")) as PlanRequest));
  } else if (cmd === "grafico") {
    const svg = graficoSvg(buildPlan(demoRequest()));
    if (process.argv[3]) { writeFileSync(process.argv[3], svg); console.log("grafico written to " + process.argv[3]); }
    else process.stdout.write(svg);
  } else if (cmd === "serve") serve();
  else { console.error("usage: ara1909 [demo|plan <file>|grafico [path]|serve|--version]"); process.exit(2); }
} catch (e) {
  console.error(e instanceof Error ? e.message : String(e));
  process.exit(1);
}
