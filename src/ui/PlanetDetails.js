import { BODY_BY_ID } from '../solar-system/planetData.js';
import { iconSvg, escapeHtml } from '../utils/dom.js';
import {
  formatNumber,
  formatOrbitalPeriod,
  formatRotationPeriod,
  celsiusToKelvin,
} from '../utils/formatters.js';

export class PlanetDetails {
  constructor(containerEl, callbacks) {
    this.container = containerEl;
    this.callbacks = callbacks || {};
    this.currentBodyId = null;
    this.isFocused = false;
    this.liveDistanceEl = null;
    this.liveSpeedEl = null;

    this._bindEvents();
  }

  _bindEvents() {
    this.container.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const action = btn.dataset.action;

      if (action === 'close-details') {
        this.callbacks.onClose?.();
      } else if (action === 'focus-body' && this.currentBodyId) {
        this.callbacks.onFocus?.(this.currentBodyId);
      } else if (action === 'overview') {
        this.callbacks.onOverview?.();
      } else if (action === 'compare-body' && this.currentBodyId) {
        this.callbacks.onCompare?.(this.currentBodyId);
      }
    });
  }

  show(bodyId, isFocused = false) {
    const data = BODY_BY_ID.get(bodyId);
    if (!data) {
      this.hide();
      return;
    }

    this.currentBodyId = bodyId;
    this.isFocused = isFocused;
    this.container.classList.remove('hidden');

    const r = data.real;
    const isPlanet = !data.isStar;
    const tempK = celsiusToKelvin(r.avgTempC);
    const distUnitDisplay = isPlanet
      ? `${formatNumber(r.distanceMillionKm, 1)} million km`
      : 'Gravitational Center';

    this.container.innerHTML = `
      <div class="details-header">
        <div class="details-title-wrap">
          <div class="details-badge-row">
            <span class="body-dot-lg" style="background:${data.colorHex}"></span>
            <span class="details-class">${escapeHtml(data.classification)}</span>
          </div>
          <h2 class="details-name">${escapeHtml(data.name)}</h2>
        </div>
        <button
          type="button"
          class="icon-btn"
          data-action="close-details"
          title="Close panel (Esc)"
          aria-label="Close planet details"
        >
          ${iconSvg('close', 16)}
        </button>
      </div>

      <p class="details-tagline">${escapeHtml(data.tagline)}</p>

      <div class="details-actions">
        <button type="button" class="btn btn-primary btn-sm" data-action="focus-body">
          ${iconSvg('focus', 15)}
          <span>${isFocused ? 'Re-Center Camera' : 'Focus Camera'}</span>
        </button>
        <button type="button" class="btn btn-secondary btn-sm" data-action="overview">
          ${iconSvg('overview', 15)}
          <span>Overview</span>
        </button>
        ${
          isPlanet
            ? `<button type="button" class="btn btn-ghost btn-sm" data-action="compare-body" title="Compare ${escapeHtml(data.name)} with other planets">
                ${iconSvg('compare', 15)}
               </button>`
            : ''
        }
      </div>

      ${
        isPlanet
          ? `
        <div class="telemetry-strip">
          <div class="telemetry-cell">
            <span class="telemetry-label">Live Solar Distance</span>
            <span class="telemetry-val tabular-nums" id="live-dist-au">${formatNumber(r.distanceAU, 3)} <small>AU</small></span>
          </div>
          <div class="telemetry-cell">
            <span class="telemetry-label">Live Orbital Speed</span>
            <span class="telemetry-val tabular-nums" id="live-speed-kms">— <small>km/s</small></span>
          </div>
        </div>
      `
          : ''
      }

      <div class="details-scroll">
        <section class="details-section">
          <h3 class="section-heading">Physical &amp; Orbital Metrics</h3>
          <div class="metrics-grid">
            <div class="metric-card">
              <span class="metric-label">Diameter</span>
              <span class="metric-value tabular-nums">${formatNumber(r.diameterKm, 0)}</span>
              <span class="metric-unit">km</span>
            </div>
            <div class="metric-card">
              <span class="metric-label">Mass</span>
              <span class="metric-value tabular-nums">${r.massDisplay}</span>
              <span class="metric-unit">kg (${formatNumber(r.earthMasses, r.earthMasses >= 10 ? 1 : 3)} M⊕)</span>
            </div>
            <div class="metric-card">
              <span class="metric-label">Gravity</span>
              <span class="metric-value tabular-nums">${formatNumber(r.gravityMs2, 2)}</span>
              <span class="metric-unit">m/s²</span>
            </div>
            <div class="metric-card">
              <span class="metric-label">Avg. Temperature</span>
              <span class="metric-value tabular-nums">${r.avgTempC > 0 ? `+${r.avgTempC}` : r.avgTempC} °C</span>
              <span class="metric-unit">${formatNumber(tempK, 0)} K</span>
            </div>
            <div class="metric-card metric-wide">
              <span class="metric-label">Mean Distance from Sun</span>
              <span class="metric-value tabular-nums">${isPlanet ? `${formatNumber(r.distanceAU, 3)} AU` : '0 AU'}</span>
              <span class="metric-unit">${escapeHtml(distUnitDisplay)}${
                isPlanet
                  ? ` · Perihelion ${formatNumber(r.perihelionMillionKm, 1)}M / Aphelion ${formatNumber(r.aphelionMillionKm, 1)}M km`
                  : ''
              }</span>
            </div>
            <div class="metric-card metric-wide">
              <span class="metric-label">Orbital Period (Revolution)</span>
              <span class="metric-value tabular-nums">${isPlanet ? escapeHtml(formatOrbitalPeriod(r.orbitalPeriodDays)) : '—'}</span>
              ${
                data.orbit
                  ? `<span class="metric-unit">Eccentricity e = ${data.orbit.eccentricity} · Inclination ${data.orbit.inclinationDeg}°</span>`
                  : `<span class="metric-unit">Orbits Milky Way galactic core every ~230 million years</span>`
              }
            </div>
            <div class="metric-card">
              <span class="metric-label">Rotation Period</span>
              <span class="metric-value tabular-nums">${escapeHtml(formatRotationPeriod(r.rotationPeriodHours, r.isRetrograde))}</span>
              <span class="metric-unit">Axial Tilt: ${r.axialTiltDeg}°</span>
            </div>
            <div class="metric-card">
              <span class="metric-label">Known Moons</span>
              <span class="metric-value tabular-nums">${formatNumber(r.moons, 0)}</span>
              <span class="metric-unit">${escapeHtml(r.moonsNote || (r.moons === 0 ? 'No natural satellites' : 'Confirmed by NASA/IAU'))}</span>
            </div>
          </div>
          ${r.tempNote ? `<p class="metric-footnote">${escapeHtml(r.tempNote)}</p>` : ''}
        </section>

        <section class="details-section">
          <h3 class="section-heading">Atmospheric Composition</h3>
          ${r.atmosphereNote ? `<p class="metric-footnote" style="margin-bottom:8px;">${escapeHtml(r.atmosphereNote)}</p>` : ''}
          <div class="atmo-bar" aria-label="Atmospheric composition breakdown">
            ${r.atmosphere
              .map(
                (item) =>
                  `<div class="atmo-seg" style="width:${Math.max(item.pct, 2)}%;background:${item.color};" title="${escapeHtml(item.gas)}: ${item.pct}%"></div>`
              )
              .join('')}
          </div>
          <ul class="atmo-legend">
            ${r.atmosphere
              .map(
                (item) => `
              <li>
                <span class="atmo-dot" style="background:${item.color}"></span>
                <span class="atmo-gas">${escapeHtml(item.gas)}</span>
                <span class="atmo-pct tabular-nums">${item.pct}%</span>
              </li>`
              )
              .join('')}
          </ul>
        </section>

        <section class="details-section">
          <h3 class="section-heading">Key Scientific Facts</h3>
          <ul class="facts-list">
            ${data.facts.map((fact) => `<li>${escapeHtml(fact)}</li>`).join('')}
          </ul>
        </section>

        <p class="scale-footnote">
          Source: NASA Planetary Fact Sheet &amp; JPL J2000.0 elements. 3D sizes and distances use artistic scaling for interactive navigation.
        </p>
      </div>
    `;

    this.liveDistanceEl = this.container.querySelector('#live-dist-au');
    this.liveSpeedEl = this.container.querySelector('#live-speed-kms');
  }

  updateLiveTelemetry(telemetry) {
    if (!telemetry || !this.liveDistanceEl || !this.liveSpeedEl) return;
    this.liveDistanceEl.innerHTML = `${formatNumber(telemetry.distanceAU, 3)} <small>AU</small>`;
    this.liveSpeedEl.innerHTML = `${formatNumber(telemetry.speedKmS, 2)} <small>km/s</small>`;
  }

  hide() {
    this.currentBodyId = null;
    this.isFocused = false;
    this.liveDistanceEl = null;
    this.liveSpeedEl = null;
    this.container.classList.add('hidden');
  }

  isOpen() {
    return this.currentBodyId !== null;
  }
}
