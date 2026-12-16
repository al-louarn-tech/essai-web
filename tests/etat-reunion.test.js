import { test } from "node:test";
import assert from "node:assert/strict";
import { etatReunion } from "../minuteur.js";

const MIN = 60_000;
const ordreDuJour = [
  { titre: "Tour de table", minutes: 5 },
  { titre: "Budget", minutes: 10 },
  { titre: "Questions", minutes: 5 },
];

test("avant le démarrage, la réunion est en attente sans retard", () => {
  const etat = etatReunion(ordreDuJour, [], 0);
  assert.equal(etat.statut, "attente");
  assert.equal(etat.retardMs, 0);
});

test("2 minutes après le démarrage, il reste 3 minutes sur le premier point de 5 minutes", () => {
  const etat = etatReunion(ordreDuJour, [0], 2 * MIN);
  assert.equal(etat.statut, "en cours");
  assert.equal(etat.index, 0);
  assert.equal(etat.restantMs, 3 * MIN);
  assert.equal(etat.retardMs, 0);
});

test("un point qui déborde de 2 minutes affiche -2 minutes et 2 minutes de retard", () => {
  const etat = etatReunion(ordreDuJour, [0], 7 * MIN);
  assert.equal(etat.restantMs, -2 * MIN);
  assert.equal(etat.retardMs, 2 * MIN);
});

test("le retard d'un point terminé reste acquis sur le point suivant", () => {
  // Tour de table fini à 8 min au lieu de 5, Budget commencé depuis 1 min.
  const etat = etatReunion(ordreDuJour, [0, 8 * MIN], 9 * MIN);
  assert.equal(etat.index, 1);
  assert.equal(etat.restantMs, 9 * MIN);
  assert.equal(etat.retardMs, 3 * MIN);
});

test("un point écourté compense le retard pris avant", () => {
  // Tour de table fini à 8 min (+3), Budget fini à 15 min soit 7 min au lieu de 10 (-3).
  const etat = etatReunion(ordreDuJour, [0, 8 * MIN, 15 * MIN], 16 * MIN);
  assert.equal(etat.index, 2);
  assert.equal(etat.retardMs, 0);
});

test("un point écourté sans retard antérieur donne de l'avance (retard négatif)", () => {
  // Tour de table fini à 3 min au lieu de 5.
  const etat = etatReunion(ordreDuJour, [0, 3 * MIN], 4 * MIN);
  assert.equal(etat.retardMs, -2 * MIN);
});

test("après le dernier point, la réunion est terminée avec son retard final", () => {
  // 5 + 10 + 5 = 20 min prévues, fin réelle à 23 min.
  const etat = etatReunion(ordreDuJour, [0, 5 * MIN, 16 * MIN, 23 * MIN], 30 * MIN);
  assert.equal(etat.statut, "terminee");
  assert.equal(etat.retardMs, 3 * MIN);
});
