import * as THREE from 'three';

/**
 * Instanced Main Asteroid Belt residing between Mars (41 units) and Jupiter (62 units).
 * Renders ~1,200 faceted rocky minor bodies in a single WebGL draw call with
 * differential Keplerian orbital rates and zero per-frame allocations.
 */
export class AsteroidBelt {
  constructor(count = 1200) {
    this.count = count;
    this.group = new THREE.Group();
    this.group.name = 'MainAsteroidBelt';

    // Flat typed arrays for cache-friendly, zero-GC orbital updates
    this.semiMajor = new Float32Array(count);
    this.eccentricity = new Float32Array(count);
    this.phase0 = new Float32Array(count);
    this.meanMotion = new Float32Array(count); // rad / Earth day
    this.inclinationY = new Float32Array(count);
    this.nodeAngle = new Float32Array(count);
    this.scaleX = new Float32Array(count);
    this.scaleY = new Float32Array(count);
    this.scaleZ = new Float32Array(count);
    this.spinRate = new Float32Array(count);
    this.rotOffset = new Float32Array(count);

    // Pre-allocated scratch helpers (zero allocations inside animation loop)
    this._dummy = new THREE.Object3D();
    this._lastDays = Number.NaN;

    this.mesh = this._buildInstancedMesh();
    this.group.add(this.mesh);
    this.update(0);
  }

  _buildInstancedMesh() {
    // Faceted low-poly rock geometry
    const geometry = new THREE.DodecahedronGeometry(1, 0);
    // Slightly roughen vertices deterministically for natural asteroid silhouette
    const pos = geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const vx = pos.getX(i);
      const vy = pos.getY(i);
      const vz = pos.getZ(i);
      const n = 0.86 + 0.26 * Math.abs(Math.sin(vx * 7.3 + vy * 11.1 + vz * 5.7));
      pos.setXYZ(i, vx * n, vy * n * 0.82, vz * n);
    }
    geometry.computeVertexNormals();

    const material = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.92,
      metalness: 0.08,
      flatShading: true,
    });

    const instanced = new THREE.InstancedMesh(geometry, material, this.count);
    instanced.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    instanced.frustumCulled = false;

    // Deterministic LCG PRNG
    let seed = 88421;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    const color = new THREE.Color();
    // Realistic C-type (dark carbonaceous) & S-type (silicate grey-taupe) asteroid tones
    const palette = [0x6b6560, 0x7d766e, 0x8f877d, 0x5d5854, 0x9c8f7d];

    for (let i = 0; i < this.count; i++) {
      // Main belt sits roughly 2.1 to 3.3 AU -> mapped cleanly between Mars (41) and Jupiter (62)
      // Gaussian-like concentration near center of belt (51.5 units)
      const spread = (rand() + rand() - 1) * 5.4;
      const a = 51.5 + spread;
      const e = 0.02 + rand() * 0.11;
      const phase = rand() * Math.PI * 2;

      // Keplerian period ~3.2 to 6.0 Earth years (1170 to 2190 days), scaling by (a/51.5)^1.5
      const periodDays = 1680 * Math.pow(a / 51.5, 1.5);

      this.semiMajor[i] = a;
      this.eccentricity[i] = e;
      this.phase0[i] = phase;
      this.meanMotion[i] = (Math.PI * 2) / periodDays;
      this.inclinationY[i] = (rand() - 0.5) * 4.4;
      this.nodeAngle[i] = rand() * Math.PI * 2;

      // Power-law size distribution: many small pebbles, few larger bodies like Ceres/Vesta scale
      const baseSize = 0.075 + Math.pow(rand(), 3.4) * 0.24;
      this.scaleX[i] = baseSize * (0.75 + rand() * 0.55);
      this.scaleY[i] = baseSize * (0.65 + rand() * 0.45);
      this.scaleZ[i] = baseSize * (0.75 + rand() * 0.55);

      this.spinRate[i] = (rand() - 0.5) * 0.35;
      this.rotOffset[i] = rand() * Math.PI * 2;

      color.setHex(palette[Math.floor(rand() * palette.length)]);
      const tint = 0.8 + rand() * 0.35;
      color.multiplyScalar(tint);
      instanced.setColorAt(i, color);
    }

    if (instanced.instanceColor) {
      instanced.instanceColor.needsUpdate = true;
    }

    return instanced;
  }

  setVisible(visible) {
    this.group.visible = Boolean(visible);
  }

  update(elapsedDays) {
    if (!this.group.visible) return;
    if (elapsedDays === this._lastDays) return;
    this._lastDays = elapsedDays;

    const dummy = this._dummy;
    for (let i = 0; i < this.count; i++) {
      const a = this.semiMajor[i];
      const e = this.eccentricity[i];
      const M = this.phase0[i] + this.meanMotion[i] * elapsedDays;
      // First-order Kepler expansion (accurate within 0.3% for small e <= 0.13 and super fast)
      const nu = M + 2 * e * Math.sin(M);
      const r = a * (1 - e * Math.cos(M));

      const x = r * Math.cos(nu);
      const z = -r * Math.sin(nu);
      const y = Math.sin(nu - this.nodeAngle[i]) * this.inclinationY[i];

      dummy.position.set(x, y, z);
      const spin = this.rotOffset[i] + elapsedDays * this.spinRate[i];
      dummy.rotation.set(spin * 0.7, spin, spin * 0.4);
      dummy.scale.set(this.scaleX[i], this.scaleY[i], this.scaleZ[i]);
      dummy.updateMatrix();
      this.mesh.setMatrixAt(i, dummy.matrix);
    }

    this.mesh.instanceMatrix.needsUpdate = true;
  }

  dispose() {
    this.mesh.geometry.dispose();
    this.mesh.material.dispose();
  }
}
