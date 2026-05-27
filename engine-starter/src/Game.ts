import { Application, Assets, Sprite, Texture } from 'pixi.js';
import { GameLoop } from './GameLoop';

/**
 * Game — Point d'entrée du moteur.
 *
 * Responsabilités :
 * - Initialiser PixiJS
 * - Charger les assets de base
 * - Démarrer la boucle de jeu
 * - Orchestrer update/render
 *
 * Pour l'instant : affiche un sprite de test au centre de l'écran.
 * Les systèmes (input, tilemap, entités, etc.) seront greffés ici.
 */
export class Game {
  private readonly app: Application;
  private readonly loop: GameLoop;
  private testSprite: Sprite | null = null;

  // Largeur/hauteur logique du jeu (résolution interne du pixel art).
  // Le canvas est scalé pour remplir l'écran tout en gardant ces dimensions.
  static readonly LOGICAL_WIDTH = 320;
  static readonly LOGICAL_HEIGHT = 240;

  constructor() {
    this.app = new Application();
    this.loop = new GameLoop(
      (dt) => this.update(dt),
      (alpha) => this.render(alpha),
      60,
    );
  }

  async init(parent: HTMLElement): Promise<void> {
    await this.app.init({
      width: Game.LOGICAL_WIDTH,
      height: Game.LOGICAL_HEIGHT,
      background: '#1a1a2e',
      antialias: false,
      roundPixels: true,
    });

    // Scale du canvas en CSS pour remplir l'écran, en gardant le pixel art net.
    this.applyScaling();
    window.addEventListener('resize', () => this.applyScaling());

    parent.appendChild(this.app.canvas);

    await this.loadTestAssets();
    this.loop.start();
  }

  private applyScaling(): void {
    const scale = Math.floor(
      Math.min(
        window.innerWidth / Game.LOGICAL_WIDTH,
        window.innerHeight / Game.LOGICAL_HEIGHT,
      ),
    );
    const canvas = this.app.canvas;
    canvas.style.width = `${Game.LOGICAL_WIDTH * scale}px`;
    canvas.style.height = `${Game.LOGICAL_HEIGHT * scale}px`;
  }

  private async loadTestAssets(): Promise<void> {
    // Sprite de test : un carré généré à la volée pour vérifier que ça affiche.
    // Sera remplacé par de vrais assets générés par IA dans les prochaines étapes.
    const texture = this.createPlaceholderTexture(16, 24, '#e94560');

    this.testSprite = new Sprite(texture);
    this.testSprite.x = Game.LOGICAL_WIDTH / 2 - 8;
    this.testSprite.y = Game.LOGICAL_HEIGHT / 2 - 12;
    this.app.stage.addChild(this.testSprite);
  }

  private createPlaceholderTexture(w: number, h: number, color: string): Texture {
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, w, h);
    // Petite "tête" pour donner l'illusion d'un perso
    ctx.fillStyle = '#ffeaa7';
    ctx.fillRect(2, 2, w - 4, 6);
    return Texture.from(canvas);
  }

  private update(_dt: number): void {
    // Logique de simulation à pas fixe.
    // Sera étoffée avec : input, déplacement joueur, IA des NPCs, etc.
  }

  private render(_alpha: number): void {
    // Interpolation visuelle entre deux états de simulation.
    // Pour l'instant rien à faire, PixiJS rend automatiquement le stage.
  }
}

// Utilité pour les imports futurs
export { Assets };
