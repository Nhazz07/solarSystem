import * as THREE from 'three';
import { createFallbackPlanetTexture } from './ProceduralTextures.js';

export class TextureManager {
  constructor(maxAnisotropy = 4) {
    this.loader = new THREE.TextureLoader();
    this.cache = new Map();
    this.maxAnisotropy = Math.min(maxAnisotropy, 8);
    this.failedPaths = new Set();
  }

  /**
   * Load a single texture with caching and automatic procedural fallback on failure.
   */
  load(path, fallbackOptions = {}) {
    if (this.cache.has(path)) {
      return Promise.resolve(this.cache.get(path));
    }

    return new Promise((resolve) => {
      this.loader.load(
        path,
        (texture) => {
          texture.colorSpace = fallbackOptions.isDataMap
            ? THREE.NoColorSpace
            : THREE.SRGBColorSpace;
          texture.anisotropy = this.maxAnisotropy;
          if (!fallbackOptions.isRing) {
            texture.wrapS = THREE.RepeatWrapping;
            texture.wrapT = THREE.ClampToEdgeWrapping;
          }
          texture.needsUpdate = true;
          this.cache.set(path, texture);
          resolve(texture);
        },
        undefined,
        () => {
          // Graceful fallback if texture asset is missing or cannot be loaded
          this.failedPaths.add(path);
          const fallback = createFallbackPlanetTexture(
            fallbackOptions.colorHex,
            fallbackOptions.accentHex,
            Boolean(fallbackOptions.isRing)
          );
          fallback.anisotropy = this.maxAnisotropy;
          this.cache.set(path, fallback);
          resolve(fallback);
        }
      );
    });
  }

  /**
   * Preload an array of { key, path, fallback } entries while reporting progress.
   */
  async preloadAll(entries, onProgress) {
    const total = entries.length;
    let loaded = 0;
    const result = new Map();

    const tasks = entries.map(async (entry) => {
      const texture = await this.load(entry.path, entry.fallback);
      result.set(entry.key, texture);
      loaded += 1;
      if (onProgress) {
        onProgress(loaded / total, entry.label || entry.key);
      }
    });

    await Promise.all(tasks);
    return result;
  }

  get(path) {
    return this.cache.get(path) || null;
  }

  dispose() {
    for (const texture of this.cache.values()) {
      texture.dispose();
    }
    this.cache.clear();
  }
}
