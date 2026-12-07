import * as THREE from 'three';
import { createRadialGlowTexture } from '../utils/ProceduralTextures.js';

export class Sun {
  constructor(data, texture) {
    this.data = data;
    this.group = new THREE.Group();
    this.group.name = 'Sun';

    const radius = data.visual.radius;
    this.baseRadius = radius;

    // Animated solar photosphere shader with subtle plasma boiling & limb darkening
    const geometry = new THREE.SphereGeometry(radius, 64, 48);
    this.uniforms = {
      uMap: { value: texture },
      uTime: { value: 0 },
    };

    const material = new THREE.ShaderMaterial({
      uniforms: this.uniforms,
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vViewDir;

        void main() {
          vUv = uv;
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vNormal = normalize(normalMatrix * normal);
          vViewDir = normalize(-mvPos.xyz);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        uniform sampler2D uMap;
        uniform float uTime;

        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vViewDir;

        void main() {
          // Subtle convective plasma flow using dual counter-drifting photosphere samples
          float t = uTime * 0.018;
          vec2 warp = vec2(
            sin(vUv.y * 16.0 + uTime * 0.45) * 0.0045,
            cos(vUv.x * 18.0 - uTime * 0.38) * 0.0045
          );
          vec2 uvA = vec2(fract(vUv.x + t), clamp(vUv.y + warp.y, 0.002, 0.998));
          vec2 uvB = vec2(fract(vUv.x - t * 0.65 + warp.x), clamp(vUv.y - warp.y * 0.7, 0.002, 0.998));

          vec3 texA = texture2D(uMap, uvA).rgb;
          vec3 texB = texture2D(uMap, uvB).rgb;
          vec3 photosphere = mix(texA, texB, 0.36);

          // Subtle granulation pulse
          float pulse = 0.96 + 0.06 * sin(vUv.x * 28.0 + uTime * 0.9) * cos(vUv.y * 22.0 - uTime * 0.7);
          photosphere *= pulse;

          // Physical solar limb darkening + warm chromospheric edge glow
          float ndotv = max(dot(normalize(vNormal), normalize(vViewDir)), 0.0);
          float limb = pow(ndotv, 0.38);
          vec3 edgeTint = vec3(1.0, 0.42, 0.08);
          vec3 color = mix(edgeTint * 0.95, photosphere * 1.18, limb);

          // Thin hot chromosphere rim
          float rim = pow(1.0 - ndotv, 3.6);
          color += vec3(1.0, 0.62, 0.18) * rim * 0.55;

          gl_FragColor = vec4(color, 1.0);
        }
      `,
    });

    this.mesh = new THREE.Mesh(geometry, material);
    this.mesh.name = 'sun-mesh';
    this.mesh.userData.bodyId = data.id;
    this.group.add(this.mesh);

    // Subtle inner corona halo
    this.innerCoronaTex = createRadialGlowTexture(
      [
        [0.0, 'rgba(255, 240, 185, 0.85)'],
        [0.32, 'rgba(253, 186, 56, 0.42)'],
        [0.65, 'rgba(234, 88, 12, 0.12)'],
        [1.0, 'rgba(234, 88, 12, 0)'],
      ],
      256
    );
    const innerSpriteMat = new THREE.SpriteMaterial({
      map: this.innerCoronaTex,
      color: 0xffd27d,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.innerCorona = new THREE.Sprite(innerSpriteMat);
    this.innerCorona.scale.set(radius * 3.1, radius * 3.1, 1);
    this.group.add(this.innerCorona);

    // Subtle wide atmospheric corona glow
    this.outerCoronaTex = createRadialGlowTexture(
      [
        [0.0, 'rgba(255, 200, 90, 0.28)'],
        [0.45, 'rgba(249, 115, 22, 0.08)'],
        [1.0, 'rgba(249, 115, 22, 0)'],
      ],
      256
    );
    const outerSpriteMat = new THREE.SpriteMaterial({
      map: this.outerCoronaTex,
      color: 0xffb347,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.outerCorona = new THREE.Sprite(outerSpriteMat);
    this.outerCorona.scale.set(radius * 5.2, radius * 5.2, 1);
    this.group.add(this.outerCorona);

    this.mesh.rotation.z = THREE.MathUtils.degToRad(data.real.axialTiltDeg);
    this.worldPosition = new THREE.Vector3(0, 0, 0);
  }

  getVisualRadius() {
    return this.baseRadius;
  }

  getWorldPosition(outVec) {
    return outVec.set(0, 0, 0);
  }

  getInteractableMesh() {
    return this.mesh;
  }

  update(elapsedDays, deltaSeconds = 0) {
    // Smooth real-time solar plasma turbulence & subtle corona breathing
    this.uniforms.uTime.value += deltaSeconds;
    const breath = 1 + Math.sin(this.uniforms.uTime.value * 1.15) * 0.025;
    this.innerCorona.scale.set(
      this.baseRadius * 3.1 * breath,
      this.baseRadius * 3.1 * breath,
      1
    );

    // Solar equatorial sidereal rotation (~25.38 days)
    const rotationDays = this.data.real.rotationPeriodHours / 24;
    this.mesh.rotation.y = (elapsedDays / rotationDays) * Math.PI * 2 * 0.25;
  }

  dispose() {
    this.mesh.geometry.dispose();
    this.mesh.material.dispose();
    this.innerCorona.material.dispose();
    this.outerCorona.material.dispose();
    this.innerCoronaTex.dispose();
    this.outerCoronaTex.dispose();
  }
}
