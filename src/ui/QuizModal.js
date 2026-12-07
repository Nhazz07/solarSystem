import { QUIZ_QUESTIONS } from '../education/quizData.js';
import { iconSvg, escapeHtml } from '../utils/dom.js';

export class QuizModal {
  constructor(callbacks) {
    this.callbacks = callbacks || {};
    this.container = null;
    this.resetState();
  }

  resetState() {
    this.questions = [...QUIZ_QUESTIONS];
    this.currentIndex = 0;
    this.score = 0;
    this.selectedOption = null;
    this.history = []; // { question, chosenIndex, isCorrect }
    this.finished = false;
  }

  mount(containerEl) {
    this.container = containerEl;
    this._render();
    this._bindEvents();
  }

  _getRank(pct) {
    if (pct >= 90) return { title: 'Astrophysicist', note: 'Commanding mastery of planetary science and orbital mechanics.' };
    if (pct >= 75) return { title: 'Mission Specialist', note: 'Strong grasp of how gravity and Keplerian orbits govern the Solar System.' };
    if (pct >= 50) return { title: 'Observatory Cadet', note: 'Solid foundation—revisit the Astronomy Learning Center to sharpen key concepts.' };
    return { title: 'Stargazer', note: 'Great start! Explore the 3D planets and lessons, then try the quiz again.' };
  }

  _render() {
    if (!this.container) return;

    if (this.finished) {
      this._renderResults();
      return;
    }

    const q = this.questions[this.currentIndex];
    const total = this.questions.length;
    const progressPct = ((this.currentIndex + (this.selectedOption !== null ? 1 : 0)) / total) * 100;
    const answered = this.selectedOption !== null;
    const isCorrect = this.selectedOption === q.correctIndex;

    this.container.innerHTML = `
      <div class="modal-header">
        <div class="modal-title-group">
          <span class="modal-kicker">Astronomy Quiz · ${escapeHtml(q.topic)}</span>
          <h2 id="modal-title" class="modal-title">Question ${this.currentIndex + 1} of ${total}</h2>
        </div>
        <div class="quiz-header-right">
          <span class="quiz-score-pill tabular-nums">Score: ${this.score} / ${total}</span>
          <button type="button" class="icon-btn" data-modal-close aria-label="Close Astronomy Quiz">
            ${iconSvg('close', 18)}
          </button>
        </div>
      </div>

      <div class="quiz-body">
        <div class="quiz-progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(progressPct)}">
          <div class="quiz-progress-fill" style="width:${progressPct.toFixed(1)}%"></div>
        </div>

        <h3 class="quiz-question-text">${escapeHtml(q.question)}</h3>

        <div class="quiz-options-list">
          ${q.options
            .map((opt, idx) => {
              let cls = 'quiz-option-btn';
              let statusIcon = '';
              if (answered) {
                if (idx === q.correctIndex) {
                  cls += ' correct';
                  statusIcon = iconSvg('check', 16);
                } else if (idx === this.selectedOption) {
                  cls += ' incorrect';
                  statusIcon = iconSvg('wrong', 16);
                }
              }
              return `
                <button
                  type="button"
                  class="${cls}"
                  data-quiz-option="${idx}"
                  ${answered ? 'disabled' : ''}
                >
                  <span class="kc-letter">${String.fromCharCode(65 + idx)}</span>
                  <span class="quiz-option-text">${escapeHtml(opt)}</span>
                  <span class="quiz-option-icon">${statusIcon}</span>
                </button>
              `;
            })
            .join('')}
        </div>

        ${
          answered
            ? `
          <div class="quiz-feedback ${isCorrect ? 'ok' : 'err'}">
            <div class="quiz-feedback-title">
              ${iconSvg(isCorrect ? 'check' : 'wrong', 17)}
              <strong>${isCorrect ? 'Correct!' : 'Not quite right'}</strong>
            </div>
            <p>${escapeHtml(q.explanation)}</p>
          </div>
          <div class="quiz-next-row">
            <button type="button" class="btn btn-primary" data-quiz-next>
              <span>${this.currentIndex === total - 1 ? 'View Final Results' : 'Next Question'}</span>
              ${iconSvg('arrowRight', 16)}
            </button>
          </div>
        `
            : `<p class="quiz-hint">Select an answer to check your understanding.</p>`
        }
      </div>
    `;
  }

  _renderResults() {
    const total = this.questions.length;
    const pct = Math.round((this.score / total) * 100);
    const rank = this._getRank(pct);

    this.container.innerHTML = `
      <div class="modal-header">
        <div class="modal-title-group">
          <span class="modal-kicker">Astronomy Quiz Complete</span>
          <h2 id="modal-title" class="modal-title">Mission Results</h2>
        </div>
        <button type="button" class="icon-btn" data-modal-close aria-label="Close Astronomy Quiz">
          ${iconSvg('close', 18)}
        </button>
      </div>

      <div class="quiz-results-body">
        <div class="results-hero">
          <div class="results-score-ring">
            <span class="results-pct tabular-nums">${pct}%</span>
            <span class="results-fraction tabular-nums">${this.score} / ${total}</span>
          </div>
          <div class="results-summary">
            <span class="pill-badge">${escapeHtml(rank.title)}</span>
            <h3>${escapeHtml(rank.note)}</h3>
            <div class="results-actions">
              <button type="button" class="btn btn-primary btn-sm" data-quiz-restart>
                ${iconSvg('reset', 15)}
                <span>Restart Quiz</span>
              </button>
              <button type="button" class="btn btn-secondary btn-sm" data-open-learn>
                ${iconSvg('book', 15)}
                <span>Open Learning Center</span>
              </button>
            </div>
          </div>
        </div>

        <div class="results-review">
          <h4>Question Review</h4>
          <ul class="review-list">
            ${this.history
              .map(
                (item, i) => `
              <li class="review-item ${item.isCorrect ? 'ok' : 'err'}">
                <div class="review-head">
                  <span class="review-num">#${i + 1}</span>
                  <span class="review-q">${escapeHtml(item.question.question)}</span>
                  <span class="review-status">${iconSvg(item.isCorrect ? 'check' : 'wrong', 16)}</span>
                </div>
                <div class="review-detail">
                  ${
                    item.isCorrect
                      ? `<span>Your answer: <strong>${escapeHtml(item.question.options[item.chosenIndex])}</strong></span>`
                      : `<span>Your answer: <em>${escapeHtml(item.question.options[item.chosenIndex])}</em> · Correct: <strong>${escapeHtml(item.question.options[item.question.correctIndex])}</strong></span>`
                  }
                </div>
              </li>`
              )
              .join('')}
          </ul>
        </div>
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

      const optBtn = e.target.closest('[data-quiz-option]');
      if (optBtn && this.selectedOption === null) {
        const chosen = Number(optBtn.dataset.quizOption);
        const q = this.questions[this.currentIndex];
        const isCorrect = chosen === q.correctIndex;
        this.selectedOption = chosen;
        if (isCorrect) this.score += 1;
        this.history.push({ question: q, chosenIndex: chosen, isCorrect });
        this._render();
        return;
      }

      if (e.target.closest('[data-quiz-next]')) {
        if (this.currentIndex < this.questions.length - 1) {
          this.currentIndex += 1;
          this.selectedOption = null;
        } else {
          this.finished = true;
        }
        this._render();
        return;
      }

      if (e.target.closest('[data-quiz-restart]')) {
        this.resetState();
        this._render();
        return;
      }

      if (e.target.closest('[data-open-learn]')) {
        this.callbacks.onOpenLearn?.();
      }
    };
  }
}
