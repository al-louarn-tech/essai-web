# essai-web
Essai d'une journée : une page menée de A à Z par Claude Code sur le web (ticket socle #511)

## Minuteur de réunion

Page unique et statique : on saisit l'ordre du jour (un point par ligne, `Titre - minutes`), puis la page affiche le temps restant sur le point en cours et le retard cumulé. Un point terminé en avance compense le retard pris avant.

- `minuteur.js` : la logique, sans DOM (`lireOrdreDuJour`, `etatReunion`, `formaterDuree`).
- `app.js`, `index.html`, `style.css` : l'affichage.
- Tests : `npm test` (Node 22, sans dépendance).
- Essai en local : `python3 -m http.server`, puis ouvrir http://localhost:8000.
- Publication : le workflow `.github/workflows/pages.yml` lance les tests puis publie la page à chaque push sur `main`. Il faut que Pages soit réglé sur la source « GitHub Actions » dans les réglages du dépôt.
