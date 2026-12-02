/**
 * Classic Tarot spread definitions with positional meanings and layout hints.
 */

export const SPREADS = Object.freeze([
  Object.freeze({
    id: 'single',
    name: 'Daily Draw',
    subtitle: '1 Card · Focused Insight',
    description: 'A single clear mirror for the energy, lesson, or focus of the present moment.',
    layout: 'single',
    positions: Object.freeze([
      Object.freeze({
        index: 0,
        label: 'Present Insight',
        prompt: 'The core energy illuminating your path right now.',
      }),
    ]),
  }),
  Object.freeze({
    id: 'three-card',
    name: 'Past · Present · Future',
    subtitle: '3 Cards · Narrative Arc',
    description: 'Traces how recent roots shape your current crossroads and the momentum unfolding ahead.',
    layout: 'row-3',
    positions: Object.freeze([
      Object.freeze({ index: 0, label: 'Past', prompt: 'Foundations and recent influences leading here.' }),
      Object.freeze({ index: 1, label: 'Present', prompt: 'Where your energy stands in this moment.' }),
      Object.freeze({ index: 2, label: 'Future', prompt: 'The likely trajectory if current energy continues.' }),
    ]),
  }),
  Object.freeze({
    id: 'mind-body-spirit',
    name: 'Mind · Body · Spirit',
    subtitle: '3 Cards · Inner Alignment',
    description: 'A holistic check-in across your thoughts, physical grounding, and deeper intuition.',
    layout: 'row-3',
    positions: Object.freeze([
      Object.freeze({ index: 0, label: 'Mind', prompt: 'Mental patterns, clarity, and perspective.' }),
      Object.freeze({ index: 1, label: 'Body', prompt: 'Physical vitality, habits, and material grounding.' }),
      Object.freeze({ index: 2, label: 'Spirit', prompt: 'Intuition, purpose, and deeper alignment.' }),
    ]),
  }),
  Object.freeze({
    id: 'relationship',
    name: 'Relationship Mirror',
    subtitle: '5 Cards · Connection & Dynamics',
    description: 'Explores two perspectives, the shared bond, the friction point, and potential growth.',
    layout: 'cross-5',
    positions: Object.freeze([
      Object.freeze({ index: 0, label: 'Your Energy', prompt: 'What you bring into the connection.' }),
      Object.freeze({ index: 1, label: 'Their Energy', prompt: 'How the other person meets the bond.' }),
      Object.freeze({ index: 2, label: 'The Connection', prompt: 'The shared heart between you.' }),
      Object.freeze({ index: 3, label: 'The Challenge', prompt: 'Tension or blind spot asking for care.' }),
      Object.freeze({ index: 4, label: 'Potential', prompt: 'Where this bond can blossom next.' }),
    ]),
  }),
  Object.freeze({
    id: 'celtic-cross',
    name: 'Celtic Cross',
    subtitle: '10 Cards · Deep Archetypal Reading',
    description: 'The timeless ten-card spread revealing inner, outer, hidden, and future currents.',
    layout: 'celtic-cross',
    positions: Object.freeze([
      Object.freeze({ index: 0, label: 'The Present', prompt: 'Heart of the matter right now.' }),
      Object.freeze({ index: 1, label: 'The Crossing', prompt: 'Immediate challenge or catalyst crossing you.', crossed: true }),
      Object.freeze({ index: 2, label: 'Subconscious', prompt: 'Deep roots and unspoken foundations.' }),
      Object.freeze({ index: 3, label: 'Recent Past', prompt: 'Influences gently receding behind you.' }),
      Object.freeze({ index: 4, label: 'Crowning Goal', prompt: 'Conscious aspiration or highest potential.' }),
      Object.freeze({ index: 5, label: 'Near Future', prompt: 'What is entering your orbit next.' }),
      Object.freeze({ index: 6, label: 'Your Stance', prompt: 'How you see yourself in this situation.' }),
      Object.freeze({ index: 7, label: 'Environment', prompt: 'People and external currents around you.' }),
      Object.freeze({ index: 8, label: 'Hopes & Fears', prompt: 'Secret desires or quiet apprehensions.' }),
      Object.freeze({ index: 9, label: 'Outcome', prompt: 'Culmination of all forces in the spread.' }),
    ]),
  }),
]);

export function getSpreadById(spreadId) {
  return SPREADS.find((spread) => spread.id === spreadId) ?? SPREADS[0];
}
