import * as THREE from 'three';

export class InteractionManager {
  constructor(domElement, camera, getInteractables, callbacks) {
    this.domElement = domElement;
    this.camera = camera;
    this.getInteractables = getInteractables;
    this.callbacks = callbacks || {};

    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2();
    this._downPos = { x: 0, y: 0 };
    this._hoveredId = null;

    this._onPointerDown = this._onPointerDown.bind(this);
    this._onPointerUp = this._onPointerUp.bind(this);
    this._onPointerMove = this._onPointerMove.bind(this);
    this._onPointerLeave = this._onPointerLeave.bind(this);

    this.domElement.addEventListener('pointerdown', this._onPointerDown);
    this.domElement.addEventListener('pointerup', this._onPointerUp);
    this.domElement.addEventListener('pointermove', this._onPointerMove);
    this.domElement.addEventListener('pointerleave', this._onPointerLeave);
  }

  _updatePointer(event) {
    const rect = this.domElement.getBoundingClientRect();
    this.pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
  }

  _hitTest(event) {
    this._updatePointer(event);
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const meshes = this.getInteractables();
    const hits = this.raycaster.intersectObjects(meshes, false);
    if (hits.length > 0) {
      return hits[0].object.userData.bodyId || null;
    }
    return null;
  }

  _onPointerDown(event) {
    this._downPos.x = event.clientX;
    this._downPos.y = event.clientY;
  }

  _onPointerUp(event) {
    if (event.button !== 0) return;
    const dx = event.clientX - this._downPos.x;
    const dy = event.clientY - this._downPos.y;
    if (dx * dx + dy * dy > 36) return; // Ignore orbit drags (> 6px movement)

    const bodyId = this._hitTest(event);
    if (bodyId && this.callbacks.onSelect) {
      this.callbacks.onSelect(bodyId);
    }
  }

  _onPointerMove(event) {
    // Only hover-test for mouse/pen pointers
    if (event.pointerType === 'touch') return;
    const bodyId = this._hitTest(event);

    if (bodyId !== this._hoveredId) {
      this._hoveredId = bodyId;
      this.domElement.style.cursor = bodyId ? 'pointer' : 'grab';
      if (this.callbacks.onHover) {
        this.callbacks.onHover(bodyId, event.clientX, event.clientY);
      }
    } else if (bodyId && this.callbacks.onHoverMove) {
      this.callbacks.onHoverMove(bodyId, event.clientX, event.clientY);
    }
  }

  _onPointerLeave() {
    if (this._hoveredId !== null) {
      this._hoveredId = null;
      this.domElement.style.cursor = 'grab';
      if (this.callbacks.onHover) {
        this.callbacks.onHover(null, 0, 0);
      }
    }
  }

  dispose() {
    this.domElement.removeEventListener('pointerdown', this._onPointerDown);
    this.domElement.removeEventListener('pointerup', this._onPointerUp);
    this.domElement.removeEventListener('pointermove', this._onPointerMove);
    this.domElement.removeEventListener('pointerleave', this._onPointerLeave);
  }
}
