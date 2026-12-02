import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { TAROT_DECK } from '../src/data/deck.js';
import { renderCardFaceSvg, renderCardBackSvg } from '../src/art/card-svg.js';

describe('SVG card artwork generator', () => {
  it('generates valid SVG markup for all 78 cards', () => {
    for (const card of TAROT_DECK) {
      const svg = renderCardFaceSvg(card);
      assert.ok(svg.startsWith('<svg'), `${card.id} should start with <svg`);
      assert.ok(svg.endsWith('</svg>'), `${card.id} should end with </svg>`);
      assert.ok(svg.includes(card.name.toUpperCase()), `${card.id} should include uppercase name`);
    }
  });

  it('generates valid SVG markup for the celestial card back', () => {
    const back = renderCardBackSvg();
    assert.ok(back.startsWith('<svg'));
    assert.ok(back.endsWith('</svg>'));
    assert.ok(back.includes('tarot-back-grad'));
  });
});
