# Journal de l'essai

## Gestes (interface web, GitHub web, téléphone, terminal, SSH)

- Connexion du compte GitHub depuis Claude mobile, sans effet immédiat sur la session.
- Plusieurs allers-retours avant que la session utilise le bon compte (aThorigny-GreenConseil).

## Délai

- Six essais d'envoi sur main refusés (erreur 403), dont trois après un « c'est réglé », avant que les droits d'écriture apparaissent au quatrième.
- Le changement de droits a été pris en compte en cours de session, sans la recharger ni en ouvrir une nouvelle.

## Téléphone

- La connexion GitHub faite depuis Claude mobile ne mettait pas le compte voulu (aThorigny-GreenConseil) pour la session.

## Secrets

## Compteur d'usage avant et après

## Skills chargées

- La première liste des skills a été faite à partir du catalogue fourni par la session, sans ouvrir aucun SKILL.md.
- tdd : `/home/user/essai-web/.claude/skills/tdd/SKILL.md`, chargée pour la logique du minuteur, avec `tests.md` et `mocking.md` lus à côté.
- pr : `/home/user/essai-web/.claude/skills/pr/SKILL.md`, chargée pour rédiger la pull request.
- code-review et consignes-de-revue : présentes dans le dépôt, pas encore chargées.

## Coût (équivalent API et part de la limite hebdomadaire)

## Ce qui manque pour la maîtrise

- Savoir quel compte GitHub une session utilise, et comment le changer de façon fiable.
- La session ne peut pas lire la configuration GitHub Pages du dépôt (chemin d'API refusé par le proxy) : impossible de vérifier d'ici que la source est réglée sur « GitHub Actions ».

## Boucle autonome

- Un seul point d'arrêt demandé : plan court et seams à valider avant le premier test.
- Après l'accord, déroulé seul : 11 cycles red/green sur les trois seams (16 tests au total), page, vérification dans Chromium avec horloge simulée, workflow Pages, commit et push.
- Deux tests (compensation par l'avance) sont passés dès leur écriture, sans phase rouge : signalé plutôt que masqué.
- La vérification dans le navigateur a trouvé un défaut que les tests ne voyaient pas (retard affiché 02:01 au lieu de 02:00), corrigé dans le câblage, hors seams testés.
