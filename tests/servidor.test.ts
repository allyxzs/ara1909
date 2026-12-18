import { test } from "node:test";
import assert from "node:assert/strict";
import { makeServer, PORT } from "../src/servidor.ts";

test("health, demo and plan endpoints", async () => {
  const srv = makeServer();
  await new Promise<void>((r) => srv.listen(0, "127.0.0.1", r));
  const base = "http://127.0.0.1:" + (srv.address() as any).port;
  try {
    assert.equal(PORT, 19090);
    const health = await (await fetch(base + "/api/health")).json();
    assert.deepEqual(health, { ok: true, agente: "ara1909", porta: 19090 });
    const demo = await (await fetch(base + "/api/demo")).json();
    assert.equal(demo.pizzas, 4);
    const post = await fetch(base + "/api/plan", { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pizzas: 2, ball_weight_g: 250, hydration_pct: 60, salt_pct: 2.5, ferment_hours: 8, temp_c: 24, diameter_cm: 30, toppings: [] }) });
    assert.equal(post.status, 200);
    assert.ok((await post.json()).yeast_pct > 0);
    const bad = await fetch(base + "/api/plan", { method: "POST", body: "{}" });
    assert.equal(bad.status, 400);
    const home = await (await fetch(base + "/")).text();
    assert.ok(home.includes("ARA 1909") && home.includes("data-lang"));
  } finally { srv.close(); }
});
