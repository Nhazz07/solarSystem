import { iconSvg } from '../utils/dom.js';
import {
  formatSimDate,
  formatSimDateISO,
  formatSpeedLabel,
} from '../utils/formatters.js';

const SPEED_PRESETS = [
  { label: '1 d/s', value: 1 },
  { label: '12 d/s', value: 12 },
  { label: '60 d/s', value: 60 },
  { label: '1 yr/s', value: 365 },
];

export class Toolbar {
  constructor(topBarEl, simToolbarEl, settingsEl, callbacks) {
    this.topBarEl = topBarEl;
    this.simToolbarEl = simToolbarEl;
    this.settingsEl = settingsEl;
    this.callbacks = callbacks || {};
    this.settingsOpen = false;
    this.isFullscreen = false;
    this._datePickerFocused = false;

    this._renderTopBar();
    this._renderSimToolbar();
    this._renderSettingsPopover();
    this._bindEvents();
  }

  _renderTopBar() {
    this.topBarEl.innerHTML = `
      <div class="top-bar-left">
        <button
          type="button"
          class="icon-btn"
          data-action="toggle-menu"
          title="Toggle navigation menu"
          aria-label="Toggle celestial bodies navigation"
        >
          ${iconSvg('menu', 18)}
        </button>
        <button type="button" class="brand-mark" data-action="overview" title="Return to Solar System overview">
          <span class="brand-orb" aria-hidden="true"></span>
          <span class="brand-name">SOLARIS <strong>3D</strong></span>
        </button>
      </div>

      <nav class="top-nav-pills" aria-label="Primary modules">
        <button type="button" class="nav-pill" data-action="open-learn" title="Astronomy Learning Center (10 interactive lessons)">
          ${iconSvg('book', 15)}
          <span>Learn</span>
        </button>
        <button type="button" class="nav-pill" data-action="open-compare" title="Compare scientific planetary metrics">
          ${iconSvg('compare', 15)}
          <span>Compare</span>
        </button>
        <button type="button" class="nav-pill" data-action="open-quiz" title="Interactive Astronomy Quiz">
          ${iconSvg('quiz', 15)}
          <span>Quiz</span>
        </button>
      </nav>

      <div class="top-bar-right">
        <button
          type="button"
          class="icon-btn"
          data-action="overview"
          title="Solar System Overview"
          aria-label="Reset camera to Solar System overview"
        >
          ${iconSvg('overview', 17)}
        </button>
        <button
          type="button"
          class="icon-btn"
          id="settings-toggle-btn"
          data-action="toggle-settings"
          title="Simulation & Visual Settings"
          aria-label="Simulation settings"
          aria-expanded="false"
        >
          ${iconSvg('settings', 17)}
        </button>
        <button
          type="button"
          class="icon-btn"
          data-action="open-shortcuts"
          title="Keyboard Shortcuts"
          aria-label="View keyboard shortcuts"
        >
          ${iconSvg('keyboard', 17)}
        </button>
        <button
          type="button"
          class="icon-btn"
          id="fullscreen-btn"
          data-action="toggle-fullscreen"
          title="Toggle Fullscreen (F)"
          aria-label="Toggle fullscreen"
        >
          ${iconSvg('fullscreen', 17)}
        </button>
      </div>
    `;

    this.fullscreenBtn = this.topBarEl.querySelector('#fullscreen-btn');
    this.settingsToggleBtn = this.topBarEl.querySelector('#settings-toggle-btn');
  }

  _renderSimToolbar() {
    this.simToolbarEl.innerHTML = `
      <div class="sim-controls-group">
        <button
          type="button"
          class="sim-btn"
          id="reverse-dir-btn"
          data-action="toggle-direction"
          title="Reverse / Forward orbital time (B)"
          aria-label="Reverse orbital time direction"
          aria-pressed="false"
        >
          ${iconSvg('rewind', 15)}
        </button>
        <button
          type="button"
          class="sim-btn sim-btn-primary"
          id="play-pause-btn"
          data-action="toggle-play"
          title="Play / Pause simulation (Space)"
          aria-label="Pause simulation"
        >
          ${iconSvg('pause', 16)}
        </button>
        <button
          type="button"
          class="sim-btn"
          data-action="step-forward"
          title="Step forward 1 day"
          aria-label="Step forward one day"
        >
          ${iconSvg('stepForward', 15)}
        </button>
        <button
          type="button"
          class="sim-btn"
          data-action="reset-sim"
          title="Reset simulation to J2000.0 epoch (R)"
          aria-label="Reset simulation"
        >
          ${iconSvg('reset', 15)}
        </button>
      </div>

      <div class="sim-divider" aria-hidden="true"></div>

      <div class="sim-speed-group">
        <div class="speed-header">
          <span class="speed-caption">Speed <span id="dir-badge" class="dir-badge hidden">REV</span></span>
          <span class="speed-value tabular-nums" id="speed-readout">12 days/s</span>
        </div>
        <div class="speed-slider-row">
          <input
            type="range"
            id="speed-slider"
            class="range-slider"
            min="0"
            max="100"
            step="0.5"
            value="58"
            aria-label="Simulation speed"
          />
          <div class="speed-presets">
            ${SPEED_PRESETS.map(
              (p) =>
                `<button type="button" class="preset-chip" data-speed="${p.value}">${p.label}</button>`
            ).join('')}
          </div>
        </div>
      </div>

      <div class="sim-divider" aria-hidden="true"></div>

      <div class="sim-toggles-group">
        <button
          type="button"
          class="sim-toggle active"
          id="toggle-orbits-btn"
          data-action="toggle-orbits"
          title="Show or hide Keplerian orbital paths"
          aria-pressed="true"
        >
          ${iconSvg('orbit', 15)}
          <span>Orbits</span>
        </button>
        <button
          type="button"
          class="sim-toggle active"
          id="toggle-labels-btn"
          data-action="toggle-labels"
          title="Show or hide planet labels"
          aria-pressed="true"
        >
          ${iconSvg('tag', 15)}
          <span>Labels</span>
        </button>
      </div>

      <div class="sim-divider sim-date-divider" aria-hidden="true"></div>

      <div class="sim-epoch-group">
        <div class="sim-epoch-readout" title="Click date to jump to any year (1900–2199)">
          <div class="epoch-top-row">
            <span class="epoch-label">EPHEMERIS</span>
            <button
              type="button"
              class="today-chip"
              data-action="jump-today"
              title="Jump to today’s live planetary positions (T)"
            >
              Today
            </button>
          </div>
          <label class="epoch-date-picker-wrap">
            <span class="epoch-date tabular-nums" id="sim-date-readout">Jan 01, 2000</span>
            <input
              type="date"
              id="sim-date-input"
              class="epoch-date-input"
              min="1900-01-01"
              max="2199-12-31"
              value="2000-01-01"
              aria-label="Jump simulation to a specific date"
            />
          </label>
        </div>
      </div>
    `;

    this.reverseBtn = this.simToolbarEl.querySelector('#reverse-dir-btn');
    this.dirBadge = this.simToolbarEl.querySelector('#dir-badge');
    this.playPauseBtn = this.simToolbarEl.querySelector('#play-pause-btn');
    this.speedSlider = this.simToolbarEl.querySelector('#speed-slider');
    this.speedReadout = this.simToolbarEl.querySelector('#speed-readout');
    this.dateReadout = this.simToolbarEl.querySelector('#sim-date-readout');
    this.dateInput = this.simToolbarEl.querySelector('#sim-date-input');
    this.toggleOrbitsBtn = this.simToolbarEl.querySelector('#toggle-orbits-btn');
    this.toggleLabelsBtn = this.simToolbarEl.querySelector('#toggle-labels-btn');
  }

  _renderSettingsPopover() {
    this.settingsEl.innerHTML = `
      <div class="popover-header">
        <h3>Visualization Settings</h3>
        <button type="button" class="icon-btn" data-action="close-settings" aria-label="Close settings">
          ${iconSvg('close', 15)}
        </button>
      </div>
      <div class="popover-body">
        <label class="setting-row">
          <div>
            <span class="setting-name">Orbital Paths &amp; Apsides</span>
            <span class="setting-desc">Keplerian ellipses + perihelion/aphelion markers</span>
          </div>
          <input type="checkbox" id="set-orbits" class="toggle-switch" checked />
        </label>

        <label class="setting-row">
          <div>
            <span class="setting-name">Planet Labels</span>
            <span class="setting-desc">Show interactive 3D body markers</span>
          </div>
          <input type="checkbox" id="set-labels" class="toggle-switch" checked />
        </label>

        <label class="setting-row">
          <div>
            <span class="setting-name">Main Asteroid Belt</span>
            <span class="setting-desc">1,200 instanced bodies between Mars &amp; Jupiter</span>
          </div>
          <input type="checkbox" id="set-belt" class="toggle-switch" checked />
        </label>

        <label class="setting-row">
          <div>
            <span class="setting-name">Major Moons</span>
            <span class="setting-desc">Earth’s Moon, Galilean moons &amp; Titan</span>
          </div>
          <input type="checkbox" id="set-moon" class="toggle-switch" checked />
        </label>

        <label class="setting-row">
          <div>
            <span class="setting-name">Axial Tilt Poles</span>
            <span class="setting-desc">Visualize rotational spin axes &amp; obliquity</span>
          </div>
          <input type="checkbox" id="set-axial" class="toggle-switch" />
        </label>

        <div class="setting-slider-block">
          <div class="setting-slider-top">
            <span class="setting-name">Planet Visual Size</span>
            <span class="tabular-nums setting-val" id="set-scale-val">1.0×</span>
          </div>
          <input
            type="range"
            id="set-scale"
            class="range-slider"
            min="0.6"
            max="1.8"
            step="0.1"
            value="1.0"
            aria-label="Planet visual scale multiplier"
          />
          <span class="setting-desc">Artistic visualization adjustment; does not alter scientific data.</span>
        </div>
      </div>
    `;

    this.setOrbitsInput = this.settingsEl.querySelector('#set-orbits');
    this.setLabelsInput = this.settingsEl.querySelector('#set-labels');
    this.setBeltInput = this.settingsEl.querySelector('#set-belt');
    this.setAxialInput = this.settingsEl.querySelector('#set-axial');
    this.setMoonInput = this.settingsEl.querySelector('#set-moon');
    this.setScaleInput = this.settingsEl.querySelector('#set-scale');
    this.setScaleVal = this.settingsEl.querySelector('#set-scale-val');
  }

  _sliderToSpeed(val) {
    const t = Number(val) / 100;
    const speed = 0.1 * Math.pow(3650, t);
    return speed < 2 ? Number(speed.toFixed(1)) : Math.round(speed);
  }

  _speedToSlider(speed) {
    const clamped = Math.max(0.1, Math.min(365, speed));
    return (Math.log(clamped / 0.1) / Math.log(3650)) * 100;
  }

  _bindEvents() {
    const handleAction = (action) => {
      switch (action) {
        case 'toggle-menu':
          this.callbacks.onToggleSidebar?.();
          break;
        case 'overview':
          this.callbacks.onOverview?.();
          break;
        case 'open-learn':
          this.callbacks.onOpenLearn?.();
          break;
        case 'open-compare':
          this.callbacks.onOpenCompare?.();
          break;
        case 'open-quiz':
          this.callbacks.onOpenQuiz?.();
          break;
        case 'open-shortcuts':
          this.callbacks.onOpenShortcuts?.();
          break;
        case 'toggle-fullscreen':
          this.callbacks.onToggleFullscreen?.();
          break;
        case 'toggle-settings':
          this.toggleSettings();
          break;
        case 'close-settings':
          this.closeSettings();
          break;
        case 'toggle-play':
          this.callbacks.onTogglePlay?.();
          break;
        case 'toggle-direction':
          this.callbacks.onToggleDirection?.();
          break;
        case 'step-forward':
          this.callbacks.onStepDays?.();
          break;
        case 'reset-sim':
          this.callbacks.onResetSim?.();
          break;
        case 'jump-today':
          this.callbacks.onJumpToday?.();
          break;
        case 'toggle-orbits':
          this.callbacks.onToggleOrbits?.();
          break;
        case 'toggle-labels':
          this.callbacks.onToggleLabels?.();
          break;
        default:
          break;
      }
    };

    this.topBarEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action]');
      if (btn) handleAction(btn.dataset.action);
    });

    this.simToolbarEl.addEventListener('click', (e) => {
      const preset = e.target.closest('[data-speed]');
      if (preset) {
        this.callbacks.onSetSpeed?.(Number(preset.dataset.speed));
        return;
      }
      const btn = e.target.closest('[data-action]');
      if (btn) handleAction(btn.dataset.action);
    });

    this.speedSlider.addEventListener('input', (e) => {
      const speed = this._sliderToSpeed(e.target.value);
      this.callbacks.onSetSpeed?.(speed);
    });

    this.dateInput.addEventListener('focus', () => {
      this._datePickerFocused = true;
    });
    this.dateInput.addEventListener('blur', () => {
      this._datePickerFocused = false;
    });
    this.dateInput.addEventListener('change', (e) => {
      if (e.target.value) {
        this.callbacks.onSetDateISO?.(e.target.value);
      }
    });

    this.settingsEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action]');
      if (btn) handleAction(btn.dataset.action);
    });

    this.setOrbitsInput.addEventListener('change', (e) => {
      this.callbacks.onSetOrbits?.(e.target.checked);
    });
    this.setLabelsInput.addEventListener('change', (e) => {
      this.callbacks.onSetLabels?.(e.target.checked);
    });
    this.setBeltInput.addEventListener('change', (e) => {
      this.callbacks.onSetAsteroidBelt?.(e.target.checked);
    });
    this.setAxialInput.addEventListener('change', (e) => {
      this.callbacks.onSetAxialTilt?.(e.target.checked);
    });
    this.setMoonInput.addEventListener('change', (e) => {
      this.callbacks.onSetMoon?.(e.target.checked);
    });
    this.setScaleInput.addEventListener('input', (e) => {
      const val = Number(e.target.value);
      this.setScaleVal.textContent = `${val.toFixed(1)}×`;
      this.callbacks.onSetPlanetScale?.(val);
    });

    document.addEventListener('pointerdown', (e) => {
      if (!this.settingsOpen) return;
      if (
        !this.settingsEl.contains(e.target) &&
        !this.settingsToggleBtn.contains(e.target)
      ) {
        this.closeSettings();
      }
    });
  }

  toggleSettings() {
    this.settingsOpen = !this.settingsOpen;
    this.settingsEl.classList.toggle('hidden', !this.settingsOpen);
    this.settingsToggleBtn.setAttribute('aria-expanded', String(this.settingsOpen));
    this.settingsToggleBtn.classList.toggle('active', this.settingsOpen);
  }

  closeSettings() {
    if (!this.settingsOpen) return;
    this.settingsOpen = false;
    this.settingsEl.classList.add('hidden');
    this.settingsToggleBtn.setAttribute('aria-expanded', 'false');
    this.settingsToggleBtn.classList.remove('active');
  }

  syncState(state) {
    // Play / Pause icon
    this.playPauseBtn.innerHTML = iconSvg(state.isPlaying ? 'pause' : 'play', 16);
    this.playPauseBtn.setAttribute(
      'aria-label',
      state.isPlaying ? 'Pause simulation' : 'Play simulation'
    );

    // Reverse / Forward state
    const isReverse = state.timeDirection < 0;
    this.reverseBtn.classList.toggle('active-warn', isReverse);
    this.reverseBtn.setAttribute('aria-pressed', String(isReverse));
    this.reverseBtn.title = isReverse
      ? 'Running in reverse — click to resume forward (B)'
      : 'Reverse orbital time (B)';
    this.dirBadge.classList.toggle('hidden', !isReverse);

    // Speed readout + slider + presets
    const signPrefix = isReverse ? '−' : '';
    this.speedReadout.textContent = `${signPrefix}${formatSpeedLabel(state.daysPerSecond)}`;
    this.speedSlider.value = String(this._speedToSlider(state.daysPerSecond));

    this.simToolbarEl.querySelectorAll('.preset-chip').forEach((chip) => {
      const val = Number(chip.dataset.speed);
      chip.classList.toggle('active', Math.abs(val - state.daysPerSecond) < 0.25);
    });

    // Orbits & Labels toggles
    this.toggleOrbitsBtn.classList.toggle('active', state.showOrbits);
    this.toggleOrbitsBtn.setAttribute('aria-pressed', String(state.showOrbits));

    this.toggleLabelsBtn.classList.toggle('active', state.showLabels);
    this.toggleLabelsBtn.setAttribute('aria-pressed', String(state.showLabels));

    // Settings popover sync
    this.setOrbitsInput.checked = state.showOrbits;
    this.setLabelsInput.checked = state.showLabels;
    this.setBeltInput.checked = state.showAsteroidBelt;
    this.setAxialInput.checked = state.showAxialTilt;
    this.setMoonInput.checked = state.showMoon;
    this.setScaleInput.value = String(state.planetScaleMultiplier);
    this.setScaleVal.textContent = `${state.planetScaleMultiplier.toFixed(1)}×`;
  }

  updateDate(elapsedDays) {
    this.dateReadout.textContent = formatSimDate(elapsedDays);
    if (!this._datePickerFocused) {
      this.dateInput.value = formatSimDateISO(elapsedDays);
    }
  }

  setFullscreenState(isFullscreen) {
    this.isFullscreen = isFullscreen;
    this.fullscreenBtn.innerHTML = iconSvg(
      isFullscreen ? 'exitFullscreen' : 'fullscreen',
      17
    );
    this.fullscreenBtn.title = isFullscreen ? 'Exit Fullscreen (F)' : 'Toggle Fullscreen (F)';
  }
}
