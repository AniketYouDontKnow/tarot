import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { TAROT_DECK, MAJOR_ARCANA, MINOR_ARCANA } from '../src/data/deck.js';
import { getSpreadById } from '../src/data/spreads.js';
import {
  shuffleDeck,
  cutDeck,
  drawFromDeck,
  createReading,
  revealCardAt,
  revealAllCards,
  filterDeck,
  synthesizeReading,
} from '../src/engine/deck-engine.js';

describe('TAROT_DECK integrity', () => {
  it('contains exactly 78 unique cards (22 Major + 56 Minor)', () => {
    assert.equal(MAJOR_ARCANA.length, 22);
    assert.equal(MINOR_ARCANA.length, 56);
    assert.equal(TAROT_DECK.length, 78);

    const ids = new Set(TAROT_DECK.map((c) => c.id));
    const names = new Set(TAROT_DECK.map((c) => c.name));
    assert.equal(ids.size, 78);
    assert.equal(names.size, 78);
  });

  it('provides upright and reversed keywords and meanings for every card', () => {
    for (const card of TAROT_DECK) {
      assert.ok(card.keywords.upright.length >= 3, `${card.id} upright keywords`);
      assert.ok(card.keywords.reversed.length >= 3, `${card.id} reversed keywords`);
      assert.ok(card.meaning.upright.length > 20, `${card.id} upright meaning`);
      assert.ok(card.meaning.reversed.length > 20, `${card.id} reversed meaning`);
    }
  });
});

describe('shuffleDeck & cutDeck', () => {
  it('returns a new array without mutating the original deck', () => {
    const original = [...TAROT_DECK];
    const shuffled = shuffleDeck(original, () => 0.25);

    assert.notEqual(shuffled, original);
    assert.deepEqual(original, TAROT_DECK);
    assert.equal(shuffled.length, 78);
    assert.equal(new Set(shuffled.map((c) => c.id)).size, 78);
  });

  it('produces deterministic order with a deterministic RNG', () => {
    let seed = 42;
    const rng = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };
    const first = shuffleDeck(TAROT_DECK, rng);

    seed = 42;
    const second = shuffleDeck(TAROT_DECK, rng);
    assert.deepEqual(
      first.map((c) => c.id),
      second.map((c) => c.id)
    );
    assert.notDeepEqual(
      first.map((c) => c.id),
      TAROT_DECK.map((c) => c.id)
    );
  });

  it('cuts the deck cleanly without losing cards or mutating input', () => {
    const cut = cutDeck(TAROT_DECK, 20);
    assert.equal(cut.length, 78);
    assert.equal(cut[0].id, TAROT_DECK[20].id);
    assert.equal(cut[77].id, TAROT_DECK[19].id);
  });
});

describe('drawFromDeck & createReading', () => {
  it('draws unique cards and respects allowReversals setting', () => {
    const spread = getSpreadById('three-card');
    const uprightReading = createReading({
      deck: TAROT_DECK,
      spread,
      question: '  What should I focus on?  ',
      allowReversals: false,
      rng: () => 0.1,
    });

    assert.equal(uprightReading.cards.length, 3);
    assert.equal(uprightReading.question, 'What should I focus on?');
    assert.ok(uprightReading.cards.every((slot) => slot.reversed === false));
    assert.ok(uprightReading.cards.every((slot) => slot.revealed === false));

    const reversedReading = createReading({
      deck: TAROT_DECK,
      spread,
      allowReversals: true,
      reversalChance: 1,
      rng: () => 0.0,
    });
    assert.ok(reversedReading.cards.every((slot) => slot.reversed === true));
  });

  it('throws a clear error when attempting to draw more cards than available', () => {
    assert.throws(() => drawFromDeck(TAROT_DECK.slice(0, 2), 5), /Not enough cards/);
  });

  it('reveals cards immutably one by one or all at once', () => {
    const spread = getSpreadById('three-card');
    const reading = createReading({ deck: TAROT_DECK, spread, allowReversals: false });
    const afterOne = revealCardAt(reading, 1);

    assert.equal(reading.cards[1].revealed, false);
    assert.equal(afterOne.cards[1].revealed, true);
    assert.equal(afterOne.cards[0].revealed, false);

    const afterAll = revealAllCards(afterOne);
    assert.ok(afterAll.cards.every((slot) => slot.revealed));
  });
});

describe('filterDeck & synthesizeReading', () => {
  it('filters by arcana, suit, and search query', () => {
    assert.equal(filterDeck(TAROT_DECK, { arcana: 'major' }).length, 22);
    assert.equal(filterDeck(TAROT_DECK, { suit: 'cups' }).length, 14);
    const matches = filterDeck(TAROT_DECK, { query: 'hermit' });
    assert.equal(matches.length, 1);
    assert.equal(matches[0].id, 'major-09');
  });

  it('computes elemental balance, major count, and dominant element', () => {
    const spread = getSpreadById('three-card');
    const reading = createReading({
      deck: [TAROT_DECK[0], TAROT_DECK[1], TAROT_DECK[2]], // Air, Air, Water (all Major)
      spread,
      allowReversals: false,
      skipShuffle: true,
    });
    const summary = synthesizeReading(reading);

    assert.equal(summary.totalCards, 3);
    assert.equal(summary.majorCount, 3);
    assert.equal(summary.minorCount, 0);
    assert.equal(summary.elements.Air, 2);
    assert.equal(summary.elements.Water, 1);
    assert.equal(summary.dominantElement, 'Air');
  });
});
