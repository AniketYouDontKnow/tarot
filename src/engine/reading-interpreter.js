import { synthesizeReading } from './deck-engine.js';

const ELEMENT_GUIDANCE = Object.freeze({
  Fire: {
    strength: 'passion, creative courage, and decisive momentum',
    missing: 'a spark of bold initiative—consider taking one courageous action rather than waiting for perfect certainty',
  },
  Water: {
    strength: 'intuition, emotional honesty, and deep relational sensitivity',
    missing: 'emotional softness—pause to check in with how this truly feels in your heart, not just on paper',
  },
  Air: {
    strength: 'mental clarity, truthful communication, and objective discernment',
    missing: 'cool perspective—step back, write your thoughts down, and test assumptions objectively',
  },
  Earth: {
    strength: 'practical stewardship, steady craft, and tangible results',
    missing: 'grounded follow-through—anchor your insights into one concrete, measurable step today',
  },
});

function cardTitle(slot) {
  return slot.reversed ? `${slot.card.name} (Reversed)` : slot.card.name;
}

function cardKeywords(slot) {
  const list = slot.reversed ? slot.card.keywords.reversed : slot.card.keywords.upright;
  return list.slice(0, 2).join(' and ').toLowerCase();
}

function cardMeaning(slot) {
  return slot.reversed ? slot.card.meaning.reversed : slot.card.meaning.upright;
}

function buildHeadline(reading, summary) {
  const lead = reading.cards[0];
  const anchor = reading.cards[reading.cards.length - 1];

  if (reading.cards.length === 1) {
    return `${cardTitle(lead)} — A Mirror of ${lead.reversed ? lead.card.keywords.reversed[0] : lead.card.keywords.upright[0]}`;
  }
  if (summary.majorCount >= Math.ceil(summary.totalCards / 2)) {
    return `A Pivotal Turning Point: From ${lead.card.name} Toward ${anchor.card.name}`;
  }
  if (summary.dominantElement) {
    return `${summary.dominantElement}-Led Momentum: Navigating ${lead.card.name} into ${anchor.card.name}`;
  }
  return `Your ${reading.spreadName} Synthesis`;
}

function buildOverview(reading, summary) {
  const parts = [];

  if (reading.question) {
    parts.push(`Regarding your question — “${reading.question}” — this ${reading.spreadName} reading weaves together ${summary.totalCards === 1 ? 'a focused message' : `${summary.totalCards} connected currents`}.`);
  } else {
    parts.push(`This ${reading.spreadName} reading reflects the key energies shaping your path right now.`);
  }

  if (summary.totalCards > 1) {
    if (summary.majorCount >= Math.ceil(summary.totalCards * 0.5)) {
      parts.push(
        `With ${summary.majorCount} of ${summary.totalCards} cards from the Major Arcana, deeper life lessons and meaningful turning points are actively at work—this is bigger than routine day-to-day noise.`
      );
    } else if (summary.majorCount === 0) {
      parts.push(
        'Because every card comes from the Minor Arcana, the outcome rests squarely in your everyday choices, habits, and conversations—you have strong practical agency here.'
      );
    } else {
      parts.push(
        `A blend of Major (${summary.majorCount}) and Minor (${summary.minorCount}) Arcana shows larger themes meeting practical, everyday decisions.`
      );
    }
  }

  if (summary.reversedCount === 0) {
    parts.push('All cards appear upright, pointing to clear, direct energy that is ready to move forward.');
  } else if (summary.reversedCount === summary.totalCards) {
    parts.push(
      `Every card appears reversed, inviting deep inward reflection: before pushing externally, notice where hesitation, hidden patterns, or unfinished inner work is asking for gentle attention.`
    );
  } else {
    parts.push(
      `${summary.reversedCount} ${summary.reversedCount === 1 ? 'card appears' : 'cards appear'} reversed, highlighting areas where energy is turning inward, delayed, or asking you to clear an internal block before moving ahead.`
    );
  }

  return parts.join(' ');
}

function buildElementalInsight(summary) {
  const dominant = summary.dominantElement;
  const missing = Object.entries(summary.elements)
    .filter(([, count]) => count === 0)
    .map(([el]) => el);

  const lines = [];
  if (dominant && ELEMENT_GUIDANCE[dominant]) {
    lines.push(
      `Your spread is anchored by ${dominant} energy (${summary.elements[dominant]} of ${summary.totalCards} ${summary.totalCards === 1 ? 'card' : 'cards'}), emphasizing ${ELEMENT_GUIDANCE[dominant].strength}.`
    );
  }

  if (summary.totalCards >= 3 && missing.length > 0 && missing.length < 4) {
    const firstMissing = missing[0];
    lines.push(
      `Notice that ${missing.join(' and ')} ${missing.length === 1 ? 'is' : 'are'} absent from this draw. To keep your reading balanced, consciously invite ${ELEMENT_GUIDANCE[firstMissing].missing}.`
    );
  } else if (summary.totalCards >= 4 && missing.length === 0) {
    lines.push('All four elements—Fire, Water, Air, and Earth—are represented, signaling a remarkably well-rounded moment where thought, feeling, action, and stability can work together.');
  }

  return lines.join(' ');
}

function buildSpreadChapters(reading) {
  const slots = reading.cards;

  if (reading.spreadId === 'single' && slots.length >= 1) {
    const [only] = slots;
    return [
      {
        title: `The Core Message: ${cardTitle(only)}`,
        body: `${cardMeaning(only)} Its central themes of ${cardKeywords(only)} set the tone for your next step. Let this card act as a compass whenever you feel pulled in too many directions today.`,
      },
    ];
  }

  if (reading.spreadId === 'three-card' && slots.length >= 3) {
    const [past, present, future] = slots;
    return [
      {
        title: 'How the Past Shaped This Moment',
        body: `${cardTitle(past)} in the Past shows roots of ${cardKeywords(past)}. ${cardMeaning(past)} Those earlier currents have led directly into ${cardTitle(present)} in your Present.`,
      },
      {
        title: 'Where You Stand Now',
        body: `Right now, ${cardTitle(present)} asks you to engage with ${cardKeywords(present)}. ${cardMeaning(present)}`,
      },
      {
        title: 'Where This Momentum Leads',
        body: `If you honor what is unfolding, ${cardTitle(future)} awaits in the Future—bringing ${cardKeywords(future)}. ${cardMeaning(future)}`,
      },
    ];
  }

  if (reading.spreadId === 'mind-body-spirit' && slots.length >= 3) {
    const [mind, body, spirit] = slots;
    return [
      {
        title: `Mind — ${cardTitle(mind)}`,
        body: `Mentally, your perspective is colored by ${cardKeywords(mind)}. ${cardMeaning(mind)}`,
      },
      {
        title: `Body — ${cardTitle(body)}`,
        body: `In your physical routines and tangible world, ${cardTitle(body)} highlights ${cardKeywords(body)}. ${cardMeaning(body)}`,
      },
      {
        title: `Spirit — ${cardTitle(spirit)}`,
        body: `At a deeper intuitive level, ${cardTitle(spirit)} connects you to ${cardKeywords(spirit)}. ${cardMeaning(spirit)} Aligning your thoughts (${mind.card.name}) with grounded habits (${body.card.name}) lets this deeper wisdom shine.`,
      },
    ];
  }

  if (reading.spreadId === 'relationship' && slots.length >= 5) {
    const [you, them, connection, challenge, potential] = slots;
    return [
      {
        title: 'The Two Perspectives',
        body: `You enter this dynamic with ${cardTitle(you)} (${cardKeywords(you)}), while the other person meets you through ${cardTitle(them)} (${cardKeywords(them)}).`,
      },
      {
        title: 'The Heart & Friction Point',
        body: `Between you sits ${cardTitle(connection)}: ${cardMeaning(connection)} The growth edge is ${cardTitle(challenge)} — ${cardMeaning(challenge)}`,
      },
      {
        title: 'Where the Connection Can Grow',
        body: `When both sides tend to that challenge honestly, ${cardTitle(potential)} points toward ${cardKeywords(potential)}. ${cardMeaning(potential)}`,
      },
    ];
  }

  if (reading.spreadId === 'celtic-cross' && slots.length >= 10) {
    const [present, crossing, sub, past, crown, future, stance, env, hopes, outcome] = slots;
    return [
      {
        title: 'The Heart & The Crossroads',
        body: `At the center stands ${cardTitle(present)} (${cardKeywords(present)}), crossed immediately by ${cardTitle(crossing)} (${cardKeywords(crossing)}). ${cardMeaning(present)} At the same time, ${crossing.card.name} acts as the immediate catalyst or tension you must work with rather than ignore.`,
      },
      {
        title: 'Deep Roots, Recent Past & Horizon',
        body: `Beneath the surface, ${cardTitle(sub)} anchors your subconscious drives, while ${cardTitle(past)} is gently receding behind you. Above you, ${cardTitle(crown)} reveals your highest conscious aim, and ${cardTitle(future)} signals the very next current entering your orbit.`,
      },
      {
        title: 'Your Stance, Surroundings & Inner Compass',
        body: `You currently see yourself through ${cardTitle(stance)}, interacting with an environment shaped by ${cardTitle(env)}. Quietly, ${cardTitle(hopes)} mirrors your deepest hopes and apprehensions around how this unfolds.`,
      },
      {
        title: `The Culmination — ${cardTitle(outcome)}`,
        body: `Bringing all ten currents together, ${cardTitle(outcome)} points toward ${cardKeywords(outcome)}. ${cardMeaning(outcome)}`,
      },
    ];
  }

  return slots.map((slot) => ({
    title: `${slot.position.label} — ${cardTitle(slot)}`,
    body: cardMeaning(slot),
  }));
}

function buildGuidance(reading) {
  const uprightSlots = reading.cards.filter((s) => !s.reversed);
  const reversedSlots = reading.cards.filter((s) => s.reversed);
  const finalSlot = reading.cards[reading.cards.length - 1];

  const items = [];

  if (uprightSlots.length > 0) {
    const focus = uprightSlots[0];
    items.push({
      label: 'Lean Into',
      text: `Embody ${focus.card.name} (${cardKeywords(focus)}) in your ${focus.position.label.toLowerCase()}—this is your clearest open door right now.`,
    });
  } else {
    const first = reading.cards[0];
    items.push({
      label: 'Pause & Recalibrate',
      text: `Start by working gently with ${first.card.name} reversed: name what feels blocked before forcing external progress.`,
    });
  }

  if (reversedSlots.length > 0) {
    const watch = reversedSlots[0];
    items.push({
      label: 'Watch For',
      text: `${watch.card.name} reversed in ${watch.position.label} cautions against ${cardKeywords(watch)}. Slow down whenever you notice that pattern resurfacing.`,
    });
  } else {
    items.push({
      label: 'Stay Grounded',
      text: `With open upright energy across the spread, channel momentum intentionally toward ${finalSlot.card.name} rather than scattering your focus.`,
    });
  }

  items.push({
    label: 'Next Step',
    text: `Ask yourself today: “What is one honest choice I can make that honors ${finalSlot.card.name} in my ${finalSlot.position.label.toLowerCase()}?”`,
  });

  return items;
}

/**
 * Generates a full holistic interpretation once all cards in `reading` are revealed.
 * Returns `null` if any card is still face-down.
 */
export function interpretReading(reading) {
  if (!reading || !Array.isArray(reading.cards) || reading.cards.length === 0) {
    return null;
  }
  const allRevealed = reading.cards.every((slot) => slot.revealed);
  if (!allRevealed) {
    return null;
  }

  const summary = synthesizeReading(reading);
  const anchorSlot = reading.cards[reading.cards.length - 1];

  return {
    headline: buildHeadline(reading, summary),
    overview: buildOverview(reading, summary),
    chapters: buildSpreadChapters(reading),
    elementalInsight: buildElementalInsight(summary),
    guidance: buildGuidance(reading),
    closingAffirmation: anchorSlot.card.affirmation,
  };
}

/**
 * Formats a reading and its interpretation into clean plain text for clipboard sharing.
 */
export function formatInterpretationAsText(reading, interpretation) {
  if (!reading || !interpretation) {
    return '';
  }
  const lines = [
    `ARCANA TAROT READING — ${reading.spreadName}`,
    reading.question ? `Question: "${reading.question}"` : null,
    '',
    'CARDS DRAWN:',
    ...reading.cards.map(
      (slot, idx) => `${idx + 1}. ${slot.position.label}: ${cardTitle(slot)}`
    ),
    '',
    interpretation.headline.toUpperCase(),
    interpretation.overview,
    '',
    ...interpretation.chapters.flatMap((ch) => [ch.title, ch.body, '']),
    'ELEMENTAL BALANCE:',
    interpretation.elementalInsight,
    '',
    'GUIDANCE:',
    ...interpretation.guidance.map((g) => `- ${g.label}: ${g.text}`),
    '',
    `Affirmation: "${interpretation.closingAffirmation}"`,
  ].filter((line) => line !== null);

  return lines.join('\n');
}
