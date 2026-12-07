export class LoadingScreen {
  constructor() {
    this.root = document.getElementById('loading-screen');
    this.statusEl = document.getElementById('loading-status');
    this.barFill = document.getElementById('loading-bar-fill');
    this.barTrack = this.root?.querySelector('.loading-bar-track');
  }

  setProgress(fraction, label = '') {
    const pct = Math.round(Math.max(0, Math.min(1, fraction)) * 100);
    if (this.barFill) {
      this.barFill.style.width = `${pct}%`;
    }
    if (this.barTrack) {
      this.barTrack.setAttribute('aria-valuenow', String(pct));
    }
    if (this.statusEl) {
      this.statusEl.textContent = label
        ? `Loading textures: ${label} (${pct}%)`
        : `Initializing Solaris 3D (${pct}%)`;
    }
  }

  hide() {
    if (!this.root) return;
    this.root.classList.add('fade-out');
    window.setTimeout(() => {
      this.root.classList.add('hidden');
    }, 450);
  }
}
