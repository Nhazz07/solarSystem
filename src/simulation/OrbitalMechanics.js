import * as THREE from 'three';

const DEG2RAD = Math.PI / 180;
const TWO_PI = Math.PI * 2;
// Standard gravitational parameter of the Sun: GM = 1.3271244e11 km^3/s^2
// In AU^3/day^2 or for vis-viva in km/s with a, r in AU:
// v_earth_mean = sqrt(GM / 1 AU) = 29.7847 km/s
const SUN_MU_AU_KMS = 29.7847 * 29.7847; // (km/s)^2 * AU

/**
 * Solves Kepler's Equation M = E - e * sin(E) using Newton-Raphson iteration.
 * Converges to machine precision within 5 iterations for planetary eccentricities (e < 0.25).
 */
export function solveKeplerEquation(meanAnomalyRad, eccentricity) {
  // Normalize M to [-pi, pi]
  let M = ((meanAnomalyRad + Math.PI) % TWO_PI);
  if (M < 0) M += TWO_PI;
  M -= Math.PI;

  let E = M + eccentricity * Math.sin(M);
  for (let i = 0; i < 6; i++) {
    const f = E - eccentricity * Math.sin(E) - M;
    const fPrime = 1 - eccentricity * Math.cos(E);
    const delta = f / fPrime;
    E -= delta;
    if (Math.abs(delta) < 1e-10) break;
  }
  return E;
}

/**
 * Precomputes rotation matrix coefficients from Keplerian angles (Omega, omega, i)
 * to avoid redundant trig calls inside the animation loop.
 */
export function createOrbitCache(orbit, visualSemiMajorAxis) {
  const e = orbit.eccentricity;
  const inc = orbit.inclinationDeg * DEG2RAD;
  const asc = orbit.ascendingNodeDeg * DEG2RAD;
  const arg = orbit.argPerihelionDeg * DEG2RAD;
  const m0 = orbit.meanAnomalyJ2000Deg * DEG2RAD;

  const cosO = Math.cos(asc);
  const sinO = Math.sin(asc);
  const cosW = Math.cos(arg);
  const sinW = Math.sin(arg);
  const cosI = Math.cos(inc);
  const sinI = Math.sin(inc);

  return {
    a: visualSemiMajorAxis,
    aAU: orbit.semiMajorAxisAU,
    e,
    sqrtOneMinusE2: Math.sqrt(1 - e * e),
    meanMotionRadPerDay: TWO_PI / orbit.periodDays,
    m0,
    // Basis vector P (toward perihelion) in Three.js Y-up space (x = X_ecl, y = Z_ecl, z = -Y_ecl)
    px: cosO * cosW - sinO * sinW * cosI,
    py: sinW * sinI,
    pz: -(sinO * cosW + cosO * sinW * cosI),
    // Basis vector Q (90 deg ahead in orbital plane)
    qx: -cosO * sinW - sinO * cosW * cosI,
    qy: cosW * sinI,
    qz: -(-sinO * sinW + cosO * cosW * cosI),
  };
}

/**
 * Computes heliocentric 3D position at elapsed days since J2000.0 into `outVec` (zero allocation).
 * Returns eccentric anomaly E for optional telemetry reuse.
 */
export function computeKeplerPosition(cache, daysSinceJ2000, outVec) {
  const M = cache.m0 + cache.meanMotionRadPerDay * daysSinceJ2000;
  const E = solveKeplerEquation(M, cache.e);

  const cosE = Math.cos(E);
  const sinE = Math.sin(E);

  const xOrb = cache.a * (cosE - cache.e);
  const yOrb = cache.a * cache.sqrtOneMinusE2 * sinE;

  outVec.set(
    cache.px * xOrb + cache.qx * yOrb,
    cache.py * xOrb + cache.qy * yOrb,
    cache.pz * xOrb + cache.qz * yOrb
  );

  return E;
}

/**
 * Computes instantaneous real heliocentric distance (AU) and orbital speed (km/s) via vis-viva.
 */
export function computeOrbitalTelemetry(cache, daysSinceJ2000) {
  const M = cache.m0 + cache.meanMotionRadPerDay * daysSinceJ2000;
  const E = solveKeplerEquation(M, cache.e);
  const rAU = cache.aAU * (1 - cache.e * Math.cos(E));
  const speedKmS = Math.sqrt(SUN_MU_AU_KMS * (2 / rAU - 1 / cache.aAU));
  return {
    distanceAU: rAU,
    speedKmS,
  };
}

/**
 * Computes exact 3D Perihelion (closest point, E = 0) and Aphelion (farthest point, E = pi)
 * positions along the planet's inclined Keplerian ellipse.
 */
export function computeApsides(cache) {
  const rPeri = cache.a * (1 - cache.e);
  const rAph = -cache.a * (1 + cache.e);
  return {
    perihelion: new THREE.Vector3(cache.px * rPeri, cache.py * rPeri, cache.pz * rPeri),
    aphelion: new THREE.Vector3(cache.px * rAph, cache.py * rAph, cache.pz * rAph),
  };
}

/**
 * Generates an array of THREE.Vector3 points tracing the exact closed inclined Keplerian ellipse.
 */
export function sampleOrbitEllipse(cache, segments = 192) {
  const points = [];
  for (let i = 0; i <= segments; i++) {
    const E = (i / segments) * TWO_PI;
    const xOrb = cache.a * (Math.cos(E) - cache.e);
    const yOrb = cache.a * cache.sqrtOneMinusE2 * Math.sin(E);
    points.push(
      new THREE.Vector3(
        cache.px * xOrb + cache.qx * yOrb,
        cache.py * xOrb + cache.qy * yOrb,
        cache.pz * xOrb + cache.qz * yOrb
      )
    );
  }
  return points;
}
