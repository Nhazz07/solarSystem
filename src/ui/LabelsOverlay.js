import * as THREE from 'three';
import { CELESTIAL_BODIES, BODY_BY_ID } from '../solar-system/planetData.js';
import { formatNumber } from '../utils/formatters.js';

export class LabelsOverlay {
  constructor(containerEl, onSelectBody) {
    this.container = containerEl;
    this.onSelectBody = onSelectBody;
    this.visible = true;
    this.orbitsVisible = true;
    this.selectedId = null;

    this.items = new Map();
    this._projVec = new THREE.Vector3();
    this._worldPos = new THREE.Vector3();

    this.periLabelEl = null;
    this.aphLabelEl = null;

    this._buildLabels();
  }

  _buildLabels() {
    const frag = document.createDocumentFragment();
    for (const body of CELESTIAL_BODIES) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `planet-label${body.isStar ? ' is-star' : ''}`;
      btn.dataset.bodyId = body.id;
      btn.setAttribute('aria-label', `Select ${body.name}`);
      btn.innerHTML = `<span class="label-dot" style="background:${body.colorHex}"></span><span class="label-text">${body.name}</span>`;

      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (this.onSelectBody) this.onSelectBody(body.id);
      });

      frag.appendChild(btn);
      this.items.set(body.id, { el: btn, data: body });
    }

    // Perihelion & Aphelion micro-badges (displayed for selected planet's orbit)
    this.periLabelEl = document.createElement('div');
    this.periLabelEl.className = 'apsis-label apsis-peri';
    this.periLabelEl.style.opacity = '0';
    frag.appendChild(this.periLabelEl);

    this.aphLabelEl = document.createElement('div');
    this.aphLabelEl.className = 'apsis-label apsis-aph';
    this.aphLabelEl.style.opacity = '0';
    frag.appendChild(this.aphLabelEl);

    this.container.appendChild(frag);
  }

  setVisible(visible) {
    this.visible = Boolean(visible);
    for (const item of this.items.values()) {
      item.el.style.display = this.visible ? 'inline-flex' : 'none';
    }
  }

  setOrbitsVisible(visible) {
    this.orbitsVisible = Boolean(visible);
    if (!this.orbitsVisible) {
      this._hideApsides();
    }
  }

  setSelected(bodyId) {
    this.selectedId = bodyId || null;
    for (const [id, item] of this.items.entries()) {
      item.el.classList.toggle('active', id === this.selectedId);
    }

    const data = this.selectedId ? BODY_BY_ID.get(this.selectedId) : null;
    if (data && !data.isStar) {
      this.periLabelEl.innerHTML = `<span class="apsis-dot"></span><span>Perihelion · ${formatNumber(
        data.real.perihelionMillionKm,
        1
      )}M km</span>`;
      this.aphLabelEl.innerHTML = `<span class="apsis-dot"></span><span>Aphelion · ${formatNumber(
        data.real.aphelionMillionKm,
        1
      )}M km</span>`;
    } else {
      this._hideApsides();
    }
  }

  _hideApsides() {
    if (this.periLabelEl) this.periLabelEl.style.opacity = '0';
    if (this.aphLabelEl) this.aphLabelEl.style.opacity = '0';
  }

  _projectElement(el, worldVec, camera, halfW, halfH, yLift = 0) {
    this._projVec.copy(worldVec);
    this._projVec.y += yLift;
    this._projVec.project(camera);

    if (
      this._projVec.z > 1 ||
      this._projVec.z < -1 ||
      this._projVec.x < -1.12 ||
      this._projVec.x > 1.12 ||
      this._projVec.y < -1.12 ||
      this._projVec.y > 1.12
    ) {
      el.style.opacity = '0';
      el.style.pointerEvents = 'none';
      return;
    }

    const x = this._projVec.x * halfW + halfW;
    const y = -this._projVec.y * halfH + halfH;
    el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -100%)`;
    el.style.opacity = '1';
    if (el.tagName === 'BUTTON') {
      el.style.pointerEvents = 'auto';
    }
  }

  update(solarSystem, camera, viewportWidth, viewportHeight) {
    if (viewportWidth <= 0 || viewportHeight <= 0) return;

    const halfW = viewportWidth * 0.5;
    const halfH = viewportHeight * 0.5;

    if (this.visible) {
      for (const [id, item] of this.items.entries()) {
        const body = solarSystem.getBody(id);
        if (!body) continue;
        body.getWorldPosition(this._worldPos);
        this._projectElement(
          item.el,
          this._worldPos,
          camera,
          halfW,
          halfH,
          body.getVisualRadius() * 1.25 + 0.65
        );
      }
    }

    // Project Perihelion & Aphelion labels for the currently selected planet
    if (this.selectedId && this.orbitsVisible) {
      const orbit = solarSystem.getOrbit(this.selectedId);
      if (orbit) {
        const { perihelion, aphelion } = orbit.getApsides();
        this._projectElement(this.periLabelEl, perihelion, camera, halfW, halfH, 1.35);
        this._projectElement(this.aphLabelEl, aphelion, camera, halfW, halfH, 1.35);
      } else {
        this._hideApsides();
      }
    } else {
      this._hideApsides();
    }
  }

  dispose() {
    this.container.innerHTML = '';
    this.items.clear();
  }
}
