import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  KeyRound,
  Lightbulb,
  MapPin,
  Shirt,
  Sparkles,
  XCircle,
  ZoomIn,
} from 'lucide-react';
import { useState } from 'react';
import {
  LETTER_VALUE_ROWS,
  PSALM_FIRSTNAME_COORDS,
  PSALM_SURNAME_COORDS,
  TASK_2A_CHOICES as TASK_1A_CHOICES,
  TASK_2B_CHOICES as TASK_1B_CHOICES,
  TASK_5A_CHOICES,
} from '../data/gameData';
import type { ChoiceOption, GameState, ScreenDefinition } from '../types';
import { CalvaryStationsTask } from './CalvaryStationsTask';
import { SolutionSheetContent } from './SolutionSheetContent';

interface TaskScreenProps {
  screen: ScreenDefinition;
  state: GameState;
  onUpdateState: (updater: (prev: GameState) => GameState) => void;
  onCheckTask: (screenId: ScreenDefinition['id']) => void;
  onOpenSolutionSheet: () => void;
  onCheckSolutionSheet: () => void;
  onZoomImage: (src: string, alt: string) => void;
  onNext: () => void;
}

function ZoomableImage({
  src,
  alt,
  caption,
  onZoom,
}: {
  src: string;
  alt: string;
  caption?: string;
  onZoom: (src: string, alt: string) => void;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
      <button
        type="button"
        onClick={() => onZoom(src, alt)}
        className="relative block w-full text-left"
      >
        <img src={src} alt={alt} className="h-auto w-full object-contain" />
        <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-slate-900/75 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-xs">
          <ZoomIn className="h-3.5 w-3.5" /> Nagyítás
        </span>
      </button>
      {caption && (
        <div className="border-t border-stone-100 bg-stone-50/70 px-3.5 py-2 text-xs font-semibold text-emerald-700">
          {caption}
        </div>
      )}
    </div>
  );
}

function SugoBox({ text }: { text: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-2xl border border-amber-200 bg-amber-50/70 overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-bold text-amber-900"
      >
        <span className="flex items-center gap-2">
          <Lightbulb className="h-4 w-4 text-amber-600" />
          Súgó {open ? 'elrejtése' : 'megjelenítése'}
        </span>
        {open ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
      </button>
      {open && (
        <div className="border-t border-amber-200/70 px-4 py-3 text-sm leading-relaxed text-amber-950">
          {text}
        </div>
      )}
    </div>
  );
}

function ChoiceList({
  options,
  selected,
  onSelect,
}: {
  options: ChoiceOption[];
  selected: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="space-y-2.5">
      {options.map((opt) => {
        const isSelected = selected === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => onSelect(opt.id)}
            className={`flex w-full items-start gap-3 rounded-2xl border-2 px-4 py-3.5 text-left transition ${isSelected
              ? 'border-[#1E3A5F] bg-[#1E3A5F]/5 text-slate-900 shadow-xs'
              : 'border-stone-200 bg-white text-slate-700 active:bg-stone-50'
              }`}
          >
            <span
              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${isSelected ? 'border-[#1E3A5F] bg-[#1E3A5F]' : 'border-stone-300 bg-white'
                }`}
            >
              {isSelected && <span className="h-2 w-2 rounded-full bg-white" />}
            </span>
            <span className="text-base font-medium leading-snug">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}

export function TaskScreen({
  screen,
  state,
  onUpdateState,
  onCheckTask,
  onOpenSolutionSheet,
  onCheckSolutionSheet,
  onZoomImage,
  onNext,
}: TaskScreenProps) {
  const result = state.results[screen.id];
  const isSolved = Boolean(result?.isCorrect);

  const setInput = (key: string, value: string) => {
    onUpdateState((prev) => ({
      ...prev,
      inputs: { ...prev.inputs, [key]: value },
      results: {
        ...prev.results,
        [screen.id]: { checked: false, isCorrect: false },
      },
    }));
  };

  const setChoice = (value: string) => {
    onUpdateState((prev) => ({
      ...prev,
      choices: { ...prev.choices, [screen.id]: value },
      results: {
        ...prev.results,
        [screen.id]: { checked: false, isCorrect: false },
      },
    }));
  };

  const renderCheckControls = () => {
    if (!screen.hasCheckableTask) return null;
    return (
      <div className="space-y-3 pt-1">
        <button
          type="button"
          onClick={() => onCheckTask(screen.id)}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[#1E3A5F] px-5 text-base font-bold text-white shadow-sm active:scale-[0.99] transition"
        >
          Ellenőrzés
        </button>

        {result?.checked && (
          <div
            className={`flex items-start gap-2.5 rounded-2xl border p-3.5 text-sm font-medium ${result.isCorrect
              ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
              : 'border-rose-200 bg-rose-50 text-rose-950'
              }`}
          >
            {result.isCorrect ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
            ) : (
              <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
            )}
            <p className="leading-relaxed">{result.message}</p>
          </div>
        )}
      </div>
    );
  };

  const renderMegoldolapQuickBtn = (label = 'Megoldólap megnyitása') => (
    <button
      type="button"
      onClick={onOpenSolutionSheet}
      className="flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-4 text-sm font-bold text-amber-900 active:bg-amber-100"
    >
      <Compass className="h-4 w-4 text-amber-700" />
      {label}
    </button>
  );

  return (
    <div className="space-y-4">
      {/* Screen Header Badge */}
      <div className="flex items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-[#1E3A5F]/10 px-3 py-1 text-xs font-bold text-[#1E3A5F]">
          <MapPin className="h-3.5 w-3.5" />
          <span>{screen.locationLabel}</span>
        </div>
        {isSolved && (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-800">
            <CheckCircle2 className="h-3.5 w-3.5" /> Kész
          </span>
        )}
      </div>

      {/* SCREEN 0: INTRO */}
      {screen.id === 'intro' && (
        <div className="space-y-4">
          <ZoomableImage
            src="./images/image1.png"
            alt="Szent helyek, rejtett történetek – Szabadtéri kalandjáték"
            onZoom={onZoomImage}
          />

          <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm space-y-3">
            <h1 className="font-serif text-2xl font-bold text-[#1E3A5F]">Üdv Kalandor!</h1>
            <p className="text-base leading-relaxed text-slate-700">
              Nagyon örülök, hogy éppen a Te kezedbe került a mágikus iránytű és a nagyító, mert a
              Józsefvárosi Szent József plébánia óriási bajban van! Sajnos a jubileumi ünnep
              veszélybe került, és a Te segítségedre van szükségünk.
            </p>
            <p className="text-base leading-relaxed text-slate-700">
              Ahhoz, hogy megmentsd a 250. évfordulót, szükség van az éles eszedre, és ennek a
              feladatlapnak a helyes megfejtésére, hogy megszerezd a három eltűnt tárgyat! Sok
              sikert kívánok, légy gyors, hiszen minden perc drága!
            </p>
          </div>

          {/* Team & Start Time */}
          <div className="rounded-3xl border border-stone-200 bg-white p-4 shadow-sm space-y-3">
            <h2 className="text-sm font-bold uppercase tracking-wide text-slate-600">
              Csapatadatok (opcionális)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Csapatnév / név
                </label>
                <input
                  type="text"
                  placeholder="pl. Felfedezők"
                  value={state.teamName}
                  onChange={(e) =>
                    onUpdateState((prev) => ({ ...prev, teamName: e.target.value }))
                  }
                  className="h-11 w-full rounded-xl border border-stone-300 bg-stone-50 px-3 text-base text-slate-900 focus:border-[#1E3A5F] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Indulás ideje
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="pl. 14:00"
                    value={state.startTime}
                    onChange={(e) =>
                      onUpdateState((prev) => ({ ...prev, startTime: e.target.value }))
                    }
                    className="h-11 flex-1 rounded-xl border border-stone-300 bg-stone-50 px-3 text-base text-slate-900 focus:border-[#1E3A5F] focus:bg-white focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const now = new Date();
                      const hh = String(now.getHours()).padStart(2, '0');
                      const mm = String(now.getMinutes()).padStart(2, '0');
                      onUpdateState((prev) => ({ ...prev, startTime: `${hh}:${mm}` }));
                    }}
                    className="h-11 rounded-xl bg-stone-100 px-3 text-xs font-bold text-slate-700 border border-stone-200 active:bg-stone-200"
                  >
                    Most
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-blue-200/80 bg-white p-4 shadow-sm space-y-3">
            <h2 className="text-base font-bold text-[#1E3A5F]">
              Íme, a térkép! Jól nézd meg, ugyanis ebben a sorrendben kell haladnod!
            </h2>
            <ZoomableImage
              src="./images/image2.jpg"
              alt="Útvonaltérkép 1. rész"
              caption="A 3-as szám a Mindszenty József tér"
              onZoom={onZoomImage}
            />
            <ZoomableImage
              src="./images/image3.jpg"
              alt="Útvonaltérkép 2. rész"
              onZoom={onZoomImage}
            />
          </div>

          <button
            type="button"
            onClick={onNext}
            className="flex h-12 w-full items-center justify-center rounded-2xl bg-amber-500 text-base font-extrabold text-slate-950 shadow-sm active:scale-[0.99]"
          >
            Kaland indítása → 0. feladat
          </button>
        </div>
      )}

      {/* SCREEN 1: TASK 0 */}
      {screen.id === 'task0' && (
        <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm space-y-4">
          <h1 className="font-serif text-2xl font-bold text-rose-700">0. feladat</h1>
          <p className="text-base font-semibold leading-relaxed text-slate-800">
            Kezdő feladat, hogy lássam, jó helyen vagy-e! A téren áll egy szobor. Kit ábrázol?
          </p>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
              A szobor neve
            </label>
            <input
              type="text"
              placeholder="Írd be a nevet..."
              value={state.inputs.task0 ?? ''}
              onChange={(e) => setInput('task0', e.target.value)}
              className="h-12 w-full rounded-xl border-2 border-stone-300 bg-stone-50 px-4 text-base font-semibold text-slate-900 focus:border-[#1E3A5F] focus:bg-white focus:outline-none"
            />
          </div>
          {renderCheckControls()}
        </div>
      )}

      {/* SCREEN 2: TASK 1A */}
      {screen.id === 'task1a' && (
        <div className="space-y-4">
          <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm space-y-3">
            <h1 className="font-serif text-2xl font-bold text-rose-700">1. feladat a)</h1>
            <p className="text-base leading-relaxed text-slate-800">
              1777-et jelez az időgép, és úgy hallod a helyi káplántól, Batthyány József
              hercegprímás elrendelte egy plébánia megépítését Alsó-külvárosban. A pap kap egy
              szakadt térképet, és igencsak gondolkodóba esik, hol is lenne jó felépíteni a helyi
              hitélet központját. Ám álmában meghallja Isten hangját, aki kijelöli a plébánia
              számára a legjobb helyet!
            </p>
            <p className="text-sm font-semibold italic text-slate-600">
              (a plébánia ott állt, ahol ma is áll!)
            </p>

            <div className="rounded-2xl bg-[#FAF7F0] border border-stone-200/80 p-4 font-serif text-base leading-relaxed text-slate-800 space-y-3">
              <p>
                Kálvária-hegy magaslik,
                <br />
                Szél jár rajta, harang kondul,
                <br />
                Régi idők emléke szól,
                <br />
                Múlt századok hangja fordul.
              </p>
              <p>
                Diákok jönnek, könyv a kézben,
                <br />
                Tudásvágy ég mindegyikben,
                <br />
                Föltekintenek a keresztre,
                <br />
                Remény költözik a szívükbe.
              </p>
              <p>
                Ezerhétszáz-hetvenhétben
                <br />
                Nagy kérdés állt a közepében:
                <br />
                Hová épüljön a plébánia,
                <br />
                Hol legyen a hitnek háza?
              </p>
            </div>
          </div>

          <ZoomableImage
            src="./images/image4.jpg"
            alt="1777-es régi térkép (1., 2., 3. pontokkal)"
            onZoom={onZoomImage}
          />

          {screen.hint && <SugoBox text={screen.hint} />}

          <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-wide text-slate-600">
              Válaszd ki a helyes állítást!
            </h2>
            <ChoiceList
              options={TASK_1A_CHOICES}
              selected={state.choices.task1a ?? ''}
              onSelect={setChoice}
            />
            {renderCheckControls()}
            {isSolved && renderMegoldolapQuickBtn('Írd be a 47-et a Megoldólapra')}
          </div>
        </div>
      )}

      {/* SCREEN 3: TASK 1B */}
      {screen.id === 'task1b' && (
        <div className="space-y-4">
          <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm space-y-3">
            <h1 className="font-serif text-2xl font-bold text-rose-700">1. feladat b)</h1>
            <p className="text-base leading-relaxed text-slate-800">
              A templomot 1838-ban árvíz sújtotta. A miniszterelnök felkér téged árvízvédelmi
              miniszternek, és a te feladatod, hogy megvédd a templomot a víztől! A következő
              térképre annyi gátat kell elhelyezned, amennyi a templom tetején lévő keresztek
              számának négyzete. <span className="font-semibold">(A kettős kereszt nem számít!)</span>
            </p>
          </div>

          <ZoomableImage
            src="./images/image5.jpg"
            alt="Árvízvédelmi térkép"
            onZoom={onZoomImage}
          />

          {screen.hint && <SugoBox text={screen.hint} />}

          <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-wide text-slate-600">
              Hány gátat helyeztél el?
            </h2>
            <ChoiceList
              options={TASK_1B_CHOICES}
              selected={state.choices.task1b ?? ''}
              onSelect={setChoice}
            />
            {renderCheckControls()}
            {isSolved && renderMegoldolapQuickBtn('Írd be a 19-et a Megoldólapra')}
          </div>

          {isSolved && (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm leading-relaxed text-emerald-950">
              Gratulálok, a feladatot teljesítetted! Ezért a templom megmenekül, és a távolból
              felhangzik a vidám diákok éneke. Rögtön tudod, hogy be kell csatlakoznod a menetbe, és
              követed őket egészen az egyetem épületéig.
            </div>
          )}
        </div>
      )}

      {/* SCREEN 4: TASK 2A */}
      {screen.id === 'task2a' && (
        <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm space-y-4">
          <h1 className="font-serif text-2xl font-bold text-rose-700">2. feladat a)</h1>
          <p className="text-sm leading-relaxed text-slate-600">
            Követed a diákok menetét egészen az egyetem épületéig.
          </p>
          <p className="text-base font-semibold leading-relaxed text-rose-700">
            Milyen római számot látsz az egyetem tetején?
          </p>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
              Évszám (arab vagy római számmal)
            </label>
            <input
              type="text"
              placeholder="Évszám..."
              value={state.inputs.task2a ?? ''}
              onChange={(e) => setInput('task2a', e.target.value)}
              className="h-12 w-full rounded-xl border-2 border-stone-300 bg-stone-50 px-4 text-base font-bold text-slate-900 focus:border-[#1E3A5F] focus:bg-white focus:outline-none"
            />
          </div>

          <p className="rounded-xl bg-rose-50/70 border border-rose-200/80 p-3 text-sm font-medium text-rose-900">
            Ebből a számból vond ki a márciusi forradalom dátumát (1848), és az így kapott
            eredményt írd a Megoldólapra, az É sorban a tizedesvessző után!
          </p>

          {renderCheckControls()}
          {renderMegoldolapQuickBtn()}
        </div>
      )}

      {/* SCREEN 5: TASK 2B */}
      {screen.id === 'task2b' && (
        <div className="space-y-4">
          <div className="mx-auto max-w-[240px]">
            <ZoomableImage
              src="./images/image6.jpeg"
              alt="A professzor által átadott dobozka"
              onZoom={onZoomImage}
            />
          </div>

          <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm space-y-4">
            <h1 className="font-serif text-2xl font-bold text-rose-700">2. feladat b)</h1>
            <p className="text-base leading-relaxed text-slate-800">
              A szép impozáns épület ablakából egy professzor hajol ki, és ad át neked egy
              dobozkát, azzal az üzenettel, hogy el kell menned a bebörtönzött Mindszenty
              bíboroshoz! Ám, mielőtt tovább haladnátok, még egy feladványt meg kell oldanotok.
            </p>
            <p className="text-base font-semibold leading-relaxed text-rose-700">
              A diákok által állított emléktáblán található számból vond ki azt a számot, mely
              Karácsony Sándor utolsó tanári éve volt itt! Az így kapott számot írd fel a
              megoldólapodra!
            </p>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                A kivonás eredménye (Megoldólapra)
              </label>
              <input
                type="text"
                inputMode="numeric"
                placeholder="kétjegyű szám"
                value={state.inputs.task2b ?? ''}
                onChange={(e) => setInput('task2b', e.target.value)}
                className="h-12 w-full rounded-xl border-2 border-stone-300 bg-stone-50 px-4 text-base font-bold text-slate-900 focus:border-[#1E3A5F] focus:bg-white focus:outline-none"
              />
            </div>

            {renderCheckControls()}
            {renderMegoldolapQuickBtn()}
          </div>
        </div>
      )}

      {/* SCREEN 6: TASK 3 (MINDSZENTY) */}
      {screen.id === 'task3' && (
        <div className="space-y-4">
          <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm space-y-4">
            <h1 className="font-serif text-2xl font-bold text-rose-700">
              3. feladat – A doboz kódja
            </h1>
            <p className="text-base leading-relaxed text-slate-800">
              Tovább haladtok, és egy komor, szürke épület elé érkeztek. Kicsit megszeppentek, ám az
              egyik pinceablakból egy halk szó szűrődik ki. Odamerészkedtek az ablakhoz, és
              Mindszenty bíboros néz rátok. Megkínáljátok vízzel. A bíboros egy rejtvényben
              elmondja az őrségváltás idejét, mikor megpróbál majd megszökni. Azt is elmondja, ez
              a szám nyitja a dobozt!
            </p>

            <div className="rounded-2xl bg-rose-50/60 border border-rose-200/80 p-4 space-y-2 text-base leading-relaxed text-rose-950">
              <p>
                A bíboros elmondása szerint a Szent József templom harangja negyedkor 1-et üt,
                félkor 2-őt, háromnegyedkor 3-at, egészkor meg annyit, ahány óra van.
              </p>
              <p>
                <strong>A történet a következő:</strong> Egy rab ül a börtönben, és csak a
                harangszóból tudja, hány óra van. Úgy gondolja, nemrég az éjféli harangszót
                hallotta, ám kiderült, tévedett. Egyszer csak megszólal a harang, és üt kettőt, majd
                rövid időn belül hármat. Kisvártatva elüti az egészet, vagyis egyet üt.{' '}
                <strong>Hány óra van?</strong>
              </p>
            </div>

            {screen.hint && <SugoBox text={screen.hint} />}

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                Ide írd le a megfejtésedben szereplő számot:
              </label>
              <input
                type="text"
                inputMode="numeric"
                placeholder="Szám..."
                value={state.inputs.task3 ?? ''}
                onChange={(e) => setInput('task3', e.target.value)}
                className="h-12 w-full rounded-xl border-2 border-stone-300 bg-stone-50 px-4 text-base font-bold text-slate-900 focus:border-[#1E3A5F] focus:bg-white focus:outline-none"
              />
            </div>

            {renderCheckControls()}
          </div>

          {isSolved && (
            <div className="space-y-3 rounded-3xl border border-amber-200 bg-white p-4 shadow-sm">
              <ZoomableImage
                src="./images/image7.png"
                alt="Kinyitott doboz zsoltárrészlettel"
                onZoom={onZoomImage}
              />
            </div>
          )}
        </div>
      )}

      {/* SCREEN 7: TASK 4A */}
      {screen.id === 'task4a' && (
        <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm space-y-4">
          <h1 className="font-serif text-2xl font-bold text-rose-700">4. feladat a)</h1>
          <div className="rounded-2xl bg-[#FAF7F0] border border-stone-200 p-4 text-sm leading-relaxed text-slate-700 space-y-2">
            <p>
              A Kálvária-hegy, ahogy régen nevezték, nem véletlenül kapta a nevét. 1893-ban a
              Kálvária térre vezető utca házfalain voltak a stációk, egészen 1971-ig. A kápolnát
              1971-ben felrobbantották, a stációkat átmenetileg az Epreskertbe és a Rezső térre
              költöztették.
            </p>
            <p>
              A stációk 2022-ben lettek újra felavatva, de már nem a Kálvária, hanem a Golgota
              téren.
            </p>
          </div>

          <p className="text-base font-semibold leading-relaxed text-rose-700">
            A tér közepén áll egy szökőkút. Számold meg, hány emberből áll!
          </p>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
              Emberek száma a szökőkúton
            </label>
            <input
              type="text"
              inputMode="numeric"
              placeholder="szám"
              value={state.inputs.task4a ?? ''}
              onChange={(e) => setInput('task4a', e.target.value)}
              className="h-12 w-full rounded-xl border-2 border-stone-300 bg-stone-50 px-4 text-base font-bold text-slate-900 focus:border-[#1E3A5F] focus:bg-white focus:outline-none"
            />
          </div>

          {renderCheckControls()}
        </div>
      )}

      {/* SCREEN 8: TASK 4B */}
      {screen.id === 'task4b' && (
        <div className="space-y-4">
          <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm space-y-3">
            <h1 className="font-serif text-2xl font-bold text-rose-700">
              4. feladat b) – Stációk a házfalakon
            </h1>
            <p className="text-base leading-relaxed text-slate-800">
              A következő feladat, hogy a stációk visszakerüljenek a házfalakra! Indulj el a
              Kálvária utcán, és nézd meg alaposan a házakat!{' '}
              <span className="text-sm text-slate-600">
                (A szakasz itt a Kálvária–Kőris utca sarokig tart, a kettős telkeket a játék kedvéért
                külön vettem!)
              </span>{' '}
              <strong>Vigyázz, kettő stációnak nem lesz helye!</strong>
            </p>
          </div>

          <CalvaryStationsTask
            houses={state.stationsHouses}
            cluesDone={state.stationsCluesDone}
            missing1={state.inputs.task4b_missing1 ?? ''}
            missing2={state.inputs.task4b_missing2 ?? ''}
            checked={Boolean(result?.checked)}
            onChangeHouse={(house, value) =>
              onUpdateState((prev) => ({
                ...prev,
                stationsHouses: { ...prev.stationsHouses, [house]: value },
                results: { ...prev.results, task4b: { checked: false, isCorrect: false } },
              }))
            }
            onToggleClue={(idx) =>
              onUpdateState((prev) => {
                const exists = prev.stationsCluesDone.includes(idx);
                return {
                  ...prev,
                  stationsCluesDone: exists
                    ? prev.stationsCluesDone.filter((i) => i !== idx)
                    : [...prev.stationsCluesDone, idx],
                };
              })
            }
            onChangeMissing1={(v) => setInput('task4b_missing1', v)}
            onChangeMissing2={(v) => setInput('task4b_missing2', v)}
          />

          <div className="rounded-3xl border border-stone-200 bg-white p-4 shadow-sm space-y-3">
            {renderCheckControls()}
          </div>

          {isSolved && (
            <div className="space-y-3 rounded-3xl border border-emerald-200 bg-white p-4 shadow-sm">
              <div className="flex items-center gap-2 text-sm font-bold text-emerald-800">
                <KeyRound className="h-4 w-4" />
                1. megszerzett tárgy: A templom kulcsa!
              </div>
              <ZoomableImage
                src="./images/image8.png"
                alt="A templom kulcsa a kinyitott ládában"
                onZoom={onZoomImage}
              />
            </div>
          )}
        </div>
      )}

      {/* SCREEN 9: TASK 5A */}
      {screen.id === 'task5a' && (
        <div className="space-y-4">
          <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm space-y-3">
            <h1 className="font-serif text-2xl font-bold text-rose-700">5. feladat</h1>
            <p className="text-sm leading-relaxed text-slate-600">
              Harangoznak. Már dél lenne? A harangszó irányába indulsz, és látod, hogy a hívek
              tömött sorokban mennek a misére. Úgy döntesz, körülnézel a templomban, hátha valamelyik
              pad alatt maradt az imakönyv, amire szükséged van. Körülnézel, ám az egyik pad alól
              megint csak egy számzáras ládika kandikál ki. Már meg se lepődsz, bár kezd kicsit
              eleged lenni a fejtörőkből.
            </p>
            <p className="text-base font-semibold leading-relaxed text-rose-700">
              A 31. számú háznak a falán látsz egy mozaikképet, ám a csínytevő utcagyerekek kicsit
              átfestették. Találd meg a különbségeket!
            </p>
          </div>

          <ZoomableImage
            src="./images/image9.png"
            alt="Mozaikkép a 31-es ház faláról"
            onZoom={onZoomImage}
          />

          {screen.hint && <SugoBox text={screen.hint} />}

          <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-wide text-slate-600">
              Hány eltérést látsz?
            </h2>
            <ChoiceList
              options={TASK_5A_CHOICES}
              selected={state.choices.task5a ?? ''}
              onSelect={setChoice}
            />
            {renderCheckControls()}
          </div>
        </div>
      )}

      {/* SCREEN 10: TASK 5B */}
      {screen.id === 'task5b' && (
        <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm space-y-4">
          <h1 className="font-serif text-2xl font-bold text-rose-700">5. feladat b)</h1>
          <p className="text-base font-semibold leading-relaxed text-rose-700">
            Ha benézel a kerítésen, a templom falán látsz egy keresztet két évszámmal. A százas
            helyiértéken lévő számokat írd a megoldólapra! (Felülről lefelé haladj!) A dobozra
            pedig írd az ezres helyiértéken lévő számok összegét!
          </p>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
              Százas helyiértékek felülről lefelé (Megoldólapra)
            </label>
            <input
              type="text"
              inputMode="numeric"
              maxLength={2}
              placeholder="két számjegy"
              value={state.inputs.task5b ?? ''}
              onChange={(e) => setInput('task5b', e.target.value)}
              className="h-12 w-full rounded-xl border-2 border-stone-300 bg-stone-50 px-4 text-base font-bold text-slate-900 focus:border-[#1E3A5F] focus:bg-white focus:outline-none"
            />
          </div>

          {renderCheckControls()}
          {renderMegoldolapQuickBtn()}
        </div>
      )}

      {/* SCREEN 11: TASK 6 */}
      {screen.id === 'task6' && (
        <div className="space-y-4">
          <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm space-y-3">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
              <BookOpen className="h-3.5 w-3.5" /> 2. tárgy: Elveszett imakönyv
            </div>
            <h1 className="font-serif text-2xl font-bold text-rose-700">
              A 93. zsoltár
            </h1>
            <p className="text-base leading-relaxed text-slate-800">
              A doboz kinyílik, és éppen az elveszett imakönyv van benne. Az oldalakat megfújja a
              szél, és a 93. zsoltárhoz lapoz.
            </p>
            <p className="text-base font-semibold leading-relaxed text-rose-700">
              A következő feladatban a sorok és betűszámok alapján kell kitalálnod a következő hölgy
              nevét!
            </p>
          </div>

          <ZoomableImage
            src="./images/image10.png"
            alt="A kinyitott imakönyv – Zsoltárok 93"
            onZoom={onZoomImage}
          />

          {screen.hint && <SugoBox text={screen.hint} />}

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-stone-200 bg-white p-3.5 shadow-sm">
              <h3 className="text-xs font-bold uppercase tracking-wide text-slate-600 mb-2">
                A vezetéknév betűi
              </h3>
              <ol className="space-y-1 text-sm font-medium text-slate-800">
                {PSALM_SURNAME_COORDS.map((item, i) => (
                  <li key={i} className="rounded-lg bg-stone-50 px-2.5 py-1">
                    {item}
                  </li>
                ))}
              </ol>
            </div>
            <div className="rounded-2xl border border-stone-200 bg-white p-3.5 shadow-sm">
              <h3 className="text-xs font-bold uppercase tracking-wide text-slate-600 mb-2">
                A keresztnév betűi
              </h3>
              <ol className="space-y-1 text-sm font-medium text-slate-800">
                {PSALM_FIRSTNAME_COORDS.map((item, i) => (
                  <li key={i} className="rounded-lg bg-stone-50 px-2.5 py-1">
                    {item}
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                A megfejtés (teljes név)
              </label>
              <input
                type="text"
                placeholder="Vezetéknév Keresztnév"
                value={state.inputs.task6 ?? ''}
                onChange={(e) => setInput('task6', e.target.value)}
                className="h-12 w-full rounded-xl border-2 border-stone-300 bg-stone-50 px-4 text-base font-bold text-slate-900 focus:border-[#1E3A5F] focus:bg-white focus:outline-none"
              />
            </div>
            {renderCheckControls()}
          </div>
        </div>
      )}

      {/* SCREEN 12: TASK 7 */}
      {screen.id === 'task7' && (
        <div className="space-y-4">
          <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm space-y-3">
            <h1 className="font-serif text-2xl font-bold text-rose-700">
              A bölcsőde építésze
            </h1>
            <p className="text-base leading-relaxed text-slate-800">
              Szép munka! Innen utad egyenesen a Nagytemplom utcába vezet, melyet nem véletlenül a
              Szent József templom miatt neveztek el így. Elmész egészen a 3-as házszámig, amelyből
              gyereksírás szűrődik ki. Nem is hinnéd, de a kis egyszintes ház az első bölcsőde volt
              a kerületben, és nem más, mint Brunszvik Júlia grófnő alapította. Ennek a keresztény
              hölgynek jutott ugyanis először eszébe, hogy a munkásnők gyerekeinek ellátását
              intézményesíteni kellene.
            </p>
            <p className="text-base font-semibold leading-relaxed text-rose-700">
              A feladatod, hogy leolvasd, ki építette az épületet, majd a betűkhöz rendelt számokat
              összeadd. Az így kapott számot írd a megoldólapodra!
            </p>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                Az építész neve
              </label>
              <input
                type="text"
                placeholder="Írd be az építész nevét..."
                value={state.inputs.task7 ?? ''}
                onChange={(e) => setInput('task7', e.target.value)}
                className="h-12 w-full rounded-xl border-2 border-stone-300 bg-stone-50 px-4 text-base font-bold text-slate-900 focus:border-[#1E3A5F] focus:bg-white focus:outline-none"
              />
            </div>

            {renderCheckControls()}
            {renderMegoldolapQuickBtn()}
          </div>

          {/* Letter Value Table */}
          <div className="rounded-3xl border border-stone-200 bg-white p-4 shadow-sm">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-2.5">
              Betű – Érték táblázat
            </h2>
            <div className="overflow-hidden rounded-xl border border-stone-200">
              <table className="w-full text-center text-sm">
                <thead className="bg-stone-100 text-xs font-bold text-slate-700">
                  <tr>
                    <th className="py-2">Betű</th>
                    <th className="py-2 border-r border-stone-200">Érték</th>
                    <th className="py-2">Betű</th>
                    <th className="py-2">Érték</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {LETTER_VALUE_ROWS.map(([l1, v1, l2, v2]) => (
                    <tr key={l1} className="odd:bg-white even:bg-stone-50/50">
                      <td className="py-1.5 font-bold text-slate-900">{l1}</td>
                      <td className="py-1.5 border-r border-stone-200 font-semibold text-[#1E3A5F]">
                        {v1}
                      </td>
                      <td className="py-1.5 font-bold text-slate-900">{l2}</td>
                      <td className="py-1.5 font-semibold text-[#1E3A5F]">{v2}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SCREEN 13: TASK 8A */}
      {screen.id === 'task8a' && (
        <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm space-y-4">
          <h1 className="font-serif text-2xl font-bold text-rose-700">
            A plébánia előtt
          </h1>
          <p className="text-base leading-relaxed text-slate-800">
            Az időgép ismét a jó dátumot mutatja, és itt az ideje, hogy kezdetét vegye az ünnepi
            szentmise. A zsebedbe nyúlsz, az imakönyv és a templom kulcsa benne lapul. Ám egy valami
            még hiányzik! A Horváth Mihály tér déli felére mész, és megállsz a plébánia épülete
            előtt. Egy szoborcsoport olvad bele a környezetébe, és szinte megszólít téged. Odalépsz
            elé, és látod, hogy az alakok mintha egy pokrócba lennének burkolódzva. Az egyik alak
            szája megmozdul.
          </p>
          <p className="text-base leading-relaxed text-slate-800">
            Ahhoz, hogy a harmadik hiányzó tárgyat megkapd, még meg kell fejtened az utolsó
            rejtvényt!
          </p>
          <p className="text-base font-semibold leading-relaxed text-rose-700">
            Állj a plébánia és a tér jobb oldalán futó utca sarkára! Olvasd le, kinek a neve áll az
            emléktáblán!
          </p>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
              Név az emléktáblán
            </label>
            <input
              type="text"
              placeholder="Írd be a nevet..."
              value={state.inputs.task8a ?? ''}
              onChange={(e) => setInput('task8a', e.target.value)}
              className="h-12 w-full rounded-xl border-2 border-stone-300 bg-stone-50 px-4 text-base font-bold text-slate-900 focus:border-[#1E3A5F] focus:bg-white focus:outline-none"
            />
          </div>

          {renderCheckControls()}
        </div>
      )}

      {/* SCREEN 14: TASK 8B */}
      {screen.id === 'task8b' && (
        <div className="space-y-4">
          <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm space-y-4">
            <h1 className="font-serif text-2xl font-bold text-rose-700">
              Az utolsó rejtvény
            </h1>
            <p className="text-base leading-relaxed text-slate-800">
              Mihelyt megfejtetted a pap nevét, annak a szelleme megjelenik előtted. Bölcsen rád
              néz, és felad egy rejtvényt. Ha jól válaszolsz, a szoborcsoport árvái odaadják neked
              a pokrócukat:
            </p>

            <div className="rounded-2xl bg-rose-50/70 border border-rose-200 p-4 space-y-1.5">
              <div className="text-xs font-bold uppercase tracking-wider text-rose-800">
                Íme a rejtvény:
              </div>
              <p className="font-serif text-xl font-bold text-rose-950">
                Se keze, se lába, mégis mindenkit összehív. Mi az?
              </p>
            </div>

            {screen.hint && <SugoBox text={screen.hint} />}

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                A rejtvény megfejtése
              </label>
              <input
                type="text"
                placeholder="Mi az?"
                value={state.inputs.task8b ?? ''}
                onChange={(e) => setInput('task8b', e.target.value)}
                className="h-12 w-full rounded-xl border-2 border-stone-300 bg-stone-50 px-4 text-base font-bold text-slate-900 focus:border-[#1E3A5F] focus:bg-white focus:outline-none"
              />
            </div>

            {renderCheckControls()}
          </div>

          {isSolved && (
            <div className="space-y-3 rounded-3xl border border-amber-200 bg-white p-4 shadow-sm">
              <div className="flex items-center gap-2 text-sm font-bold text-amber-900">
                <Shirt className="h-4 w-4 text-amber-600" />
                3. megszerzett tárgy: Az ünnepi miseruha!
              </div>
              <div className="mx-auto max-w-[260px]">
                <ZoomableImage
                  src="./images/image11.png"
                  alt="Az ünnepi miseruha"
                  onZoom={onZoomImage}
                />
              </div>
              <p className="text-sm leading-relaxed text-slate-700">
                A szoborcsoporton lévő pokrócnak vélt tárgy színessé válik,
                és az alak átnyújtja neked az ünnepi miseruhát.
              </p>
              <p className="text-sm font-semibold leading-relaxed text-[#1E3A5F]">
                Ezután a szobor elnémul, és megkondulnak a templomban a harangok! Kezet fogsz a
                plébánossal, aki egy oklevéllel és rengeteg csokival jutalmaz meg téged, hogy
                megmentetted a jubileumi misét!
              </p>
            </div>
          )}
        </div>
      )}

      {/* SCREEN 15: SUMMARY & SOLUTION SHEET */}
      {screen.id === 'summary' && (
        <div className="space-y-4">
          <div className="rounded-3xl border border-amber-200 bg-linear-to-br from-[#1E3A5F] to-[#162C49] p-5 text-white shadow-md space-y-3">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 px-3 py-1 text-xs font-bold text-amber-300">
              <Sparkles className="h-3.5 w-3.5" /> Küldetés összegzése
            </div>
            <h1 className="font-serif text-2xl font-bold">Megmentetted a 250. évfordulót!</h1>
            <p className="text-sm leading-relaxed text-slate-200">
              Ellenőrizd a Megoldólapon összegyűjtött koordinátákat, és keresd fel a titkos
              helyszínt!
            </p>

            {/* 3 items summary */}
            <div className="grid grid-cols-3 gap-2 pt-1">
              <div
                className={`rounded-2xl p-2.5 text-center border ${state.results.task4b?.isCorrect
                  ? 'border-emerald-400/40 bg-emerald-500/20'
                  : 'border-white/15 bg-white/10'
                  }`}
              >
                <KeyRound className="mx-auto h-5 w-5 text-amber-300 mb-1" />
                <div className="text-[11px] font-bold">Kulcs</div>
              </div>
              <div
                className={`rounded-2xl p-2.5 text-center border ${state.results.task6?.isCorrect
                  ? 'border-emerald-400/40 bg-emerald-500/20'
                  : 'border-white/15 bg-white/10'
                  }`}
              >
                <BookOpen className="mx-auto h-5 w-5 text-amber-300 mb-1" />
                <div className="text-[11px] font-bold">Imakönyv</div>
              </div>
              <div
                className={`rounded-2xl p-2.5 text-center border ${state.results.task8b?.isCorrect
                  ? 'border-emerald-400/40 bg-emerald-500/20'
                  : 'border-white/15 bg-white/10'
                  }`}
              >
                <Shirt className="mx-auto h-5 w-5 text-amber-300 mb-1" />
                <div className="text-[11px] font-bold">Miseruha</div>
              </div>
            </div>
          </div>

          <SolutionSheetContent
            state={state.solutionSheet}
            onChange={(next) =>
              onUpdateState((prev) => ({
                ...prev,
                solutionSheet: next,
              }))
            }
            onCheck={onCheckSolutionSheet}
            showClosingNote
          />
        </div>
      )}
    </div>
  );
}
