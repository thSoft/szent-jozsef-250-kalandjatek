import {ArrowDown, ArrowUp, CheckSquare, KeyRound, Square} from 'lucide-react';
import type {ScreenRenderProps} from '../../types';
import {CALVARY_CLUES, CALVARY_SOLUTIONS, CALVARY_STREET_ROWS, digitsOnly} from '../../data/gameData';
import {ZoomableImage} from './TaskComponents';

export function Task4bScreen(props: ScreenRenderProps) {
  const { screen, state, onUpdateState, onZoomImage, isSolved, setInput, renderCheckControls } = props;
  const result = state.results[screen.id];
  return <div className="space-y-4">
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
                src="./images/task-4b-key.png"
                alt="A templom kulcsa a kinyitott ládában"
                onZoom={onZoomImage}
              />
            </div>
          )}
        </div>;
}

interface CalvaryStationsTaskProps {
  houses: Record<string, string>;
  cluesDone: number[];
  missing1: string;
  missing2: string;
  checked: boolean;
  onChangeHouse: (house: string, value: string) => void;
  onToggleClue: (index: number) => void;
  onChangeMissing1: (value: string) => void;
  onChangeMissing2: (value: string) => void;
}

function CalvaryStationsTask({
  houses,
  cluesDone,
  missing1,
  missing2,
  checked,
  onChangeHouse,
  onToggleClue,
  onChangeMissing1,
  onChangeMissing2,
}: CalvaryStationsTaskProps) {
  const getCellStyle = (house: string) => {
    if (!checked) return 'border-stone-300 bg-white focus:border-[#1E3A5F]';
    return digitsOnly(houses[house] ?? '') === CALVARY_SOLUTIONS[house]
      ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
      : 'border-rose-400 bg-rose-50 text-rose-900';
  };
  const missingSet = new Set([digitsOnly(missing1), digitsOnly(missing2)].filter(Boolean));
  const missing1Correct =
    checked && ['11', '13'].includes(digitsOnly(missing1)) && missingSet.size <= 2;
  const missing2Correct =
    checked &&
    ['11', '13'].includes(digitsOnly(missing2)) &&
    digitsOnly(missing1) !== digitsOnly(missing2);

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-rose-200/80 bg-rose-50/40 p-3.5">
        <div className="mb-2 flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-rose-800">
            Utasítások (érintéssel pipálható)
          </h3>
          <span className="text-xs font-semibold text-rose-700">
            {cluesDone.length}/{CALVARY_CLUES.length}
          </span>
        </div>
        <ul className="space-y-1.5">
          {CALVARY_CLUES.map((clue, index) => {
            const done = cluesDone.includes(index);
            return (
              <li key={index}>
                <button
                  type="button"
                  onClick={() => onToggleClue(index)}
                  className={`flex w-full items-start gap-2.5 rounded-xl px-2.5 py-2 text-left text-sm transition ${
                    done
                      ? 'bg-white/60 text-slate-400 line-through'
                      : 'bg-white text-slate-800 shadow-2xs active:bg-rose-50'
                  }`}
                >
                  {done ? (
                    <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  ) : (
                    <Square className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                  )}
                  <span className="leading-snug">{clue}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="rounded-2xl border border-stone-200 bg-white p-3.5 shadow-sm">
        <div className="mb-2 flex items-center justify-center gap-1.5 rounded-xl bg-stone-100 py-1.5 text-xs font-bold text-slate-700">
          <ArrowUp className="h-3.5 w-3.5 text-[#1E3A5F]" />
          <span>Kálvária utca (Kálvária tér felől)</span>
        </div>
        <div className="grid grid-cols-[1fr_24px_1fr] items-stretch gap-y-2">
          <div className="pb-1 text-center text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Páros oldal
          </div>
          <div />
          <div className="pb-1 text-center text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Páratlan oldal
          </div>
          {CALVARY_STREET_ROWS.map((row) => (
            <div key={row.evenHouse} className="contents">
              <HouseCell
                house={row.evenHouse}
                label={row.evenLabel}
                houses={houses}
                onChangeHouse={onChangeHouse}
                getCellStyle={getCellStyle}
              />
              <div className="flex flex-col items-center justify-center">
                <div className="h-full w-1 border-r-2 border-dashed border-stone-300" />
              </div>
              <HouseCell
                house={row.oddHouse}
                label={row.oddLabel}
                houses={houses}
                onChangeHouse={onChangeHouse}
                getCellStyle={getCellStyle}
              />
            </div>
          ))}
        </div>
        <div className="mt-2.5 flex items-center justify-center gap-1.5 rounded-xl bg-stone-100 py-1.5 text-xs font-bold text-slate-700">
          <ArrowDown className="h-3.5 w-3.5 text-[#1E3A5F]" />
          <span>Kőris utca sarok</span>
        </div>
      </div>

      <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-4">
        <p className="mb-3 text-sm font-bold text-slate-900">
          Ha jól dolgoztál, két stáció kimaradt. Melyek ezek?
        </p>
        <div className="flex items-center gap-3">
          <input
            type="text"
            inputMode="numeric"
            maxLength={2}
            placeholder="1. szám"
            value={missing1}
            onChange={(event) =>
              onChangeMissing1(event.target.value.replace(/\D/g, '').slice(0, 2))
            }
            aria-label="Első kimaradt stáció"
            className={`h-12 w-32 rounded-xl border-2 px-3 text-center text-lg font-bold focus:outline-none ${
              !checked
                ? 'border-stone-300 bg-white focus:border-[#1E3A5F]'
                : missing1Correct
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                  : 'border-rose-400 bg-rose-50 text-rose-900'
            }`}
          />
          <span className="text-base font-bold text-slate-500">és</span>
          <input
            type="text"
            inputMode="numeric"
            maxLength={2}
            placeholder="2. szám"
            value={missing2}
            onChange={(event) =>
              onChangeMissing2(event.target.value.replace(/\D/g, '').slice(0, 2))
            }
            aria-label="Második kimaradt stáció"
            className={`h-12 w-32 rounded-xl border-2 px-3 text-center text-lg font-bold focus:outline-none ${
              !checked
                ? 'border-stone-300 bg-white focus:border-[#1E3A5F]'
                : missing2Correct
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                  : 'border-rose-400 bg-rose-50 text-rose-900'
            }`}
          />
        </div>
        <p className="mt-2 text-xs text-slate-600">
          A két szám egyesítése a kódja a doboznak, melyből nem más, mint a templom kulcsa kerül
          elő.
        </p>
      </div>
    </div>
  );
}

function HouseCell({
  house,
  label,
  houses,
  onChangeHouse,
  getCellStyle,
}: {
  house: string;
  label?: string;
  houses: Record<string, string>;
  onChangeHouse: (house: string, value: string) => void;
  getCellStyle: (house: string) => string;
}) {
  return (
    <div className="flex items-center justify-between gap-2 rounded-xl border border-stone-200 bg-stone-50/70 px-2.5 py-2">
      <div className="min-w-0">
        <div className="text-sm font-extrabold text-rose-700">{house}.</div>
        {label && (
          <div className="truncate text-[11px] font-medium text-slate-500">{label}</div>
        )}
      </div>
      <input
        type="text"
        inputMode="numeric"
        maxLength={2}
        placeholder="st."
        value={houses[house] ?? ''}
        onChange={(event) =>
          onChangeHouse(house, event.target.value.replace(/\D/g, '').slice(0, 2))
        }
        aria-label={`${house}-es ház stációja`}
        className={`h-11 w-12 rounded-xl border-2 text-center text-base font-bold focus:outline-none ${getCellStyle(
          house,
        )}`}
      />
    </div>
  );
}
