---
name: consignes-de-revue
description: Consignes de revue communes à tous les projets, à charger pour la revue de code d'un diff, avec les modules que le diff touche (tests, accessibilité, tactile).
---

# Consignes de revue

Un socle court et des modules. Ces consignes s'ajoutent à la skill `code-review` (axe Standards : `CODING_STANDARDS.md` et les mauvaises odeurs de Fowler ; axe Spec : conformité au ticket), sans la modifier ni rien remplacer.

Les chemins de cette skill (`docs/...`, `.claude/skills/orchestrateur/...`) sont ceux du repo du socle (alanthorigny.com) : une copie hors du socle les lit dans ce repo.

## Les modules

| Module | Fichier | État |
| --- | --- | --- |
| Tests | [tests.md](tests.md) | écrit |
| Accessibilité | aucun | module à venir, ticket #372, pas encore écrit |
| Tactile, optionnel : seulement pour une interface pensée d'abord pour le téléphone | aucun | module à venir, ticket #372, pas encore écrit |

## Charger les modules

- Le brief de revue nomme les modules à charger.
- Sans brief, la revue choisit d'après le diff :
  - tests, si le diff ajoute ou modifie des fichiers de test ou une règle de test ;
  - accessibilité, si une interface change ;
  - tactile, si le brief le dit, ou si le ticket ou le diff montre une interface pensée d'abord pour le téléphone ; jamais autrement.
- Aucun module par défaut.
- Un module non écrit ne se charge pas : la revue écrit « module X non disponible » dans son commentaire.
- La skill `code-review` ne passe à ses sous-agents que le contenu du brief qu'elle écrit (étape 4 de `.claude/skills/code-review/SKILL.md`) : ils ne voient pas cette skill. La revue colle donc le module en entier dans le brief du sous-agent de l'axe Spec.

## Règles communes aux modules

- Gravité (haute, moyenne, basse) et base de preuve (vérifié, à confirmer, humain requis) : section La revue de `.claude/skills/orchestrateur/SESSION-ENFANT.md`.
- Un chiffre ou un seuil garde la source ou la mention (« non vérifié », « non sourcé ») qu'il a dans la fiche de recherche du module, jamais plus affirmé.

Revue à l'aveugle : section La revue de `.claude/skills/orchestrateur/SESSION-ENFANT.md`.
