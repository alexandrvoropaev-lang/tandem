/**
 * Типы для @bijection/smoke — библиотека без собственных .d.ts
 * (UMD-модуль smoke.js, npm-пакет @bijection/smoke@1.0.2).
 * См. https://github.com/bijection/smoke.js
 */
declare module '@bijection/smoke' {
  export interface SmokeMachineOptions {
    lifetime?: number;
    minLifetime?: number;
    maxLifetime?: number;
    minVx?: number;
    maxVx?: number;
    minVy?: number;
    maxVy?: number;
    minScale?: number;
    maxScale?: number;
  }

  export interface SmokeMachineInstance {
    start(): void;
    stop(): void;
    step(milliseconds?: number): void;
    addSmoke(x: number, y: number, numParticles?: number, options?: SmokeMachineOptions): void;
    setPreDrawCallback(callback: (deltatime: number, particles: unknown[]) => void): void;
  }

  /**
   * @param context — контекст canvas, на котором рисуется дым
   * @param color — цвет дыма [r, g, b] (0–255)
   */
  export default function SmokeMachine(
    context: CanvasRenderingContext2D,
    color?: [number, number, number],
  ): SmokeMachineInstance;
}
