import * as THREE from 'three';
import { createRadialGlowTexture } from '../utils/ProceduralTextures.js';

export class Starfield {
  constructor(count = 3600) {
    this.group = new THREE.Group();
    this.group.name = 'Starfield';

    this.starTexture = createRadialGlowTexture(
      [
        [0.0, 'rgba(255, 255, 255, 1)'],
        [0.35, 'rgba(235, 245, 255, 0.85)'],
        [0.7, 'rgba(180, 210, 255, 0.2)'],
        [1.0, 'rgba(180, 210, 255, 0)'],
      ],
      64
    );

    this.points = this._buildStars(count);
    this.group.add(this.points);
  }

  _buildStars(count) {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    // Subtle spectral star colors (O/B blue-white, A/F white, G pale gold, K soft peach)
    const palette = [
      new THREE.Color('#dbeafe'),
      new THREE.Color('#f8fafc'),
      new THREE.Color('#e0f2fe'),
      new THREE.Color('#fef3c7'),
      new THREE.Color('#fed7aa'),
      new THREE.Color('#bfdbfe'),
    ];

    // Deterministic LCG for consistent star sky
    let seed = 42197;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    const galacticTilt = 0.48; // ~27.5 deg tilted band for subtle Milky Way density
    const cosT = Math.cos(galacticTilt);
    const sinT = Math.sin(galacticTilt);

    for (let i = 0; i < count; i++) {
      const inBand = i < count * 0.32;
      const radius = 950 + rand() * 750;
      const theta = rand() * Math.PI * 2;
      let phi;

      if (inBand) {
        // Concentrated near galactic equator
        const spread = (rand() + rand() + rand() - 1.5) * 0.24;
        phi = Math.PI * 0.5 + spread;
      } else {
        phi = Math.acos(2 * rand() - 1);
      }

      let x = radius * Math.sin(phi) * Math.cos(theta);
      let y = radius * Math.cos(phi);
      let z = radius * Math.sin(phi) * Math.sin(theta);

      if (inBand) {
        const yRot = y * cosT - z * sinT;
        const zRot = y * sinT + z * cosT;
        y = yRot;
        z = zRot;
      }

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      const c = palette[Math.floor(rand() * palette.length)];
      const brightness = inBand ? 0.35 + rand() * 0.45 : 0.45 + rand() * 0.55;
      colors[i * 3] = c.r * brightness;
      colors[i * 3 + 1] = c.g * brightness;
      colors[i * 3 + 2] = c.b * brightness;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 3.4,
      sizeAttenuation: true,
      map: this.starTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    return new THREE.Points(geometry, material);
  }

  dispose() {
    this.points.geometry.dispose();
    this.points.material.dispose();
    this.starTexture.dispose();
  }
}
