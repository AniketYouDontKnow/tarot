import { CARD_BY_ID } from '../data/deck.js';
import { escapeHtml } from './card-renderer.js';

function formatTimestamp(isoString) {
  try {
    return new Intl.DateTimeFormat(undefined, {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(isoString));
  } catch {
    return isoString;
  }
}

export function renderJournalView(state) {
  const entries = state.journalEntries;

  if (entries.length === 0) {
    return `
      <section class="empty-journal">
        <div class="empty-glyph">✦</div>
        <h2>Your Reading Journal is Empty</h2>
        <p>Draw a spread on the Reading Table and click <strong>Save Reading</strong> to keep a record of your pulls and insights.</p>
        <button type="button" class="btn btn-primary" data-action="switch-tab" data-tab="reading">
          Go to Reading Table
        </button>
      </section>
    `;
  }

  return `
    <div class="journal-layout">
      <div class="journal-header">
        <div>
          <h2>Saved Readings (${entries.length})</h2>
          <p class="muted">Stored locally in your browser.</p>
        </div>
        <button type="button" class="btn btn-ghost btn-sm" data-action="clear-journal">
          Clear All
        </button>
      </div>

      <div class="journal-list">
        ${entries
          .map(
            (entry) => `
              <article class="journal-entry">
                <div class="journal-entry-head">
                  <div>
                    <span class="journal-spread-badge">${escapeHtml(entry.spreadName)}</span>
                    <time class="journal-date">${escapeHtml(formatTimestamp(entry.createdAt))}</time>
                  </div>
                  <div class="journal-entry-actions">
                    <button
                      type="button"
                      class="btn btn-secondary btn-sm"
                      data-action="reopen-reading"
                      data-entry-id="${escapeHtml(entry.id)}"
                    >
                      Open on Table
                    </button>
                    <button
                      type="button"
                      class="btn btn-ghost btn-sm"
                      data-action="delete-journal"
                      data-entry-id="${escapeHtml(entry.id)}"
                    >
                      Delete
                    </button>
                  </div>
                </div>
                ${
                  entry.question
                    ? `<p class="journal-question">“${escapeHtml(entry.question)}”</p>`
                    : ''
                }
                <div class="journal-cards">
                  ${entry.cards
                    .map((item) => {
                      const card = CARD_BY_ID[item.cardId];
                      const cardName = card ? card.name : item.cardId;
                      return `
                        <span class="journal-card-pill">
                          <span class="pill-pos">${escapeHtml(item.positionLabel)}:</span>
                          <strong>${escapeHtml(cardName)}</strong>
                          ${item.reversed ? '<em class="pill-rev">(Rev)</em>' : ''}
                        </span>
                      `;
                    })
                    .join('')}
                </div>
              </article>
            `
          )
          .join('')}
      </div>
    </div>
  `;
}
