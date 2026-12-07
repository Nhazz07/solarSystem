import { PLANETS_ONLY, BODY_BY_ID } from '../solar-system/planetData.js';
import { iconSvg, escapeHtml } from '../utils/dom.js';
import { formatNumber } from '../utils/formatters.js';

const METRICS = [
  {
    key: 'diameterKm',
    label: 'Diameter',
    unit: 'km',
    getValue: (p) => p.real.diameterKm,
    format: (v) => formatNumber(v, 0),
    supportsLog: true,
  },
  {
    key: 'mass10e24Kg',
    label: 'Mass',
    unit: '× 10²⁴ kg',
    getValue: (p) => p.real.mass10e24Kg,
    format: (v) => formatNumber(v, v < 10 ? 3 : 1),
    supportsLog: true,
  },
  {
    key: 'gravityMs2',
    label: 'Surface / 1-bar Gravity',
    unit: 'm/s²',
    getValue: (p) => p.real.gravityMs2,
    format: (v) => formatNumber(v, 2),
    supportsLog: false,
  },
  {
    key: 'avgTempC',
    label: 'Average Temperature',
    unit: '°C',
    getValue: (p) => p.real.avgTempC,
    format: (v) => (v > 0 ? `+${v}` : String(v)),
    supportsLog: false,
    allowNegative: true,
  },
  {
    key: 'distanceAU',
    label: 'Distance from Sun',
    unit: 'AU',
    subValue: (p) => `${formatNumber(p.real.distanceMillionKm, 1)}M km`,
    getValue: (p) => p.real.distanceAU,
    format: (v) => formatNumber(v, 3),
    supportsLog: true,
  },
  {
    key: 'orbitalPeriodDays',
    label: 'Orbital Period',
    unit: 'Earth days',
    subValue: (p) => `${formatNumber(p.real.orbitalPeriodDays / 365.256, 2)} yr`,
    getValue: (p) => p.real.orbitalPeriodDays,
    format: (v) => formatNumber(v, v < 1000 ? 2 : 0),
    supportsLog: true,
  },
  {
    key: 'rotationPeriodHours',
    label: 'Rotation Period',
    unit: 'hours',
    subValue: (p) => (p.real.isRetrograde ? 'Retrograde' : 'Prograde'),
    getValue: (p) => Math.abs(p.real.rotationPeriodHours),
    format: (v, p) => `${formatNumber(v, 2)}${p.real.isRetrograde ? ' (R)' : ''}`,
    supportsLog: true,
  },
  {
    key: 'moons',
    label: 'Known Moons',
    unit: 'count',
    getValue: (p) => p.real.moons,
    format: (v) => formatNumber(v, 0),
    supportsLog: false,
  },
];

export class PlanetComparison {
  constructor(callbacks) {
    this.callbacks = callbacks || {};
    this.selectedIds = ['earth', 'mars', 'jupiter'];
    this.chartMetricKey = 'diameterKm';
    this.useLogScale = false;
    this.container = null;
  }

  mount(containerEl, preselectBodyId = null) {
    this.container = containerEl;
    if (preselectBodyId && BODY_BY_ID.has(preselectBodyId) && !BODY_BY_ID.get(preselectBodyId).isStar) {
      if (!this.selectedIds.includes(preselectBodyId)) {
        this.selectedIds = [preselectBodyId, 'earth', 'jupiter']
          .filter((v, i, arr) => arr.indexOf(v) === i)
          .slice(0, 3);
      }
    }
    this._render();
    this._bindEvents();
  }

  _togglePlanet(id) {
    const idx = this.selectedIds.indexOf(id);
    if (idx >= 0) {
      if (this.selectedIds.length <= 2) return; // Require at least 2 planets to compare
      this.selectedIds.splice(idx, 1);
    } else {
      if (this.selectedIds.length >= 4) {
        this.selectedIds.shift();
      }
      this.selectedIds.push(id);
    }
    this._render();
  }

  _computeBarWidth(val, minVal, maxVal, metric) {
    if (metric.allowNegative) {
      // Shift temperature range relative to [-220, +500] C so both cold and hot planets visualize cleanly
      const shifted = Math.max(0, val + 230);
      const maxShifted = Math.max(maxVal + 230, 1);
      return Math.max(6, (shifted / maxShifted) * 100);
    }
    if (val <= 0) return 3;
    if (this.useLogScale && metric.supportsLog) {
      const logV = Math.log10(val + 1);
      const logMax = Math.log10(maxVal + 1);
      return Math.max(5, (logV / Math.max(logMax, 0.0001)) * 100);
    }
    return Math.max(4, (val / Math.max(maxVal, 0.0001)) * 100);
  }

  _render() {
    if (!this.container) return;

    const planets = this.selectedIds.map((id) => BODY_BY_ID.get(id)).filter(Boolean);
    const activeMetric = METRICS.find((m) => m.key === this.chartMetricKey) || METRICS[0];
    const values = planets.map((p) => activeMetric.getValue(p));
    const maxVal = Math.max(...values, 1);
    const minVal = Math.min(...values, 0);
    const maxDiam = Math.max(...planets.map((p) => p.real.diameterKm), 1);

    this.container.innerHTML = `
      <div class="modal-header">
        <div class="modal-title-group">
          <span class="modal-kicker">Comparative Planetology</span>
          <h2 id="modal-title" class="modal-title">Planet Comparison</h2>
        </div>
        <button type="button" class="icon-btn" data-modal-close aria-label="Close Planet Comparison">
          ${iconSvg('close', 18)}
        </button>
      </div>

      <div class="comparison-body">
        <!-- Selector Bar -->
        <div class="compare-selector-block">
          <div class="compare-selector-label">
            <span>Select 2 to 4 planets to compare</span>
            <span class="compare-count tabular-nums">${planets.length} / 4 selected</span>
          </div>
          <div class="planet-chip-row">
            ${PLANETS_ONLY.map((p) => {
              const selected = this.selectedIds.includes(p.id);
              return `
                <button
                  type="button"
                  class="planet-chip${selected ? ' selected' : ''}"
                  data-compare-planet="${p.id}"
                  aria-pressed="${selected}"
                >
                  <span class="chip-dot" style="background:${p.colorHex}"></span>
                  <span>${escapeHtml(p.name)}</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>

        <!-- Visual Proportional Size Preview + Metric Chart -->
        <div class="compare-visual-grid">
          <div class="compare-card">
            <div class="compare-card-head">
              <h3>Relative Diameter Scale</h3>
              <span class="unit-pill">True Ratio (km)</span>
            </div>
            <div class="size-preview-stage">
              ${planets
                .map((p) => {
                  const ratio = p.real.diameterKm / maxDiam;
                  const px = Math.max(10, Math.round(ratio * 84));
                  return `
                    <div class="size-preview-item">
                      <div class="size-circle-wrap">
                        <div
                          class="size-circle"
                          style="width:${px}px;height:${px}px;background:radial-gradient(circle at 32% 32%, ${p.colorHex}, ${p.accentHex});"
                          title="${escapeHtml(p.name)}: ${formatNumber(p.real.diameterKm, 0)} km"
                        ></div>
                      </div>
                      <span class="size-name">${escapeHtml(p.name)}</span>
                      <span class="size-val tabular-nums">${formatNumber(p.real.diameterKm, 0)} <small>km</small></span>
                    </div>
                  `;
                })
                .join('')}
            </div>
          </div>

          <div class="compare-card">
            <div class="compare-card-head">
              <h3>Visual Metric Chart</h3>
              <div class="chart-controls">
                <select id="compare-metric-select" class="select-input" aria-label="Choose metric to visualize">
                  ${METRICS.map(
                    (m) =>
                      `<option value="${m.key}"${m.key === activeMetric.key ? ' selected' : ''}>${escapeHtml(m.label)} (${escapeHtml(m.unit)})</option>`
                  ).join('')}
                </select>
                ${
                  activeMetric.supportsLog
                    ? `<button type="button" class="scale-toggle-btn${this.useLogScale ? ' active' : ''}" data-toggle-log title="Switch between linear and logarithmic bar scaling">
                        ${this.useLogScale ? 'Log' : 'Linear'}
                       </button>`
                    : ''
                }
              </div>
            </div>

            <div class="bar-chart-list">
              ${planets
                .map((p) => {
                  const val = activeMetric.getValue(p);
                  const pct = this._computeBarWidth(val, minVal, maxVal, activeMetric);
                  return `
                    <div class="bar-row">
                      <div class="bar-row-meta">
                        <span class="bar-planet-name">
                          <span class="chip-dot" style="background:${p.colorHex}"></span>
                          ${escapeHtml(p.name)}
                        </span>
                        <span class="bar-planet-val tabular-nums">
                          <strong>${escapeHtml(activeMetric.format(val, p))}</strong>
                          <span class="unit-text">${escapeHtml(activeMetric.unit)}</span>
                        </span>
                      </div>
                      <div class="bar-track">
                        <div class="bar-fill" style="width:${pct.toFixed(1)}%;background:${p.colorHex};"></div>
                      </div>
                    </div>
                  `;
                })
                .join('')}
            </div>
          </div>
        </div>

        <!-- Structured Side-by-Side Table -->
        <div class="compare-table-wrap">
          <table class="compare-table">
            <thead>
              <tr>
                <th>Metric</th>
                <th>Unit</th>
                ${planets
                  .map(
                    (p) => `
                  <th>
                    <span class="th-planet">
                      <span class="chip-dot" style="background:${p.colorHex}"></span>
                      ${escapeHtml(p.name)}
                    </span>
                  </th>`
                  )
                  .join('')}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="td-metric">Classification</td>
                <td class="td-unit">type</td>
                ${planets.map((p) => `<td>${escapeHtml(p.classification)}</td>`).join('')}
              </tr>
              ${METRICS.map(
                (m) => `
                <tr>
                  <td class="td-metric">${escapeHtml(m.label)}</td>
                  <td class="td-unit">${escapeHtml(m.unit)}</td>
                  ${planets
                    .map((p) => {
                      const val = m.getValue(p);
                      const sub = m.subValue ? `<span class="td-sub">${escapeHtml(m.subValue(p))}</span>` : '';
                      return `<td class="tabular-nums"><strong>${escapeHtml(m.format(val, p))}</strong>${sub}</td>`;
                    })
                    .join('')}
                </tr>`
              ).join('')}
            </tbody>
          </table>
        </div>
        <p class="compare-note">
          Values sourced from NASA Planetary Fact Sheet. "(R)" indicates retrograde rotation; giant planet gravity and temperature are measured at the 1-bar atmospheric pressure level.
        </p>
      </div>
    `;
  }

  _bindEvents() {
    if (!this.container) return;
    this.container.onclick = (e) => {
      if (e.target.closest('[data-modal-close]')) {
        this.callbacks.onClose?.();
        return;
      }

      const chip = e.target.closest('[data-compare-planet]');
      if (chip) {
        this._togglePlanet(chip.dataset.comparePlanet);
        return;
      }

      if (e.target.closest('[data-toggle-log]')) {
        this.useLogScale = !this.useLogScale;
        this._render();
      }
    };

    this.container.onchange = (e) => {
      if (e.target.id === 'compare-metric-select') {
        this.chartMetricKey = e.target.value;
        this._render();
      }
    };
  }
}
