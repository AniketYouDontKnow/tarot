import { SPREADS, getSpreadById } from '../data/spreads.js';
import { synthesizeReading } from '../engine/deck-engine.js';
import { interpretReading } from '../engine/reading-interpreter.js';
import { renderCardBackSvg } from '../art/card-svg.js';
import { escapeHtml, renderSequentialCardRowHtml } from './card-renderer.js';

const FAN_DISPLAY_COUNT = 21;

function renderFanPickerHtml(state) {
  const spread = getSpreadById(state.spreadId);
  const needed = spread.positions.length;
  const pickedCount = state.manualPicks.length;
  const remaining = needed - pickedCount;
  const nextPosition = spread.positions[pickedCount];

  const fanCards = Array.from({ length: FAN_DISPLAY_COUNT }, (_, idx) => {
    const deckCard = state.workingDeck[idx];
    const isPicked = state.manualPicks.some((pick) => pick.card.id === deckCard.id);
    const ratio = (idx / (FAN_DISPLAY_COUNT - 1)) * 2 - 1; // -1 to 1
    const angle = (ratio * 28).toFixed(1);
    const liftY = (Math.abs(ratio) * Math.abs(ratio) * 26).toFixed(1);
    return `
      <button
        type="button"
        class="fan-card ${isPicked ? 'is-picked' : ''} ${state.isShuffling ? 'is-shuffling' : ''}"
        style="--fan-angle: ${angle}deg; --fan-y: ${liftY}px; --fan-i: ${idx};"
        data-action="pick-fan-card"
        data-card-index="${idx}"
        ${isPicked ? 'disabled' : ''}
        aria-label="Pick card ${idx + 1} from deck"
      >
        ${renderCardBackSvg()}
      </button>
    `;
  }).join('');

  const pickedSequenceHtml =
    pickedCount > 0
      ? `
        <div class="picked-preview">
          <div class="reading-sequence">
            ${state.manualPicks
              .map((pick, idx) =>
                renderSequentialCardRowHtml(
                  {
                    slotIndex: idx,
                    position: spread.positions[idx],
                    card: pick.card,
                    reversed: pick.reversed,
                    revealed: true,
                  },
                  { totalCards: needed }
                )
              )
              .join('')}
          </div>
        </div>
      `
      : '';

  return `
    <section class="fan-stage" aria-label="Choose cards from the shuffled deck">
      <div class="fan-prompt">
        <p class="fan-instruction">
          ${
            remaining > 0
              ? `Pick card <strong>${pickedCount + 1} of ${needed}</strong> for <em>${escapeHtml(nextPosition.label)}</em> — or click <strong>Deal Spread</strong>.`
              : 'All cards chosen!'
          }
        </p>
        <div class="fan-progress">
          ${spread.positions
            .map(
              (pos, i) => `
                <span class="progress-dot ${i < pickedCount ? 'is-filled' : ''}" title="${escapeHtml(pos.label)}"></span>
              `
            )
            .join('')}
        </div>
      </div>
      <div class="fan-arc">${fanCards}</div>
      ${pickedSequenceHtml}
    </section>
  `;
}

function renderSynthesisBarHtml(reading) {
  const revealedCount = reading.cards.filter((c) => c.revealed).length;
  if (revealedCount === 0) {
    return '';
  }
  const summary = synthesizeReading(reading);
  const elBadges = Object.entries(summary.elements)
    .map(
      ([el, count]) => `
        <span class="element-chip ${el === summary.dominantElement ? 'is-dominant' : ''}">
          ${escapeHtml(el)}: <strong>${count}</strong>
        </span>
      `
    )
    .join('');

  return `
    <div class="synthesis-bar">
      <div class="synthesis-group">
        <span class="synthesis-label">Arcana</span>
        <span class="element-chip">Major: <strong>${summary.majorCount}</strong></span>
        <span class="element-chip">Minor: <strong>${summary.minorCount}</strong></span>
        ${
          summary.reversedCount > 0
            ? `<span class="element-chip">Reversed: <strong>${summary.reversedCount}</strong></span>`
            : ''
        }
      </div>
      <div class="synthesis-group">
        <span class="synthesis-label">Elements</span>
        ${elBadges}
      </div>
    </div>
  `;
}

function renderInterpretationPanelHtml(reading, state) {
  const interpretation = interpretReading(reading);
  if (!interpretation) {
    const remaining = reading.cards.filter((c) => !c.revealed).length;
    return `
      <div class="unlock-hint">
        <span>✦</span>
        <span>Reveal ${remaining} more ${remaining === 1 ? 'card' : 'cards'} to unlock your complete synthesized reading.</span>
      </div>
    `;
  }

  return `
    <section class="interpretation-panel" aria-live="polite">
      <div class="interpretation-head">
        <div>
          <span class="interpretation-eyebrow">✦ Complete Reading Interpretation</span>
          <h3 class="interpretation-headline">${escapeHtml(interpretation.headline)}</h3>
        </div>
        <button
          type="button"
          class="btn btn-secondary btn-sm ${state.copiedInterpretation ? 'is-saved' : ''}"
          data-action="copy-interpretation"
        >
          ${state.copiedInterpretation ? '✓ Copied' : 'Copy Reading'}
        </button>
      </div>

      <p class="interpretation-overview">${escapeHtml(interpretation.overview)}</p>

      <div class="interpretation-chapters">
        ${interpretation.chapters
          .map(
            (chapter) => `
              <article class="chapter-block">
                <h4 class="chapter-title">${escapeHtml(chapter.title)}</h4>
                <p class="chapter-body">${escapeHtml(chapter.body)}</p>
              </article>
            `
          )
          .join('')}
      </div>

      ${
        interpretation.elementalInsight
          ? `
            <div class="elemental-note">
              <strong>Elemental Balance:</strong> ${escapeHtml(interpretation.elementalInsight)}
            </div>
          `
          : ''
      }

      <div class="guidance-grid">
        ${interpretation.guidance
          .map(
            (item) => `
              <div class="guidance-card">
                <span class="guidance-label">${escapeHtml(item.label)}</span>
                <p class="guidance-text">${escapeHtml(item.text)}</p>
              </div>
            `
          )
          .join('')}
      </div>

      <blockquote class="interpretation-affirmation">
        “${escapeHtml(interpretation.closingAffirmation)}”
      </blockquote>
    </section>
  `;
}

export function renderReadingView(state) {
  const spread = getSpreadById(state.spreadId);
  const reading = state.activeReading;
  const allRevealed = reading ? reading.cards.every((c) => c.revealed) : false;
  const nextUnrevealedIndex = reading
    ? reading.cards.findIndex((c) => !c.revealed)
    : -1;

  return `
    <div class="reading-layout">
      <section class="ritual-panel">
        <div class="spread-pills" role="radiogroup" aria-label="Select Tarot Spread">
          ${SPREADS.map(
            (s) => `
              <button
                type="button"
                class="spread-pill ${s.id === state.spreadId ? 'is-active' : ''}"
                data-action="select-spread"
                data-spread-id="${s.id}"
                role="radio"
                aria-checked="${s.id === state.spreadId ? 'true' : 'false'}"
              >
                <span class="spread-pill-name">${escapeHtml(s.name)}</span>
                <span class="spread-pill-sub">${escapeHtml(s.subtitle)}</span>
              </button>
            `
          ).join('')}
        </div>

        <p class="spread-description">${escapeHtml(spread.description)}</p>

        <div class="ritual-controls">
          <label class="intention-field">
            <span class="sr-only">Your question or intention (optional)</span>
            <input
              type="text"
              id="question-input"
              class="text-input"
              maxlength="240"
              placeholder="Focus your question or intention (optional)…"
              value="${escapeHtml(state.question)}"
            />
          </label>

          <label class="toggle-control">
            <input
              type="checkbox"
              id="reversals-toggle"
              ${state.allowReversals ? 'checked' : ''}
            />
            <span>Include Reversals</span>
          </label>

          <div class="action-buttons">
            <button type="button" class="btn btn-secondary" data-action="shuffle-deck">
              ✦ Shuffle Deck
            </button>
            <button type="button" class="btn btn-primary" data-action="deal-spread">
              Deal ${spread.positions.length === 1 ? 'Card' : 'Spread'}
            </button>
          </div>
        </div>
      </section>

      ${
        !reading
          ? renderFanPickerHtml(state)
          : `
            <section class="reading-table-wrap">
              <div class="table-header">
                <div>
                  <h2 class="table-title">${escapeHtml(reading.spreadName)}</h2>
                  ${
                    reading.question
                      ? `<p class="table-question">“${escapeHtml(reading.question)}”</p>`
                      : ''
                  }
                </div>
                <div class="table-actions">
                  ${
                    !allRevealed
                      ? `<button type="button" class="btn btn-secondary" data-action="reveal-all">Reveal All</button>`
                      : ''
                  }
                  <button
                    type="button"
                    class="btn btn-secondary ${state.savedCurrentReading ? 'is-saved' : ''}"
                    data-action="save-reading"
                  >
                    ${state.savedCurrentReading ? '✓ Saved to Journal' : 'Save Reading'}
                  </button>
                  <button type="button" class="btn btn-ghost" data-action="new-reading">
                    New Draw
                  </button>
                </div>
              </div>

              ${renderSynthesisBarHtml(reading)}

              <div class="reading-sequence">
                ${reading.cards
                  .map((slot) =>
                    renderSequentialCardRowHtml(slot, {
                      isNextToReveal: slot.slotIndex === nextUnrevealedIndex,
                      totalCards: reading.cards.length,
                    })
                  )
                  .join('')}
              </div>

              ${renderInterpretationPanelHtml(reading, state)}
            </section>
          `
      }
    </div>
  `;
}
