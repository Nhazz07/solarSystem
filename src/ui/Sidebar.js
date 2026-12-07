import { CELESTIAL_BODIES } from '../solar-system/planetData.js';
import { iconSvg, escapeHtml } from '../utils/dom.js';
import { formatNumber } from '../utils/formatters.js';

export class Sidebar {
  constructor(containerEl, callbacks) {
    this.container = containerEl;
    this.callbacks = callbacks || {};
    this.searchQuery = '';
    this.selectedId = null;
    this.collapsed = false;

    this._render();
    this._bindEvents();
  }

  _render() {
    this.container.innerHTML = `
      <div class="sidebar-header">
        <div class="sidebar-title-row">
          <span class="sidebar-heading">Celestial Bodies</span>
          <button
            type="button"
            class="icon-btn sidebar-collapse-btn"
            data-action="toggle-sidebar"
            title="Collapse navigation"
            aria-label="Collapse navigation"
          >
            ${iconSvg('chevronLeft', 16)}
          </button>
        </div>
        <div class="search-field">
          <span class="search-icon">${iconSvg('search', 14)}</span>
          <input
            type="search"
            id="planet-search-input"
            class="search-input"
            placeholder="Search planet…"
            autocomplete="off"
            aria-label="Search for a planet by name"
          />
        </div>
      </div>
      <nav class="body-list" id="sidebar-body-list" aria-label="Planets and Sun"></nav>
      <div class="sidebar-footer">
        <button type="button" class="btn btn-ghost btn-sm full-width" data-action="overview">
          ${iconSvg('overview', 15)}
          <span>Solar System Overview</span>
        </button>
      </div>
    `;

    this.listEl = this.container.querySelector('#sidebar-body-list');
    this.searchInput = this.container.querySelector('#planet-search-input');
    this._renderList();
  }

  _renderList() {
    const q = this.searchQuery.trim().toLowerCase();
    const filtered = CELESTIAL_BODIES.filter(
      (b) =>
        !q ||
        b.name.toLowerCase().includes(q) ||
        b.classification.toLowerCase().includes(q)
    );

    if (filtered.length === 0) {
      this.listEl.innerHTML = `
        <div class="empty-search">
          No celestial body matches "${escapeHtml(this.searchQuery)}".
        </div>
      `;
      return;
    }

    this.listEl.innerHTML = filtered
      .map((body) => {
        const isActive = body.id === this.selectedId;
        const metaText = body.isStar
          ? 'Center · G2V Star'
          : `${formatNumber(body.real.distanceAU, 2)} AU · ${
              body.real.orbitalPeriodDays < 730
                ? `${Math.round(body.real.orbitalPeriodDays)} d`
                : `${formatNumber(body.real.orbitalPeriodDays / 365.256, 1)} yr`
            }`;

        return `
          <button
            type="button"
            class="body-list-item${isActive ? ' active' : ''}"
            data-body-id="${body.id}"
            aria-current="${isActive ? 'true' : 'false'}"
          >
            <span class="body-swatch" style="--swatch:${body.colorHex};"></span>
            <span class="body-item-info">
              <span class="body-item-name">${escapeHtml(body.name)}</span>
              <span class="body-item-meta">${escapeHtml(metaText)}</span>
            </span>
            <span class="body-item-arrow">${iconSvg('chevronRight', 14)}</span>
          </button>
        `;
      })
      .join('');
  }

  _bindEvents() {
    this.searchInput.addEventListener('input', (e) => {
      this.searchQuery = e.target.value;
      this._renderList();
    });

    this.searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const first = this.listEl.querySelector('.body-list-item');
        if (first && this.callbacks.onSelect) {
          this.callbacks.onSelect(first.dataset.bodyId, true);
          this.searchInput.blur();
        }
      }
    });

    this.container.addEventListener('click', (e) => {
      const item = e.target.closest('.body-list-item');
      if (item && this.callbacks.onSelect) {
        this.callbacks.onSelect(item.dataset.bodyId, true);
        if (window.innerWidth <= 960) {
          this.setMobileOpen(false);
        }
        return;
      }

      const actionBtn = e.target.closest('[data-action]');
      if (!actionBtn) return;
      const action = actionBtn.dataset.action;
      if (action === 'toggle-sidebar') {
        this.toggleCollapsed();
      } else if (action === 'overview' && this.callbacks.onOverview) {
        this.callbacks.onOverview();
        if (window.innerWidth <= 960) {
          this.setMobileOpen(false);
        }
      }
    });
  }

  setSelected(bodyId) {
    this.selectedId = bodyId || null;
    this._renderList();
  }

  toggleCollapsed() {
    if (window.innerWidth <= 960) {
      this.setMobileOpen(!this.container.classList.contains('mobile-open'));
      return;
    }
    this.collapsed = !this.collapsed;
    this.container.classList.toggle('collapsed', this.collapsed);
  }

  setMobileOpen(open) {
    this.container.classList.toggle('mobile-open', Boolean(open));
  }
}
