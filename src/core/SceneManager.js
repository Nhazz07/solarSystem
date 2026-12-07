import * as THREE from 'three';

export class SceneManager {
  constructor() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x030610);
    this._setupLighting();
  }

  _setupLighting() {
    // Primary sunlight radiating from the center of the solar system (origin)
    // decay = 0 ensures outer planets remain richly illuminated across artistic orbital distances
    this.sunLight = new THREE.PointLight(0xfff5e4, 3.2, 0, 0);
    this.sunLight.position.set(0, 0, 0);
    this.scene.add(this.sunLight);

    // Subtle cosmic starlight bounce so night hemispheres retain slight readable depth
    this.ambientLight = new THREE.AmbientLight(0x4b6899, 0.24);
    this.scene.add(this.ambientLight);

    // Gentle cool-warm hemisphere fill for subtle 3D form clarity
    this.hemiLight = new THREE.HemisphereLight(0x7ca2d6, 0x0b1120, 0.18);
    this.scene.add(this.hemiLight);
  }

  add(object) {
    this.scene.add(object);
  }

  remove(object) {
    this.scene.remove(object);
  }

  dispose() {
    this.scene.traverse((obj) => {
      if (obj.geometry) {
        obj.geometry.dispose();
      }
      if (obj.material) {
        if (Array.isArray(obj.material)) {
          obj.material.forEach((m) => m.dispose());
        } else {
          obj.material.dispose();
        }
      }
    });
    this.scene.clear();
  }
}
