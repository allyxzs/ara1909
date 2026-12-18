import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { pageHTML } from "../src/pagina.ts";

test("three languages with identical keys", () => {
  const m = pageHTML.match(/const I18N=(\{.*?\});\nlet lang/s);
  assert.ok(m, "I18N dict present");
  const d = JSON.parse(m[1]);
  assert.deepEqual(Object.keys(d).sort(), ["en", "es", "pt"]);
  const en = Object.keys(d.en).sort();
  assert.deepEqual(Object.keys(d.pt).sort(), en);
  assert.deepEqual(Object.keys(d.es).sort(), en);
  assert.ok(en.length >= 15);
});
test("selector, localStorage and english default", () => {
  for (const l of ["en", "pt", "es"]) assert.ok(pageHTML.includes(`data-lang="${l}"`));
  assert.ok(pageHTML.includes("localStorage.getItem(\"ara1909-lang\")"));
  assert.ok(pageHTML.includes('||"en"'));
});
test("three READMEs exist and link each other", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const txt = readFileSync(new URL("../" + f, import.meta.url), "utf8");
    for (const g of ["README.md", "README.pt-BR.md", "README.es.md"]) assert.ok(txt.includes(g), f + " links " + g);
    assert.ok(txt.includes("assets/demo.gif"));
  }
});
