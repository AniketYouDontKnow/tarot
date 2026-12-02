import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { TAROT_DECK } from '../src/data/deck.js';
import { SPREADS, getSpreadById } from '../src/data/spreads.js';
import { createReading, revealAllCards } from '../src/engine/deck-engine.js';
import {
  interpretReading,
  formatInterpretationAsText,
} from '../src/engine/reading-interpreter.js';

describe('reading-interpreter', () => {
  it('returns null when not all cards in the reading are revealed', () => {
    const spread = getSpreadById('three-card');
    const reading = createReading({
      deck: TAROT_DECK,
      spread,
      allowReversals: false,
      skipShuffle: true,
    });
    assert.equal(interpretReading(reading), null);
  });

  it('produces a complete interpretation for every spread type once revealed', () => {
    for (const spread of SPREADS) {
      const reading = revealAllCards(
        createReading({
          deck: TAROT_DECK,
          spread,
          question: 'What is my next chapter?',
          allowReversals: true,
          reversalChance: 0.5,
          skipShuffle: true,
          rng: () => 0.3,
        })
      );

      const report = interpretReading(reading);
      assert.ok(report, `${spread.id} should return an interpretation`);
      assert.ok(report.headline.length > 10, `${spread.id} headline`);
      assert.ok(report.overview.includes('What is my next chapter?'), `${spread.id} references question`);
      assert.ok(report.chapters.length >= 1, `${spread.id} narrative chapters`);
      assert.ok(report.elementalInsight.length > 20, `${spread.id} elemental insight`);
      assert.ok(report.guidance.length >= 2, `${spread.id} actionable guidance`);
      assert.ok(report.closingAffirmation.length > 10, `${spread.id} closing affirmation`);
    }
  });

  it('highlights reversals and missing elements accurately', () => {
    const spread = getSpreadById('three-card');
    // First 3 Major Arcana are Air, Air, Water -> Fire & Earth missing
    const reading = revealAllCards(
      createReading({
        deck: TAROT_DECK,
        spread,
        allowReversals: true,
        reversalChance: 1,
        skipShuffle: true,
        rng: () => 0.0,
      })
    );

    const report = interpretReading(reading);
    assert.match(report.overview, /reversed/i);
    assert.match(report.elementalInsight, /Air/i);
    assert.match(report.elementalInsight, /Fire|Earth/i);
  });

  it('formats a clean plain-text summary suitable for copying', () => {
    const spread = getSpreadById('single');
    const reading = revealAllCards(
      createReading({
        deck: TAROT_DECK,
        spread,
        question: 'Today focus',
        allowReversals: false,
        skipShuffle: true,
      })
    );

    const text = formatInterpretationAsText(reading, interpretReading(reading));
    assert.ok(text.includes('Daily Draw'));
    assert.ok(text.includes('Today focus'));
    assert.ok(text.includes('The Fool'));
  });
});
