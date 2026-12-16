import { etatReunion, formaterDuree, lireOrdreDuJour } from "./minuteur.js";

const $ = (id) => document.getElementById(id);
let ordreDuJour = [];
let passages = [];
let minuterie = null;

$("demarrer").addEventListener("click", () => {
  const { points, erreurs } = lireOrdreDuJour($("ordre-du-jour").value);
  $("erreurs").replaceChildren(
    ...erreurs.map((e) => Object.assign(document.createElement("li"), { textContent: `Ligne ${e.ligne} : ${e.message}` })),
  );
  if (erreurs.length > 0 || points.length === 0) {
    if (points.length === 0 && erreurs.length === 0) {
      $("erreurs").replaceChildren(Object.assign(document.createElement("li"), { textContent: "Saisissez au moins un point." }));
    }
    return;
  }
  ordreDuJour = points;
  passages = [Date.now()];
  $("liste-points").replaceChildren(
    ...points.map((p) => Object.assign(document.createElement("li"), { textContent: `${p.titre} (${p.minutes} min)` })),
  );
  $("saisie").hidden = true;
  $("reunion").hidden = false;
  minuterie = setInterval(afficher, 250);
  afficher();
});

$("suivant").addEventListener("click", () => {
  passages.push(Date.now());
  afficher();
});

$("reinitialiser").addEventListener("click", () => {
  clearInterval(minuterie);
  passages = [];
  $("reunion").hidden = true;
  $("saisie").hidden = false;
});

function afficher() {
  const etat = etatReunion(ordreDuJour, passages, Date.now());
  const termine = etat.statut === "terminee";

  $("titre-point").textContent = termine ? "Réunion terminée" : ordreDuJour[etat.index].titre;
  $("restant").textContent = termine ? "00:00" : formaterDuree(etat.restantMs);
  $("restant").classList.toggle("depasse", !termine && etat.restantMs < 0);

  // Le retard est arrondi à la seconde la plus proche : l'arrondi supérieur de formaterDuree sert au compte à rebours.
  const enAvance = etat.retardMs <= -500;
  $("retard").textContent = `${enAvance ? "Avance" : "Retard"} cumulé${enAvance ? "e" : ""} : ${formaterDuree(Math.round(Math.abs(etat.retardMs) / 1000) * 1000)}`;
  $("retard").classList.toggle("en-retard", etat.retardMs >= 500);
  $("retard").classList.toggle("en-avance", enAvance);

  [...$("liste-points").children].forEach((li, i) => {
    li.classList.toggle("fait", termine || i < etat.index);
    li.classList.toggle("en-cours", !termine && i === etat.index);
    if (!termine && i === etat.index) li.setAttribute("aria-current", "step");
    else li.removeAttribute("aria-current");
  });

  $("suivant").hidden = termine;
  if (!termine) $("suivant").textContent = etat.index === ordreDuJour.length - 1 ? "Terminer" : "Point suivant";
  if (termine) clearInterval(minuterie);
}
