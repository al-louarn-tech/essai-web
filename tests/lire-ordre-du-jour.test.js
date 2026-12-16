import { test } from "node:test";
import assert from "node:assert/strict";
import { lireOrdreDuJour } from "../minuteur.js";

test("une ligne « Titre - minutes » donne un point", () => {
  const resultat = lireOrdreDuJour("Tour de table - 5");
  assert.deepEqual(resultat.points, [{ titre: "Tour de table", minutes: 5 }]);
  assert.deepEqual(resultat.erreurs, []);
});

test("plusieurs lignes donnent plusieurs points, les lignes vides sont ignorées", () => {
  const resultat = lireOrdreDuJour("Tour de table - 5\n\n  \nPoint sur le projet - abc - 10\n");
  assert.deepEqual(resultat.points, [
    { titre: "Tour de table", minutes: 5 },
    { titre: "Point sur le projet - abc", minutes: 10 },
  ]);
  assert.deepEqual(resultat.erreurs, []);
});

test("une durée absente, nulle ou invalide est signalée avec son numéro de ligne", () => {
  const resultat = lireOrdreDuJour("Sans durée\nBudget - 10\nPause - 0\nQuestions - beaucoup\nVide -");
  assert.deepEqual(resultat.points, [{ titre: "Budget", minutes: 10 }]);
  assert.deepEqual(
    resultat.erreurs.map((e) => e.ligne),
    [1, 3, 4, 5],
  );
});

test("un point sans titre est signalé", () => {
  const resultat = lireOrdreDuJour("- 5");
  assert.deepEqual(resultat.points, []);
  assert.deepEqual(resultat.erreurs.map((e) => e.ligne), [1]);
});

test("une durée négative est signalée au lieu d'être lue comme positive", () => {
  const resultat = lireOrdreDuJour("Point - -5");
  assert.deepEqual(resultat.points, []);
  assert.deepEqual(resultat.erreurs.map((e) => e.ligne), [1]);
});

test("une durée en notation hexadécimale ou exponentielle est signalée", () => {
  const resultat = lireOrdreDuJour("Budget - 0x10\nQuestions - 1e3");
  assert.deepEqual(resultat.points, []);
  assert.deepEqual(resultat.erreurs.map((e) => e.ligne), [1, 2]);
});

test("une durée décimale reste acceptée", () => {
  const resultat = lireOrdreDuJour("Pause - 1.5");
  assert.deepEqual(resultat.points, [{ titre: "Pause", minutes: 1.5 }]);
});
