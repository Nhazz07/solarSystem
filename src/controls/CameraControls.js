import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import gsap from 'gsap';

export class CameraControls {
  constructor(camera, domElement) {
    this.camera = camera;
    this.domElement = domElement;

    this.controls = new OrbitControls(camera, domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.065;
    this.controls.rotateSpeed = 0.72;
    this.controls.zoomSpeed = 0.95;
    this.controls.panSpeed = 0.75;
    this.controls.minDistance = 2.6;
    this.controls.maxDistance = 560;

    this.overviewPos = new THREE.Vector3(0, 88, 168);
    this.overviewTarget = new THREE.Vector3(0, 0, 0);

    this.focusedBody = null;
    this._lastBodyPos = new THREE.Vector3();
    this._currBodyPos = new THREE.Vector3();
    this._deltaPos = new THREE.Vector3();
    this._desiredCamPos = new THREE.Vector3();
    this._isTransitioning = false;
    this._activeTween = null;
  }

  _cancelTween() {
    if (this._activeTween) {
      this._activeTween.kill();
      this._activeTween = null;
    }
    this._isTransitioning = false;
  }

  focusOnBody(body, options = {}) {
    if (!body) return;
    this._cancelTween();

    this.focusedBody = body;
    body.getWorldPosition(this._lastBodyPos);

    const radius = body.getVisualRadius();
    const hasRings = Boolean(body.data?.rings);
    const distFactor = options.distanceFactor || (body.data.isStar ? 4.0 : hasRings ? 5.2 : 4.4);
    const viewDist = Math.max(radius * distFactor, 4.8);

    // Position camera slightly illuminated side + gentle elevation
    const dir = this._currBodyPos.copy(this._lastBodyPos);
    if (dir.lengthSq() < 0.001) {
      dir.set(0.55, 0.36, 0.75).normalize();
    } else {
      // Angle ~35 deg offset from Sun-planet vector so day/night terminator is clearly visible
      dir.normalize();
      const sideX = -dir.z;
      const sideZ = dir.x;
      dir.set(
        dir.x * 0.45 + sideX * 0.82,
        0.34,
        dir.z * 0.45 + sideZ * 0.82
      ).normalize();
    }

    this._desiredCamPos.copy(this._lastBodyPos).addScaledVector(dir, viewDist);
    this.controls.minDistance = Math.max(radius * 1.6, 2.0);

    const startCam = this.camera.position.clone();
    const startTarget = this.controls.target.clone();
    const relativeEndOffset = this._desiredCamPos.clone().sub(this._lastBodyPos);

    const proxy = { t: 0 };
    this._isTransitioning = true;
    const duration = options.duration ?? 1.1;

    this._activeTween = gsap.to(proxy, {
      t: 1,
      duration,
      ease: 'power3.inOut',
      onUpdate: () => {
        if (!this.focusedBody) return;
        this.focusedBody.getWorldPosition(this._currBodyPos);
        const goalCamX = this._currBodyPos.x + relativeEndOffset.x;
        const goalCamY = this._currBodyPos.y + relativeEndOffset.y;
        const goalCamZ = this._currBodyPos.z + relativeEndOffset.z;

        this.camera.position.set(
          THREE.MathUtils.lerp(startCam.x, goalCamX, proxy.t),
          THREE.MathUtils.lerp(startCam.y, goalCamY, proxy.t),
          THREE.MathUtils.lerp(startCam.z, goalCamZ, proxy.t)
        );
        this.controls.target.set(
          THREE.MathUtils.lerp(startTarget.x, this._currBodyPos.x, proxy.t),
          THREE.MathUtils.lerp(startTarget.y, this._currBodyPos.y, proxy.t),
          THREE.MathUtils.lerp(startTarget.z, this._currBodyPos.z, proxy.t)
        );
        this._lastBodyPos.copy(this._currBodyPos);
      },
      onComplete: () => {
        this._isTransitioning = false;
        this._activeTween = null;
        if (this.focusedBody) {
          this.focusedBody.getWorldPosition(this._lastBodyPos);
        }
      },
    });
  }

  moveToView(posArray, targetArray = [0, 0, 0], duration = 1.15) {
    this._cancelTween();
    this.focusedBody = null;
    this.controls.minDistance = 4.0;

    const startCam = this.camera.position.clone();
    const startTarget = this.controls.target.clone();
    const endCam = new THREE.Vector3(posArray[0], posArray[1], posArray[2]);
    const endTarget = new THREE.Vector3(targetArray[0], targetArray[1], targetArray[2]);

    const proxy = { t: 0 };
    this._isTransitioning = true;

    this._activeTween = gsap.to(proxy, {
      t: 1,
      duration,
      ease: 'power3.inOut',
      onUpdate: () => {
        this.camera.position.lerpVectors(startCam, endCam, proxy.t);
        this.controls.target.lerpVectors(startTarget, endTarget, proxy.t);
      },
      onComplete: () => {
        this._isTransitioning = false;
        this._activeTween = null;
      },
    });
  }

  resetOverview(duration = 1.15) {
    this.moveToView(
      [this.overviewPos.x, this.overviewPos.y, this.overviewPos.z],
      [this.overviewTarget.x, this.overviewTarget.y, this.overviewTarget.z],
      duration
    );
  }

  clearFocus() {
    this.focusedBody = null;
    this.controls.minDistance = 4.0;
  }

  update() {
    // Follow moving planet seamlessly without fighting user orbit/zoom controls
    if (this.focusedBody && !this._isTransitioning) {
      this.focusedBody.getWorldPosition(this._currBodyPos);
      this._deltaPos.subVectors(this._currBodyPos, this._lastBodyPos);
      this.camera.position.add(this._deltaPos);
      this.controls.target.add(this._deltaPos);
      this._lastBodyPos.copy(this._currBodyPos);
    }

    this.controls.update();
  }

  dispose() {
    this._cancelTween();
    this.controls.dispose();
  }
}
