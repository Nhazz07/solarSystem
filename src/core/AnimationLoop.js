import * as THREE from 'three';

export class AnimationLoop {
  constructor() {
    this.clock = new THREE.Clock();
    this.callbacks = new Set();
    this.rafId = null;
    this.running = false;
    this._tick = this._tick.bind(this);
  }

  add(callback) {
    this.callbacks.add(callback);
    return () => this.callbacks.delete(callback);
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.clock.start();
    this.rafId = window.requestAnimationFrame(this._tick);
  }

  stop() {
    this.running = false;
    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.clock.stop();
  }

  _tick() {
    if (!this.running) return;
    // Clamp delta to avoid sudden orbital leaps when switching browser tabs
    const delta = Math.min(this.clock.getDelta(), 0.1);
    const elapsed = this.clock.elapsedTime;

    for (const cb of this.callbacks) {
      cb(delta, elapsed);
    }

    this.rafId = window.requestAnimationFrame(this._tick);
  }

  dispose() {
    this.stop();
    this.callbacks.clear();
  }
}
