import { TAROT_DECK, CARD_BY_ID } from '../data/deck.js';
import { filterDeck } from '../engine/deck-engine.js';
import { renderCardFaceSvg } from '../art/card-svg.js';
import { escapeHtml, renderCardDetailHtml } from './card-renderer.js';

const FILTER_OPTIONS = [
  { key: 'all', label: 'All 78', arcana: 'all', suit: 'all' },
  { key: 'major', label: 'Major Arcana (22)', arcana: 'major', suit: 'all' },
  { key: 'wands', label: 'Wands (14)', arcana: 'minor', suit: 'wands' },
  { key: 'cups', label: 'Cups (14)', arcana: 'minor', suit: 'cups' },
  { key: 'swords', label: 'Swords (14)', arcana: 'minor', suit: 'swords' },
  { key: 'pentacles', label: 'Pentacles (14)', arcana: 'minor', suit: 'pentacles' },
];

export function renderExplorerView(state) {
  const activeOpt =
    FILTER_OPTIONS.find((opt) => opt.key === state.explorerFilter) ?? FILTER_OPTIONS[0];
  const filtered = filterDeck(TAROT_DECK, {
    arcana: activeOpt.arcana,
    suit: activeOpt.suit,
    query: state.explorerQuery,
  });

  const inspectedCard = state.explorerSelectedCardId
    ? CARD_BY_ID[state.explorerSelectedCardId]
    : null;

  return `
    <div class="explorer-layout">
      <div class="explorer-toolbar">
        <div class="filter-pills" role="tablist" aria-label="Filter deck by suit or arcana">
          ${FILTER_OPTIONS.map(
            (opt) => `
              <button
                type="button"
                class="filter-pill ${opt.key === state.explorerFilter ? 'is-active' : ''}"
                data-action="explorer-filter"
                data-filter-key="${opt.key}"
              >
                ${escapeHtml(opt.label)}
              </button>
            `
          ).join('')}
        </div>
        <input
          type="search"
          id="explorer-search"
          class="text-input explorer-search"
          placeholder="Search cards, elements, keywords…"
          value="${escapeHtml(state.explorerQuery)}"
        />
      </div>

      ${
        inspectedCard
          ? `
            <section class="detail-drawer explorer-detail" aria-live="polite">
              <div class="detail-drawer-top">
                <button
                  type="button"
                  class="btn btn-secondary btn-sm"
                  data-action="toggle-explorer-orientation"
                >
                  View ${state.explorerReversed ? 'Upright' : 'Reversed'} Meaning
                </button>
                <button
                  type="button"
                  class="btn btn-ghost btn-sm"
                  data-action="close-explorer-detail"
                  aria-label="Close card detail"
                >
                  ✕ Close
                </button>
              </div>
              ${renderCardDetailHtml(inspectedCard, { reversed: state.explorerReversed })}
            </section>
          `
          : ''
      }

      <p class="explorer-count">Showing ${filtered.length} of ${TAROT_DECK.length} cards</p>

      <div class="explorer-grid">
        ${filtered
          .map(
            (card) => `
              <button
                type="button"
                class="explorer-card ${state.explorerSelectedCardId === card.id ? 'is-selected' : ''}"
                data-action="inspect-card"
                data-card-id="${card.id}"
              >
                <div class="explorer-card-art">${renderCardFaceSvg(card)}</div>
                <span class="explorer-card-name">${escapeHtml(card.name)}</span>
              </button>
            `
          )
          .join('')}
      </div>
    </div>
  `;
}
