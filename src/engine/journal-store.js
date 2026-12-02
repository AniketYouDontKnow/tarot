/**
 * Immutable persistence store for saved Tarot readings.
 * Accepts any Web Storage-compatible backend for clean testing.
 */

const DEFAULT_STORAGE_KEY = 'arcana_tarot_journal_v1';
const DEFAULT_MAX_ENTRIES = 50;

function isValidEntry(entry) {
  return (
    Boolean(entry) &&
    typeof entry === 'object' &&
    typeof entry.id === 'string' &&
    entry.id.length > 0 &&
    typeof entry.spreadId === 'string' &&
    Array.isArray(entry.cards)
  );
}

export function serializeReadingForJournal(reading) {
  return {
    id: reading.id,
    createdAt: reading.createdAt,
    spreadId: reading.spreadId,
    spreadName: reading.spreadName,
    question: reading.question || '',
    cards: reading.cards.map((slot) => ({
      cardId: slot.card.id,
      positionLabel: slot.position.label,
      reversed: Boolean(slot.reversed),
    })),
  };
}

export function createJournalStore(
  storage = typeof globalThis !== 'undefined' ? globalThis.localStorage : null,
  { storageKey = DEFAULT_STORAGE_KEY, maxEntries = DEFAULT_MAX_ENTRIES } = {}
) {
  function loadAll() {
    if (!storage) {
      return [];
    }
    try {
      const raw = storage.getItem(storageKey);
      if (!raw) {
        return [];
      }
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) {
        return [];
      }
      return parsed.filter(isValidEntry);
    } catch {
      return [];
    }
  }

  function persist(entries) {
    if (!storage) {
      return entries;
    }
    try {
      storage.setItem(storageKey, JSON.stringify(entries));
    } catch {
      // Ignore quota errors cleanly without crashing UI
    }
    return entries;
  }

  function save(entry) {
    if (!isValidEntry(entry)) {
      throw new TypeError('Invalid journal entry');
    }
    const existing = loadAll().filter((item) => item.id !== entry.id);
    const next = [entry, ...existing].slice(0, maxEntries);
    return persist(next);
  }

  function remove(entryId) {
    const next = loadAll().filter((item) => item.id !== entryId);
    return persist(next);
  }

  function clear() {
    if (storage) {
      try {
        storage.removeItem(storageKey);
      } catch {
        // Ignore storage errors
      }
    }
    return [];
  }

  return Object.freeze({ loadAll, save, remove, clear });
}
