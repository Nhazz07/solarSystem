import * as THREE from 'three';
import { CELESTIAL_BODIES } from './planetData.js';
import { Sun } from './Sun.js';
import { Planet } from './Planet.js';
import { Orbit } from './Orbit.js';
import { Starfield } from './Starfield.js';
import { AsteroidBelt } from './AsteroidBelt.js';

export class SolarSystem {
  constructor(textureManager) {
    this.textureManager = textureManager;
    this.group = new THREE.Group();
    this.group.name = 'SolarSystemRoot';

    this.sun = null;
    this.planets = new Map(); // id -> Planet
    this.bodies = new Map(); // id -> Sun | Planet
    this.orbits = new Map(); // id -> Orbit
    this.starfield = null;
    this.asteroidBelt = null;
    this.interactableMeshes = [];
  }

  async init(onProgress) {
    const entries = [];
    for (const body of CELESTIAL_BODIES) {
      entries.push({
        key: `${body.id}:surface`,
        path: body.texturePath,
        label: body.name,
        fallback: { colorHex: body.colorHex, accentHex: body.accentHex },
      });
      if (body.bumpTexturePath) {
        entries.push({
          key: `${body.id}:bump`,
          path: body.bumpTexturePath,
          label: `${body.name} Topography`,
          fallback: { colorHex: '#808080', accentHex: '#606060', isDataMap: true },
        });
      }
      if (body.roughnessTexturePath) {
        entries.push({
          key: `${body.id}:roughness`,
          path: body.roughnessTexturePath,
          label: `${body.name} Oceans`,
          fallback: { colorHex: '#b0b0b0', accentHex: '#909090', isDataMap: true },
        });
      }
      if (body.nightTexturePath) {
        entries.push({
          key: `${body.id}:night`,
          path: body.nightTexturePath,
          label: `${body.name} Night Lights`,
          fallback: { colorHex: '#000000', accentHex: '#000000' },
        });
      }
      if (body.cloudsTexturePath) {
        entries.push({
          key: `${body.id}:clouds`,
          path: body.cloudsTexturePath,
          label: `${body.name} Clouds`,
          fallback: { colorHex: '#ffffff', accentHex: '#cbd5e1' },
        });
      }
      if (body.rings) {
        entries.push({
          key: `${body.id}:ring`,
          path: body.rings.texturePath,
          label: `${body.name} Rings`,
          fallback: { colorHex: body.colorHex, accentHex: body.accentHex, isRing: true },
        });
      }
      if (Array.isArray(body.satellites)) {
        for (const sat of body.satellites) {
          if (sat.texturePath) {
            entries.push({
              key: `${body.id}:sat:${sat.id}:surface`,
              path: sat.texturePath,
              label: sat.name,
              fallback: { colorHex: sat.colorHex || '#cbd5e1', accentHex: '#64748b' },
            });
          }
          if (sat.bumpTexturePath) {
            entries.push({
              key: `${body.id}:sat:${sat.id}:bump`,
              path: sat.bumpTexturePath,
              label: `${sat.name} Relief`,
              fallback: { colorHex: '#808080', accentHex: '#606060', isDataMap: true },
            });
          }
        }
      }
    }

    const loadedTextures = await this.textureManager.preloadAll(entries, onProgress);

    // 1. Starfield
    this.starfield = new Starfield(3800);
    this.group.add(this.starfield.group);

    // 2. Instanced Main Asteroid Belt (1 draw call)
    this.asteroidBelt = new AsteroidBelt(1200);
    this.group.add(this.asteroidBelt.group);

    // 3. Sun, Planets, Satellites & Inclined Keplerian Orbits
    for (const data of CELESTIAL_BODIES) {
      if (data.isStar) {
        this.sun = new Sun(data, loadedTextures.get(`${data.id}:surface`));
        this.group.add(this.sun.group);
        this.bodies.set(data.id, this.sun);
        this.interactableMeshes.push(this.sun.getInteractableMesh());
      } else {
        const satMap = new Map();
        if (Array.isArray(data.satellites)) {
          for (const sat of data.satellites) {
            const surf = loadedTextures.get(`${data.id}:sat:${sat.id}:surface`);
            const bump = loadedTextures.get(`${data.id}:sat:${sat.id}:bump`);
            if (surf) satMap.set(`${sat.id}:surface`, surf);
            if (bump) satMap.set(`${sat.id}:bump`, bump);
          }
        }

        const textures = {
          surface: loadedTextures.get(`${data.id}:surface`),
          bump: loadedTextures.get(`${data.id}:bump`) || null,
          roughness: loadedTextures.get(`${data.id}:roughness`) || null,
          night: loadedTextures.get(`${data.id}:night`) || null,
          clouds: loadedTextures.get(`${data.id}:clouds`) || null,
          ring: loadedTextures.get(`${data.id}:ring`) || null,
          satellites: satMap,
        };

        const planet = new Planet(data, textures);
        this.group.add(planet.group);
        this.planets.set(data.id, planet);
        this.bodies.set(data.id, planet);
        this.interactableMeshes.push(planet.getInteractableMesh());

        const orbit = new Orbit(data.id, planet.orbitCache, data.orbitColor || '#38bdf8');
        this.group.add(orbit.group);
        this.orbits.set(data.id, orbit);
      }
    }
  }

  getBody(id) {
    return this.bodies.get(id) || null;
  }

  getOrbit(id) {
    return this.orbits.get(id) || null;
  }

  getInteractableMeshes() {
    return this.interactableMeshes;
  }

  applySettings(state) {
    for (const orbit of this.orbits.values()) {
      orbit.setVisible(state.showOrbits);
    }
    for (const planet of this.planets.values()) {
      planet.setAxisVisible(state.showAxialTilt);
      planet.setMoonVisible(state.showMoon);
      planet.setScaleMultiplier(state.planetScaleMultiplier);
    }
    if (this.asteroidBelt) {
      this.asteroidBelt.setVisible(state.showAsteroidBelt);
    }
  }

  setHighlightedBody(selectedId, hoveredId = null) {
    for (const [id, orbit] of this.orbits.entries()) {
      const isSelected = id === selectedId;
      const isHighlighted = isSelected || id === hoveredId;
      orbit.setHighlighted(isHighlighted, isSelected);
    }
  }

  update(elapsedDays, deltaSeconds) {
    if (this.sun) {
      this.sun.update(elapsedDays, deltaSeconds);
    }
    for (const planet of this.planets.values()) {
      planet.update(elapsedDays, deltaSeconds);
    }
    if (this.asteroidBelt) {
      this.asteroidBelt.update(elapsedDays);
    }
  }

  dispose() {
    if (this.starfield) this.starfield.dispose();
    if (this.asteroidBelt) this.asteroidBelt.dispose();
    if (this.sun) this.sun.dispose();
    for (const planet of this.planets.values()) planet.dispose();
    for (const orbit of this.orbits.values()) orbit.dispose();
    this.planets.clear();
    this.bodies.clear();
    this.orbits.clear();
    this.interactableMeshes.length = 0;
  }
}
