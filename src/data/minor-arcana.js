/**
 * All 56 Minor Arcana cards across Wands (Fire), Cups (Water),
 * Swords (Air), and Pentacles (Earth).
 */

export const SUIT_META = Object.freeze({
  wands: Object.freeze({
    key: 'wands',
    label: 'Wands',
    element: 'Fire',
    domain: 'Passion, Will, Creativity & Action',
    accent: '#e07a5f',
  }),
  cups: Object.freeze({
    key: 'cups',
    label: 'Cups',
    element: 'Water',
    domain: 'Emotion, Intuition, Connection & Heart',
    accent: '#5fa8d3',
  }),
  swords: Object.freeze({
    key: 'swords',
    label: 'Swords',
    element: 'Air',
    domain: 'Thought, Truth, Clarity & Courage',
    accent: '#a8b5d1',
  }),
  pentacles: Object.freeze({
    key: 'pentacles',
    label: 'Pentacles',
    element: 'Earth',
    domain: 'Craft, Abundance, Body & Stewardship',
    accent: '#7fb069',
  }),
});

const RANKS = Object.freeze([
  { rank: 1, label: 'Ace', short: 'A' },
  { rank: 2, label: 'Two', short: 'II' },
  { rank: 3, label: 'Three', short: 'III' },
  { rank: 4, label: 'Four', short: 'IV' },
  { rank: 5, label: 'Five', short: 'V' },
  { rank: 6, label: 'Six', short: 'VI' },
  { rank: 7, label: 'Seven', short: 'VII' },
  { rank: 8, label: 'Eight', short: 'VIII' },
  { rank: 9, label: 'Nine', short: 'IX' },
  { rank: 10, label: 'Ten', short: 'X' },
  { rank: 11, label: 'Page', short: 'Pg' },
  { rank: 12, label: 'Knight', short: 'Kn' },
  { rank: 13, label: 'Queen', short: 'Q' },
  { rank: 14, label: 'King', short: 'K' },
]);

const SUIT_ENTRIES = {
  wands: [
    [['Spark', 'Inspiration', 'Bold Start'], ['Delay', 'Creative Hesitation', 'Unfocused Spark'], 'A vivid spark of inspiration ignites. Act while enthusiasm is fresh and let bold curiosity lead.', 'An exciting idea is waiting for oxygen. Clear minor distractions before forcing momentum.'],
    [['Planning', 'Vision', 'Future Horizon'], ['Fear of Leap', 'Overplanning', 'Playing Safe'], 'You hold the world in view and weigh your next horizon. Step beyond comfort toward deliberate expansion.', 'Endless planning can disguise hesitation. Choose a direction and take one real step.'],
    [['Expansion', 'Foresight', 'Momentum'], ['Obstacles', 'Delayed Ships', 'Narrow View'], 'Your early efforts are taking root and widening your horizon. Look outward—opportunity is already approaching.', 'Progress feels slower than hoped. Review logistics and widen your perspective.'],
    [['Celebration', 'Homecoming', 'Milestone'], ['Restlessness', 'Overlooked Joy', 'Transition'], 'Pause to celebrate a well-earned milestone with people who cheer for your growth.', 'You may be rushing past a victory or feeling unsettled at home. Honor how far you have come.'],
    [['Competition', 'Creative Friction', 'Debate'], ['Avoiding Conflict', 'Compromise', 'Inner Tension'], 'Lively friction sharpens ideas when met playfully. Channel competitive energy into constructive growth.', 'Tension is simmering beneath politeness, or a disagreement is ready to settle into collaboration.'],
    [['Recognition', 'Victory', 'Confidence'], ['Self-Doubt', 'Delayed Praise', 'Ego Check'], 'Public recognition and quiet pride reward your perseverance. Receive applause with grace.', 'Validation from outside feels thin. Ground your confidence in your own steady standards.'],
    [['Stand Your Ground', 'Conviction', 'Courage'], ['Yielding', 'Exhaustion', 'Overwhelmed'], 'Hold the high ground with calm conviction. Your values and boundaries are worth defending.', 'Defending every front is draining you. Choose which battles truly deserve your fire.'],
    [['Swiftness', 'News', 'Clear Runway'], ['Haste', 'Mixed Signals', 'Slowdown'], 'Events accelerate with crisp momentum. Messages arrive quickly and obstacles clear away.', 'Rushing invites avoidable mistakes. Double-check details and pace your response.'],
    [['Resilience', 'Perseverance', 'Final Stretch'], ['Burnout', 'Guardedness', 'Heavy Fatigue'], 'You are close to the finish line. Draw on hard-won wisdom and pace your remaining strength.', 'Carrying everything alone is wearing you down. Lower the armor and ask for support.'],
    [['Responsibility', 'Heavy Load', 'Dedication'], ['Delegation', 'Release Burden', 'Overcommitment'], 'Commitment has brought abundance, yet the load is heavy. Prioritize what truly belongs to you.', 'It is time to set down obligations that are not yours to carry. Simplify and delegate.'],
    [['Curiosity', 'Enthusiasm', 'Fresh News'], ['Scattered Focus', 'Impatience', 'False Start'], 'Playful curiosity and lively news invite exploration. Treat this chapter as a creative adventure.', 'High energy without a target scatters quickly. Pick one spark and give it real attention.'],
    [['Bold Action', 'Adventure', 'Drive'], ['Impulsiveness', 'Restless Haste', 'Detour'], 'Charge forward with fearless spirit and magnetic passion. Fortune favors decisive motion.', 'Speed without strategy creates friction. Aim your fire before leaping into motion.'],
    [['Warmth', 'Magnetism', 'Confidence'], ['Shrinking Back', 'Jealousy', 'Fierce Temper'], 'Radiant self-assurance and creative warmth draw people naturally into your orbit.', 'Reclaim your vibrant confidence without dimming yourself or burning too hot.'],
    [['Visionary', 'Leadership', 'Mastery'], ['Impatience', 'Domineering', 'Unfinished Vision'], 'Lead with bold vision, generosity, and catalytic energy. Others rally around your clarity.', 'Big vision needs steady follow-through. Lead by inspiring rather than pushing.'],
  ],
  cups: [
    [['Overflow', 'New Love', 'Emotional Renewal'], ['Guarded Heart', 'Blocked Emotion', 'Dry Well'], 'A fresh wave of compassion, joy, or emotional opening fills your cup to the brim.', 'Tend gently to your own heart first; feelings kept locked away are asking for safe expression.'],
    [['Partnership', 'Mutual Trust', 'Resonance'], ['Misunderstanding', 'Imbalance', 'Distance'], 'Warm reciprocity and heartfelt understanding deepen a bond built on equal respect.', 'A small misalignment needs honest, gentle conversation to restore harmony.'],
    [['Friendship', 'Joy', 'Community'], ['Overindulgence', 'Gossip', 'Social Fatigue'], 'Shared laughter, kinship, and celebration nourish your spirit. Gather with kindred hearts.', 'Take a breath from social noise and reconnect with the friendships that truly replenish you.'],
    [['Contemplation', 'Reevaluation', 'Stillness'], ['Awakening', 'Fresh Interest', 'Re-engaging'], 'A quiet pause invites you to notice what genuinely moves you—and the gift waiting beside you.', 'Apathy is lifting. Re-engage with curiosity and notice an overlooked opportunity.'],
    [['Grief', 'Perspective', 'Healing'], ['Acceptance', 'Moving Forward', 'Forgiveness'], 'Honor what has been lost without forgetting the two full cups still standing behind you.', 'The heaviest wave of disappointment is passing. Turn gently toward renewal and forgiveness.'],
    [['Nostalgia', 'Kindness', 'Warm Memory'], ['Living in the Past', 'Outgrowing Old Ties', 'Fresh Chapter'], 'Sweet memories, simple generosity, and childlike wonder bring comfort and perspective.', 'Honor the past for what it taught you, then bring your heart fully into the present.'],
    [['Imagination', 'Choices', 'Daydream'], ['Clarity', 'Grounded Choice', 'Sober Reality'], 'Rich possibilities shimmer before you. Separate wishful illusions from the choice with real heart.', 'The fog of too many options is clearing. Commit to one grounded path.'],
    [['Walking Away', 'Soul Search', 'Deeper Meaning'], ['Fear of Leaving', 'Lingering', 'Second Thoughts'], 'You are ready to leave behind what no longer fulfills you in search of deeper truth.', 'Hesitation is keeping you tethered to an outgrown shore. Trust your inner compass.'],
    [['Contentment', 'Gratitude', 'Wish Fulfilled'], ['Hollow Success', 'Smugness', 'Seeking Deeper Joy'], 'Warm satisfaction and heartfelt gratitude surround you. Savor the sweetness of this moment.', 'Check whether a wish still reflects your true heart rather than surface appearances.'],
    [['Harmony', 'Belonging', 'Lasting Joy'], ['Domestic Tension', 'Misaligned Dreams', 'Rebuilding Peace'], 'Deep emotional fulfillment, belonging, and shared peace bloom across your home and heart.', 'True harmony grows from honest care, not perfection. Mend small rifts with warmth.'],
    [['Sensitivity', 'Creative Spark', 'Sweet Message'], ['Emotional Guard', 'Escapism', 'Shyness'], 'A tender message, artistic nudge, or intuitive whisper arrives. Stay open and playful.', 'Honor your sensitivity without letting daydreams replace real-world presence.'],
    [['Romance', 'Idealism', 'Heartfelt Offer'], ['Moodiness', 'Unrealistic Fantasy', 'Hesitant Heart'], 'Follow the call of beauty and devotion. A sincere gesture or creative quest beckons.', 'Balance romantic vision with practical follow-through so promises hold weight.'],
    [['Empathy', 'Intuition', 'Calm Depth'], ['Emotional Overload', 'Boundary Blur', 'Absorption'], 'Deep emotional wisdom and quiet compassion let you hold space without losing your center.', 'Protect your tender energy with clear boundaries so empathy stays replenishing.'],
    [['Emotional Mastery', 'Diplomacy', 'Steadiness'], ['Suppressed Feelings', 'Coldness', 'Mood Swings'], 'Calm maturity and wise compassion guide turbulent waters with steady grace.', 'Acknowledge what you truly feel beneath the composed surface; honesty restores balance.'],
  ],
  swords: [
    [['Clarity', 'Breakthrough', 'Truth'], ['Mental Fog', 'Confusion', 'Blunt Words'], 'A crisp flash of insight slices through doubt. Speak and decide with clean honesty.', 'Pause before cutting too quickly—gather facts and let mental static settle first.'],
    [['Crossroads', 'Truce', 'Deliberation'], ['Stalemate Broken', 'Overthinking', 'Information Overload'], 'You stand between two balanced choices. Remove the blindfold and trust what you already know.', 'Avoidance can no longer hold the stalemate. A decisive realization breaks the impasse.'],
    [['Heartache', 'Honest Truth', 'Release'], ['Healing', 'Forgiveness', 'Releasing Pain'], 'A sharp truth hurts, yet naming it cleanly opens the door to genuine healing.', 'The sharpest ache is softening. Forgiveness and perspective are mending what was pierced.'],
    [['Rest', 'Recovery', 'Sanctuary'], ['Restlessness', 'Refusing Rest', 'Ready to Return'], 'Step away from mental battle to restore your clarity. Quiet stillness is productive right now.', 'Pushing through exhaustion dulls judgment—or your rest is complete and it is time to re-engage.'],
    [['Hollow Win', 'Conflict', 'Ego Clash'], ['Reconciliation', 'Walking Away', 'De-escalation'], 'Ask whether winning an argument costs more peace than it is worth. Choose dignity over scoring points.', 'Tension is ready to cool. Lay down old weapons and seek a fair, calm resolution.'],
    [['Transition', 'Calmer Waters', 'Moving On'], ['Unfinished Baggage', 'Slow Crossing', 'Resistance'], 'You are steering away from choppy seas toward quieter shores. Let the journey unfold steadily.', 'Emotional baggage slows the crossing. Leave behind what no longer belongs in the boat.'],
    [['Strategy', 'Cleverness', 'Discretion'], ['Coming Clean', 'Exposed Shortcut', 'Rethinking Tactics'], 'Think creatively and move with quiet strategy rather than brute force. Guard your plans wisely.', 'A shortcut or half-truth is catching up. Direct honesty is the cleanest move now.'],
    [['Mental Trap', 'Limiting Belief', 'Hesitation'], ['Self-Liberation', 'Fresh Perspective', 'Breaking Free'], 'You feel hemmed in, yet the bindings are looser than fear suggests. Question the story holding you back.', 'A limiting narrative is loosening its grip. Step forward and reclaim your agency.'],
    [['Worry', 'Sleepless Mind', 'Anxiety'], ['Dawn Breaking', 'Perspective', 'Reaching Out'], 'Late-night worries loom larger than daylight reality. Breathe, write fears down, and test them gently.', 'The darkest hour of anxious thought is passing. Share what weighs on you and let light in.'],
    [['Finality', 'Rock Bottom', 'New Dawn'], ['Recovery', 'Slow Healing', 'Refusing Closure'], 'A difficult chapter reaches its absolute end—and golden dawn already glows on the horizon.', 'The worst is behind you. Gather your strength steadily and step into a lighter morning.'],
    [['Curiosity', 'Alert Mind', 'Sharp Insight'], ['Hasty Words', 'Gossip', 'Scattered Research'], 'A keen, inquisitive mind spots details others miss. Ask bold questions and verify facts.', 'Temper sharp wit with tact so curiosity does not feel like interrogation.'],
    [['Decisiveness', 'Speed', 'Fierce Focus'], ['Reckless Rush', 'Impatience', 'Tunnel Vision'], 'Cut straight to the heart of the matter with fearless clarity and swift momentum.', 'Slow down long enough to check the terrain; speed without awareness causes collisions.'],
    [['Independence', 'Clear Boundaries', 'Wit'], ['Harshness', 'Cold Guard', 'Overcritical'], 'See through illusion with incisive clarity, fair boundaries, and articulate grace.', 'Keep your discernment sharp without letting past wounds harden your tone.'],
    [['Authority', 'Logic', 'Impartial Truth'], ['Rigidity', 'Coldness', 'Misused Logic'], 'Lead with disciplined intellect, ethical clarity, and calm objective judgment.', 'Pair sharp reasoning with human warmth so truth serves rather than alienates.'],
  ],
  pentacles: [
    [['Prosperity', 'Seed', 'Tangible Start'], ['Missed Chance', 'Poor Planning', 'Delayed Reward'], 'A golden, practical opportunity lands in your palm. Plant it with care and steady craft.', 'Ground a promising idea in realistic budgets and timelines before expecting harvest.'],
    [['Balance', 'Adaptability', 'Juggling'], ['Overextended', 'Disorganization', 'Dropped Ball'], 'Nimble rhythm lets you balance competing priorities with playful poise.', 'Too many spinning plates invite fatigue. Trim non-essentials and restore steady footing.'],
    [['Craftsmanship', 'Collaboration', 'Skill'], ['Siloed Work', 'Lack of Cohesion', 'Cut Corners'], 'Skilled teamwork and pride in craft turn raw effort into enduring excellence.', 'Misaligned expectations are slowing the build. Reconnect on shared standards and roles.'],
    [['Stability', 'Stewardship', 'Savings'], ['Scarcity Fear', 'Clinging', 'Overspending'], 'Prudent stewardship protects what you have built. Guard resources without closing your heart.', 'Holding too tightly breeds stagnation, while careless spending erodes safety. Find healthy flow.'],
    [['Hardship', 'Resilience', 'Seeking Aid'], ['Recovery', 'Turning Corner', 'Accepting Help'], 'A lean season tests resolve, yet warm shelter is closer than pride allows you to see. Ask for help.', 'Financial or physical strain is easing. Rebuild steadily and welcome support.'],
    [['Generosity', 'Reciprocity', 'Fair Exchange'], ['Strings Attached', 'One-Sided Giving', 'Imbalance'], 'Balanced generosity circulates wealth, time, and kindness in healthy measure.', 'Check whether giving and receiving are genuinely equitable—and free of hidden debt.'],
    [['Patience', 'Harvesting', 'Long Game'], ['Impatience', 'Questioning Effort', 'Short-Term View'], 'Quiet cultivation is paying off beneath the soil. Assess your progress with patient pride.', 'Do not uproot the plant to check the roots. Adjust your method, then give it time.'],
    [['Mastery', 'Diligence', 'Apprenticeship'], ['Perfectionism', 'Monotony', 'Rushed Craft'], 'Focused practice and loving attention to detail are forging true mastery.', 'Watch for joyless perfectionism or boredom. Reconnect with the deeper purpose of your craft.'],
    [['Independence', 'Refinement', 'Self-Sufficiency'], ['Overwork', 'Impostor Syndrome', 'Guarded Luxury'], 'Graceful self-reliance and the fruits of disciplined labor surround you. Enjoy your garden.', 'Remember to enjoy what you have earned rather than chasing endless external proof.'],
    [['Legacy', 'Enduring Wealth', 'Roots'], ['Family Friction', 'Short-Term Risk', 'Shifting Foundations'], 'Generational stability, shared prosperity, and deep roots anchor your long-term future.', 'Build for durability rather than quick thrills, and tend thoughtfully to shared commitments.'],
    [['Study', 'Practical Spark', 'Diligence'], ['Procrastination', 'Distraction', 'Stalled Plan'], 'A grounded opportunity to learn, train, or launch a practical venture invites steady curiosity.', 'Good intentions need concrete habits. Turn study into one small daily practice.'],
    [['Reliability', 'Methodical', 'Steadfast'], ['Stubborn Routine', 'Stagnation', 'Boredom'], 'Slow, unshakable consistency outlasts flashy bursts. Keep laying bricks with quiet pride.', 'Reliable routine is a strength until it turns rigid. Refresh your approach with small improvements.'],
    [['Nurturing', 'Abundance', 'Grounded Grace'], ['Neglecting Self', 'Work-Home Strain', 'Worry'], 'Warm practicality, comfort, and generous stewardship make everything around you flourish.', 'Extend the same grounded care to your own body and rest that you offer everyone else.'],
    [['Abundance', 'Mastery', 'Security'], ['Material Fixation', 'Stubbornness', 'Risk Aversion'], 'Seasoned stewardship, calm reliability, and abundant skill turn vision into lasting wealth.', 'True security is measured in peace and integrity, not accumulation alone.'],
  ],
};

function buildSuitCards(suitKey) {
  const meta = SUIT_META[suitKey];
  const entries = SUIT_ENTRIES[suitKey];
  return RANKS.map((r, index) => {
    const [upKeywords, revKeywords, upMeaning, revMeaning] = entries[index];
    const numStr = String(r.rank).padStart(2, '0');
    return Object.freeze({
      id: `${suitKey}-${numStr}`,
      number: r.rank,
      roman: r.short,
      rankLabel: r.label,
      name: `${r.label} of ${meta.label}`,
      arcana: 'minor',
      suit: suitKey,
      element: meta.element,
      astrology: meta.label,
      symbol: `${suitKey}-${r.rank}`,
      keywords: Object.freeze({
        upright: Object.freeze(upKeywords),
        reversed: Object.freeze(revKeywords),
      }),
      meaning: Object.freeze({
        upright: upMeaning,
        reversed: revMeaning,
      }),
      affirmation: `I honor the ${meta.element.toLowerCase()} wisdom of the ${r.label} of ${meta.label}.`,
    });
  });
}

export const MINOR_ARCANA = Object.freeze([
  ...buildSuitCards('wands'),
  ...buildSuitCards('cups'),
  ...buildSuitCards('swords'),
  ...buildSuitCards('pentacles'),
]);
