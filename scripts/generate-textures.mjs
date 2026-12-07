import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const ROOT = process.cwd();
const SUN_DIR = path.join(ROOT, 'public', 'textures', 'sun');
const PLANETS_DIR = path.join(ROOT, 'public', 'textures', 'planets');

fs.mkdirSync(SUN_DIR, { recursive: true });
fs.mkdirSync(PLANETS_DIR, { recursive: true });

// ---- Fast PNG encoder (RGB, RGBA, or Grayscale) ----
const crcTable = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) {
    c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  crcTable[n] = c >>> 0;
}

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function makeChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  const combined = Buffer.concat([typeBuf, data]);
  crcBuf.writeUInt32BE(crc32(combined), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function writePNG(filePath, width, height, pixels, mode = 'rgb') {
  const channels = mode === 'rgba' ? 4 : mode === 'gray' ? 1 : 3;
  const colorType = mode === 'rgba' ? 6 : mode === 'gray' ? 0 : 2;
  const stride = width * channels;
  const raw = Buffer.alloc((stride + 1) * height);

  for (let y = 0; y < height; y++) {
    const rowStart = y * (stride + 1);
    raw[rowStart] = 0; // filter: None
    const srcStart = y * stride;
    for (let x = 0; x < stride; x++) {
      raw[rowStart + 1 + x] = pixels[srcStart + x];
    }
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = colorType;
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const compressed = zlib.deflateSync(raw, { level: 6 });
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const png = Buffer.concat([
    signature,
    makeChunk('IHDR', ihdr),
    makeChunk('IDAT', compressed),
    makeChunk('IEND', Buffer.alloc(0)),
  ]);

  fs.writeFileSync(filePath, png);
}

// ---- Deterministic PRNG & 3D Value Noise ----
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function createNoise3D(seed) {
  const rand = mulberry32(seed);
  const perm = new Uint8Array(512);
  const p = new Uint8Array(256);
  for (let i = 0; i < 256; i++) p[i] = i;
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    const tmp = p[i];
    p[i] = p[j];
    p[j] = tmp;
  }
  for (let i = 0; i < 512; i++) perm[i] = p[i & 255];

  const vals = new Float32Array(256);
  for (let i = 0; i < 256; i++) vals[i] = rand() * 2 - 1;

  const fade = (t) => t * t * t * (t * (t * 6 - 15) + 10);
  const lerp = (a, b, t) => a + (b - a) * t;

  function hash(x, y, z) {
    return vals[perm[(perm[(perm[x & 255] + (y & 255)) & 255] + (z & 255)) & 255]];
  }

  function noise(x, y, z) {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    const zi = Math.floor(z);
    const xf = x - xi;
    const yf = y - yi;
    const zf = z - zi;
    const u = fade(xf);
    const v = fade(yf);
    const w = fade(zf);

    const n000 = hash(xi, yi, zi);
    const n100 = hash(xi + 1, yi, zi);
    const n010 = hash(xi, yi + 1, zi);
    const n110 = hash(xi + 1, yi + 1, zi);
    const n001 = hash(xi, yi, zi + 1);
    const n101 = hash(xi + 1, yi, zi + 1);
    const n011 = hash(xi, yi + 1, zi + 1);
    const n111 = hash(xi + 1, yi + 1, zi + 1);

    const nx00 = lerp(n000, n100, u);
    const nx10 = lerp(n010, n110, u);
    const nx01 = lerp(n001, n101, u);
    const nx11 = lerp(n011, n111, u);

    const nxy0 = lerp(nx00, nx10, v);
    const nxy1 = lerp(nx01, nx11, v);

    return lerp(nxy0, nxy1, w);
  }

  function fbm(x, y, z, octaves = 5, lacunarity = 2.05, gain = 0.5) {
    let sum = 0;
    let amp = 0.5;
    let freq = 1;
    let norm = 0;
    for (let i = 0; i < octaves; i++) {
      sum += amp * noise(x * freq, y * freq, z * freq);
      norm += amp;
      freq *= lacunarity;
      amp *= gain;
    }
    return sum / norm;
  }

  function ridged(x, y, z, octaves = 4) {
    let sum = 0;
    let amp = 0.5;
    let freq = 1;
    let norm = 0;
    for (let i = 0; i < octaves; i++) {
      const n = 1 - Math.abs(noise(x * freq, y * freq, z * freq));
      sum += amp * n * n;
      norm += amp;
      freq *= 2.1;
      amp *= 0.5;
    }
    return sum / norm;
  }

  return { noise, fbm, ridged };
}

function clamp(v, min = 0, max = 1) {
  return v < min ? min : v > max ? max : v;
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function mixColor(c1, c2, t) {
  const f = clamp(t, 0, 1);
  return [
    c1[0] + (c2[0] - c1[0]) * f,
    c1[1] + (c2[1] - c1[1]) * f,
    c1[2] + (c2[2] - c1[2]) * f,
  ];
}

function forEachSpherePixel(width, height, visitor) {
  for (let y = 0; y < height; y++) {
    const v = (y + 0.5) / height;
    const lat = (0.5 - v) * Math.PI;
    const cosLat = Math.cos(lat);
    const sinLat = Math.sin(lat);

    for (let x = 0; x < width; x++) {
      const u = (x + 0.5) / width;
      const lon = u * Math.PI * 2 - Math.PI;
      const sx = cosLat * Math.cos(lon);
      const sy = sinLat;
      const sz = cosLat * Math.sin(lon);
      visitor(y * width + x, sx, sy, sz, lat, lon, u, v);
    }
  }
}

function generateSphereTexture(width, height, hasAlpha, sampler) {
  const channels = hasAlpha ? 4 : 3;
  const buf = new Uint8Array(width * height * channels);

  forEachSpherePixel(width, height, (pIdx, sx, sy, sz, lat, lon, u, v) => {
    const rgba = sampler(sx, sy, sz, lat, lon, u, v);
    const idx = pIdx * channels;
    buf[idx] = clamp(Math.round(rgba[0]), 0, 255);
    buf[idx + 1] = clamp(Math.round(rgba[1]), 0, 255);
    buf[idx + 2] = clamp(Math.round(rgba[2]), 0, 255);
    if (hasAlpha) {
      buf[idx + 3] = clamp(Math.round((rgba[3] ?? 1) * 255), 0, 255);
    }
  });
  return buf;
}

function generateCraters(seed, count) {
  const rand = mulberry32(seed);
  const craters = [];
  for (let i = 0; i < count; i++) {
    const u = rand();
    const v = rand();
    const theta = u * 2 * Math.PI;
    const phi = Math.acos(2 * v - 1);
    const cx = Math.sin(phi) * Math.cos(theta);
    const cy = Math.cos(phi);
    const cz = Math.sin(phi) * Math.sin(theta);
    const r = 0.03 + Math.pow(rand(), 2.8) * 0.24;
    const depth = 0.35 + rand() * 0.65;
    craters.push({ cx, cy, cz, r, depth });
  }
  return craters;
}

function evaluateCraters(sx, sy, sz, craters) {
  let delta = 0;
  for (let i = 0; i < craters.length; i++) {
    const c = craters[i];
    const dx = sx - c.cx;
    const dy = sy - c.cy;
    const dz = sz - c.cz;
    const d2 = dx * dx + dy * dy + dz * dz;
    const maxR = c.r * 1.45;
    if (d2 > maxR * maxR) continue;
    const d = Math.sqrt(d2) / c.r;
    if (d < 0.85) {
      const bowl = (d / 0.85) * (d / 0.85) - 1;
      delta += bowl * 0.24 * c.depth;
    } else if (d < 1.15) {
      const rim = 1 - Math.abs(d - 0.98) / 0.17;
      delta += Math.max(0, rim) * 0.2 * c.depth;
    } else {
      const ejecta = 1 - (d - 1.15) / 0.3;
      delta += Math.max(0, ejecta) * 0.05 * c.depth;
    }
  }
  return delta;
}

const W = 1024;
const H = 512;

console.log('Generating Solaris 3D planetary, bump, roughness, and night-lights textures...');

// 1. SUN
{
  const n1 = createNoise3D(101);
  const n2 = createNoise3D(202);
  const pixels = generateSphereTexture(W, H, false, (sx, sy, sz, lat) => {
    const warpX = n2.fbm(sx * 4.5, sy * 4.5, sz * 4.5, 4) * 0.45;
    const warpY = n2.fbm(sx * 4.5 + 11.3, sy * 4.5, sz * 4.5, 4) * 0.45;
    const warpZ = n2.fbm(sx * 4.5, sy * 4.5 + 7.1, sz * 4.5, 4) * 0.45;

    const gran = n1.fbm((sx + warpX) * 9, (sy + warpY) * 9, (sz + warpZ) * 9, 5);
    const fine = n2.ridged(sx * 22, sy * 22, sz * 22, 3);
    const spotRaw = n1.fbm(sx * 3.8 + 4, sy * 3.8 - 2, sz * 3.8 + 1, 3);
    const beltMask = Math.exp(-Math.pow((Math.abs(lat) - 0.32) / 0.22, 2));
    const sunspot = smoothstep(0.42, 0.58, spotRaw) * beltMask;

    const heat = clamp(0.56 + gran * 0.5 + (fine - 0.45) * 0.38 - sunspot * 0.72, 0, 1);
    if (heat < 0.28) return mixColor([115, 28, 4], [214, 78, 12], heat / 0.28);
    if (heat < 0.65) return mixColor([214, 78, 12], [252, 178, 42], (heat - 0.28) / 0.37);
    return mixColor([252, 178, 42], [255, 248, 214], (heat - 0.65) / 0.35);
  });
  writePNG(path.join(SUN_DIR, 'sun.png'), W, H, pixels, 'rgb');
  console.log('  - sun/sun.png');
}

// 2. MERCURY + MERCURY BUMP
{
  const n = createNoise3D(303);
  const craters = generateCraters(304, 150);
  const albedo = new Uint8Array(W * H * 3);
  const bump = new Uint8Array(W * H);

  forEachSpherePixel(W, H, (pIdx, sx, sy, sz) => {
    const base = n.fbm(sx * 3.5, sy * 3.5, sz * 3.5, 5);
    const fine = n.fbm(sx * 18, sy * 18, sz * 18, 4);
    const craterDelta = evaluateCraters(sx, sy, sz, craters);
    const t = clamp(0.5 + base * 0.36 + fine * 0.14 + craterDelta, 0, 1);
    const dark = [88, 84, 82];
    const mid = [146, 139, 133];
    const light = [202, 195, 186];
    const col = t < 0.5 ? mixColor(dark, mid, t * 2) : mixColor(mid, light, (t - 0.5) * 2);

    const idx = pIdx * 3;
    albedo[idx] = Math.round(col[0]);
    albedo[idx + 1] = Math.round(col[1]);
    albedo[idx + 2] = Math.round(col[2]);

    const heightVal = clamp(0.5 + base * 0.22 + fine * 0.14 + craterDelta * 1.45, 0, 1);
    bump[pIdx] = Math.round(heightVal * 255);
  });

  writePNG(path.join(PLANETS_DIR, 'mercury.png'), W, H, albedo, 'rgb');
  writePNG(path.join(PLANETS_DIR, 'mercury_bump.png'), W, H, bump, 'gray');
  console.log('  - planets/mercury.png + mercury_bump.png');
}

// 3. VENUS
{
  const n1 = createNoise3D(404);
  const n2 = createNoise3D(405);
  const pixels = generateSphereTexture(W, H, false, (sx, sy, sz, lat) => {
    const chevron = Math.cos(lat * 2.2) * 0.35;
    const swirl = n2.fbm(sx * 2.8, sy * 5.2, sz * 2.8, 4) * 0.55;
    const band = Math.sin(lat * 9 + swirl * 4.5 + chevron * 2) * 0.5 + 0.5;
    const cloud = n1.fbm((sx + swirl * 0.5) * 4.5, sy * 7.5, (sz + swirl * 0.5) * 4.5, 5);
    const t = clamp(0.45 + cloud * 0.38 + (band - 0.5) * 0.25, 0, 1);
    const deep = [176, 128, 66];
    const mid = [224, 188, 122];
    const high = [246, 229, 188];
    return t < 0.5 ? mixColor(deep, mid, t * 2) : mixColor(mid, high, (t - 0.5) * 2);
  });
  writePNG(path.join(PLANETS_DIR, 'venus.png'), W, H, pixels, 'rgb');
  console.log('  - planets/venus.png');
}

// 4. EARTH + EARTH BUMP + EARTH ROUGHNESS (OCEAN SPECULAR) + EARTH NIGHT CITY LIGHTS
{
  const nCont = createNoise3D(505);
  const nDetail = createNoise3D(506);
  const nMoisture = createNoise3D(507);
  const nCities = createNoise3D(508);
  const nUrbanFine = createNoise3D(509);

  const albedo = new Uint8Array(W * H * 3);
  const bump = new Uint8Array(W * H);
  const roughness = new Uint8Array(W * H);
  const night = new Uint8Array(W * H * 3);

  forEachSpherePixel(W, H, (pIdx, sx, sy, sz, lat) => {
    const absLat = Math.abs(lat) / (Math.PI * 0.5);
    const warp = nDetail.fbm(sx * 3.2, sy * 3.2, sz * 3.2, 4) * 0.25;
    const cont = nCont.fbm((sx + warp) * 2.3, (sy + warp) * 2.3, (sz + warp) * 2.3, 6);
    const detail = nDetail.fbm(sx * 14, sy * 14, sz * 14, 4);
    const ridge = nDetail.ridged(sx * 9.5, sy * 9.5, sz * 9.5, 4);
    const elev = cont + detail * 0.12;

    const iceThreshold = 0.82 - nDetail.noise(sx * 6, sy * 6, sz * 6) * 0.06;
    const seaLevel = 0.04;

    let col;
    let bumpVal = 0.2;
    let roughVal = 0.85;
    let cityIntensity = 0;

    if (absLat > iceThreshold) {
      col = mixColor([225, 236, 245], [248, 252, 255], clamp((absLat - iceThreshold) * 12, 0, 1));
      bumpVal = 0.34 + detail * 0.08;
      roughVal = 0.72;
    } else if (elev < seaLevel) {
      // Specular ocean
      const depth = clamp((seaLevel - elev) / 0.45, 0, 1);
      col = mixColor([24, 118, 166], [9, 36, 86], Math.pow(depth, 0.55));
      bumpVal = 0.12;
      roughVal = 0.24; // Low roughness -> realistic sunlight ocean glint!
    } else {
      // Continental landmasses
      const landH = clamp((elev - seaLevel) / 0.48, 0, 1);
      const moist = nMoisture.fbm(sx * 4.2 + 9, sy * 4.2, sz * 4.2 - 5, 4) * 0.5 + 0.5;
      const desertBand = Math.exp(-Math.pow((absLat - 0.3) / 0.16, 2));

      col = mixColor([42, 108, 52], [92, 134, 62], moist);
      const desertFactor = clamp(desertBand * (1.25 - moist * 1.15), 0, 1);
      col = mixColor(col, [196, 172, 118], desertFactor * 0.9);
      if (landH > 0.48) {
        col = mixColor(col, [126, 114, 96], smoothstep(0.48, 0.78, landH));
      }
      if (landH > 0.76) {
        col = mixColor(col, [235, 240, 244], smoothstep(0.76, 0.94, landH));
      }
      if (absLat > 0.64) {
        col = mixColor(col, [156, 168, 154], smoothstep(0.64, 0.82, absLat) * 0.75);
      }

      bumpVal = clamp(0.26 + landH * 0.48 + ridge * landH * 0.32, 0, 1);
      roughVal = 0.88;

      // Urban night city lights clustered on habitable coastal & temperate lowlands
      const habitableLat = 1 - smoothstep(0.55, 0.74, absLat);
      const lowland = 1 - smoothstep(0.28, 0.58, landH);
      const coastalBoost = 1 + (1 - smoothstep(0.0, 0.14, landH)) * 0.55;
      const regionMask = smoothstep(0.08, 0.46, nCities.fbm(sx * 5.2, sy * 5.2, sz * 5.2, 4));
      const hubs = smoothstep(0.32, 0.62, nUrbanFine.ridged(sx * 28, sy * 28, sz * 28, 3));
      const sparks = smoothstep(0.38, 0.78, nUrbanFine.noise(sx * 64, sy * 64, sz * 64) * 0.5 + 0.5);
      cityIntensity = clamp(
        habitableLat * lowland * coastalBoost * (1 - desertFactor * 0.72) * regionMask * (hubs * 0.7 + sparks * 0.65),
        0,
        1
      );
    }

    const idx = pIdx * 3;
    albedo[idx] = Math.round(col[0]);
    albedo[idx + 1] = Math.round(col[1]);
    albedo[idx + 2] = Math.round(col[2]);

    bump[pIdx] = Math.round(clamp(bumpVal, 0, 1) * 255);
    roughness[pIdx] = Math.round(clamp(roughVal, 0, 1) * 255);

    if (cityIntensity > 0.02) {
      const glow = Math.pow(cityIntensity, 0.85);
      night[idx] = Math.round(clamp(glow * 255, 0, 255));
      night[idx + 1] = Math.round(clamp(glow * 198, 0, 255));
      night[idx + 2] = Math.round(clamp(glow * 112, 0, 255));
    }
  });

  writePNG(path.join(PLANETS_DIR, 'earth.png'), W, H, albedo, 'rgb');
  writePNG(path.join(PLANETS_DIR, 'earth_bump.png'), W, H, bump, 'gray');
  writePNG(path.join(PLANETS_DIR, 'earth_roughness.png'), W, H, roughness, 'gray');
  writePNG(path.join(PLANETS_DIR, 'earth_night.png'), W, H, night, 'rgb');
  console.log('  - planets/earth.png + earth_bump.png + earth_roughness.png + earth_night.png');
}

// 4b. EARTH CLOUDS (RGBA)
{
  const n1 = createNoise3D(515);
  const n2 = createNoise3D(516);
  const pixels = generateSphereTexture(W, H, true, (sx, sy, sz) => {
    const wx = n2.fbm(sx * 3.5, sy * 3.5, sz * 3.5, 4) * 0.42;
    const wz = n2.fbm(sx * 3.5 + 5, sy * 3.5 - 3, sz * 3.5 + 2, 4) * 0.42;
    const c = n1.fbm((sx + wx) * 4.8, sy * 5.6, (sz + wz) * 4.8, 5);
    const alpha = smoothstep(0.06, 0.44, c) * 0.88;
    return [246, 250, 255, alpha];
  });
  writePNG(path.join(PLANETS_DIR, 'earth_clouds.png'), W, H, pixels, 'rgba');
  console.log('  - planets/earth_clouds.png');
}

// 4c. EARTH MOON + MOON BUMP
{
  const mw = 512;
  const mh = 256;
  const n = createNoise3D(525);
  const craters = generateCraters(526, 135);
  const albedo = new Uint8Array(mw * mh * 3);
  const bump = new Uint8Array(mw * mh);

  forEachSpherePixel(mw, mh, (pIdx, sx, sy, sz) => {
    const maria = n.fbm(sx * 2.2, sy * 2.2, sz * 2.2, 4);
    const detail = n.fbm(sx * 14, sy * 14, sz * 14, 4);
    const cDelta = evaluateCraters(sx, sy, sz, craters);
    const mareMask = smoothstep(-0.08, -0.32, maria);
    const lum = clamp(0.66 - mareMask * 0.32 + detail * 0.12 + cDelta * 0.9, 0.18, 0.92);

    const idx = pIdx * 3;
    albedo[idx] = Math.round(lum * 228);
    albedo[idx + 1] = Math.round(lum * 225);
    albedo[idx + 2] = Math.round(lum * 220);

    const hVal = clamp(0.55 - mareMask * 0.18 + detail * 0.12 + cDelta * 1.4, 0, 1);
    bump[pIdx] = Math.round(hVal * 255);
  });

  writePNG(path.join(PLANETS_DIR, 'moon.png'), mw, mh, albedo, 'rgb');
  writePNG(path.join(PLANETS_DIR, 'moon_bump.png'), mw, mh, bump, 'gray');
  console.log('  - planets/moon.png + moon_bump.png');
}

// 5. MARS + MARS BUMP
{
  const n1 = createNoise3D(606);
  const n2 = createNoise3D(607);
  const craters = generateCraters(608, 75);
  const albedo = new Uint8Array(W * H * 3);
  const bump = new Uint8Array(W * H);

  forEachSpherePixel(W, H, (pIdx, sx, sy, sz, lat, lon) => {
    const absLat = Math.abs(lat) / (Math.PI * 0.5);
    const iceEdge = 0.88 - n2.noise(sx * 7, sy * 7, sz * 7) * 0.045;
    const albedoNoise = n1.fbm(sx * 2.7, sy * 2.7, sz * 2.7, 5);
    const fine = n2.fbm(sx * 15, sy * 15, sz * 15, 4);
    const cDelta = evaluateCraters(sx, sy, sz, craters);
    const canyonMask =
      Math.exp(-Math.pow((lat + 0.16) / 0.055, 2)) *
      Math.exp(-Math.pow((lon + 0.6) / 0.55, 2));

    let col;
    if (absLat > iceEdge) {
      col = mixColor([228, 218, 212], [248, 245, 242], smoothstep(iceEdge, iceEdge + 0.05, absLat));
    } else {
      const t = clamp(0.52 + albedoNoise * 0.45 + fine * 0.14 + cDelta * 0.45 - canyonMask * 0.35, 0, 1);
      const darkBasalt = [110, 54, 34];
      const rustMid = [194, 96, 54];
      const brightDust = [232, 154, 102];
      col =
        t < 0.45
          ? mixColor(darkBasalt, rustMid, t / 0.45)
          : mixColor(rustMid, brightDust, (t - 0.45) / 0.55);
    }

    const idx = pIdx * 3;
    albedo[idx] = Math.round(col[0]);
    albedo[idx + 1] = Math.round(col[1]);
    albedo[idx + 2] = Math.round(col[2]);

    const hVal = clamp(0.52 + albedoNoise * 0.25 + fine * 0.14 + cDelta * 1.1 - canyonMask * 0.42, 0, 1);
    bump[pIdx] = Math.round(hVal * 255);
  });

  writePNG(path.join(PLANETS_DIR, 'mars.png'), W, H, albedo, 'rgb');
  writePNG(path.join(PLANETS_DIR, 'mars_bump.png'), W, H, bump, 'gray');
  console.log('  - planets/mars.png + mars_bump.png');
}

// 6. JUPITER
{
  const n1 = createNoise3D(707);
  const n2 = createNoise3D(708);
  const pixels = generateSphereTexture(W, H, false, (sx, sy, sz, lat, lon) => {
    const absLat = Math.abs(lat) / (Math.PI * 0.5);
    const eddy = n2.fbm(sx * 5.2, sy * 14, sz * 5.2, 5) * 0.12;
    const latPerturbed = lat + eddy;

    const b1 = Math.sin(latPerturbed * 14.5);
    const b2 = Math.sin(latPerturbed * 29.0 + 0.9) * 0.45;
    const b3 = Math.cos(latPerturbed * 7.2) * 0.35;
    const turb = n1.fbm(sx * 7.5 + eddy * 4, sy * 18, sz * 7.5, 4) * 0.35;
    const bandVal = clamp(0.5 + (b1 + b2 + b3) * 0.28 + turb, 0, 1);

    const creamZone = [238, 224, 200];
    const ochreBelt = [208, 156, 106];
    const rustBelt = [156, 86, 56];
    const polarSlate = [132, 126, 122];

    let col =
      bandVal < 0.42
        ? mixColor(rustBelt, ochreBelt, bandVal / 0.42)
        : mixColor(ochreBelt, creamZone, (bandVal - 0.42) / 0.58);

    const dLat = (lat + 0.38) / 0.125;
    let dLon = lon - 0.65;
    if (dLon > Math.PI) dLon -= Math.PI * 2;
    if (dLon < -Math.PI) dLon += Math.PI * 2;
    dLon /= 0.24;
    const dist2 = dLat * dLat + dLon * dLon;
    if (dist2 < 1.35) {
      const dist = Math.sqrt(dist2);
      const angle = Math.atan2(dLat, dLon) + (1.2 - dist) * 2.4;
      const swirl = Math.sin(angle * 3 + dist * 6) * 0.15 + 0.5;
      const spotMask = 1 - smoothstep(0.68, 1.15, dist);
      const spotCol = mixColor([182, 64, 42], [228, 122, 78], swirl);
      col = mixColor(col, spotCol, spotMask * 0.92);
    }

    if (absLat > 0.72) {
      col = mixColor(col, polarSlate, smoothstep(0.72, 0.96, absLat) * 0.78);
    }
    return col;
  });
  writePNG(path.join(PLANETS_DIR, 'jupiter.png'), W, H, pixels, 'rgb');
  console.log('  - planets/jupiter.png');
}

// 7. SATURN + SATURN RING
{
  const n1 = createNoise3D(808);
  const pixels = generateSphereTexture(W, H, false, (sx, sy, sz, lat) => {
    const absLat = Math.abs(lat) / (Math.PI * 0.5);
    const fineWarp = n1.fbm(sx * 4, sy * 12, sz * 4, 4) * 0.045;
    const lp = lat + fineWarp;
    const band =
      0.5 +
      Math.sin(lp * 16) * 0.2 +
      Math.sin(lp * 32 + 1.2) * 0.08 +
      Math.cos(lp * 6.5) * 0.16;
    const t = clamp(band, 0, 1);

    const goldDark = [178, 152, 108];
    const goldMid = [220, 198, 150];
    const paleCream = [242, 230, 196];
    let col = t < 0.5 ? mixColor(goldDark, goldMid, t * 2) : mixColor(goldMid, paleCream, (t - 0.5) * 2);

    if (absLat > 0.75) {
      col = mixColor(col, [126, 134, 132], smoothstep(0.75, 0.98, absLat) * 0.65);
    }
    return col;
  });
  writePNG(path.join(PLANETS_DIR, 'saturn.png'), W, H, pixels, 'rgb');
  console.log('  - planets/saturn.png');
}

{
  const rw = 1024;
  const rh = 32;
  const buf = new Uint8Array(rw * rh * 4);
  const rand = mulberry32(809);
  const ringlets = new Float32Array(rw);
  for (let x = 0; x < rw; x++) {
    ringlets[x] =
      0.7 +
      0.18 * Math.sin(x * 0.22) +
      0.12 * Math.sin(x * 0.63 + 1.7) +
      0.08 * (rand() - 0.5);
  }

  for (let x = 0; x < rw; x++) {
    const t = x / (rw - 1);
    let alpha = 0;
    let col = [215, 198, 165];

    if (t < 0.08) {
      alpha = smoothstep(0.02, 0.08, t) * 0.16;
      col = [150, 138, 122];
    } else if (t < 0.24) {
      alpha = (0.16 + 0.16 * smoothstep(0.08, 0.24, t)) * ringlets[x];
      col = [170, 156, 136];
    } else if (t < 0.59) {
      alpha = (0.76 + 0.18 * Math.sin((t - 0.24) * 18)) * ringlets[x];
      col = mixColor([228, 212, 180], [244, 234, 212], ringlets[x] * 0.85);
    } else if (t < 0.66) {
      alpha = 0.035;
      col = [90, 85, 80];
    } else if (t < 0.91) {
      const encke = Math.abs(t - 0.85) < 0.012 ? 0.06 : 1;
      alpha = 0.56 * ringlets[x] * encke;
      col = [208, 194, 168];
    } else if (t > 0.945 && t < 0.968) {
      alpha = 0.34;
      col = [220, 210, 190];
    } else {
      alpha = 0;
    }

    alpha = clamp(alpha, 0, 0.95);
    for (let y = 0; y < rh; y++) {
      const idx = (y * rw + x) * 4;
      buf[idx] = Math.round(col[0]);
      buf[idx + 1] = Math.round(col[1]);
      buf[idx + 2] = Math.round(col[2]);
      buf[idx + 3] = Math.round(alpha * 255);
    }
  }
  writePNG(path.join(PLANETS_DIR, 'saturn_ring.png'), rw, rh, buf, 'rgba');
  console.log('  - planets/saturn_ring.png');
}

// 8. URANUS + URANUS RING
{
  const n = createNoise3D(909);
  const pixels = generateSphereTexture(W, H, false, (sx, sy, sz, lat) => {
    const absLat = Math.abs(lat) / (Math.PI * 0.5);
    const band = Math.sin(lat * 9) * 0.05 + n.fbm(sx * 3, sy * 6, sz * 3, 3) * 0.04;
    const t = clamp(0.5 + band, 0, 1);
    let col = mixColor([136, 206, 218], [182, 232, 240], t);
    if (absLat > 0.62) {
      col = mixColor(col, [212, 244, 248], smoothstep(0.62, 0.95, absLat) * 0.55);
    }
    return col;
  });
  writePNG(path.join(PLANETS_DIR, 'uranus.png'), W, H, pixels, 'rgb');
  console.log('  - planets/uranus.png');
}

{
  const rw = 512;
  const rh = 16;
  const buf = new Uint8Array(rw * rh * 4);
  const ringPositions = [0.22, 0.35, 0.48, 0.62, 0.74, 0.88];
  for (let x = 0; x < rw; x++) {
    const t = x / (rw - 1);
    let alpha = 0;
    for (const p of ringPositions) {
      const width = p > 0.8 ? 0.025 : 0.012;
      const d = Math.abs(t - p) / width;
      if (d < 1) {
        alpha = Math.max(alpha, (1 - d * d) * (p > 0.8 ? 0.42 : 0.22));
      }
    }
    for (let y = 0; y < rh; y++) {
      const idx = (y * rw + x) * 4;
      buf[idx] = 185;
      buf[idx + 1] = 218;
      buf[idx + 2] = 228;
      buf[idx + 3] = Math.round(clamp(alpha, 0, 0.5) * 255);
    }
  }
  writePNG(path.join(PLANETS_DIR, 'uranus_ring.png'), rw, rh, buf, 'rgba');
  console.log('  - planets/uranus_ring.png');
}

// 9. NEPTUNE
{
  const n1 = createNoise3D(1010);
  const n2 = createNoise3D(1011);
  const pixels = generateSphereTexture(W, H, false, (sx, sy, sz, lat, lon) => {
    const warp = n2.fbm(sx * 4, sy * 10, sz * 4, 4) * 0.08;
    const band = Math.sin((lat + warp) * 12) * 0.25 + Math.cos((lat + warp) * 22) * 0.1;
    const t = clamp(0.5 + band + n1.fbm(sx * 5, sy * 9, sz * 5, 4) * 0.16, 0, 1);

    let col = mixColor([36, 72, 178], [76, 128, 228], t);

    const dLat = (lat + 0.34) / 0.11;
    let dLon = lon + 0.8;
    if (dLon > Math.PI) dLon -= Math.PI * 2;
    if (dLon < -Math.PI) dLon += Math.PI * 2;
    dLon /= 0.22;
    const d2 = dLat * dLat + dLon * dLon;
    if (d2 < 1.1) {
      const m = 1 - smoothstep(0.5, 1.05, Math.sqrt(d2));
      col = mixColor(col, [22, 42, 124], m * 0.72);
    }

    const streak = n2.fbm(sx * 3.5, sy * 24, sz * 3.5, 3);
    if (streak > 0.36) {
      col = mixColor(col, [216, 234, 255], smoothstep(0.36, 0.58, streak) * 0.65);
    }

    return col;
  });
  writePNG(path.join(PLANETS_DIR, 'neptune.png'), W, H, pixels, 'rgb');
  console.log('  - planets/neptune.png');
}

console.log('All v2 textures generated successfully!');
