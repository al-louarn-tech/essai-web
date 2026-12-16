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
- code-review : `/home/user/essai-web/.claude/skills/code-review/SKILL.md`, chargée pour la revue de la PR n° 1 (point fixe origin/main), deux sous-agents en parallèle (Standards et Spec).
- consignes-de-revue : `/home/user/essai-web/.claude/skills/consignes-de-revue/SKILL.md`, avec le module `tests.md` collé dans le brief de l'axe Spec. Module accessibilité non disponible (pas encore écrit, ticket #372). Module tactile non chargé (interface pas pensée d'abord pour le téléphone).

## Coût (équivalent API et part de la limite hebdomadaire)

## Ce qui manque pour la maîtrise

- Savoir quel compte GitHub une session utilise, et comment le changer de façon fiable.
- La session ne peut pas lire la configuration GitHub Pages du dépôt (chemin d'API refusé par le proxy) : impossible de vérifier d'ici que la source est réglée sur « GitHub Actions ».
- consignes-de-revue renvoie à `.claude/skills/orchestrateur/SESSION-ENFANT.md` (échelle de gravité, base de preuve, revue à l'aveugle), absent de ce dépôt : la copie hors du socle n'est pas autonome.
- Le dépôt ne documente aucune norme de code : l'axe Standards de code-review n'a eu que la liste d'odeurs de Fowler.
- Pas de ticket pour l'essai : l'axe Spec a pris la demande et le plan validé comme spec.
- Node 22 n'a pas d'option pour lancer les tests dans un ordre aléatoire (question 6 du module tests non vérifiable sur ce point).

## Boucle autonome

- Un seul point d'arrêt demandé : plan court et seams à valider avant le premier test.
- Suivi de la PR : abonnement aux événements GitHub, plus un point de contrôle de secours programmé par la session de sa propre initiative (non demandé, mal signalé, d'où la question « Quel point de contrôle ? »). Supprimé à la fusion sans s'être déclenché.
- Après l'accord, déroulé seul : 11 cycles red/green sur les trois seams (16 tests au total), page, vérification dans Chromium avec horloge simulée, workflow Pages, commit et push.
- Deux tests (compensation par l'avance) sont passés dès leur écriture, sans phase rouge : signalé plutôt que masqué.
- La vérification dans le navigateur a trouvé un défaut que les tests ne voyaient pas (retard affiché 02:01 au lieu de 02:00), corrigé dans le câblage, hors seams testés.

## Revue et corrections

- Revue code-review et consignes-de-revue : aucune violation dure, 12 odeurs (jugements), 3 écarts de spec. Module tests : 7 mutants sur 7 détectés par la suite, rouge avant le code non prouvé (tests et code dans le même commit).
- Corrections demandées : le parseur acceptait « Point - -5 » comme 5 minutes, et « 0x10 » ou « 1e3 » comme durées ; l'arrondi du retard vivait dans app.js sans test.
- Corrigées en 5 cycles red/green, chaque test rouge committé avant le code (preuve de la question 2), 22 tests au total. Un rouge dû à une erreur d'import a été remplacé par un rouge sur l'assertion, comme le module tests l'exige.
- Non traitées (pas demandées) : les autres odeurs, le libellé « Terminer » sur le dernier point, la liste des fichiers publiés écrite en dur dans le workflow.

## Fusion et publication

- PR n° 1 fusionnée sur main le 16/12/2026 à 03:05 UTC (commit de fusion d280aa8, 13 commits).
- Workflow « Publication GitHub Pages » déclenché par la fusion : jobs tests et publication en succès, déploiement github-pages créé à 03:05:22 UTC. La source Pages était donc bien réglée sur « GitHub Actions ».
- La session ne peut pas ouvrir la page (hôte al-louarn-tech.github.io refusé par son réseau) : affichage confirmé par l'utilisateur.
