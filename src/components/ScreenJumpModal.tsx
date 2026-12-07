import { CheckCircle2, Lock, RotateCcw, X } from 'lucide-react';
import { useState } from 'react';
import { SCREENS } from '../data/gameData';
import type { TaskValidationResult } from '../types';
import { isScreenUnlocked } from '../utils/storage';

interface ScreenJumpModalProps {
  open: boolean;
  currentIndex: number;
  results: Record<string, TaskValidationResult>;
  onSelect: (index: number) => void;
  onReset: () => void;
  onClose: () => void;
}

export function ScreenJumpModal({
  open,
  currentIndex,
  results,
  onSelect,
  onReset,
  onClose,
}: ScreenJumpModalProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-40 flex items-end sm:items-center justify-center bg-slate-950/60 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Állomások és feladatok"
    >
      <div
        className="safe-pb w-full max-w-lg max-h-[88dvh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-[#FAF7F0] shadow-2xl border border-stone-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-stone-200 bg-[#FAF7F0]/95 px-5 py-4 backdrop-blur-sm">
          <div>
            <h2 className="text-base font-bold text-slate-900">Állomások áttekintése</h2>
            <p className="text-xs text-slate-600">Ugorj a már feloldott feladatokhoz</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-stone-200/80 text-slate-700 active:bg-stone-300"
            aria-label="Bezárás"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-4 space-y-2">
          {SCREENS.map((screen, idx) => {
            const isCurrent = idx === currentIndex;
            const res = results[screen.id];
            const isSolved = res?.isCorrect;
            const unlocked = isScreenUnlocked(idx, results);

            return (
              <button
                key={screen.id}
                type="button"
                disabled={!unlocked}
                onClick={() => {
                  if (!unlocked) return;
                  onSelect(idx);
                  onClose();
                }}
                className={`flex w-full items-center gap-3 rounded-2xl border px-3.5 py-3 text-left transition ${
                  isCurrent
                    ? 'border-[#1E3A5F] bg-[#1E3A5F] text-white shadow-sm'
                    : unlocked
                      ? 'border-stone-200 bg-white text-slate-800 active:bg-stone-50'
                      : 'border-stone-200/70 bg-stone-100/70 text-slate-400 cursor-not-allowed opacity-65'
                }`}
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold ${
                    isCurrent
                      ? 'bg-amber-400 text-slate-950'
                      : isSolved
                        ? 'bg-emerald-100 text-emerald-800'
                        : unlocked
                          ? 'bg-stone-100 text-slate-700'
                          : 'bg-stone-200/70 text-slate-400'
                  }`}
                >
                  {screen.stepNumber}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-bold">{screen.shortTitle}</div>
                  <div
                    className={`truncate text-xs ${
                      isCurrent ? 'text-slate-200' : unlocked ? 'text-slate-500' : 'text-slate-400'
                    }`}
                  >
                    {screen.locationLabel}
                  </div>
                </div>
                {isSolved ? (
                  <CheckCircle2
                    className={`h-5 w-5 shrink-0 ${isCurrent ? 'text-emerald-300' : 'text-emerald-600'}`}
                  />
                ) : !unlocked ? (
                  <Lock className="h-4 w-4 shrink-0 text-slate-400" />
                ) : null}
              </button>
            );
          })}

          <div className="pt-4 border-t border-stone-200 mt-4">
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50 text-sm font-semibold text-rose-700 active:bg-rose-100"
              >
                <RotateCcw className="h-4 w-4" /> Játék újrakezdése (válaszok törlése)
              </button>
            ) : (
              <div className="rounded-2xl border border-rose-300 bg-rose-50 p-3.5 space-y-2.5">
                <p className="text-xs font-semibold text-rose-900">
                  Biztosan törlöd az összes eddigi választ és a Megoldólapot?
                </p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="flex-1 h-10 rounded-xl bg-white border border-stone-300 text-sm font-semibold text-slate-700"
                  >
                    Mégse
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onReset();
                      setConfirmReset(false);
                      onClose();
                    }}
                    className="flex-1 h-10 rounded-xl bg-rose-600 text-sm font-bold text-white"
                  >
                    Igen, törlés
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
