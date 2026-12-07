import * as THREE from 'three';
import { createOrbitCache, computeKeplerPosition, computeOrbitalTelemetry } from '../simulation/OrbitalMechanics.js';

function createRadialRingGeometry(innerRadius, outerRadius, segments = 128) {
  const geo = new THREE.RingGeometry(innerRadius, outerRadius, segments, 1);
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  const v3 = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v3.fromBufferAttribute(pos, i);
    const r = v3.length();
    const u = (r - innerRadius) / (outerRadius - innerRadius);
    uv.setXY(i, THREE.MathUtils.clamp(u, 0, 1), 0.5);
  }
  uv.needsUpdate = true;
  geo.rotateX(-Math.PI / 2);
  return geo;
}

function createAtmosphereRim(radius, colorHex, opacity = 0.24) {
  const geo = new THREE.SphereGeometry(radius * 1.055, 48, 32);
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(colorHex) },
      uOpacity: { value: opacity },
    },
    vertexShader: `
      varying vec3 vNormal;
      varying vec3 vViewDir;
      void main() {
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vNormal = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      uniform float uOpacity;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      void main() {
        float fresnel = pow(1.0 - max(dot(vNormal, vViewDir), 0.0), 3.2);
        gl_FragColor = vec4(uColor, fresnel * uOpacity);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.FrontSide,
  });
  return new THREE.Mesh(geo, mat);
}

/**
 * Night-side city lights overlay for Earth: reveals golden urban lights smoothly across the twilight terminator.
 */
function createNightLightsShell(radius, nightTexture) {
  const geo = new THREE.SphereGeometry(radius * 1.003, 56, 40);
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uNightMap: { value: nightTexture },
    },
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;

      void main() {
        vUv = uv;
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPos = worldPos.xyz;
        vWorldNormal = normalize((modelMatrix * vec4(normal, 0.0)).xyz);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: `
      uniform sampler2D uNightMap;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;

      void main() {
        vec3 toSun = normalize(-vWorldPos);
        float ndotl = dot(normalize(vWorldNormal), toSun);
        // Smooth transition across twilight terminator into full night hemisphere
        float nightMask = smoothstep(0.14, -0.22, ndotl);
        vec3 lights = texture2D(uNightMap, vUv).rgb * nightMask * 1.25;
        float lum = max(lights.r, max(lights.g, lights.b));
        if (lum < 0.008) discard;
        gl_FragColor = vec4(lights, 1.0);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  return new THREE.Mesh(geo, mat);
}

/**
 * Analytic ray-sphere ring shader: planet casts a soft-penumbra eclipse shadow onto its own rings.
 */
function createShadowedRingMaterial(ringTexture, opacity, planetPosUniform, planetRadiusUniform) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uRingMap: { value: ringTexture },
      uOpacity: { value: opacity },
      uPlanetPos: planetPosUniform,
      uPlanetRadius: planetRadiusUniform,
    },
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vWorldPos;

      void main() {
        vUv = uv;
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPos = worldPos.xyz;
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: `
      uniform sampler2D uRingMap;
      uniform float uOpacity;
      uniform vec3 uPlanetPos;
      uniform float uPlanetRadius;

      varying vec2 vUv;
      varying vec3 vWorldPos;

      void main() {
        vec4 texel = texture2D(uRingMap, vUv);
        float alpha = texel.a * uOpacity;
        if (alpha < 0.01) discard;

        // Analytic ray-sphere intersection from ring point toward Sun at origin (0,0,0)
        vec3 toSun = normalize(-vWorldPos);
        vec3 toPlanet = uPlanetPos - vWorldPos;
        float proj = dot(toPlanet, toSun);

        float sunlit = 1.0;
        if (proj > 0.0) {
          vec3 closestVec = toPlanet - toSun * proj;
          float perpDist = length(closestVec);
          // Feathered penumbra edge across planet's limb
          float edgeShadow = smoothstep(uPlanetRadius * 0.93, uPlanetRadius * 1.04, perpDist);
          sunlit = mix(0.09, 1.0, edgeShadow);
        }

        // Subtle solar warmth and slight ambient scatter so shaded rings retain faint structure
        vec3 color = texel.rgb * (0.96 * sunlit + 0.06);
        gl_FragColor = vec4(color, alpha);
      }
    `,
    side: THREE.DoubleSide,
    transparent: true,
    depthWrite: false,
  });
}

/**
 * Analytic ring-casts-shadow-on-planet shell: projects Cassini Division and ring bands onto Saturn's clouds.
 */
function createRingShadowOnPlanetShell(radius, ringTexture, uniforms) {
  const geo = new THREE.SphereGeometry(radius * 1.0025, 56, 40);
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uRingMap: { value: ringTexture },
      uPlanetPos: uniforms.planetPos,
      uRingNormal: uniforms.ringNormal,
      uRingInner: uniforms.ringInner,
      uRingOuter: uniforms.ringOuter,
    },
    vertexShader: `
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;

      void main() {
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPos = worldPos.xyz;
        vWorldNormal = normalize((modelMatrix * vec4(normal, 0.0)).xyz);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: `
      uniform sampler2D uRingMap;
      uniform vec3 uPlanetPos;
      uniform vec3 uRingNormal;
      uniform float uRingInner;
      uniform float uRingOuter;

      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;

      void main() {
        vec3 toSun = normalize(-vWorldPos);
        float ndotl = dot(normalize(vWorldNormal), toSun);
        if (ndotl <= 0.02) discard;

        vec3 n = normalize(uRingNormal);
        float denom = dot(toSun, n);
        if (abs(denom) < 0.001) discard;

        // Intersect ray from surface toward Sun with equatorial ring plane
        float t = dot(uPlanetPos - vWorldPos, n) / denom;
        if (t <= 0.0) discard;

        vec3 hit = vWorldPos + toSun * t;
        float dist = length(hit - uPlanetPos);
        if (dist < uRingInner || dist > uRingOuter) discard;

        float u = clamp((dist - uRingInner) / max(uRingOuter - uRingInner, 0.001), 0.0, 1.0);
        float ringOpacity = texture2D(uRingMap, vec2(u, 0.5)).a;
        float shadowAlpha = ringOpacity * 0.62 * smoothstep(0.02, 0.2, ndotl);
        if (shadowAlpha < 0.01) discard;

        gl_FragColor = vec4(0.02, 0.025, 0.04, shadowAlpha);
      }
    `,
    transparent: true,
    depthWrite: false,
  });
  return new THREE.Mesh(geo, mat);
}

export class Planet {
  constructor(data, textures) {
    this.data = data;
    this.orbitCache = createOrbitCache(data.orbit, data.visual.semiMajorAxis);
    this.baseRadius = data.visual.radius;
    this.scaleMultiplier = 1.0;

    // Root group moves along the Keplerian orbit in heliocentric space
    this.group = new THREE.Group();
    this.group.name = `planet-group-${data.id}`;

    // Scaled body group allows user to adjust visual planet scale smoothly
    this.bodyScaleGroup = new THREE.Group();
    this.group.add(this.bodyScaleGroup);

    // Axial tilt group holds fixed inertial spin-axis orientation (crucial for realistic seasons)
    this.tiltGroup = new THREE.Group();
    const tiltRad = THREE.MathUtils.degToRad(data.real.axialTiltDeg);
    this.tiltGroup.rotation.z = tiltRad;
    this.bodyScaleGroup.add(this.tiltGroup);

    // Main planet sphere with optional bump & roughness maps
    const geometry = new THREE.SphereGeometry(this.baseRadius, 56, 40);
    const matConfig = {
      map: textures.surface,
      roughness: textures.roughness ? 1.0 : data.id === 'earth' ? 0.62 : 0.84,
      metalness: 0.04,
    };
    if (textures.bump) {
      matConfig.bumpMap = textures.bump;
      matConfig.bumpScale = data.bumpScale ?? 0.035;
    }
    if (textures.roughness) {
      matConfig.roughnessMap = textures.roughness;
    }

    const material = new THREE.MeshStandardMaterial(matConfig);
    this.mesh = new THREE.Mesh(geometry, material);
    this.mesh.name = `planet-mesh-${data.id}`;
    this.mesh.userData.bodyId = data.id;
    this.tiltGroup.add(this.mesh);

    // Optional Earth night-side city lights (locked to planet surface rotation)
    this.nightLightsMesh = null;
    if (textures.night) {
      this.nightLightsMesh = createNightLightsShell(this.baseRadius, textures.night);
      this.mesh.add(this.nightLightsMesh);
    }

    // Optional Earth cloud deck
    this.cloudsMesh = null;
    if (textures.clouds) {
      const cloudGeo = new THREE.SphereGeometry(this.baseRadius * 1.016, 48, 32);
      const cloudMat = new THREE.MeshStandardMaterial({
        map: textures.clouds,
        transparent: true,
        opacity: 0.82,
        depthWrite: false,
        roughness: 0.9,
      });
      this.cloudsMesh = new THREE.Mesh(cloudGeo, cloudMat);
      this.tiltGroup.add(this.cloudsMesh);
    }

    // Optional subtle atmospheric Fresnel rim
    this.atmosphereMesh = null;
    if (data.atmosphereGlow) {
      this.atmosphereMesh = createAtmosphereRim(
        this.baseRadius,
        data.atmosphereGlow.color,
        data.atmosphereGlow.opacity
      );
      this.tiltGroup.add(this.atmosphereMesh);
    }

    // Optional planetary ring system with analytic planet-on-ring & ring-on-planet shadows
    this.ringMesh = null;
    this.ringShadowShell = null;
    this._ringUniforms = null;
    if (data.rings && textures.ring) {
      const innerR = this.baseRadius * data.rings.innerRadiusFactor;
      const outerR = this.baseRadius * data.rings.outerRadiusFactor;
      const ringNormalWorld = new THREE.Vector3(0, 1, 0).applyEuler(this.tiltGroup.rotation).normalize();

      this._ringUniforms = {
        planetPos: { value: new THREE.Vector3() },
        planetRadius: { value: this.baseRadius },
        ringNormal: { value: ringNormalWorld },
        ringInner: { value: innerR },
        ringOuter: { value: outerR },
      };

      const ringGeo = createRadialRingGeometry(innerR, outerR, 144);
      const ringMat = createShadowedRingMaterial(
        textures.ring,
        data.rings.opacity,
        this._ringUniforms.planetPos,
        this._ringUniforms.planetRadius
      );
      this.ringMesh = new THREE.Mesh(ringGeo, ringMat);
      this.ringMesh.userData.bodyId = data.id;
      this.tiltGroup.add(this.ringMesh);

      // Cast subtle concentric ring shadows onto Saturn's cloud deck
      if (data.id === 'saturn') {
        this.ringShadowShell = createRingShadowOnPlanetShell(
          this.baseRadius,
          textures.ring,
          this._ringUniforms
        );
        this.tiltGroup.add(this.ringShadowShell);
      }
    }

    // Axial tilt indicator rod (toggled in settings or during seasons/rotation lessons)
    this.axisIndicator = this._createAxisIndicator();
    this.axisIndicator.visible = false;
    this.tiltGroup.add(this.axisIndicator);

    // Padded invisible hitbox for effortless clicking of smaller planets from overview
    const hitRadius = Math.max(this.baseRadius * 1.35, 1.9);
    const hitGeo = new THREE.SphereGeometry(hitRadius, 16, 12);
    const hitMat = new THREE.MeshBasicMaterial({ visible: false });
    this.hitMesh = new THREE.Mesh(hitGeo, hitMat);
    this.hitMesh.userData.bodyId = data.id;
    this.bodyScaleGroup.add(this.hitMesh);

    // Data-driven major moons system (Earth's Moon, Jupiter's Galilean moons, Saturn's Titan & Enceladus)
    this.satellitesGroup = new THREE.Group();
    this.bodyScaleGroup.add(this.satellitesGroup);
    this.satellites = [];
    if (Array.isArray(data.satellites) && data.satellites.length > 0) {
      this._createSatellites(data.satellites, textures.satellites || new Map());
    }

    // Compute initial J2000.0 position
    this.update(0, 0);
  }

  _createAxisIndicator() {
    const ext = this.baseRadius * 1.65;
    const pts = [new THREE.Vector3(0, -ext, 0), new THREE.Vector3(0, ext, 0)];
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    const mat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.85,
    });
    return new THREE.Line(geo, mat);
  }

  _createSatellites(satDefs, satTexturesMap) {
    for (const sat of satDefs) {
      const dist = this.baseRadius * sat.distanceFactor;
      const radius = this.baseRadius * sat.radiusFactor;

      const pivot = new THREE.Group();
      pivot.name = `satellite-pivot-${sat.id}`;
      // For Saturn/Jupiter regular moons, align close to host planet equatorial plane + slight inclination
      const baseTilt = this.data.id === 'earth' ? 0 : this.data.real.axialTiltDeg;
      pivot.rotation.z = THREE.MathUtils.degToRad(baseTilt + sat.inclinationDeg);
      this.satellitesGroup.add(pivot);

      const satTex = satTexturesMap.get(`${sat.id}:surface`) || null;
      const satBump = satTexturesMap.get(`${sat.id}:bump`) || null;

      const matConfig = satTex
        ? {
            map: satTex,
            roughness: 0.92,
            metalness: 0.02,
          }
        : {
            color: new THREE.Color(sat.colorHex || '#cbd5e1'),
            roughness: 0.86,
            metalness: 0.04,
          };

      if (satBump) {
        matConfig.bumpMap = satBump;
        matConfig.bumpScale = sat.bumpScale ?? 0.025;
      }

      const geo = new THREE.SphereGeometry(radius, 28, 20);
      const mat = new THREE.MeshStandardMaterial(matConfig);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(dist, 0, 0);
      pivot.add(mesh);

      // Subtle lunar orbital track
      const orbitPts = [];
      const segs = 72;
      for (let i = 0; i <= segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        orbitPts.push(new THREE.Vector3(Math.cos(a) * dist, 0, Math.sin(a) * dist));
      }
      const orbitGeo = new THREE.BufferGeometry().setFromPoints(orbitPts);
      const orbitMat = new THREE.LineBasicMaterial({
        color: 0x94a3b8,
        transparent: true,
        opacity: this.data.id === 'earth' ? 0.34 : 0.22,
      });
      const orbitLine = new THREE.Line(orbitGeo, orbitMat);
      pivot.add(orbitLine);

      this.satellites.push({
        id: sat.id,
        name: sat.name,
        periodDays: sat.periodDays,
        phaseRad: THREE.MathUtils.degToRad(sat.phaseDeg || 0),
        dist,
        pivot,
        mesh,
        orbitLine,
      });
    }
  }

  setScaleMultiplier(mult) {
    this.scaleMultiplier = mult;
    this.bodyScaleGroup.scale.setScalar(mult);
    if (this._ringUniforms && this.data.rings) {
      this._ringUniforms.planetRadius.value = this.baseRadius * mult;
      this._ringUniforms.ringInner.value =
        this.baseRadius * this.data.rings.innerRadiusFactor * mult;
      this._ringUniforms.ringOuter.value =
        this.baseRadius * this.data.rings.outerRadiusFactor * mult;
    }
  }

  setAxisVisible(visible) {
    this.axisIndicator.visible = Boolean(visible);
  }

  setMoonVisible(visible) {
    this.satellitesGroup.visible = Boolean(visible);
  }

  getVisualRadius() {
    return this.baseRadius * this.scaleMultiplier;
  }

  getWorldPosition(outVec) {
    return outVec.copy(this.group.position);
  }

  getInteractableMesh() {
    return this.hitMesh;
  }

  getTelemetry(elapsedDays) {
    return computeOrbitalTelemetry(this.orbitCache, elapsedDays);
  }

  update(elapsedDays, deltaSeconds) {
    // 1. Keplerian orbital position (zero allocation)
    computeKeplerPosition(this.orbitCache, elapsedDays, this.group.position);

    // Sync ring shadow planet center uniform
    if (this._ringUniforms) {
      this._ringUniforms.planetPos.value.copy(this.group.position);
    }

    // 2. Axial rotation around planet's tilted axis
    const rotHours = this.data.real.rotationPeriodHours;
    if (rotHours !== 0) {
      const rotDays = Math.abs(rotHours) / 24;
      const sign = this.data.real.isRetrograde ? -1 : 1;
      const rawRate = (Math.PI * 2) / Math.max(rotDays, 0.35);
      const visualSpinAngle = sign * elapsedDays * Math.min(rawRate * 0.12, 1.8);
      this.mesh.rotation.y = visualSpinAngle;

      if (this.cloudsMesh) {
        this.cloudsMesh.rotation.y = visualSpinAngle * 1.12;
      }
    }

    // 3. Major satellites (Earth's Moon, Jupiter's Galilean moons, Saturn's Titan & Enceladus)
    if (this.satellites.length > 0 && this.satellitesGroup.visible) {
      for (let i = 0; i < this.satellites.length; i++) {
        const sat = this.satellites[i];
        const angle = sat.phaseRad + (elapsedDays / sat.periodDays) * Math.PI * 2;
        sat.mesh.position.set(
          Math.cos(angle) * sat.dist,
          0,
          -Math.sin(angle) * sat.dist
        );
        // Tidally locked rotation
        sat.mesh.rotation.y = angle + Math.PI;
      }
    }

    void deltaSeconds;
  }

  dispose() {
    this.mesh.geometry.dispose();
    this.mesh.material.dispose();
    this.hitMesh.geometry.dispose();
    this.hitMesh.material.dispose();
    this.axisIndicator.geometry.dispose();
    this.axisIndicator.material.dispose();

    if (this.nightLightsMesh) {
      this.nightLightsMesh.geometry.dispose();
      this.nightLightsMesh.material.dispose();
    }
    if (this.cloudsMesh) {
      this.cloudsMesh.geometry.dispose();
      this.cloudsMesh.material.dispose();
    }
    if (this.atmosphereMesh) {
      this.atmosphereMesh.geometry.dispose();
      this.atmosphereMesh.material.dispose();
    }
    if (this.ringMesh) {
      this.ringMesh.geometry.dispose();
      this.ringMesh.material.dispose();
    }
    if (this.ringShadowShell) {
      this.ringShadowShell.geometry.dispose();
      this.ringShadowShell.material.dispose();
    }
    for (const sat of this.satellites) {
      sat.mesh.geometry.dispose();
      sat.mesh.material.dispose();
      sat.orbitLine.geometry.dispose();
      sat.orbitLine.material.dispose();
    }
    this.satellites.length = 0;
  }
}
