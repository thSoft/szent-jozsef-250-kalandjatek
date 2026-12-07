import { CALVARY_SOLUTIONS, SOLUTION_SHEET_SOLUTION, SCREENS } from '../data/gameData';
import type { GameState, SolutionSheetState, ScreenId, TaskValidationResult } from '../types';

export function isScreenUnlocked(
  targetIndex: number,
  results: Record<string, TaskValidationResult>,
): boolean {
  for (let i = 0; i < targetIndex; i += 1) {
    const prev = SCREENS[i];
    if (prev?.hasCheckableTask && !results[prev.id]?.isCorrect) {
      return false;
    }
  }
  return true;
}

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

/** Normalize Hungarian text for forgiving comparison (case-insensitive, accent-folded, trimmed). */
export function normalizeHu(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[.,;:!?'"–—-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function digitsOnly(value: string): string {
  return value.replace(/\D+/g, '');
}

export function validateSolutionSheet(solutionSheet: SolutionSheetState): SolutionSheetState {
  const nDeg = digitsOnly(solutionSheet.northDeg);
  const nDec = digitsOnly(solutionSheet.northDec);
  const eDeg = digitsOnly(solutionSheet.eastDeg);
  const eDec = digitsOnly(solutionSheet.eastDec);

  const isValid =
    nDeg === SOLUTION_SHEET_SOLUTION.northDeg &&
    nDec === SOLUTION_SHEET_SOLUTION.northDec &&
    eDeg === SOLUTION_SHEET_SOLUTION.eastDeg &&
    eDec === SOLUTION_SHEET_SOLUTION.eastDec;

  return {
    ...solutionSheet,
    checked: true,
    isValid,
  };
}

export function validateTask(screenId: ScreenId, state: GameState): TaskValidationResult {
  switch (screenId) {
    case 'task0': {
      const val = normalizeHu(state.inputs.task0 ?? '');
      if (!val) return { checked: true, isCorrect: false, message: 'Írd be a szobor által ábrázolt személy nevét!' };
      if (val === 'pazmany peter') {
        return { checked: true, isCorrect: true, message: 'Helyes megfejtés: Pázmány Péter! Indulhatsz a következő feladatra.' };
      }
      if (val === 'pazmany') {
        return { checked: true, isCorrect: false, message: 'Jó irány, de add meg a teljes nevet (keresztnévvel együtt)!' };
      }
      return { checked: true, isCorrect: false, message: 'Ez még nem stimmel. Nézd meg alaposan a szobor feliratát!' };
    }

    case 'task1a': {
      const choice = state.choices.task1a ?? '';
      if (!choice) return { checked: true, isCorrect: false, message: 'Válassz egyet a 3 lehetőség közül!' };
      if (choice === '2') {
        return {
          checked: true,
          isCorrect: true,
          message: 'Helyes válasz! Írj egy 47-est a Megoldólapra az É betű után!',
        };
      }
      return { checked: true, isCorrect: false, message: 'Nem jó számot választottál. Nézd meg újra a régi térképet!' };
    }

    case 'task1b': {
      const choice = state.choices.task1b ?? '';
      if (!choice) return { checked: true, isCorrect: false, message: 'Válaszd ki, hány gátat kellett elhelyezned!' };
      if (choice === '9') {
        return {
          checked: true,
          isCorrect: true,
          message: 'Helyes! A templom tetején 3 kereszt van (a kettős kereszt nélkül), 3×3 = 9 gát. Írj 19-et a Megoldólapra a K betű után!',
        };
      }
      return {
        checked: true,
        isCorrect: false,
        message: 'Nem egészen! Számold meg a templom tetején lévő kereszteket (a kettős kereszt nem számít), és emeld négyzetre!',
      };
    }

    case 'task2a': {
      const raw = (state.inputs.task2a ?? '').trim().toUpperCase();
      const num = digitsOnly(raw);
      if (!raw) return { checked: true, isCorrect: false, message: 'Írd be az egyetem tetején látható évszámot!' };
      if (num === '1896' || raw === 'MDCCCXCVI') {
        return {
          checked: true,
          isCorrect: true,
          message: 'Helyes: 1896 (MDCCCXCVI)! Vond ki belőle az 1848-as márciusi forradalom évét, és írd az eredményt a Megoldólapra, az É sorban a tizedesvessző után!',
        };
      }
      return { checked: true, isCorrect: false, message: 'Nem stimmel. Olvasd le pontosan a római számot az épület tetejéről!' };
    }

    case 'task2b': {
      const num = digitsOnly(state.inputs.task2b ?? '');
      if (!num) {
        return { checked: true, isCorrect: false, message: 'Írd be a kivonás eredményét, amely a Megoldólapra kerül!' };
      }
      if (num === '54') {
        return {
          checked: true,
          isCorrect: true,
          message: 'Helyes (54)! Ne felejtsd el beírni a Megoldólap É koordinátájának végére!',
        };
      }
      return {
        checked: true,
        isCorrect: false,
        message: 'Még nem jó az eredmény. Ellenőrizd az emléktábla számát és Karácsony Sándor utolsó tanári évét!',
      };
    }

    case 'task3': {
      const raw = normalizeHu(state.inputs.task3 ?? '');
      const num = digitsOnly(raw);
      if (!raw) return { checked: true, isCorrect: false, message: 'Írd be a megfejtésedben szereplő számot!' };
      if (num === '13' || raw === '13 ora') {
        return {
          checked: true,
          isCorrect: true,
          message: 'A doboz teteje felpattan! Egy papírfecnire írt zsoltárrészlet fogad, te pedig már tudod, mi a következő állomás!',
        };
      }
      return {
        checked: true,
        isCorrect: false,
        message: 'A doboz zárva maradt. Gondolj a 24 órás időszámítás délutáni óráira!',
      };
    }

    case 'task4a': {
      const raw = normalizeHu(state.inputs.task4a ?? '');
      const num = digitsOnly(raw);
      if (!raw) return { checked: true, isCorrect: false, message: 'Írd be, hány emberből áll a szökőkút!' };
      if (num === '3' || raw === 'harom') {
        return {
          checked: true,
          isCorrect: true,
          message: 'Helyes (3)! A szökőkút kinyílik, és egy újabb doboz kerül hozzád.',
        };
      }
      return { checked: true, isCorrect: false, message: 'Számold meg újra a szökőkút alakjait!' };
    }

    case 'task4b': {
      const housesOk = Object.entries(CALVARY_SOLUTIONS).every(
        ([house, expected]) => digitsOnly(state.stationsHouses[house] ?? '') === expected,
      );
      const m1 = digitsOnly(state.inputs.task4b_missing1 ?? '');
      const m2 = digitsOnly(state.inputs.task4b_missing2 ?? '');
      const missingSet = new Set([m1, m2].filter(Boolean));
      const missingOk = missingSet.size === 2 && missingSet.has('11') && missingSet.has('13');

      if (housesOk && missingOk) {
        return {
          checked: true,
          isCorrect: true,
          message: 'Tökéletes! A 11-es és a 13-as stáció maradt ki – a doboz kinyílt, és előkerült a templom kulcsa!',
        };
      }
      if (!housesOk && missingOk) {
        return {
          checked: true,
          isCorrect: false,
          message: 'A két kimaradó stáció jó, de a térképen még van elhelyezési hiba (pirossal jelölve).',
        };
      }
      if (housesOk && !missingOk) {
        return {
          checked: true,
          isCorrect: false,
          message: 'A házakhoz rendelt stációk helyesek! Add meg alul a két kimaradt stáció számát is.',
        };
      }
      return {
        checked: true,
        isCorrect: false,
        message: 'Még nem stimmel minden házszám vagy a két kimaradt stáció. Nézd át az utasításokat!',
      };
    }

    case 'task5a': {
      const choice = state.choices.task5a ?? '';
      if (!choice) return { checked: true, isCorrect: false, message: 'Válaszd ki, hány eltérést látsz a mozaik képen!' };
      if (choice === '7') {
        return {
          checked: true,
          isCorrect: true,
          message: 'Helyes: 7 eltérés! A doboz kódra írd a 9-es számot.',
        };
      }
      return {
        checked: true,
        isCorrect: false,
        message: 'Keress tovább a mozaikon! A kép szélén lévő paca is eltérésnek számít.',
      };
    }

    case 'task5b': {
      const digits = digitsOnly(state.inputs.task5b ?? '');
      if (!digits) {
        return {
          checked: true,
          isCorrect: false,
          message: 'Írd be a százas helyiértéken lévő két számjegyet felülről lefelé haladva!',
        };
      }
      if (digits === '09') {
        return {
          checked: true,
          isCorrect: true,
          message: 'Helyes (09)! Írd be a Megoldólapra a K koordináta 3–4. számjegyének!',
        };
      }
      return {
        checked: true,
        isCorrect: false,
        message: 'Nem egészen. Két számjegyet várunk felülről lefelé haladva.',
      };
    }

    case 'task6': {
      const val = normalizeHu(state.inputs.task6 ?? '');
      if (!val) return { checked: true, isCorrect: false, message: 'Írd be a megfejtett hölgy nevét!' };
      if (val === 'brunszvik julia') {
        return {
          checked: true,
          isCorrect: true,
          message: 'Helyes megfejtés: Brunszvik Júlia! Megvan az elveszett imakönyv!',
        };
      }
      return {
        checked: true,
        isCorrect: false,
        message: 'Még nem jó a név. Ellenőrizd a 93. zsoltár sorait és betűit!',
      };
    }

    case 'task7': {
      const val = normalizeHu(state.inputs.task7 ?? '');
      if (!val) return { checked: true, isCorrect: false, message: 'Írd be az építész nevét!' };
      if (val === 'ybl miklos') {
        return {
          checked: true,
          isCorrect: true,
          message: 'Helyes: Ybl Miklós! Add össze a betűkhöz tartozó értékeket a táblázatból, és írd a Megoldólapra!',
        };
      }
      return {
        checked: true,
        isCorrect: false,
        message: 'Még nem stimmel. Olvasd le az emléktábláról a bölcsőde építészének nevét!',
      };
    }

    case 'task8a': {
      const val = normalizeHu(state.inputs.task8a ?? '');
      if (!val) return { checked: true, isCorrect: false, message: 'Írd be az emléktáblán szereplő nevet!' };
      if (val === 'hock janos') {
        return {
          checked: true,
          isCorrect: true,
          message: 'Helyes: Hock János! Megjelenik előtted a pap szelleme az utolsó rejtvénnyel.',
        };
      }
      return {
        checked: true,
        isCorrect: false,
        message: 'Nem stimmel. Állj a plébánia és a tér jobb oldalán futó utca sarkára, és nézd meg a táblát!',
      };
    }

    case 'task8b': {
      const val = normalizeHu(state.inputs.task8b ?? '');
      if (!val) return { checked: true, isCorrect: false, message: 'Írd be a találós kérdés megfejtését!' };
      if (val === 'harang' || val === 'a harang') {
        return {
          checked: true,
          isCorrect: true,
          message: 'Helyes megfejtés: Harang! Megszerezted a harmadik hiányzó tárgyat, az ünnepi miseruhát!',
        };
      }
      return {
        checked: true,
        isCorrect: false,
        message: 'Gondold át újra! Mi az, aminek se keze, se lába, mégis mindenkit összehív a misére?',
      };
    }

    default:
      return { checked: false, isCorrect: false };
  }
}
