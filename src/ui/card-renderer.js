import { renderCardBackSvg, renderCardFaceSvg } from '../art/card-svg.js';

export function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

/**
 * Renders a 3D flippable Tarot card button for a spread slot.
 */
export function renderSpreadCardHtml(slot, { selected = false } = {}) {
  const { slotIndex, position, card, reversed, revealed } = slot;
  const orientation = reversed ? 'Reversed' : 'Upright';
  const classes = [
    'spread-slot',
    position.crossed ? 'is-crossed' : '',
    selected ? 'is-selected' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const cardClasses = [
    'tarot-card',
    revealed ? 'is-revealed' : '',
    reversed ? 'is-reversed' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const ariaLabel = revealed
    ? `${position.label}: ${card.name} (${orientation}). Click for full reading.`
    : `${position.label}: Face-down card. Click to reveal.`;

  return `
    <div class="${classes}" data-slot-index="${slotIndex}">
      <div class="slot-meta">
        <span class="slot-num">${slotIndex + 1}</span>
        <span class="slot-label">${escapeHtml(position.label)}</span>
      </div>
      <button
        type="button"
        class="${cardClasses}"
        data-action="card-click"
        data-slot-index="${slotIndex}"
        aria-label="${escapeHtml(ariaLabel)}"
        aria-pressed="${revealed ? 'true' : 'false'}"
      >
        <div class="tarot-card-inner">
          <div class="tarot-face tarot-back">
            ${renderCardBackSvg()}
          </div>
          <div class="tarot-face tarot-front">
            <div class="tarot-art-wrap ${reversed ? 'is-inverted' : ''}">
              ${renderCardFaceSvg(card)}
            </div>
          </div>
        </div>
      </button>
      <div class="slot-caption">
        ${
          revealed
            ? `<span class="caption-name">${escapeHtml(card.name)}</span>
               <span class="caption-badge ${reversed ? 'badge-rev' : 'badge-up'}">${orientation}</span>`
            : `<span class="caption-hint">Tap to reveal</span>`
        }
      </div>
    </div>
  `;
}

/**
 * Renders a sequential card-and-meaning row so each card's full interpretation
 * appears directly beside/after it before moving to the next card.
 */
export function renderSequentialCardRowHtml(
  slot,
  { isNextToReveal = false, totalCards = 1 } = {}
) {
  const { slotIndex, position, card, reversed, revealed } = slot;
  const orientationKey = reversed ? 'reversed' : 'upright';
  const orientationLabel = reversed ? 'Reversed' : 'Upright';
  const keywords = card.keywords[orientationKey];
  const meaning = card.meaning[orientationKey];

  const rowClasses = [
    'sequence-row',
    revealed ? 'is-revealed' : 'is-unrevealed',
    isNextToReveal ? 'is-next' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const cardClasses = [
    'tarot-card',
    'sequence-tarot-card',
    revealed ? 'is-revealed' : '',
    reversed ? 'is-reversed' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const ariaLabel = revealed
    ? `Card ${slotIndex + 1} of ${totalCards}, ${position.label}: ${card.name} (${orientationLabel})`
    : `Card ${slotIndex + 1} of ${totalCards}, ${position.label}: Face-down. Click to reveal.`;

  return `
    <article class="${rowClasses}" data-slot-index="${slotIndex}">
      <div class="sequence-card-col">
        <div class="slot-meta">
          <span class="slot-num">${slotIndex + 1}</span>
          <span class="slot-label">${escapeHtml(position.label)}</span>
        </div>
        <button
          type="button"
          class="${cardClasses}"
          data-action="card-click"
          data-slot-index="${slotIndex}"
          aria-label="${escapeHtml(ariaLabel)}"
          aria-pressed="${revealed ? 'true' : 'false'}"
        >
          <div class="tarot-card-inner">
            <div class="tarot-face tarot-back">
              ${renderCardBackSvg()}
            </div>
            <div class="tarot-face tarot-front">
              <div class="tarot-art-wrap ${reversed ? 'is-inverted' : ''}">
                ${renderCardFaceSvg(card)}
              </div>
            </div>
          </div>
        </button>
      </div>

      <div class="sequence-meaning-col">
        ${
          revealed
            ? `
              <div class="detail-eyebrow">
                <span>Card ${slotIndex + 1} of ${totalCards}</span>
                <span class="dot">•</span>
                <span>${card.arcana === 'major' ? 'Major Arcana' : `Minor Arcana · ${escapeHtml(card.astrology)}`}</span>
                <span class="dot">•</span>
                <span>Element: ${escapeHtml(card.element)}</span>
                ${card.arcana === 'major' ? `<span class="dot">•</span><span>${escapeHtml(card.astrology)}</span>` : ''}
              </div>
              <h3 class="detail-title">
                ${escapeHtml(card.name)}
                <span class="caption-badge ${reversed ? 'badge-rev' : 'badge-up'}">${orientationLabel}</span>
              </h3>
              <div class="detail-position">
                <strong>${escapeHtml(position.label)}:</strong> ${escapeHtml(position.prompt)}
              </div>
              <div class="keyword-row">
                ${keywords.map((kw) => `<span class="keyword-pill">${escapeHtml(kw)}</span>`).join('')}
              </div>
              <p class="detail-meaning">${escapeHtml(meaning)}</p>
              <blockquote class="detail-affirmation">“${escapeHtml(card.affirmation)}”</blockquote>
            `
            : `
              <div class="unrevealed-panel">
                <span class="detail-eyebrow">Card ${slotIndex + 1} of ${totalCards} · ${escapeHtml(position.label)}</span>
                <h3 class="unrevealed-title">${escapeHtml(position.label)}</h3>
                <p class="unrevealed-prompt">${escapeHtml(position.prompt)}</p>
                <button
                  type="button"
                  class="btn ${isNextToReveal ? 'btn-primary' : 'btn-secondary'}"
                  data-action="card-click"
                  data-slot-index="${slotIndex}"
                >
                  ✦ Reveal ${escapeHtml(position.label)}
                </button>
              </div>
            `
        }
      </div>
    </article>
  `;
}

/**
 * Renders a rich interpretation panel for a selected card (from reading or explorer).
 */
export function renderCardDetailHtml(card, { reversed = false, position = null } = {}) {
  const orientationKey = reversed ? 'reversed' : 'upright';
  const orientationLabel = reversed ? 'Reversed' : 'Upright';
  const keywords = card.keywords[orientationKey];
  const meaning = card.meaning[orientationKey];

  return `
    <div class="detail-grid">
      <div class="detail-art-col">
        <div class="detail-card-frame ${reversed ? 'is-inverted' : ''}">
          ${renderCardFaceSvg(card)}
        </div>
      </div>
      <div class="detail-body-col">
        <div class="detail-eyebrow">
          <span>${card.arcana === 'major' ? 'Major Arcana' : `Minor Arcana · ${escapeHtml(card.astrology)}`}</span>
          <span class="dot">•</span>
          <span>Element: ${escapeHtml(card.element)}</span>
          ${card.arcana === 'major' ? `<span class="dot">•</span><span>${escapeHtml(card.astrology)}</span>` : ''}
        </div>
        <h3 class="detail-title">
          ${escapeHtml(card.name)}
          <span class="caption-badge ${reversed ? 'badge-rev' : 'badge-up'}">${orientationLabel}</span>
        </h3>
        ${
          position
            ? `<div class="detail-position">
                 <strong>${escapeHtml(position.label)}:</strong> ${escapeHtml(position.prompt)}
               </div>`
            : ''
        }
        <div class="keyword-row">
          ${keywords.map((kw) => `<span class="keyword-pill">${escapeHtml(kw)}</span>`).join('')}
        </div>
        <p class="detail-meaning">${escapeHtml(meaning)}</p>
        <blockquote class="detail-affirmation">“${escapeHtml(card.affirmation)}”</blockquote>
      </div>
    </div>
  `;
}
