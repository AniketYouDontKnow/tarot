/**
 * Pure, immutable Tarot deck operations: shuffle, cut, draw, spread state,
 * filtering, and elemental/archetypal reading synthesis.
 */

const DEFAULT_REVERSAL_CHANCE = 0.28;
const MAX_QUESTION_LENGTH = 240;

/**
 * Immutable Fisher-Yates shuffle.
 */
export function shuffleDeck(deck, rng = Math.random) {
  if (!Array.isArray(deck)) {
    throw new TypeError('deck must be an array');
  }
  const copy = [...deck];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

/**
 * Immutable deck cut at a given index (or random interior cut point).
 */
export function cutDeck(deck, cutIndex = null, rng = Math.random) {
  if (!Array.isArray(deck) || deck.length === 0) {
    return [];
  }
  const resolvedIndex =
    typeof cutIndex === 'number' && Number.isFinite(cutIndex)
      ? ((Math.floor(cutIndex) % deck.length) + deck.length) % deck.length
      : Math.floor(deck.length * 0.25 + rng() * (deck.length * 0.5));

  return [...deck.slice(resolvedIndex), ...deck.slice(0, resolvedIndex)];
}

/**
 * Draw `count` cards from the top of `deck` without mutating `deck`.
 */
export function drawFromDeck(deck, count) {
  if (!Array.isArray(deck)) {
    throw new TypeError('deck must be an array');
  }
  if (!Number.isInteger(count) || count < 0) {
    throw new RangeError('count must be a non-negative integer');
  }
  if (count > deck.length) {
    throw new RangeError(`Not enough cards in deck: requested ${count}, available ${deck.length}`);
  }
  return {
    drawn: deck.slice(0, count),
    remaining: deck.slice(count),
  };
}

function createReadingId(rng = Math.random) {
  const stamp = Date.now().toString(36);
  const rand = Math.floor(rng() * 0xffffff)
    .toString(36)
    .padStart(5, '0');
  return `rd-${stamp}-${rand}`;
}

export function sanitizeQuestion(question) {
  if (typeof question !== 'string') {
    return '';
  }
  return question.trim().slice(0, MAX_QUESTION_LENGTH);
}

/**
 * Create a new reading from a deck and spread (either auto-dealt or from pre-picked cards).
 */
export function createReading({
  deck,
  spread,
  question = '',
  allowReversals = true,
  reversalChance = DEFAULT_REVERSAL_CHANCE,
  selectedCards = null,
  skipShuffle = false,
  rng = Math.random,
}) {
  if (!spread || !Array.isArray(spread.positions)) {
    throw new TypeError('A valid spread with positions is required');
  }
  const needed = spread.positions.length;
  let chosenCards;

  if (Array.isArray(selectedCards) && selectedCards.length === needed) {
    chosenCards = [...selectedCards];
  } else {
    const workingDeck = skipShuffle ? [...deck] : shuffleDeck(deck, rng);
    chosenCards = drawFromDeck(workingDeck, needed).drawn;
  }

  const cards = spread.positions.map((position, idx) => {
    const card = chosenCards[idx];
    const reversed = allowReversals ? rng() < reversalChance : false;
    return {
      slotIndex: idx,
      position,
      card,
      reversed,
      revealed: false,
    };
  });

  return {
    id: createReadingId(rng),
    createdAt: new Date().toISOString(),
    spreadId: spread.id,
    spreadName: spread.name,
    layout: spread.layout,
    question: sanitizeQuestion(question),
    allowReversals: Boolean(allowReversals),
    cards,
  };
}

export function revealCardAt(reading, slotIndex) {
  if (!reading || !Array.isArray(reading.cards)) {
    return reading;
  }
  return {
    ...reading,
    cards: reading.cards.map((slot, idx) =>
      idx === slotIndex ? { ...slot, revealed: true } : slot
    ),
  };
}

export function revealAllCards(reading) {
  if (!reading || !Array.isArray(reading.cards)) {
    return reading;
  }
  return {
    ...reading,
    cards: reading.cards.map((slot) => (slot.revealed ? slot : { ...slot, revealed: true })),
  };
}

/**
 * Filter deck cards by arcana ('all' | 'major' | 'minor'), suit, or text query.
 */
export function filterDeck(deck, { arcana = 'all', suit = 'all', query = '' } = {}) {
  const normalizedQuery = String(query ?? '').trim().toLowerCase();

  return deck.filter((card) => {
    if (arcana !== 'all' && card.arcana !== arcana) {
      return false;
    }
    if (suit !== 'all' && card.suit !== suit) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }
    const haystack = [
      card.name,
      card.element,
      card.astrology,
      ...card.keywords.upright,
      ...card.keywords.reversed,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalizedQuery);
  });
}

/**
 * Summarize elemental balance, Major vs Minor ratio, and orientation counts.
 */
export function synthesizeReading(reading) {
  const elements = { Fire: 0, Water: 0, Air: 0, Earth: 0 };
  let majorCount = 0;
  let minorCount = 0;
  let reversedCount = 0;

  for (const slot of reading.cards) {
    const { card, reversed } = slot;
    if (card.arcana === 'major') {
      majorCount += 1;
    } else {
      minorCount += 1;
    }
    if (reversed) {
      reversedCount += 1;
    }
    if (Object.hasOwn(elements, card.element)) {
      elements[card.element] += 1;
    }
  }

  let dominantElement = null;
  let highest = 0;
  for (const [el, count] of Object.entries(elements)) {
    if (count > highest) {
      highest = count;
      dominantElement = el;
    }
  }

  return {
    totalCards: reading.cards.length,
    majorCount,
    minorCount,
    reversedCount,
    elements,
    dominantElement,
  };
}
