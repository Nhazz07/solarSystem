import { getTodayDaysSinceJ2000, dateToDaysSinceJ2000 } from '../utils/formatters.js';

export const DEFAULT_SIM_SETTINGS = {
  isPlaying: true,
  daysPerSecond: 12,
  timeDirection: 1, // 1 = forward, -1 = reverse
  showOrbits: true,
  showLabels: true,
  showAxialTilt: false,
  showMoon: true,
  showAsteroidBelt: true,
  planetScaleMultiplier: 1.0,
};

export class SimulationController {
  constructor(initialOverrides = {}) {
    this.state = {
      ...DEFAULT_SIM_SETTINGS,
      ...initialOverrides,
      elapsedDays: 0, // Days since J2000.0 reference epoch (2000-01-01 12:00 TT)
      selectedBodyId: null,
      focusedBodyId: null,
      activeDemo: null,
    };
    this.listeners = new Set();
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  _emit(changeType = 'state') {
    for (const listener of this.listeners) {
      listener(this.state, changeType);
    }
  }

  update(deltaSeconds) {
    if (!this.state.isPlaying) return;
    this.state.elapsedDays +=
      deltaSeconds * this.state.daysPerSecond * this.state.timeDirection;
  }

  togglePlay() {
    this.state.isPlaying = !this.state.isPlaying;
    this._emit('play');
  }

  setPlaying(isPlaying) {
    if (this.state.isPlaying === isPlaying) return;
    this.state.isPlaying = Boolean(isPlaying);
    this._emit('play');
  }

  toggleDirection() {
    this.state.timeDirection = this.state.timeDirection >= 0 ? -1 : 1;
    this._emit('direction');
  }

  setDirection(dir) {
    const normalized = dir < 0 ? -1 : 1;
    if (this.state.timeDirection === normalized) return;
    this.state.timeDirection = normalized;
    this._emit('direction');
  }

  stepDays(deltaDays) {
    const num = Number(deltaDays);
    if (Number.isNaN(num)) return;
    this.state.elapsedDays += num;
    this._emit('date');
  }

  jumpToToday() {
    this.state.elapsedDays = getTodayDaysSinceJ2000();
    this._emit('date');
  }

  setDateFromISO(isoDateStr) {
    const days = dateToDaysSinceJ2000(isoDateStr);
    if (days === null) return;
    this.state.elapsedDays = days;
    this._emit('date');
  }

  setSpeed(daysPerSecond) {
    const clamped = Math.max(0.1, Math.min(365, Number(daysPerSecond) || 12));
    this.state.daysPerSecond = clamped;
    this._emit('speed');
  }

  reset() {
    this.state.elapsedDays = 0;
    this.state.daysPerSecond = DEFAULT_SIM_SETTINGS.daysPerSecond;
    this.state.timeDirection = 1;
    this.state.isPlaying = true;
    this._emit('reset');
  }

  setShowOrbits(show) {
    this.state.showOrbits = Boolean(show);
    this._emit('settings');
  }

  setShowLabels(show) {
    this.state.showLabels = Boolean(show);
    this._emit('settings');
  }

  setShowAxialTilt(show) {
    this.state.showAxialTilt = Boolean(show);
    this._emit('settings');
  }

  setShowMoon(show) {
    this.state.showMoon = Boolean(show);
    this._emit('settings');
  }

  setShowAsteroidBelt(show) {
    this.state.showAsteroidBelt = Boolean(show);
    this._emit('settings');
  }

  setPlanetScaleMultiplier(val) {
    this.state.planetScaleMultiplier = Math.max(0.6, Math.min(1.8, Number(val) || 1.0));
    this._emit('settings');
  }

  setSelectedBody(bodyId) {
    this.state.selectedBodyId = bodyId || null;
    this._emit('selection');
  }

  setFocusedBody(bodyId) {
    this.state.focusedBodyId = bodyId || null;
    this._emit('focus');
  }

  setActiveDemo(demoInfo) {
    this.state.activeDemo = demoInfo || null;
    this._emit('demo');
  }
}
