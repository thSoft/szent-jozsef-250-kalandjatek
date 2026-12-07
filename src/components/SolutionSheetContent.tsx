import { CheckCircle2, ExternalLink, Lock, NotebookPen, XCircle } from 'lucide-react';
import { SECRET_URL } from '../data/gameData';
import type { SolutionSheetState } from '../types';

interface SolutionSheetContentProps {
  state: SolutionSheetState;
  onChange: (next: SolutionSheetState) => void;
  onCheck: () => void;
  showClosingNote?: boolean;
}

const COORDINATE_ROWS = [
  {
    label: 'É:',
    degKey: 'northDeg' as const,
    decKey: 'northDec' as const,
    degAria: 'Északi szélesség fok',
    decAria: 'Északi szélesség tizedesjegyek',
  },
  {
    label: 'K:',
    degKey: 'eastDeg' as const,
    decKey: 'eastDec' as const,
    degAria: 'Keleti hosszúság fok',
    decAria: 'Keleti hosszúság tizedesjegyek',
  },
];

const BOX_FIELDS = [
  {
    key: 'box3' as const,
    label: '3. feladat – Doboz (harangszó)',
    placeholder: 'kód',
    numeric: true,
  },
  {
    key: 'box4b' as const,
    label: '4/b. Doboz (stációk)',
    placeholder: 'két szám',
    numeric: false,
  },
  {
    key: 'box5' as const,
    label: '5. feladat – Doboz (mozaik)',
    placeholder: 'kód',
    numeric: true,
  },
  {
    key: 'box5b' as const,
    label: '5/b. Doboz (ezresek)',
    placeholder: 'összeg',
    numeric: true,
  },
];

export function SolutionSheetContent({
  state,
  onChange,
  onCheck,
  showClosingNote = false,
}: SolutionSheetContentProps) {
  const updateField = (field: keyof SolutionSheetState, value: string) => {
    onChange({
      ...state,
      [field]: value,
      checked: false,
      isValid: false,
    });
  };

  return (
    <div className="space-y-4">
      {/* Coordinates card */}
      <div className="rounded-3xl border border-amber-200 bg-white p-4 sm:p-5 shadow-sm space-y-4">
        <h3 className="text-sm font-bold uppercase tracking-wide text-amber-800">
          GPS Koordináták (É / K)
        </h3>

        <div className="space-y-3.5">
          {COORDINATE_ROWS.map((row) => (
            <div key={row.label} className="flex items-center gap-2">
              <span className="w-10 text-lg font-extrabold text-rose-700">{row.label}</span>
              <input
                type="text"
                inputMode="numeric"
                maxLength={2}
                placeholder="__"
                value={state[row.degKey]}
                onChange={(e) =>
                  updateField(row.degKey, e.target.value.replace(/\D/g, '').slice(0, 2))
                }
                className="h-12 w-16 rounded-xl border-2 border-stone-300 bg-stone-50 text-center text-xl font-bold tracking-widest text-slate-900 focus:border-[#1E3A5F] focus:bg-white focus:outline-none"
                aria-label={row.degAria}
              />
              <span className="text-2xl font-bold text-slate-500">,</span>
              <input
                type="text"
                inputMode="numeric"
                maxLength={4}
                placeholder="____"
                value={state[row.decKey]}
                onChange={(e) =>
                  updateField(row.decKey, e.target.value.replace(/\D/g, '').slice(0, 4))
                }
                className="h-12 w-32 rounded-xl border-2 border-stone-300 bg-stone-50 text-center text-xl font-bold tracking-[0.25em] text-slate-900 focus:border-[#1E3A5F] focus:bg-white focus:outline-none"
                aria-label={row.decAria}
              />
            </div>
          ))}
        </div>

        <div className="rounded-xl bg-stone-50 p-3 text-xs text-slate-600 space-y-1 border border-stone-200/70">
          <p className="font-semibold text-slate-700">Melyik feladat adja a számokat?</p>
          <p>
            • <strong>É:</strong> 1/a feladat (2 jegy) , 2/a feladat (2 jegy) + 2/b feladat (2 jegy)
          </p>
          <p>
            • <strong>K:</strong> 1/b feladat (2 jegy) , 5/b feladat (2 jegy) + Bölcsőde feladat (2
            jegy)
          </p>
        </div>

        <button
          type="button"
          onClick={onCheck}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[#1E3A5F] px-4 text-base font-bold text-white shadow-sm active:scale-[0.99] transition"
        >
          Megoldólap ellenőrzése
        </button>

        {state.checked && (
          <div
            className={`flex items-start gap-2.5 rounded-2xl p-3.5 text-sm font-medium ${state.isValid
              ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
              : 'bg-rose-50 text-rose-900 border border-rose-200'
              }`}
          >
            {state.isValid ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
            ) : (
              <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
            )}
            <div className="space-y-2 flex-1">
              <p>
                {state.isValid
                  ? 'Gratulálok! A titkos koordináták helyesek (N 47,4854 · E 19,0952)!'
                  : 'A koordináták még nem teljesek vagy nem egyeznek a megoldókulccsal.'}
              </p>
              {state.isValid && (
                <div className="flex flex-wrap gap-2 pt-1">
                  <a
                    href="https://maps.google.com/?q=47.4854,19.0952"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-bold text-white"
                  >
                    Térkép megnyitása <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={SECRET_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-white border border-emerald-300 px-3 py-1.5 text-xs font-bold text-emerald-900"
                  >
                    Golgota tér infó <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </div>
          </div>
        )}

        {showClosingNote && (
          <p className="text-xs leading-relaxed text-slate-600">
            Vedd elő a telefonodat, és írd be a térképbe a koordinátákat! Ha van kedved, látogass el
            a titkos helyszínre, és nézz körbe!
          </p>
        )}
      </div>

      {/* Box codes & scratchpad */}
      <div className="rounded-3xl border border-stone-200 bg-white p-4 sm:p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <Lock className="h-4 w-4 text-slate-600" />
          <h3 className="text-sm font-bold uppercase tracking-wide text-slate-700">
            Dobozkódok & Jegyzetek
          </h3>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          {BOX_FIELDS.map((field) => (
            <div key={field.key}>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                {field.label}
              </label>
              <input
                type="text"
                inputMode={field.numeric ? 'numeric' : undefined}
                placeholder={field.placeholder}
                value={state[field.key]}
                onChange={(e) => updateField(field.key, e.target.value)}
                className="h-11 w-full rounded-xl border border-stone-300 bg-stone-50 px-3 text-base font-semibold text-slate-900 focus:border-[#1E3A5F] focus:bg-white focus:outline-none"
              />
            </div>
          ))}
        </div>

        <div className="mt-3">
          <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 mb-1">
            <NotebookPen className="h-3.5 w-3.5" /> Szabad jegyzet
          </label>
          <textarea
            rows={2}
            placeholder="Ide írhatsz számításokat, évszámokat..."
            value={state.notes}
            onChange={(e) => updateField('notes', e.target.value)}
            className="w-full rounded-xl border border-stone-300 bg-stone-50 p-3 text-base text-slate-900 focus:border-[#1E3A5F] focus:bg-white focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
}
