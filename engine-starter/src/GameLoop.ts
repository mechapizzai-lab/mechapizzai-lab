/**
 * GameLoop — Boucle de jeu fixed timestep.
 *
 * Sépare la simulation (update) du rendu (render).
 * - update() est appelé à un pas de temps fixe (ex: 60 fois/sec)
 *   → physique et logique stables peu importe le FPS de l'écran
 * - render() est appelé à chaque frame du navigateur (souvent 60Hz, parfois 144Hz)
 *   → reçoit un alpha [0..1] pour interpoler entre deux états de simulation
 *
 * Inspiré de "Fix Your Timestep!" de Glenn Fiedler.
 */
export class GameLoop {
  private readonly stepMs: number;
  private accumulator = 0;
  private lastTime = 0;
  private running = false;
  private rafId = 0;

  constructor(
    private readonly update: (stepSeconds: number) => void,
    private readonly render: (alpha: number) => void,
    targetHz = 60,
  ) {
    this.stepMs = 1000 / targetHz;
  }

  start(): void {
    if (this.running) return;
    this.running = true;
    this.lastTime = performance.now();
    this.rafId = requestAnimationFrame(this.tick);
  }

  stop(): void {
    this.running = false;
    cancelAnimationFrame(this.rafId);
  }

  private tick = (now: number): void => {
    if (!this.running) return;

    let frameTime = now - this.lastTime;
    this.lastTime = now;

    // Clamp pour éviter la "spirale de la mort" si l'onglet a été en arrière-plan
    if (frameTime > 250) frameTime = 250;

    this.accumulator += frameTime;

    const stepSeconds = this.stepMs / 1000;
    while (this.accumulator >= this.stepMs) {
      this.update(stepSeconds);
      this.accumulator -= this.stepMs;
    }

    const alpha = this.accumulator / this.stepMs;
    this.render(alpha);

    this.rafId = requestAnimationFrame(this.tick);
  };
}
