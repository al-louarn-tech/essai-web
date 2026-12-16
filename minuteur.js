const MINUTE_MS = 60_000;

export function etatReunion(ordreDuJour, passages, maintenant) {
  if (passages.length === 0) {
    return { statut: "attente", retardMs: 0 };
  }
  const terminee = passages.length > ordreDuJour.length;
  const index = terminee ? ordreDuJour.length : passages.length - 1;
  let retardAcquisMs = 0;
  for (let i = 0; i < index; i++) {
    const reelMs = passages[i + 1] - passages[i];
    retardAcquisMs += reelMs - ordreDuJour[i].minutes * MINUTE_MS;
  }
  if (terminee) {
    return { statut: "terminee", retardMs: retardAcquisMs };
  }
  const prevuMs = ordreDuJour[index].minutes * MINUTE_MS;
  const restantMs = prevuMs - (maintenant - passages[index]);
  const retardMs = retardAcquisMs + Math.max(0, -restantMs);
  return { statut: "en cours", index, restantMs, retardMs };
}

export function lireOrdreDuJour(texte) {
  const points = [];
  const erreurs = [];
  texte.split("\n").forEach((brute, position) => {
    const ligne = brute.trim();
    if (ligne === "") return;
    const numero = position + 1;
    // La durée est le dernier mot après un tiret ; elle peut commencer par un signe moins,
    // pour que « Point - -5 » soit lu comme une durée -5 (refusée) et non comme le titre « Point - ».
    const decoupe = ligne.match(/^(.*?)\s*-\s*(-?[^\s-]+)$/);
    if (decoupe === null) {
      erreurs.push({ ligne: numero, message: "Durée manquante (format attendu : Titre - minutes)" });
      return;
    }
    const titre = decoupe[1].trim();
    const texteDuree = decoupe[2];
    const minutes = Number(texteDuree);
    if (titre === "") {
      erreurs.push({ ligne: numero, message: "Titre manquant" });
    } else if (!/^\d+(\.\d+)?$/.test(texteDuree) || minutes <= 0) {
      erreurs.push({ ligne: numero, message: "Durée invalide (nombre de minutes supérieur à 0)" });
    } else {
      points.push({ titre, minutes });
    }
  });
  return { points, erreurs };
}

export function formaterDuree(ms) {
  const totalSecondes = Math.ceil(ms / 1000);
  const signe = totalSecondes < 0 ? "-" : "";
  const absolues = Math.abs(totalSecondes);
  const heures = Math.floor(absolues / 3600);
  const minutes = Math.floor((absolues % 3600) / 60);
  const secondes = absolues % 60;
  const deuxChiffres = (n) => String(n).padStart(2, "0");
  const minutesSecondes = `${deuxChiffres(minutes)}:${deuxChiffres(secondes)}`;
  return heures > 0 ? `${signe}${heures}:${minutesSecondes}` : `${signe}${minutesSecondes}`;
}

export function formaterRetard(retardMs) {
  // Arrondi à la seconde la plus proche : l'arrondi supérieur de formaterDuree sert au compte à rebours.
  const arrondiMs = Math.round(Math.abs(retardMs) / 1000) * 1000;
  if (arrondiMs === 0) {
    return { sens: "neutre", libelle: "Retard cumulé : 00:00" };
  }
  if (retardMs < 0) {
    return { sens: "avance", libelle: `Avance cumulée : ${formaterDuree(arrondiMs)}` };
  }
  return { sens: "retard", libelle: `Retard cumulé : ${formaterDuree(arrondiMs)}` };
}
