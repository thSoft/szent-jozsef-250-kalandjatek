import type { GameState } from '../types';

const STORAGE_KEY = 'szent-jozsef-250-kalandjatek-v2';

export function createInitialState(): GameState {
  return {
    currentIndex: 0,
    teamName: '',
    startTime: '',
    inputs: {},
    choices: {},
    stationsHouses: {},
    stationsCluesDone: [],
    results: {},
    revealedRewards: {},
    solutionSheet: {
      northDeg: '',
      northDec: '',
      eastDeg: '',
      eastDec: '',
      box3: '',
      box4b: '',
      box5: '',
      box5b: '',
      notes: '',
      checked: false,
      isValid: false,
    },
  };
}

export function loadGameState(): GameState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as Partial<GameState>;
    const base = createInitialState();
    return {
      ...base,
      ...parsed,
      inputs: { ...base.inputs, ...(parsed.inputs ?? {}) },
      choices: { ...base.choices, ...(parsed.choices ?? {}) },
      stationsHouses: { ...base.stationsHouses, ...(parsed.stationsHouses ?? {}) },
      stationsCluesDone: Array.isArray(parsed.stationsCluesDone) ? parsed.stationsCluesDone : [],
      results: { ...base.results, ...(parsed.results ?? {}) },
      revealedRewards: { ...base.revealedRewards, ...(parsed.revealedRewards ?? {}) },
      solutionSheet: { ...base.solutionSheet, ...(parsed.solutionSheet ?? {}) },
    };
  } catch {
    return createInitialState();
  }
}

export function saveGameState(state: GameState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota/storage errors in restricted environments
  }
}

export function clearGameState(): GameState {
  const fresh = createInitialState();
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
  return fresh;
}

