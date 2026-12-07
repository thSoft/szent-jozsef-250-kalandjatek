import type { ChoiceOption, ScreenDefinition } from '../types';

export const SCREENS: ScreenDefinition[] = [
  {
    id: 'intro',
    stepNumber: '•',
    headerLabel: 'Bevezető',
    shortTitle: 'Bevezető & Térkép',
    locationLabel: 'Kezdőpont',
    hasCheckableTask: false,
  },
  {
    id: 'task0',
    stepNumber: '0',
    headerLabel: '0. feladat',
    shortTitle: 'A téren álló szobor',
    locationLabel: 'Mindszenty József tér',
    hasCheckableTask: true,
  },
  {
    id: 'task1a',
    stepNumber: '1/a',
    headerLabel: '1. feladat a)',
    shortTitle: '1777 – A plébánia helye',
    locationLabel: 'Horváth Mihály tér',
    hasCheckableTask: true,
    hint: 'A régi térképet nézd meg jól! A Pacsirtamező ott volt, ahol ma a Horváth Mihály tér. Aki szemfüles, egy piros épületet is talál, rajta róm. kath. szentegyház felirattal!',
  },
  {
    id: 'task1b',
    stepNumber: '1/b',
    headerLabel: '1. feladat b)',
    shortTitle: '1838 – Árvízvédelem',
    locationLabel: 'Szent József templom',
    hasCheckableTask: true,
    hint: 'Menj hátrébb a Tavaszmező utca felőli oldalon, és onnan nézd meg a templomot! A négyzetre emelés azt jelenti, hogy a számot önmagával megszorzod!',
  },
  {
    id: 'task2a',
    stepNumber: '2/a',
    headerLabel: '2. feladat a)',
    shortTitle: 'Római szám az egyetemen',
    locationLabel: 'Óbudai Egyetem',
    hasCheckableTask: true,
  },
  {
    id: 'task2b',
    stepNumber: '2/b',
    headerLabel: '2. feladat b)',
    shortTitle: 'Emléktábla & Karácsony Sándor',
    locationLabel: 'Óbudai Egyetem',
    hasCheckableTask: true,
  },
  {
    id: 'task3',
    stepNumber: '3',
    headerLabel: '3. feladat',
    shortTitle: 'Mindszenty bíboros rejtvénye',
    locationLabel: 'Börtön / Doboz',
    hasCheckableTask: true,
    hint: 'A délután órákban gondolkodj, és ennek megfelelően írd le a megoldást!',
  },
  {
    id: 'task4a',
    stepNumber: '4/a',
    headerLabel: '4. feladat a)',
    shortTitle: 'A tér közepén álló szökőkút',
    locationLabel: 'Kálvária tér',
    hasCheckableTask: true,
  },
  {
    id: 'task4b',
    stepNumber: '4/b',
    headerLabel: '4. feladat b)',
    shortTitle: 'Stációk a Kálvária utcán',
    locationLabel: 'Kálvária utca',
    hasCheckableTask: true,
    rewardItem: 'key',
  },
  {
    id: 'task5a',
    stepNumber: '5',
    headerLabel: '5. feladat',
    shortTitle: 'A 31-es ház mozaikja',
    locationLabel: 'Kálvária utca 31.',
    hasCheckableTask: true,
    hint: 'A kép szélén lévő paca is hibának számít!',
  },
  {
    id: 'task5b',
    stepNumber: '5/b',
    headerLabel: '5. feladat b)',
    shortTitle: 'Kereszt a templom falán',
    locationLabel: 'Szent József templom',
    hasCheckableTask: true,
  },
  {
    id: 'task6',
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
    stepNumber: '•',
    headerLabel: 'A bölcsőde építésze',
    shortTitle: 'A bölcsőde építésze',
    locationLabel: 'Nagytemplom utca 3.',
    hasCheckableTask: true,
  },
  {
    id: 'task8a',
    stepNumber: '•',
    headerLabel: 'A plébánia előtt',
    shortTitle: 'Emléktábla a plébániánál',
    locationLabel: 'Horváth Mihály tér',
    hasCheckableTask: true,
  },
  {
    id: 'task8b',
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
