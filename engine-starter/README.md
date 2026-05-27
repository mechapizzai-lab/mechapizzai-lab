# RPG Engine

Moteur de jeu web pour RPG 2D pixel art, où l'IA générative guide la création.

## Démarrer

```bash
npm install
npm run dev
```

Ouvre l'URL affichée par Vite. Tu devrais voir un sprite de test rouge au centre.

## Build de production

```bash
npm run build
```

Le résultat est dans `dist/`, déployable n'importe où (itch.io, Netlify, etc.).

## Structure

- `src/GameLoop.ts` — Boucle fixed timestep
- `src/Game.ts` — Orchestrateur principal
- `src/main.ts` — Point d'entrée
- `ARCHITECTURE.md` — Doc vivante du moteur, à lire avant toute modif

## Étape actuelle

1. ✅ Boucle de jeu + rendu de base
2. ⬜ Input
3. ⬜ Tilemap
4. ...
