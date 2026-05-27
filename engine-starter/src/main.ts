import { Game } from './Game';

const app = document.getElementById('app');
if (!app) throw new Error('#app introuvable dans le DOM');

const game = new Game();
game.init(app).catch((err) => {
  console.error('Erreur au démarrage du jeu :', err);
});
