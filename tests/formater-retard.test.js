import { test } from "node:test";
import assert from "node:assert/strict";
import { formaterRetard } from "../minuteur.js";

test("2 minutes et 300 ms de retard s'affichent 02:00, arrondies à la seconde la plus proche", () => {
  assert.deepEqual(formaterRetard(120_300), { sens: "retard", libelle: "Retard cumulé : 02:00" });
});

test("un retard négatif s'affiche comme une avance cumulée, sans signe", () => {
  assert.deepEqual(formaterRetard(-120_000), { sens: "avance", libelle: "Avance cumulée : 02:00" });
});
