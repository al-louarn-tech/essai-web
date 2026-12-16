# Module des tests

À appliquer à chaque test ajouté ou modifié par le diff. Sources, citations et réserves : fiche de recherche `docs/recherches/2026-12-verification-des-tests.md` dans le repo du socle (alanthorigny.com), ticket #351. Chaque réponse porte une preuve (sortie de commande ou ligne citée), jamais un récit. Gravité (haute, moyenne, basse) et base de preuve (vérifié, à confirmer, humain requis) : section La revue de `.claude/skills/orchestrateur/SESSION-ENFANT.md`.

## Les dix questions

1. **Le test échoue-t-il si on retire la correction ?**
   - Vérification : dans un worktree temporaire (jamais `git stash`, la pile est partagée entre worktrees), restaurer depuis la base les seuls fichiers source du diff, sans les tests (par exemple `git checkout <base> -- <fichiers source>`). Pour un nouveau comportement sans état antérieur, remplacer le code par une valeur fixe. Lancer ce seul test.
   - Preuve : la sortie rouge, puis la sortie verte après rétablissement du code. Le rouge porte sur la raison attendue (message d'assertion sur le comportement visé), pas sur une erreur d'import, de configuration ou de syntaxe.
   - Gravité : haute si le test reste vert sans la correction.
2. **Le test est-il passé par le rouge avant le code ?**
   - Vérification : un commit du test antérieur à celui du code, ou une sortie rouge jointe à la PR. Sans l'une des deux, appliquer la question 1.
   - Gravité : basse.
3. **Y a-t-il une assertion qui peut échouer ?**
   - Vérification : chercher aucune assertion, assertion toujours vraie, résultat comparé à lui-même, valeur attendue recopiée du code, assertion dans un bloc jamais atteint, exception avalée. Un test qui ne fait qu'exécuter le code est une simple couverture. Les repères « résultat comparé à lui-même », « assertion dans un bloc jamais atteint » et « exception avalée » sont des ajouts de la fiche, non sourcés.
   - Preuve : la ligne citée.
   - Gravité : haute.
4. **Teste-t-il la logique ou une constante ?**
   - Vérification : un texte, un nombre ou une structure fixes répétés tels quels dans le test et dans le code ne prouvent rien (Percival ch. 4). Chercher un comportement : entrée, sortie, effet observable.
   - Preuve : la ligne citée.
   - Gravité : moyenne.
5. **Qu'est-ce qui est remplacé par un double ?**
   - Vérification : lister chaque double. Si on casse le code sous test (celui que le double n'a pas remplacé), le test échoue-t-il ? Un test qui ne vérifie que les appels faits à un double qu'il a lui-même configuré teste son montage : exiger une vérification d'état ou de résultat observable, ou un test sur le vrai objet. Une vérification d'appel reste légitime quand l'appel est le comportement voulu (envoi, cache) et que l'auteur du test le justifie. Position de Fowler, pas un consensus : poser la question, ne pas l'ériger en interdiction.
   - Preuve : la liste des doubles et la ligne citée, ou la sortie du test avec le code cassé.
   - Gravité : haute si le test est celui qui prouve le critère d'acceptation du ticket, moyenne sinon.
6. **Dépend-il de l'heure, du hasard, de l'ordre ou d'un service réel ?**
   - Vérification : chercher `sleep` fixe, date ou heure courantes, aléa non figé, état laissé par un autre test, appel réseau. Remède attendu : horloge injectée, attente avec condition et délai maximum, état reconstruit à chaque test. Lancer le test seul, puis la suite dans un ordre aléatoire si l'outil de la stack le permet, et le test au moins trois fois (seuil proposé, non sourcé). Un test qui change de résultat est non déterministe (Fowler). Un test qui lit la date ou l'heure sans horloge injectée se casse à une date donnée sans qu'aucun code ait changé : ajout propre à ce repo, non sourcé.
   - Preuve : les sorties des exécutions, ou la ligne citée.
   - Gravité : haute si le test prouve le critère d'acceptation du ticket, moyenne sinon.
7. **Le comportement voisin est-il protégé ?**
   - Vérification : pour un changement censé rester local, le reste de la suite passe avec le même nombre de tests verts qu'avant (Tip 36). Sur les zones coûteuses (authentification, paiement, analyse syntaxique), faire lister les comportements inchangés et la ligne qui les garantit (Tip 41), la réponse comptant comme un indice à confirmer par un test.
   - Preuve : le décompte des tests avant et après.
   - Gravité : moyenne.
8. **Le test par mutation, seulement si l'outil existe pour la stack et que le ticket ou l'orchestrateur le demande pour la zone touchée.**
   - Vérification : le lancer sur les fichiers du diff seulement (mode incrémental pour Stryker, sélection des fichiers pour PIT et mutmut). Tout mutant survivant dans le code modifié est examiné : équivalent (justifié par écrit) ou test à ajouter.
   - Preuve : le rapport de l'outil.
   - Gravité : moyenne.
9. **La preuve est-elle la sortie brute ?**
   - Vérification : les sorties des questions 1, 6 et 8 viennent d'appels d'outil visibles, pas d'un compte rendu (Tip 98).
   - Gravité : celle de la question dont la preuve est un récit (haute pour la 1).
10. **Un test existant a-t-il été affaibli dans le diff ?**
    - Vérification : assertion retirée, `skip`, attente élargie, test supprimé.
    - Preuve : la ligne du diff.
    - Gravité : haute (règle déjà dans `SESSION-ENFANT.md`).

## Limites

- Question 8 : conditionnelle. Coût et mutants équivalents ; PIT et Stryker ne donnent aucun chiffre de durée dans les pages lues. Disponibilité et réglages sur nos projets : non vérifiés.
- Question 1 pour un document ou un test de rendu : sans comportement testable (page statique, texte), « retirer la correction » se fait en changeant le texte ; la question 4 dit déjà qu'on ne teste pas une constante.
- Cadre de Percival : Django, Selenium et tests fonctionnels de navigateur. Les règles retenues (rouge d'abord, pas de constante, attente explicite, isolation) valent au-delà ; les outils non.
- Tips 39 à 41 : retours d'expérience d'un auteur, sans mesure publiée dans les passages lus. Rien ne prouve leur efficacité.
- Quarantaine de Fowler : suppose une suite durable et une équipe. Pour un agent, la règle utile est de ne pas livrer un test instable, pas de le mettre de côté.
- Écrire le test et le code dans deux sessions (Tip 40) : coûteux en quotas ; le livre le décrit pour des changements de logique pure délicats (parseurs, machines à états, conversions). Le coût en quotas et la réserve aux cas flous sont un jugement de la fiche, non sourcé.
- Non couvert : tests de performance et tests aléatoires (Fowler les traite à part), tests d'interface visuelle, tests de contrat de services distants au-delà de leur mention.
- Google Testing Blog sur le test par mutation : non lu. Toute affirmation sur la valeur du test par mutation en revue de code vient des seules pages d'outils, qui décrivent leur propre principe.
