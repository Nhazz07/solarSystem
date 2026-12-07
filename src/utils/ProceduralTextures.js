import * as THREE from 'three';

/**
 * Generates a soft radial glow texture (used for Sun corona halo & star points).
 */
export function createRadialGlowTexture(stops, size = 256) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const half = size / 2;
  const grad = ctx.createRadialGradient(half, half, 0, half, half, half);

  for (const [offset, color] of stops) {
    grad.addColorStop(offset, color);
  }

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Runtime procedural fallback texture if an external/static planetary texture fails to load.
 */
export function createFallbackPlanetTexture(colorHex = '#6b8cae', accentHex = '#385272', isRing = false) {
  const canvas = document.createElement('canvas');
  canvas.width = isRing ? 512 : 512;
  canvas.height = isRing ? 32 : 256;
  const ctx = canvas.getContext('2d');

  if (isRing) {
    const grad = ctx.createLinearGradient(0, 0, canvas.width, 0);
    grad.addColorStop(0.0, 'rgba(200, 190, 165, 0)');
    grad.addColorStop(0.25, 'rgba(220, 205, 175, 0.65)');
    grad.addColorStop(0.58, 'rgba(235, 222, 196, 0.8)');
    grad.addColorStop(0.64, 'rgba(60, 55, 50, 0.05)');
    grad.addColorStop(0.88, 'rgba(205, 192, 166, 0.5)');
    grad.addColorStop(1.0, 'rgba(205, 192, 166, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  } else {
    const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
    grad.addColorStop(0, accentHex);
    grad.addColorStop(0.25, colorHex);
    grad.addColorStop(0.5, accentHex);
    grad.addColorStop(0.75, colorHex);
    grad.addColorStop(1, accentHex);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle horizontal atmospheric/surface banding
    ctx.globalAlpha = 0.16;
    for (let i = 0; i < 18; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#ffffff' : '#000000';
      const y = (i / 18) * canvas.height;
      ctx.fillRect(0, y, canvas.width, 4 + (i % 3) * 3);
    }
    ctx.globalAlpha = 1;
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = isRing ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.needsUpdate = true;
  return texture;
}
