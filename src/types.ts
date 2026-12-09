import type { ComponentType, ReactNode } from 'react';

export type ScreenId =
  | 'intro'
  | 'task0'
  | 'task1a'
  | 'task1b'
  | 'task2a'
  | 'task2b'
  | 'task3'
  | 'task4a'
  | 'task4b'
  | 'task5a'
  | 'task5b'
  | 'task6'
  | 'task7'
  | 'task8a'
  | 'task8b'
  | 'summary';

export interface SolutionSheetState {
  northDeg: string;
  northDec: string;
  eastDeg: string;
  eastDec: string;
  box3: string;
  box4b: string;
  box5: string;
  box5b: string;
  notes: string;
  checked: boolean;
  isValid: boolean;
}

export interface TaskValidationResult {
  checked: boolean;
  isCorrect: boolean;
  message?: string;
}

export interface GameState {
  currentIndex: number;
  teamName: string;
  startTime: string;
  /** Text/number gap inputs keyed by field id */
  inputs: Record<string, string>;
  /** Multiple choice selections keyed by screen id */
  choices: Record<string, string>;
  /** Task 4b house -> station number */
  stationsHouses: Record<string, string>;
  /** Task 4b checked-off clues */
  stationsCluesDone: number[];
  /** Validation state per screen id */
  results: Record<string, TaskValidationResult>;
  /** Revealed rewards override (e.g. if user wants to peek or solved) */
  revealedRewards: Record<string, boolean>;
  /** Megoldólap coordinates & scratchpad */
  solutionSheet: SolutionSheetState;
}

export interface ChoiceOption {
  id: string;
  label: string;
  hintValue?: string;
}

export interface ScreenDefinition {
  id: ScreenId;
  stepNumber: string;
  headerLabel: string;
  shortTitle: string;
  locationLabel: string;
  hasCheckableTask: boolean;
  rewardItem?: 'key' | 'prayerbook' | 'vestment';
  hint?: string;
  renderScreen: ComponentType<ScreenRenderProps>;
  validateSolution: (state: GameState) => TaskValidationResult;
}

export interface ScreenRenderProps {
  screen: ScreenDefinition;
  state: GameState;
  onUpdateState: (updater: (prev: GameState) => GameState) => void;
  onCheckTask: (screen: ScreenDefinition) => void;
  onOpenSolutionSheet: () => void;
  onCheckSolutionSheet: () => void;
  onZoomImage: (src: string, alt: string) => void;
  onNext: () => void;
  isSolved: boolean;
  setInput: (key: string, value: string) => void;
  setChoice: (value: string) => void;
  renderCheckControls: () => ReactNode;
  renderMegoldolapQuickBtn: (label?: string) => ReactNode;
}
