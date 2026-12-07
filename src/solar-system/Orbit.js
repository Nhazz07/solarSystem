import * as THREE from 'three';
import { sampleOrbitEllipse, computeApsides } from '../simulation/OrbitalMechanics.js';

export class Orbit {
  constructor(bodyId, orbitCache, colorHex = '#38bdf8') {
    this.bodyId = bodyId;
    this.baseColor = new THREE.Color(colorHex);
    this.highlightColor = new THREE.Color('#38bdf8');
    this.apsides = computeApsides(orbitCache);

    this.group = new THREE.Group();
    this.group.name = `orbit-group-${bodyId}`;

    // Primary Keplerian ellipse path
    const points = sampleOrbitEllipse(orbitCache, 220);
    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    const material = new THREE.LineBasicMaterial({
      color: this.baseColor,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
    });

    this.line = new THREE.Line(geometry, material);
    this.line.name = `orbit-${bodyId}`;
    this.group.add(this.line);

    // Perihelion & Aphelion visual markers + faint dashed Line of Apsides (shown when selected)
    this.apsidesGroup = new THREE.Group();
    this.apsidesGroup.visible = false;
    this.group.add(this.apsidesGroup);

    const markerRadius = Math.max(0.35, Math.min(1.05, orbitCache.a * 0.015));
    const markerGeo = new THREE.OctahedronGeometry(markerRadius, 0);

    const periMat = new THREE.MeshBasicMaterial({ color: 0x34d399 });
    this.periMarker = new THREE.Mesh(markerGeo, periMat);
    this.periMarker.position.copy(this.apsides.perihelion);
    this.apsidesGroup.add(this.periMarker);

    const aphMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
    this.aphMarker = new THREE.Mesh(markerGeo, aphMat);
    this.aphMarker.position.copy(this.apsides.aphelion);
    this.apsidesGroup.add(this.aphMarker);

    // Dashed Line of Apsides spanning Perihelion through Sun to Aphelion
    const axisGeo = new THREE.BufferGeometry().setFromPoints([
      this.apsides.perihelion,
      this.apsides.aphelion,
    ]);
    const axisMat = new THREE.LineDashedMaterial({
      color: 0x94a3b8,
      transparent: true,
      opacity: 0.34,
      dashSize: Math.max(0.8, orbitCache.a * 0.04),
      gapSize: Math.max(0.6, orbitCache.a * 0.03),
      depthWrite: false,
    });
    this.apsidesLine = new THREE.Line(axisGeo, axisMat);
    this.apsidesLine.computeLineDistances();
    this.apsidesGroup.add(this.apsidesLine);

    this._markerGeo = markerGeo;
    this._orbitsVisible = true;
    this._selected = false;
  }

  getApsides() {
    return this.apsides;
  }

  setVisible(visible) {
    this._orbitsVisible = Boolean(visible);
    this.line.visible = this._orbitsVisible;
    this.apsidesGroup.visible = this._orbitsVisible && this._selected;
  }

  setHighlighted(highlighted, isSelected = false) {
    this._selected = Boolean(isSelected);
    if (highlighted) {
      this.line.material.opacity = 0.85;
      this.line.material.color.copy(this.highlightColor);
    } else {
      this.line.material.opacity = 0.28;
      this.line.material.color.copy(this.baseColor);
    }
    this.apsidesGroup.visible = this._orbitsVisible && this._selected;
  }

  dispose() {
    this.line.geometry.dispose();
    this.line.material.dispose();
    this._markerGeo.dispose();
    this.periMarker.material.dispose();
    this.aphMarker.material.dispose();
    this.apsidesLine.geometry.dispose();
    this.apsidesLine.material.dispose();
  }
}
