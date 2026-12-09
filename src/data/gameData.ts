import type { ChoiceOption, GameState, ScreenDefinition, SolutionSheetState, TaskValidationResult } from '../types';
import { IntroScreen } from '../components/tasks/IntroScreen';
import { SummaryScreen } from '../components/tasks/SummaryScreen';
import { Task0Screen } from '../components/tasks/Task0Screen';
import { Task1aScreen } from '../components/tasks/Task1aScreen';
import { Task1bScreen } from '../components/tasks/Task1bScreen';
import { Task2aScreen } from '../components/tasks/Task2aScreen';
import { Task2bScreen } from '../components/tasks/Task2bScreen';
import { Task3Screen } from '../components/tasks/Task3Screen';
import { Task4aScreen } from '../components/tasks/Task4aScreen';
import { Task4bScreen } from '../components/tasks/Task4bScreen';
import { Task5aScreen } from '../components/tasks/Task5aScreen';
import { Task5bScreen } from '../components/tasks/Task5bScreen';
import { Task6Screen } from '../components/tasks/Task6Screen';
import { Task7Screen } from '../components/tasks/Task7Screen';
import { Task8aScreen } from '../components/tasks/Task8aScreen';
import { Task8bScreen } from '../components/tasks/Task8bScreen';

function normalizeHu(value: string): string {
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

export const SCREENS: ScreenDefinition[] = [
  {
    id: 'intro',
    renderScreen: IntroScreen,
    validateSolution: () => ({ checked: false, isCorrect: false }),
    stepNumber: '•',
    headerLabel: 'Bevezető',
    shortTitle: 'Bevezető & Térkép',
    locationLabel: 'Kezdőpont',
    hasCheckableTask: false,
  },
  {
    id: 'task0',
    renderScreen: Task0Screen,
    validateSolution: (state: GameState) => {
      const val = normalizeHu(state.inputs.task0 ?? '');
      if (!val) return { checked: true, isCorrect: false, message: 'Írd be a szobor által ábrázolt személy nevét!' };
      if (val === 'pazmany peter') {
              return { checked: true, isCorrect: true, message: 'Helyes megfejtés: Pázmány Péter! Indulhatsz a következő feladatra.' };
            }
      if (val === 'pazmany') {
              return { checked: true, isCorrect: false, message: 'Jó irány, de add meg a teljes nevet (keresztnévvel együtt)!' };
            }
      return { checked: true, isCorrect: false, message: 'Ez még nem stimmel. Nézd meg alaposan a szobor feliratát!' };
    },
    stepNumber: '0',
    headerLabel: '0. feladat',
    shortTitle: 'A téren álló szobor',
    locationLabel: 'Mindszenty József tér',
    hasCheckableTask: true,
  },
  {
    id: 'task1a',
    renderScreen: Task1aScreen,
    validateSolution: (state: GameState) => {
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
    },
    stepNumber: '1/a',
    headerLabel: '1. feladat a)',
    shortTitle: '1777 – A plébánia helye',
    locationLabel: 'Horváth Mihály tér',
    hasCheckableTask: true,
    hint: 'A régi térképet nézd meg jól! A Pacsirtamező ott volt, ahol ma a Horváth Mihály tér. Aki szemfüles, egy piros épületet is talál, rajta róm. kath. szentegyház felirattal!',
  },
  {
    id: 'task1b',
    renderScreen: Task1bScreen,
    validateSolution: (state: GameState) => {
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
    },
    stepNumber: '1/b',
    headerLabel: '1. feladat b)',
    shortTitle: '1838 – Árvízvédelem',
    locationLabel: 'Szent József templom',
    hasCheckableTask: true,
    hint: 'Menj hátrébb a Tavaszmező utca felőli oldalon, és onnan nézd meg a templomot! A négyzetre emelés azt jelenti, hogy a számot önmagával megszorzod!',
  },
  {
    id: 'task2a',
    renderScreen: Task2aScreen,
    validateSolution: (state: GameState) => {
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
    },
    stepNumber: '2/a',
    headerLabel: '2. feladat a)',
    shortTitle: 'Római szám az egyetemen',
    locationLabel: 'Óbudai Egyetem',
    hasCheckableTask: true,
  },
  {
    id: 'task2b',
    renderScreen: Task2bScreen,
    validateSolution: (state: GameState) => {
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
    },
    stepNumber: '2/b',
    headerLabel: '2. feladat b)',
    shortTitle: 'Emléktábla & Karácsony Sándor',
    locationLabel: 'Óbudai Egyetem',
    hasCheckableTask: true,
  },
  {
    id: 'task3',
    renderScreen: Task3Screen,
    validateSolution: (state: GameState) => {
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
    },
    stepNumber: '3',
    headerLabel: '3. feladat',
    shortTitle: 'Mindszenty bíboros rejtvénye',
    locationLabel: 'Börtön / Doboz',
    hasCheckableTask: true,
    hint: 'A délután órákban gondolkodj, és ennek megfelelően írd le a megoldást!',
  },
  {
    id: 'task4a',
    renderScreen: Task4aScreen,
    validateSolution: (state: GameState) => {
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
    },
    stepNumber: '4/a',
    headerLabel: '4. feladat a)',
    shortTitle: 'A tér közepén álló szökőkút',
    locationLabel: 'Kálvária tér',
    hasCheckableTask: true,
  },
  {
    id: 'task4b',
    renderScreen: Task4bScreen,
    validateSolution: (state: GameState) => {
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
    },
    stepNumber: '4/b',
    headerLabel: '4. feladat b)',
    shortTitle: 'Stációk a Kálvária utcán',
    locationLabel: 'Kálvária utca',
    hasCheckableTask: true,
    rewardItem: 'key',
  },
  {
    id: 'task5a',
    renderScreen: Task5aScreen,
    validateSolution: (state: GameState) => {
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
    },
    stepNumber: '5',
    headerLabel: '5. feladat',
    shortTitle: 'A 31-es ház mozaikja',
    locationLabel: 'Kálvária utca 31.',
    hasCheckableTask: true,
    hint: 'A kép szélén lévő paca is hibának számít!',
  },
  {
    id: 'task5b',
    renderScreen: Task5bScreen,
    validateSolution: (state: GameState) => {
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
    },
    stepNumber: '5/b',
    headerLabel: '5. feladat b)',
    shortTitle: 'Kereszt a templom falán',
    locationLabel: 'Szent József templom',
    hasCheckableTask: true,
  },
  {
    id: 'task6',
    renderScreen: Task6Screen,
    validateSolution: (state: GameState) => {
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
    },
    stepNumber: '•',
    headerLabel: 'A 93. zsoltár',
    shortTitle: 'A 93. zsoltár titkos neve',
    locationLabel: 'Elveszett imakönyv',
    hasCheckableTask: true,
    rewardItem: 'prayerbook',
    hint: 'A sorok oldalanként vannak lefelé.',
  },
  {
    id: 'task7',
    renderScreen: Task7Screen,
    validateSolution: (state: GameState) => {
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
    },
    stepNumber: '•',
    headerLabel: 'A bölcsőde építésze',
    shortTitle: 'A bölcsőde építésze',
    locationLabel: 'Nagytemplom utca 3.',
    hasCheckableTask: true,
  },
  {
    id: 'task8a',
    renderScreen: Task8aScreen,
    validateSolution: (state: GameState) => {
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
    },
    stepNumber: '•',
    headerLabel: 'A plébánia előtt',
    shortTitle: 'Emléktábla a plébániánál',
    locationLabel: 'Horváth Mihály tér',
    hasCheckableTask: true,
  },
  {
    id: 'task8b',
    renderScreen: Task8bScreen,
    validateSolution: (state: GameState) => {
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
    },
    stepNumber: '•',
    headerLabel: 'Az utolsó rejtvény',
    shortTitle: 'Az utolsó rejtvény',
    locationLabel: 'Plébánia előtti szoborcsoport',
    hasCheckableTask: true,
    rewardItem: 'vestment',
    hint: 'A találós kérdés az a tárgy, ami a mise előtt megszólal!',
  },
  {
    id: 'summary',
    renderScreen: SummaryScreen,
    validateSolution: () => ({ checked: false, isCorrect: false }),
    stepNumber: '★',
    headerLabel: 'Összegzés',
    shortTitle: 'Megoldólap & Titkos helyszín',
    locationLabel: 'Célállomás',
    hasCheckableTask: false,
  },
];

export const TASK_2A_CHOICES: ChoiceOption[] = [
  {
    id: '1',
    label: 'Ha az 1. számot választottad: írj egy 57-est a megfejtéslapra az É betű után!',
    hintValue: '57',
  },
  {
    id: '2',
    label: 'Ha a 2. számot választottad, írj egy 47-est a megfejtéslapra!',
    hintValue: '47',
  },
  {
    id: '3',
    label: 'Ha a 3. számot választottad, írj egy 27-est a megfejtéslapra!',
    hintValue: '27',
  },
];

export const TASK_2B_CHOICES: ChoiceOption[] = [
  {
    id: '6',
    label: 'Ha 6 db gátat helyeztél el, írj 17-et a K betű után!',
    hintValue: '17',
  },
  {
    id: '9',
    label: 'Ha 9 db gátat helyeztél el, 19-es számot írj!',
    hintValue: '19',
  },
  {
    id: '4',
    label: 'Ha pedig csak 4-et, akkor írj 21-et!',
    hintValue: '21',
  },
];

export const TASK_5A_CHOICES: ChoiceOption[] = [
  {
    id: '5',
    label: 'Ha 5 eltérést látsz, írd a doboz kódra a 7-es számot.',
    hintValue: '7',
  },
  {
    id: '6',
    label: 'Ha 6-ot, írd a 8-as számot a doboz kódra.',
    hintValue: '8',
  },
  {
    id: '7',
    label: 'Ha pedig 7-et, akkor a 9-est.',
    hintValue: '9',
  },
];

export const CALVARY_CLUES: string[] = [
  'Az 1-es stáció nem a páratlan oldalon van, de sarokház.',
  'A színház oldalán van a 2-es stáció.',
  'A 3-as stáció a parkoló helyén található, a Kálvária tér felé.',
  'A házszám kétszerese a 4-nek.',
  'Az 5-ös stáció a 7-es számú házra esik.',
  'A 6-os stáció kétszerese annak a házszámnak, amelynek a falán van.',
  'A 7-es stáció a parkban van.',
  'A 8-as stáció annak a háznak a falán van, amelyhez, ha hozzáadunk valamennyit, 14-et kapunk.',
  'A 9-es stáció nem a páros oldalon van, és nem azonos a házszámmal.',
  'A 10-es stáció a Kőris utca felőli házon van.',
  'A 11-es stáció nem eshet a saját számú házfalára, és nincs a páros oldalon.',
  'A 12-es stáció a páros oldalon van.',
  'A 13-as stáció nincs a 8-as és 12-es számú házfal között.',
  'A 14-es stáció a kert melletti házon található.',
];

export interface StreetHouseRow {
  evenHouse: string;
  evenLabel?: string;
  oddHouse: string;
  oddLabel?: string;
}

export const CALVARY_STREET_ROWS: StreetHouseRow[] = [
  { evenHouse: '2', oddHouse: '1', oddLabel: 'színház' },
  { evenHouse: '4', evenLabel: 'parkoló', oddHouse: '3' },
  { evenHouse: '6', oddHouse: '5' },
  { evenHouse: '8', oddHouse: '7' },
  { evenHouse: '10', oddHouse: '9' },
  { evenHouse: '12', oddHouse: '11', oddLabel: 'kert' },
];

export const CALVARY_SOLUTIONS: Record<string, string> = {
  '2': '1',
  '4': '3',
  '6': '8',
  '8': '4',
  '10': '12',
  '12': '10',
  '1': '2',
  '3': '6',
  '5': '9',
  '7': '5',
  '9': '14',
  '11': '7',
};

export const PSALM_SURNAME_COORDS = [
  '1. sor 16',
  '3. sor 20',
  '11. sor 3',
  '3. sor 3',
  '6. sor 1 (kettős betű)',
  '4. sor 12',
  '9. sor 8',
  '8. sor 4',
];

export const PSALM_FIRSTNAME_COORDS = [
  '7. sor 13',
  '1. sor 8',
  '2. sor 2',
  '9. sor 8',
  '12. sor 2',
];

export const LETTER_VALUE_ROWS: Array<[string, number, string, number]> = [
  ['A', 3, 'N', 5],
  ['B', 7, 'O', 4],
  ['C', 2, 'P', 8],
  ['D', 6, 'Q', 3],
  ['E', 4, 'R', 7],
  ['F', 5, 'S', 6],
  ['G', 8, 'T', 2],
  ['H', 3, 'U', 5],
  ['I', 9, 'V', 4],
  ['J', 6, 'W', 8],
  ['K', 5, 'X', 3],
  ['L', 4, 'Y', 10],
  ['M', 6, 'Z', 7],
];

export const SOLUTION_SHEET_SOLUTION = {
  northDeg: '47',
  northDec: '4854',
  eastDeg: '19',
  eastDec: '0952',
};

export const SECRET_URL = 'https://zoldkalauz.hu/golgota-ter';

export function isScreenUnlocked(targetIndex: number, results: Record<string, TaskValidationResult>): boolean {
  for (let i = 0; i < targetIndex; i += 1) {
    const previous = SCREENS[i];
    if (previous?.hasCheckableTask && !results[previous.id]?.isCorrect) return false;
  }
  return true;
}
