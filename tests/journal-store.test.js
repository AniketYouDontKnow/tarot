import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createJournalStore } from '../src/engine/journal-store.js';

function createMemoryStorage() {
  const map = new Map();
  return {
    getItem(key) {
      return map.has(key) ? map.get(key) : null;
    },
    setItem(key, value) {
      map.set(key, String(value));
    },
    removeItem(key) {
      map.delete(key);
    },
  };
}

describe('journalStore', () => {
  it('saves, lists, and deletes readings immutably', () => {
    const storage = createMemoryStorage();
    const store = createJournalStore(storage);

    assert.deepEqual(store.loadAll(), []);

    const sample = {
      id: 'reading-1',
      createdAt: '2026-12-02T12:00:00.000Z',
      spreadId: 'three-card',
      spreadName: 'Past · Present · Future',
      question: 'Next creative step?',
      cards: [{ cardId: 'major-00', positionLabel: 'Past', reversed: false }],
    };

    const afterSave = store.save(sample);
    assert.equal(afterSave.length, 1);
    assert.equal(afterSave[0].id, 'reading-1');

    // Updating the same ID replaces rather than duplicates
    const updated = store.save({ ...sample, question: 'Updated question' });
    assert.equal(updated.length, 1);
    assert.equal(updated[0].question, 'Updated question');

    const afterDelete = store.remove('reading-1');
    assert.deepEqual(afterDelete, []);
  });

  it('recovers gracefully from corrupted JSON in storage', () => {
    const storage = createMemoryStorage();
    storage.setItem('arcana_tarot_journal_v1', '{not-valid-json');
    const store = createJournalStore(storage);

    assert.deepEqual(store.loadAll(), []);
  });

  it('enforces maxEntries cap while keeping most recent entries', () => {
    const storage = createMemoryStorage();
    const store = createJournalStore(storage, { maxEntries: 2 });

    store.save({ id: 'r1', spreadId: 'single', spreadName: 'Daily', createdAt: '1', cards: [] });
    store.save({ id: 'r2', spreadId: 'single', spreadName: 'Daily', createdAt: '2', cards: [] });
    const list = store.save({ id: 'r3', spreadId: 'single', spreadName: 'Daily', createdAt: '3', cards: [] });

    assert.equal(list.length, 2);
    assert.deepEqual(
      list.map((r) => r.id),
      ['r3', 'r2']
    );
  });
});
