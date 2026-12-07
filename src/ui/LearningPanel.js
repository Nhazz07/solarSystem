import { LESSONS } from '../education/lessons.js';
import { iconSvg, escapeHtml } from '../utils/dom.js';

export class LearningPanel {
  constructor(callbacks) {
    this.callbacks = callbacks || {};
    this.activeLessonIndex = 0;
    this.completedIds = new Set();
    this.answers = new Map(); // lessonId -> selectedOptionIndex
    this.container = null;
  }

  mount(containerEl, initialLessonId = null) {
    this.container = containerEl;
    if (initialLessonId) {
      const idx = LESSONS.findIndex((l) => l.id === initialLessonId);
      if (idx >= 0) this.activeLessonIndex = idx;
    }
    this._render();
    this._bindEvents();
  }

  _render() {
    if (!this.container) return;
    const lesson = LESSONS[this.activeLessonIndex];
    const answeredIdx = this.answers.get(lesson.id);
    const hasAnswered = answeredIdx !== undefined;
    const isCorrect = answeredIdx === lesson.check.correctIndex;

    this.container.innerHTML = `
      <div class="modal-header">
        <div class="modal-title-group">
          <span class="modal-kicker">Astronomy Learning Center</span>
          <h2 id="modal-title" class="modal-title">Interactive Curriculum (${this.completedIds.size}/${LESSONS.length} Completed)</h2>
        </div>
        <button type="button" class="icon-btn" data-modal-close aria-label="Close Learning Center">
          ${iconSvg('close', 18)}
        </button>
      </div>

      <div class="learning-layout">
        <nav class="lesson-nav" aria-label="Astronomy lessons">
          ${LESSONS.map((item, idx) => {
            const active = idx === this.activeLessonIndex;
            const done = this.completedIds.has(item.id);
            return `
              <button
                type="button"
                class="lesson-nav-item${active ? ' active' : ''}${done ? ' completed' : ''}"
                data-lesson-idx="${idx}"
                aria-current="${active ? 'page' : 'false'}"
              >
                <span class="lesson-num">${String(item.number).padStart(2, '0')}</span>
                <span class="lesson-nav-text">
                  <span class="lesson-nav-title">${escapeHtml(item.title)}</span>
                  <span class="lesson-nav-cat">${escapeHtml(item.category)} · ${item.readTime}</span>
                </span>
                ${done ? `<span class="lesson-done-icon">${iconSvg('check', 14)}</span>` : ''}
              </button>
            `;
          }).join('')}
        </nav>

        <article class="lesson-reader">
          <div class="lesson-meta-bar">
            <span class="pill-badge">${escapeHtml(lesson.category)}</span>
            <span class="lesson-read-time">Lesson ${lesson.number} of ${LESSONS.length} · ${lesson.readTime} read</span>
          </div>

          <h3 class="lesson-heading">${escapeHtml(lesson.title)}</h3>
          <p class="lesson-summary">${escapeHtml(lesson.summary)}</p>

          <div class="lesson-visual-card">
            ${lesson.diagramSvg}
            <div class="lesson-demo-bar">
              <div class="lesson-demo-info">
                <span class="demo-tag">Interactive 3D Demonstration</span>
                <span class="demo-desc">${escapeHtml(lesson.demo.label)}</span>
              </div>
              <button type="button" class="btn btn-primary btn-sm" data-launch-demo="${lesson.id}">
                ${iconSvg('sparkles', 15)}
                <span>Launch 3D Demo</span>
              </button>
            </div>
          </div>

          <div class="lesson-prose">
            ${lesson.explanation.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
          </div>

          <section class="lesson-subblock">
            <h4>Important Scientific Concepts</h4>
            <div class="concepts-grid">
              ${lesson.concepts
                .map(
                  (c) => `
                <div class="concept-card">
                  <strong>${escapeHtml(c.term)}</strong>
                  <p>${escapeHtml(c.detail)}</p>
                </div>`
                )
                .join('')}
            </div>
          </section>

          <section class="lesson-subblock">
            <h4>Real-World Examples</h4>
            <ul class="examples-list">
              ${lesson.examples.map((ex) => `<li>${escapeHtml(ex)}</li>`).join('')}
            </ul>
          </section>

          <section class="knowledge-check-card">
            <div class="kc-header">
              <span class="kc-badge">Knowledge Check</span>
              ${
                hasAnswered
                  ? `<span class="kc-status ${isCorrect ? 'ok' : 'err'}">${
                      isCorrect ? 'Correct' : 'Review Answer'
                    }</span>`
                  : ''
              }
            </div>
            <p class="kc-question">${escapeHtml(lesson.check.question)}</p>
            <div class="kc-options">
              ${lesson.check.options
                .map((opt, idx) => {
                  let cls = 'kc-option';
                  if (hasAnswered) {
                    if (idx === lesson.check.correctIndex) cls += ' correct';
                    else if (idx === answeredIdx) cls += ' incorrect';
                  }
                  return `
                    <button
                      type="button"
                      class="${cls}"
                      data-kc-option="${idx}"
                      ${hasAnswered ? 'disabled' : ''}
                    >
                      <span class="kc-letter">${String.fromCharCode(65 + idx)}</span>
                      <span>${escapeHtml(opt)}</span>
                    </button>
                  `;
                })
                .join('')}
            </div>
            ${
              hasAnswered
                ? `<div class="kc-feedback ${isCorrect ? 'ok' : 'err'}">
                    ${iconSvg(isCorrect ? 'check' : 'info', 16)}
                    <span>${escapeHtml(lesson.check.feedback)}</span>
                   </div>`
                : ''
            }
          </section>

          <div class="lesson-footer-nav">
            <button
              type="button"
              class="btn btn-secondary btn-sm"
              data-lesson-step="-1"
              ${this.activeLessonIndex === 0 ? 'disabled' : ''}
            >
              ${iconSvg('chevronLeft', 15)}
              <span>Previous Lesson</span>
            </button>
            <button
              type="button"
              class="btn btn-primary btn-sm"
              data-lesson-step="1"
              ${this.activeLessonIndex === LESSONS.length - 1 ? 'disabled' : ''}
            >
              <span>Next Lesson</span>
              ${iconSvg('chevronRight', 15)}
            </button>
          </div>
        </article>
      </div>
    `;
  }

  _bindEvents() {
    if (!this.container) return;
    this.container.onclick = (e) => {
      const closeBtn = e.target.closest('[data-modal-close]');
      if (closeBtn) {
        this.callbacks.onClose?.();
        return;
      }

      const navBtn = e.target.closest('[data-lesson-idx]');
      if (navBtn) {
        this.activeLessonIndex = Number(navBtn.dataset.lessonIdx);
        this._render();
        this.container.querySelector('.lesson-reader')?.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const stepBtn = e.target.closest('[data-lesson-step]');
      if (stepBtn) {
        const next = this.activeLessonIndex + Number(stepBtn.dataset.lessonStep);
        if (next >= 0 && next < LESSONS.length) {
          this.activeLessonIndex = next;
          this._render();
          this.container.querySelector('.lesson-reader')?.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
      }

      const kcBtn = e.target.closest('[data-kc-option]');
      if (kcBtn) {
        const lesson = LESSONS[this.activeLessonIndex];
        const chosen = Number(kcBtn.dataset.kcOption);
        this.answers.set(lesson.id, chosen);
        this.completedIds.add(lesson.id);
        this._render();
        return;
      }

      const demoBtn = e.target.closest('[data-launch-demo]');
      if (demoBtn) {
        const lesson = LESSONS.find((l) => l.id === demoBtn.dataset.launchDemo);
        if (lesson) {
          this.callbacks.onLaunchDemo?.(lesson);
        }
      }
    };
  }
}
