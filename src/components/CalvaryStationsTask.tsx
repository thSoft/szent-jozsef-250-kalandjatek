import { ArrowDown, ArrowUp, CheckSquare, Square } from 'lucide-react';
import {
  CALVARY_CLUES,
  CALVARY_SOLUTIONS,
  CALVARY_STREET_ROWS,
} from '../data/gameData';
import { digitsOnly } from '../utils/storage';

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

export function CalvaryStationsTask({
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
    if (!checked) {
      return 'border-stone-300 bg-white focus:border-[#1E3A5F]';
    }
    const val = digitsOnly(houses[house] ?? '');
    if (val === CALVARY_SOLUTIONS[house]) {
      return 'border-emerald-500 bg-emerald-50 text-emerald-900';
    }
    return 'border-rose-400 bg-rose-50 text-rose-900';
  };

  const missingSet = new Set([digitsOnly(missing1), digitsOnly(missing2)].filter(Boolean));
  const m1Ok = checked && (digitsOnly(missing1) === '11' || digitsOnly(missing1) === '13') && missingSet.size <= 2;
  const m2Ok =
    checked &&
    (digitsOnly(missing2) === '11' || digitsOnly(missing2) === '13') &&
    digitsOnly(missing1) !== digitsOnly(missing2);

  return (
    <div className="space-y-4">
      {/* Tappable Clue Checklist */}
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
          {CALVARY_CLUES.map((clue, idx) => {
            const done = cluesDone.includes(idx);
            return (
              <li key={idx}>
                <button
                  type="button"
                  onClick={() => onToggleClue(idx)}
                  className={`flex w-full items-start gap-2.5 rounded-xl px-2.5 py-2 text-left text-sm transition ${done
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

      {/* Vertical Mobile Street Map */}
      <div className="rounded-2xl border border-stone-200 bg-white p-3.5 shadow-sm">
        <div className="mb-2 flex items-center justify-center gap-1.5 rounded-xl bg-stone-100 py-1.5 text-xs font-bold text-slate-700">
          <ArrowUp className="h-3.5 w-3.5 text-[#1E3A5F]" />
          <span>Kálvária utca (Kálvária tér felől)</span>
        </div>

        <div className="grid grid-cols-[1fr_24px_1fr] items-stretch gap-y-2">
          <div className="text-center text-[11px] font-bold uppercase tracking-wider text-slate-500 pb-1">
            Páros oldal
          </div>
          <div />
          <div className="text-center text-[11px] font-bold uppercase tracking-wider text-slate-500 pb-1">
            Páratlan oldal
          </div>

          {CALVARY_STREET_ROWS.map((row) => (
            <div key={row.evenHouse} className="contents">
              {/* Even house */}
              <div className="flex items-center justify-between gap-2 rounded-xl border border-stone-200 bg-stone-50/70 px-2.5 py-2">
                <div className="min-w-0">
                  <div className="text-sm font-extrabold text-rose-700">{row.evenHouse}.</div>
                  {row.evenLabel && (
                    <div className="truncate text-[11px] font-medium text-slate-500">
                      {row.evenLabel}
                    </div>
                  )}
                </div>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={2}
                  placeholder="st."
                  value={houses[row.evenHouse] ?? ''}
                  onChange={(e) =>
                    onChangeHouse(row.evenHouse, e.target.value.replace(/\D/g, '').slice(0, 2))
                  }
                  aria-label={`${row.evenHouse}-es ház stációja`}
                  className={`h-11 w-12 rounded-xl border-2 text-center text-base font-bold focus:outline-none ${getCellStyle(
                    row.evenHouse,
                  )}`}
                />
              </div>

              {/* Road divider */}
              <div className="flex flex-col items-center justify-center">
                <div className="h-full w-1 border-r-2 border-dashed border-stone-300" />
              </div>

              {/* Odd house */}
              <div className="flex items-center justify-between gap-2 rounded-xl border border-stone-200 bg-stone-50/70 px-2.5 py-2">
                <div className="min-w-0">
                  <div className="text-sm font-extrabold text-rose-700">{row.oddHouse}.</div>
                  {row.oddLabel && (
                    <div className="truncate text-[11px] font-medium text-slate-500">
                      {row.oddLabel}
                    </div>
                  )}
                </div>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={2}
                  placeholder="st."
                  value={houses[row.oddHouse] ?? ''}
                  onChange={(e) =>
                    onChangeHouse(row.oddHouse, e.target.value.replace(/\D/g, '').slice(0, 2))
                  }
                  aria-label={`${row.oddHouse}-es ház stációja`}
                  className={`h-11 w-12 rounded-xl border-2 text-center text-base font-bold focus:outline-none ${getCellStyle(
                    row.oddHouse,
                  )}`}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-2.5 flex items-center justify-center gap-1.5 rounded-xl bg-stone-100 py-1.5 text-xs font-bold text-slate-700">
          <ArrowDown className="h-3.5 w-3.5 text-[#1E3A5F]" />
          <span>Kőris utca sarok</span>
        </div>
      </div>

      {/* Missing two stations */}
      <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-4">
        <p className="text-sm font-bold text-slate-900 mb-3">
          Ha jól dolgoztál, két stáció kimaradt. Melyek ezek?
        </p>
        <div className="flex items-center gap-3">
          <input
            type="text"
            inputMode="numeric"
            maxLength={2}
            placeholder="1. szám"
            value={missing1}
            onChange={(e) => onChangeMissing1(e.target.value.replace(/\D/g, '').slice(0, 2))}
            aria-label="Első kimaradt stáció"
            className={`h-12 w-32 rounded-xl border-2 px-3 text-center text-lg font-bold focus:outline-none ${!checked
              ? 'border-stone-300 bg-white focus:border-[#1E3A5F]'
              : m1Ok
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
            onChange={(e) => onChangeMissing2(e.target.value.replace(/\D/g, '').slice(0, 2))}
            aria-label="Második kimaradt stáció"
            className={`h-12 w-32 rounded-xl border-2 px-3 text-center text-lg font-bold focus:outline-none ${!checked
              ? 'border-stone-300 bg-white focus:border-[#1E3A5F]'
              : m2Ok
                ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                : 'border-rose-400 bg-rose-50 text-rose-900'
              }`}
          />
        </div>
        <p className="mt-2 text-xs text-slate-600">
          A két szám egyesítése a kódja a doboznak, melyből nem más, mint a templom kulcsa kerül elő.
        </p>
      </div>
    </div>
  );
}
