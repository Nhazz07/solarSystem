import './style.css';
import { SceneManager } from './core/SceneManager.js';
import { CameraManager } from './core/CameraManager.js';
import { Renderer } from './core/Renderer.js';
import { AnimationLoop } from './core/AnimationLoop.js';
import { TextureManager } from './utils/TextureManager.js';
import { SolarSystem } from './solar-system/SolarSystem.js';
import { CELESTIAL_BODIES, BODY_BY_ID, REFERENCE_EPOCH } from './solar-system/planetData.js';
import { SimulationController } from './simulation/SimulationController.js';
import { CameraControls } from './controls/CameraControls.js';
import { InteractionManager } from './controls/InteractionManager.js';
import { LoadingScreen } from './ui/LoadingScreen.js';
import { LabelsOverlay } from './ui/LabelsOverlay.js';
import { Sidebar } from './ui/Sidebar.js';
import { Toolbar } from './ui/Toolbar.js';
import { PlanetDetails } from './ui/PlanetDetails.js';
import { LearningPanel } from './ui/LearningPanel.js';
import { PlanetComparison } from './comparison/PlanetComparison.js';
import { QuizModal } from './ui/QuizModal.js';
import { iconSvg, escapeHtml, isTypingInInput } from './utils/dom.js';
import { formatNumber } from './utils/formatters.js';

class SolarisApp {
  constructor() {
    this.viewportEl = document.getElementById('viewport-container');
    this.canvasEl = document.getElementById('solaris-canvas');
    this.labelsEl = document.getElementById('labels-layer');
    this.tooltipEl = document.getElementById('canvas-tooltip');
    this.demoBannerEl = document.getElementById('demo-banner');
    this.scaleInfoBtn = document.getElementById('scale-info-btn');
    this.webglFallbackEl = document.getElementById('webgl-fallback');
    this.modalBackdropEl = document.getElementById('modal-backdrop');
    this.modalContainerEl = document.getElementById('modal-container');

    this.loadingScreen = new LoadingScreen();
    this.simController = new SimulationController();

    this.webglReady = false;
    this.activeModal = null;
    this.hoveredBodyId = null;
    this._hudTimer = 0;

    // 3D engine references
    this.sceneManager = null;
    this.cameraManager = null;
    this.renderer = null;
    this.animationLoop = null;
    this.textureManager = null;
    this.solarSystem = null;
    this.cameraControls = null;
    this.interactionManager = null;
    this.labelsOverlay = null;

    // UI references
    this.sidebar = null;
    this.toolbar = null;
    this.planetDetails = null;
    this.learningPanel = null;
    this.planetComparison = null;
    this.quizModal = null;

    this._onResize = this._onResize.bind(this);
    this._onKeyDown = this._onKeyDown.bind(this);
    this._onFullscreenChange = this._onFullscreenChange.bind(this);
    this._onBeforeUnload = this._onBeforeUnload.bind(this);
  }

  async init() {
    this._initUI();
    this._bindGlobalEvents();

    if (!Renderer.isWebGLAvailable()) {
      this.webglFallbackEl.classList.remove('hidden');
      this.loadingScreen.hide();
      return;
    }

    try {
      const width = this.viewportEl.clientWidth || window.innerWidth;
      const height = this.viewportEl.clientHeight || window.innerHeight;

      this.sceneManager = new SceneManager();
      this.cameraManager = new CameraManager(width, height);
      this.renderer = new Renderer(this.canvasEl, width, height);
      this.textureManager = new TextureManager(this.renderer.getMaxAnisotropy());
      this.solarSystem = new SolarSystem(this.textureManager);

      await this.solarSystem.init((progress, label) => {
        this.loadingScreen.setProgress(progress, label);
      });

      this.sceneManager.add(this.solarSystem.group);
      this.solarSystem.applySettings(this.simController.state);

      this.cameraControls = new CameraControls(
        this.cameraManager.camera,
        this.canvasEl
      );

      this.interactionManager = new InteractionManager(
        this.canvasEl,
        this.cameraManager.camera,
        () => this.solarSystem.getInteractableMeshes(),
        {
          onSelect: (bodyId) => this.selectBody(bodyId, true),
          onHover: (bodyId, x, y) => this._handleHover(bodyId, x, y),
          onHoverMove: (bodyId, x, y) => this._positionTooltip(bodyId, x, y),
        }
      );

      this.labelsOverlay = new LabelsOverlay(this.labelsEl, (bodyId) =>
        this.selectBody(bodyId, true)
      );
      this.labelsOverlay.setVisible(this.simController.state.showLabels);
      this.labelsOverlay.setOrbitsVisible(this.simController.state.showOrbits);

      this.animationLoop = new AnimationLoop();
      this.animationLoop.add((delta) => this._tick(delta));
      this.animationLoop.start();

      this.webglReady = true;
      this.loadingScreen.setProgress(1, 'Ready');
      this.loadingScreen.hide();
    } catch (err) {
      console.error('Solaris 3D initialization error:', err);
      this.webglFallbackEl.classList.remove('hidden');
      this.loadingScreen.hide();
    }
  }

  _initUI() {
    this.sidebar = new Sidebar(document.getElementById('sidebar'), {
      onSelect: (bodyId, focus) => this.selectBody(bodyId, focus),
      onOverview: () => this.returnToOverview(),
    });

    this.toolbar = new Toolbar(
      document.getElementById('top-bar'),
      document.getElementById('sim-toolbar'),
      document.getElementById('settings-popover'),
      {
        onToggleSidebar: () => this.sidebar.toggleCollapsed(),
        onOverview: () => this.returnToOverview(),
        onOpenLearn: () => this.openModal('learn'),
        onOpenCompare: (bodyId) => this.openModal('compare', bodyId),
        onOpenQuiz: () => this.openModal('quiz'),
        onOpenShortcuts: () => this.openModal('shortcuts'),
        onToggleFullscreen: () => this.toggleFullscreen(),
        onTogglePlay: () => this.simController.togglePlay(),
        onToggleDirection: () => this.simController.toggleDirection(),
        onStepDays: () => this.stepSimulation(),
        onResetSim: () => this.resetSimulation(),
        onJumpToday: () => this.jumpToToday(),
        onSetDateISO: (iso) => this.setSimulationDateISO(iso),
        onSetSpeed: (speed) => this.simController.setSpeed(speed),
        onToggleOrbits: () =>
          this.simController.setShowOrbits(!this.simController.state.showOrbits),
        onToggleLabels: () =>
          this.simController.setShowLabels(!this.simController.state.showLabels),
        onSetOrbits: (v) => this.simController.setShowOrbits(v),
        onSetLabels: (v) => this.simController.setShowLabels(v),
        onSetAsteroidBelt: (v) => this.simController.setShowAsteroidBelt(v),
        onSetAxialTilt: (v) => this.simController.setShowAxialTilt(v),
        onSetMoon: (v) => this.simController.setShowMoon(v),
        onSetPlanetScale: (v) => this.simController.setPlanetScaleMultiplier(v),
      }
    );

    this.planetDetails = new PlanetDetails(
      document.getElementById('planet-details'),
      {
        onClose: () => this.clearSelection(),
        onFocus: (bodyId) => this.focusBody(bodyId),
        onOverview: () => this.returnToOverview(),
        onCompare: (bodyId) => this.openModal('compare', bodyId),
      }
    );

    this.learningPanel = new LearningPanel({
      onClose: () => this.closeModal(),
      onLaunchDemo: (lesson) => this._launchLessonDemo(lesson),
    });

    this.planetComparison = new PlanetComparison({
      onClose: () => this.closeModal(),
    });

    this.quizModal = new QuizModal({
      onClose: () => this.closeModal(),
      onOpenLearn: () => this.openModal('learn'),
    });

    // Subscribe UI & 3D scene to SimulationController state changes
    this.simController.subscribe((state) => {
      this.toolbar.syncState(state);
      this.toolbar.updateDate(state.elapsedDays);
      if (this.solarSystem) {
        this.solarSystem.applySettings(state);
      }
      if (this.labelsOverlay) {
        this.labelsOverlay.setVisible(state.showLabels);
        this.labelsOverlay.setOrbitsVisible(state.showOrbits);
      }
    });

    this.toolbar.syncState(this.simController.state);
    this.toolbar.updateDate(this.simController.state.elapsedDays);
  }

  _bindGlobalEvents() {
    window.addEventListener('resize', this._onResize);
    window.addEventListener('keydown', this._onKeyDown);
    document.addEventListener('fullscreenchange', this._onFullscreenChange);
    window.addEventListener('beforeunload', this._onBeforeUnload);

    this.scaleInfoBtn.addEventListener('click', () => this.openModal('scale'));

    this.modalBackdropEl.addEventListener('pointerdown', (e) => {
      if (e.target === this.modalBackdropEl) {
        this.closeModal();
      }
    });

    this.demoBannerEl.addEventListener('click', (e) => {
      const returnBtn = e.target.closest('[data-return-lesson]');
      if (returnBtn) {
        const lessonId = returnBtn.dataset.returnLesson;
        this._clearDemoBanner();
        this.openModal('learn', lessonId);
        return;
      }
      if (e.target.closest('[data-dismiss-demo]')) {
        this._clearDemoBanner();
      }
    });
  }

  _tick(delta) {
    this.simController.update(delta);
    const { elapsedDays, selectedBodyId } = this.simController.state;

    this.solarSystem.update(elapsedDays, delta);
    this.cameraControls.update();
    this.renderer.render(this.sceneManager.scene, this.cameraManager.camera);

    const w = this.viewportEl.clientWidth;
    const h = this.viewportEl.clientHeight;
    this.labelsOverlay.update(this.solarSystem, this.cameraManager.camera, w, h);

    // Throttle DOM telemetry updates to ~10 Hz
    this._hudTimer += delta;
    if (this._hudTimer >= 0.1) {
      this._hudTimer = 0;
      this.toolbar.updateDate(elapsedDays);
      if (selectedBodyId && this.planetDetails.isOpen()) {
        const body = this.solarSystem.getBody(selectedBodyId);
        if (body && typeof body.getTelemetry === 'function') {
          this.planetDetails.updateLiveTelemetry(body.getTelemetry(elapsedDays));
        }
      }
    }
  }

  selectBody(bodyId, focusCamera = false) {
    if (!BODY_BY_ID.has(bodyId)) return;
    this.simController.setSelectedBody(bodyId);
    this.sidebar.setSelected(bodyId);
    this.labelsOverlay?.setSelected(bodyId);
    this.solarSystem?.setHighlightedBody(bodyId, this.hoveredBodyId);

    if (focusCamera) {
      this.focusBody(bodyId);
    } else {
      this.planetDetails.show(bodyId, this.simController.state.focusedBodyId === bodyId);
    }
  }

  focusBody(bodyId) {
    if (!this.webglReady) return;
    const body = this.solarSystem.getBody(bodyId);
    if (!body) return;
    this.simController.setSelectedBody(bodyId);
    this.simController.setFocusedBody(bodyId);
    this.sidebar.setSelected(bodyId);
    this.labelsOverlay?.setSelected(bodyId);
    this.solarSystem.setHighlightedBody(bodyId, this.hoveredBodyId);
    this.cameraControls.focusOnBody(body);
    this.planetDetails.show(bodyId, true);

    if (typeof body.getTelemetry === 'function') {
      this.planetDetails.updateLiveTelemetry(
        body.getTelemetry(this.simController.state.elapsedDays)
      );
    }
  }

  clearSelection() {
    this.simController.setSelectedBody(null);
    this.simController.setFocusedBody(null);
    this.sidebar.setSelected(null);
    this.labelsOverlay?.setSelected(null);
    this.planetDetails.hide();
    this.solarSystem?.setHighlightedBody(null, this.hoveredBodyId);
    this.cameraControls?.clearFocus();
  }

  returnToOverview() {
    this._clearDemoBanner();
    this.clearSelection();
    this.cameraControls?.resetOverview();
  }

  resetSimulation() {
    this.simController.reset();
    if (this.solarSystem) {
      this.solarSystem.update(0, 0);
    }
  }

  stepSimulation() {
    const dir = this.simController.state.timeDirection;
    this.simController.stepDays(dir * 1);
    this._syncBodiesImmediate();
  }

  jumpToToday() {
    this.simController.jumpToToday();
    this._syncBodiesImmediate();
  }

  setSimulationDateISO(isoDateStr) {
    this.simController.setDateFromISO(isoDateStr);
    this._syncBodiesImmediate();
  }

  _syncBodiesImmediate() {
    if (!this.solarSystem) return;
    const { elapsedDays, selectedBodyId } = this.simController.state;
    this.solarSystem.update(elapsedDays, 0);
    if (selectedBodyId && this.planetDetails.isOpen()) {
      const body = this.solarSystem.getBody(selectedBodyId);
      if (body && typeof body.getTelemetry === 'function') {
        this.planetDetails.updateLiveTelemetry(body.getTelemetry(elapsedDays));
      }
    }
  }

  stepSelectedBody(delta) {
    const currentId = this.simController.state.selectedBodyId;
    const idx = CELESTIAL_BODIES.findIndex((b) => b.id === currentId);
    let nextIdx;
    if (idx < 0) {
      nextIdx = delta >= 0 ? 0 : CELESTIAL_BODIES.length - 1;
    } else {
      nextIdx = (idx + delta + CELESTIAL_BODIES.length) % CELESTIAL_BODIES.length;
    }
    this.selectBody(CELESTIAL_BODIES[nextIdx].id, true);
  }

  _launchLessonDemo(lesson) {
    this.closeModal();
    if (!this.webglReady || !lesson?.demo?.action) return;

    const act = lesson.demo.action;
    if (act.speed !== undefined) this.simController.setSpeed(act.speed);
    if (act.showOrbits !== undefined) this.simController.setShowOrbits(act.showOrbits);
    if (act.showLabels !== undefined) this.simController.setShowLabels(act.showLabels);
    if (act.showAxialTilt !== undefined) this.simController.setShowAxialTilt(act.showAxialTilt);
    if (act.showMoon !== undefined) this.simController.setShowMoon(act.showMoon);
    this.simController.setPlaying(true);

    if (act.type === 'focus' && act.bodyId) {
      this.focusBody(act.bodyId);
    } else if (act.type === 'view' && act.position) {
      this.clearSelection();
      this.cameraControls.moveToView(act.position, act.target || [0, 0, 0]);
      if (act.selectBodyId) {
        this.selectBody(act.selectBodyId, false);
      }
    } else {
      this.returnToOverview();
    }

    this._showDemoBanner(lesson);
  }

  _showDemoBanner(lesson) {
    this.demoBannerEl.classList.remove('hidden');
    this.demoBannerEl.innerHTML = `
      <div class="demo-banner-text">
        <span class="demo-live-dot"></span>
        <span>${escapeHtml(lesson.demo.bannerText)}</span>
      </div>
      <div class="demo-banner-actions">
        <button type="button" class="btn btn-secondary btn-xs" data-return-lesson="${lesson.id}">
          ${iconSvg('book', 13)}
          <span>Return to Lesson</span>
        </button>
        <button type="button" class="icon-btn icon-btn-xs" data-dismiss-demo aria-label="Dismiss demo banner">
          ${iconSvg('close', 14)}
        </button>
      </div>
    `;
  }

  _clearDemoBanner() {
    this.demoBannerEl.classList.add('hidden');
    this.demoBannerEl.innerHTML = '';
  }

  _handleHover(bodyId, x, y) {
    this.hoveredBodyId = bodyId;
    this.solarSystem?.setHighlightedBody(
      this.simController.state.selectedBodyId,
      bodyId
    );
    if (!bodyId) {
      this.tooltipEl.classList.add('hidden');
      return;
    }
    const data = BODY_BY_ID.get(bodyId);
    if (!data) return;

    this.tooltipEl.innerHTML = `
      <span class="tooltip-dot" style="background:${data.colorHex}"></span>
      <div>
        <strong>${escapeHtml(data.name)}</strong>
        <span class="tooltip-sub">${
          data.isStar
            ? data.classification
            : `${formatNumber(data.real.distanceAU, 2)} AU · Click to inspect`
        }</span>
      </div>
    `;
    this.tooltipEl.classList.remove('hidden');
    this._positionTooltip(bodyId, x, y);
  }

  _positionTooltip(_bodyId, x, y) {
    if (this.tooltipEl.classList.contains('hidden')) return;
    const pad = 16;
    const clampedX = Math.min(x + pad, window.innerWidth - 210);
    const clampedY = Math.max(64, y - 14);
    this.tooltipEl.style.transform = `translate3d(${clampedX}px, ${clampedY}px, 0)`;
  }

  openModal(type, payload = null) {
    this.toolbar.closeSettings();
    this.activeModal = type;
    this.modalContainerEl.className = `modal-container modal-${type}`;
    this.modalBackdropEl.classList.remove('hidden');

    if (type === 'learn') {
      this.learningPanel.mount(this.modalContainerEl, payload);
    } else if (type === 'compare') {
      this.planetComparison.mount(this.modalContainerEl, payload);
    } else if (type === 'quiz') {
      this.quizModal.mount(this.modalContainerEl);
    } else if (type === 'scale') {
      this._renderScaleModal();
    } else if (type === 'shortcuts') {
      this._renderShortcutsModal();
    }
  }

  closeModal() {
    if (!this.activeModal) return;
    this.activeModal = null;
    this.modalBackdropEl.classList.add('hidden');
    this.modalContainerEl.innerHTML = '';
    this.modalContainerEl.onclick = null;
    this.modalContainerEl.onchange = null;
  }

  _renderScaleModal() {
    this.modalContainerEl.innerHTML = `
      <div class="modal-header">
        <div class="modal-title-group">
          <span class="modal-kicker">Scientific Transparency</span>
          <h2 id="modal-title" class="modal-title">Real Astronomy vs. 3D Visualization Scale</h2>
        </div>
        <button type="button" class="icon-btn" data-modal-close aria-label="Close">
          ${iconSvg('close', 18)}
        </button>
      </div>
      <div class="info-modal-body">
        <p>
          The true Solar System spans immense distances compared to planetary diameters.
          At an exact 1:1 scale, if the Sun were the size of a basketball, Earth would be a tiny 2 mm pinhead 26 meters away, and Neptune would lie nearly 800 meters distant—making interactive 3D navigation nearly impossible.
        </p>
        <div class="info-two-col">
          <div class="info-box">
            <h4>Scientifically Authentic in Solaris 3D</h4>
            <ul>
              <li><strong>Keplerian Orbits:</strong> Uses NASA JPL J2000.0 orbital eccentricity (<em>e</em>), inclination (<em>i</em>), ascending node (Ω), argument of perihelion (ω), and phase angle (M₀).</li>
              <li><strong>Relative Orbital Periods:</strong> Solved via Kepler’s Equation from reference epoch <strong>${REFERENCE_EPOCH.name}</strong> (${REFERENCE_EPOCH.label}).</li>
              <li><strong>Axial Tilts &amp; Spin Directions:</strong> True obliquities including retrograde Venus (177.4°) and sideways Uranus (97.8°).</li>
              <li><strong>Data Panels &amp; Charts:</strong> 100% real NASA Planetary Fact Sheet figures with explicit units.</li>
            </ul>
          </div>
          <div class="info-box">
            <h4>Artistically Scaled for Exploration</h4>
            <ul>
              <li><strong>Planetary Radii:</strong> Compressed relative to the Sun and enlarged relative to orbital radii so every planet is visible and inspectable (preserving true size ranking).</li>
              <li><strong>Semi-Major Axes:</strong> Non-linear distance spacing keeps inner terrestrial worlds separated from the Sun while bringing outer ice giants within comfortable zoom range.</li>
              <li><strong>Rotation Visual Speed:</strong> Gently capped at high time-lapse speeds to avoid distracting strobing.</li>
            </ul>
          </div>
        </div>
      </div>
    `;
    this.modalContainerEl.onclick = (e) => {
      if (e.target.closest('[data-modal-close]')) this.closeModal();
    };
  }

  _renderShortcutsModal() {
    this.modalContainerEl.innerHTML = `
      <div class="modal-header">
        <div class="modal-title-group">
          <span class="modal-kicker">Controls &amp; Navigation</span>
          <h2 id="modal-title" class="modal-title">Keyboard Shortcuts &amp; Mouse Controls</h2>
        </div>
        <button type="button" class="icon-btn" data-modal-close aria-label="Close">
          ${iconSvg('close', 18)}
        </button>
      </div>
      <div class="info-modal-body">
        <div class="shortcuts-grid">
          <div class="shortcut-row"><kbd>Space</kbd><span>Play / Pause planetary simulation</span></div>
          <div class="shortcut-row"><kbd>B</kbd><span>Reverse / Forward orbital time</span></div>
          <div class="shortcut-row"><kbd>T</kbd><span>Jump to today’s live planetary positions</span></div>
          <div class="shortcut-row"><kbd>R</kbd><span>Reset simulation to J2000.0 epoch</span></div>
          <div class="shortcut-row"><kbd>1 – 9</kbd><span>Focus Sun (1) through Neptune (9)</span></div>
          <div class="shortcut-row"><kbd>← / →</kbd><span>Step to previous / next celestial body</span></div>
          <div class="shortcut-row"><kbd>F</kbd><span>Toggle fullscreen 3D exploration</span></div>
          <div class="shortcut-row"><kbd>Esc</kbd><span>Close modal / inspector or exit focus mode</span></div>
          <div class="shortcut-row"><kbd>Left Drag</kbd><span>Orbit camera around target</span></div>
          <div class="shortcut-row"><kbd>Right Drag</kbd><span>Pan camera across space</span></div>
          <div class="shortcut-row"><kbd>Scroll / Pinch</kbd><span>Zoom in and out</span></div>
          <div class="shortcut-row"><kbd>Click Planet</kbd><span>Inspect data and smoothly focus camera</span></div>
        </div>
      </div>
    `;
    this.modalContainerEl.onclick = (e) => {
      if (e.target.closest('[data-modal-close]')) this.closeModal();
    };
  }

  toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }

  _onFullscreenChange() {
    this.toolbar.setFullscreenState(Boolean(document.fullscreenElement));
  }

  _onKeyDown(event) {
    if (isTypingInInput(event)) return;
    if (event.metaKey || event.ctrlKey || event.altKey) return;

    const key = event.key;
    if (key === 'Escape') {
      if (this.activeModal) {
        this.closeModal();
      } else if (this.toolbar.settingsOpen) {
        this.toolbar.closeSettings();
      } else if (this.planetDetails.isOpen() || this.simController.state.focusedBodyId) {
        this.returnToOverview();
      }
      return;
    }

    if (this.activeModal) return;

    if (event.code === 'Space') {
      event.preventDefault();
      this.simController.togglePlay();
    } else if (key === 'r' || key === 'R') {
      this.resetSimulation();
    } else if (key === 'b' || key === 'B') {
      this.simController.toggleDirection();
    } else if (key === 't' || key === 'T') {
      this.jumpToToday();
    } else if (key === 'f' || key === 'F') {
      this.toggleFullscreen();
    } else if (key === 'ArrowRight') {
      event.preventDefault();
      this.stepSelectedBody(1);
    } else if (key === 'ArrowLeft') {
      event.preventDefault();
      this.stepSelectedBody(-1);
    } else if (key >= '1' && key <= '9') {
      const idx = Number(key) - 1;
      const body = CELESTIAL_BODIES[idx];
      if (body) {
        this.selectBody(body.id, true);
      }
    }
  }

  _onResize() {
    if (!this.webglReady) return;
    const width = this.viewportEl.clientWidth || window.innerWidth;
    const height = this.viewportEl.clientHeight || window.innerHeight;
    this.cameraManager.resize(width, height);
    this.renderer.resize(width, height);
  }

  _onBeforeUnload() {
    this.dispose();
  }

  dispose() {
    window.removeEventListener('resize', this._onResize);
    window.removeEventListener('keydown', this._onKeyDown);
    document.removeEventListener('fullscreenchange', this._onFullscreenChange);
    window.removeEventListener('beforeunload', this._onBeforeUnload);

    this.animationLoop?.dispose();
    this.interactionManager?.dispose();
    this.cameraControls?.dispose();
    this.labelsOverlay?.dispose();
    this.solarSystem?.dispose();
    this.textureManager?.dispose();
    this.sceneManager?.dispose();
    this.renderer?.dispose();
  }
}

const app = new SolarisApp();
app.init();
