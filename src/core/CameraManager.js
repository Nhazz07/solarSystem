import * as THREE from 'three';

export class CameraManager {
  constructor(width, height) {
    this.camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 4000);
    this.defaultPosition = new THREE.Vector3(0, 88, 168);
    this.defaultTarget = new THREE.Vector3(0, 0, 0);
    this.camera.position.copy(this.defaultPosition);
    this.camera.lookAt(this.defaultTarget);
  }

  resize(width, height) {
    if (width <= 0 || height <= 0) return;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
  }
}
