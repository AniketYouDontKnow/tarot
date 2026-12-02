import { MAJOR_ARCANA } from './major-arcana.js';
import { MINOR_ARCANA, SUIT_META } from './minor-arcana.js';

export const TAROT_DECK = Object.freeze([...MAJOR_ARCANA, ...MINOR_ARCANA]);

export const CARD_BY_ID = Object.freeze(
  Object.fromEntries(TAROT_DECK.map((card) => [card.id, card]))
);

export { MAJOR_ARCANA, MINOR_ARCANA, SUIT_META };
