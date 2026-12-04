import { TAROT_DECK, CARD_BY_ID } from './data/deck.js';
import { getSpreadById } from './data/spreads.js';
import {
  shuffleDeck,
  createReading,
  revealCardAt,
  revealAllCards,
} from './engine/deck-engine.js';
import {
  interpretReading,
  formatInterpretationAsText,
} from './engine/reading-interpreter.js';
import {
  createJournalStore,
  serializeReadingForJournal,
} from './engine/journal-store.js';
import { renderReadingView } from './ui/reading-view.js';
import { renderExplorerView } from './ui/explorer-view.js';
import { renderJournalView } from './ui/journal-view.js';

const journalStore = createJournalStore();

let state = {
  activeTab: 'reading',
  spreadId: 'three-card',
  question: '',
  allowReversals: true,
  workingDeck: shuffleDeck(TAROT_DECK),
  manualPicks: [],
  isShuffling: false,
  activeReading: null,
  selectedSlotIndex: null,
  savedCurrentReading: false,
  copiedInterpretation: false,
  explorerFilter: 'all',
  explorerQuery: '',
  explorerSelectedCardId: null,
  explorerReversed: false,
  journalEntries: journalStore.loadAll(),
};

let shuffleTimer = null;

function setState(updater, { skipRender = false } = {}) {
  const patch = typeof updater === 'function' ? updater(state) : updater;
  state = { ...state, ...patch };
  if (!skipRender) {
    render();
  }
}

function hydrateJournalEntry(entry) {
  const spread = getSpreadById(entry.spreadId);
  const cards = entry.cards
    .map((item, idx) => {
      const card = CARD_BY_ID[item.cardId];
      if (!card) {
        return null;
      }
      const position = spread.positions[idx] ?? {
        index: idx,
        label: item.positionLabel || `Card ${idx + 1}`,
        prompt: 'Saved spread position.',
      };
      return {
        slotIndex: idx,
        position,
        card,
        reversed: Boolean(item.reversed),
        revealed: true,
      };
    })
    .filter(Boolean);

  return {
    id: entry.id,
    createdAt: entry.createdAt,
    spreadId: spread.id,
    spreadName: entry.spreadName || spread.name,
    layout: spread.layout,
    question: entry.question || '',
    allowReversals: true,
    cards,
  };
}

function handleShuffle() {
  if (shuffleTimer) {
    clearTimeout(shuffleTimer);
  }
  setState({
    workingDeck: shuffleDeck(TAROT_DECK),
    manualPicks: [],
    activeReading: null,
    selectedSlotIndex: null,
    savedCurrentReading: false,
    isShuffling: true,
  });
  shuffleTimer = setTimeout(() => {
    setState({ isShuffling: false });
  }, 520);
}

function handleDeal(manualPicks = null) {
  const spread = getSpreadById(state.spreadId);
  const selectedCards = manualPicks ? manualPicks.map((p) => p.card) : null;
  let reading = createReading({
    deck: state.workingDeck,
    spread,
    question: state.question,
    allowReversals: state.allowReversals,
    selectedCards,
  });

  if (manualPicks) {
    reading = {
      ...reading,
      cards: reading.cards.map((slot, idx) => ({
        ...slot,
        reversed: manualPicks[idx].reversed,
        revealed: true,
      })),
    };
  } else {
    // Auto-reveal Card 1 so the user immediately sees Card 1 + its meaning,
    // then reveals each following card smoothly in sequence.
    reading = revealCardAt(reading, 0);
  }

  setState({
    activeReading: reading,
    selectedSlotIndex: 0,
    manualPicks: [],
    savedCurrentReading: false,
    copiedInterpretation: false,
  });
}

function handlePickFanCard(cardIndex) {
  const spread = getSpreadById(state.spreadId);
  const pickedCard = state.workingDeck[cardIndex];
  if (!pickedCard || state.manualPicks.some((pick) => pick.card.id === pickedCard.id)) {
    return;
  }
  const reversed = state.allowReversals ? Math.random() < 0.28 : false;
  const nextPicks = [...state.manualPicks, { card: pickedCard, reversed }];
  if (nextPicks.length >= spread.positions.length) {
    handleDeal(nextPicks);
    return;
  }
  setState({ manualPicks: nextPicks });
}

function handleCardClick(slotIndex) {
  if (!state.activeReading) {
    return;
  }
  const slot = state.activeReading.cards[slotIndex];
  if (!slot) {
    return;
  }
  if (!slot.revealed) {
    const nextReading = revealCardAt(state.activeReading, slotIndex);
    setState({
      activeReading: nextReading,
      selectedSlotIndex: slotIndex,
    });
    return;
  }
  setState({ selectedSlotIndex: slotIndex });
}

function handleAction(target) {
  const action = target.dataset.action;
  switch (action) {
    case 'switch-tab':
      setState({ activeTab: target.dataset.tab });
      break;
    case 'select-spread':
      setState({
        spreadId: target.dataset.spreadId,
        activeReading: null,
        manualPicks: [],
        selectedSlotIndex: null,
        savedCurrentReading: false,
      });
      break;
    case 'shuffle-deck':
      handleShuffle();
      break;
    case 'deal-spread':
      handleDeal();
      break;
    case 'pick-fan-card':
      handlePickFanCard(Number(target.dataset.cardIndex));
      break;
    case 'card-click':
      handleCardClick(Number(target.dataset.slotIndex));
      break;
    case 'reveal-all':
      if (state.activeReading) {
        setState({
          activeReading: revealAllCards(state.activeReading),
          selectedSlotIndex: state.selectedSlotIndex ?? 0,
        });
      }
      break;
    case 'save-reading':
      if (state.activeReading) {
        const entry = serializeReadingForJournal(state.activeReading);
        const nextEntries = journalStore.save(entry);
        setState({
          journalEntries: nextEntries,
          savedCurrentReading: true,
        });
      }
      break;
    case 'copy-interpretation':
      if (state.activeReading) {
        const report = interpretReading(state.activeReading);
        const text = formatInterpretationAsText(state.activeReading, report);
        if (text && navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(
            () => {
              setState({ copiedInterpretation: true });
              setTimeout(() => setState({ copiedInterpretation: false }), 2200);
            },
            () => {}
          );
        }
      }
      break;
    case 'new-reading':
      handleShuffle();
      break;
    case 'explorer-filter':
      setState({ explorerFilter: target.dataset.filterKey });
      break;
    case 'inspect-card':
      setState({
        explorerSelectedCardId: target.dataset.cardId,
        explorerReversed: false,
      });
      break;
    case 'toggle-explorer-orientation':
      setState({ explorerReversed: !state.explorerReversed });
      break;
    case 'close-explorer-detail':
      setState({ explorerSelectedCardId: null });
      break;
    case 'reopen-reading': {
      const entry = state.journalEntries.find((e) => e.id === target.dataset.entryId);
      if (entry) {
        const hydrated = hydrateJournalEntry(entry);
        setState({
          activeTab: 'reading',
          spreadId: hydrated.spreadId,
          question: hydrated.question,
          activeReading: hydrated,
          selectedSlotIndex: hydrated.cards.length > 0 ? 0 : null,
          savedCurrentReading: true,
        });
      }
      break;
    }
    case 'delete-journal':
      setState({
        journalEntries: journalStore.remove(target.dataset.entryId),
      });
      break;
    case 'clear-journal':
      setState({ journalEntries: journalStore.clear() });
      break;
    default:
      break;
  }
}

function renderNav() {
  const navButtons = document.querySelectorAll('[data-action="switch-tab"]');
  for (const btn of navButtons) {
    const isActive = btn.dataset.tab === state.activeTab;
    btn.classList.toggle('is-active', isActive);
    btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
  }
  const badge = document.getElementById('journal-count-badge');
  if (badge) {
    badge.textContent = String(state.journalEntries.length);
    badge.hidden = state.journalEntries.length === 0;
  }
}

function render() {
  renderNav();
  const root = document.getElementById('app-root');
  if (!root) {
    return;
  }
  if (state.activeTab === 'reading') {
    root.innerHTML = renderReadingView(state);
  } else if (state.activeTab === 'explorer') {
    root.innerHTML = renderExplorerView(state);
  } else {
    root.innerHTML = renderJournalView(state);
  }
}

function bindEvents() {
  document.addEventListener('click', (event) => {
    const actionEl = event.target.closest('[data-action]');
    if (actionEl) {
      handleAction(actionEl);
    }
  });

  document.addEventListener('input', (event) => {
    const target = event.target;
    if (target.id === 'question-input') {
      setState({ question: target.value }, { skipRender: true });
    } else if (target.id === 'explorer-search') {
      const cursor = target.selectionStart;
      setState({ explorerQuery: target.value });
      const refreshed = document.getElementById('explorer-search');
      if (refreshed) {
        refreshed.focus();
        if (typeof cursor === 'number') {
          refreshed.setSelectionRange(cursor, cursor);
        }
      }
    }
  });

  document.addEventListener('change', (event) => {
    if (event.target.id === 'reversals-toggle') {
      setState({ allowReversals: event.target.checked }, { skipRender: true });
    }
  });
}

bindEvents();
render();
