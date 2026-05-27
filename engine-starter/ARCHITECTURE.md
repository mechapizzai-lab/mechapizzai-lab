# Architecture du moteur

Document vivant. À mettre à jour à chaque nouveau système.
Sert de contexte aux sessions Claude Code.

## Vision

Moteur de jeu **web-first** pour RPG 2D pixel art (référence : FF6).
Spécificité : **l'IA générative est une primitive de premier ordre** au moment
de la création (génération de sprites, maps, dialogues, etc.).
Aucune IA au runtime — le jeu compilé est déterministe et classique.

## Stack

- TypeScript (strict)
- Vite (dev server + build)
- PixiJS 8 (rendu WebGL/WebGPU au-dessus du canvas)
- Pas de framework UI pour l'instant — UI in-game faite avec PixiJS

## Résolution

- Résolution logique interne : **320×240** (classique 16-bit, ratio 4:3).
- Le canvas est scalé en CSS par un facteur entier pour éviter les pixels flous.
- Tous les calculs de gameplay se font en pixels logiques, jamais en pixels écran.

## Boucle de jeu

Fixed timestep à 60 Hz. Voir `GameLoop.ts`.

- `update(dt)` : appelé à pas fixe → logique, physique, IA
- `render(alpha)` : appelé à chaque frame du navigateur → rendu avec interpolation

Conséquence : ne JAMAIS faire de logique de gameplay dans `render()`.
Conséquence : ne JAMAIS faire d'appel de rendu dans `update()`.

## Architecture des systèmes (prévisionnelle)

À construire dans cet ordre :

1. ✅ Boucle de jeu + rendu de base (étape actuelle)
2. ⬜ Input (clavier, manette)
3. ⬜ Tilemap (rendu de map en grille de tuiles)
4. ⬜ Entités (joueur, NPCs, monstres) + déplacement
5. ⬜ Caméra qui suit le joueur
6. ⬜ Collisions
7. ⬜ Dialogues + boîtes de texte
8. ⬜ Transition vers écran de combat
9. ⬜ Système de combat tour par tour
10. ⬜ Inventaire + stats
11. ⬜ Sauvegarde

En parallèle, pipeline génératif :

- ⬜ Pipeline de génération de sprites (style guide + prompts templatés)
- ⬜ Pipeline de génération de tilesets cohérents
- ⬜ Pipeline de génération de dialogues / lore
- ⬜ Éditeur intégré pour régénérer / éditer

## Principes de code

- Strict TypeScript, pas de `any`.
- Une classe = un fichier.
- Les systèmes communiquent via des interfaces claires, pas via singletons globaux.
- Les assets ont un **manifeste génératif** : tout asset généré garde son prompt,
  son seed et son modèle dans un JSON à côté, pour pouvoir le régénérer.

## Pour les futures sessions Claude Code

Avant d'ajouter un système :
1. Lire ce fichier.
2. Lire `GameLoop.ts` et `Game.ts` pour comprendre où s'insérer.
3. Mettre à jour ce fichier (cocher l'étape, documenter les choix nouveaux).
