import type { PlanResult } from "./core.ts";
export function graficoSvg(res: PlanResult): string {
  const items = [
    { name: "flour", g: res.flour_g }, { name: "water", g: res.water_g },
    ...res.toppings.map((t) => ({ name: t.name, g: t.total_g })),
  ];
  const max = Math.max(...items.map((i) => i.g), 1);
  const bw = 620 / items.length;
  let bars = "";
  items.forEach((it, i) => {
    const bh = Math.max(5, (it.g / max) * 230);
    const x = 70 + i * bw;
    bars += `<rect x="${x.toFixed(1)}" y="${(330 - bh).toFixed(1)}" width="${(bw * 0.64).toFixed(1)}" height="${bh.toFixed(1)}" rx="6" fill="${i < 2 ? "#fbbf24" : "#f87171"}"/>`;
    bars += `<text x="${(x + bw * 0.32).toFixed(1)}" y="354" fill="#c8d6e4" font-size="11" text-anchor="middle" transform="rotate(-24 ${(x + bw * 0.32).toFixed(1)} 354)">${it.name}</text>`;
    bars += `<text x="${(x + bw * 0.32).toFixed(1)}" y="${(318 - bh).toFixed(1)}" fill="#eef4fb" font-size="12" font-weight="bold" text-anchor="middle">${it.g}g</text>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 400" font-family="sans-serif"><rect width="760" height="400" fill="#0b1220"/><text x="32" y="44" fill="#eef4fb" font-size="24" font-weight="bold">ARA 1909 · dough + topping totals (g)</text>${bars}</svg>\n`;
}
