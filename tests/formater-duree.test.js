import { test } from "node:test";
import assert from "node:assert/strict";
import { formaterDuree } from "../minuteur.js";

test("4 minutes 30 s'affichent 04:30", () => {
  assert.equal(formaterDuree(270_000), "04:30");
});

test("un reste de 4 min 59,4 s s'affiche 05:00 (arrondi à la seconde supérieure)", () => {
  assert.equal(formaterDuree(299_400), "05:00");
});

test("un dépassement de 1 min 15 s s'affiche -01:15", () => {
  assert.equal(formaterDuree(-75_000), "-01:15");
});

test("un dépassement de moins d'une seconde s'affiche 00:00, sans signe", () => {
  assert.equal(formaterDuree(-400), "00:00");
});

test("une heure et deux minutes s'affichent 1:02:00", () => {
  assert.equal(formaterDuree(62 * 60_000), "1:02:00");
});
