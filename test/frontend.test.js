import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { modulos, totalHoras, filtrarModulos } from "../src/modulos.js";

const html = readFileSync(new URL("../src/index.html", import.meta.url), "utf8");

test("a página apresenta o título esperado", () => {
  assert.match(html, /<title>Minha Jornada Full Stack \| ITEAM<\/title>/);
});

test("a grade contém 11 módulos", () => {
  assert.equal(modulos.length, 11);
  assert.equal(new Set(modulos.map(modulo => modulo.id)).size, 11);
});

test("a carga horária total é 372 horas", () => {
  assert.equal(totalHoras(), 372);
});

test("o filtro localiza módulos por nome", () => {
  assert.deepEqual(filtrarModulos("react").map(modulo => modulo.id), [4, 6]);
  assert.deepEqual(filtrarModulos("  LÓGICA ").map(modulo => modulo.id), [1]);
  assert.equal(filtrarModulos("inexistente").length, 0);
  assert.equal(filtrarModulos("").length, 11);
});
