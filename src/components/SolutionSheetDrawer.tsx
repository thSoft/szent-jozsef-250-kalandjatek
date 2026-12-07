import { Compass, X } from 'lucide-react';
import type { SolutionSheetState } from '../types';
import { SolutionSheetContent } from './SolutionSheetContent';

interface SolutionSheetDrawerProps {
  open: boolean;
  state: SolutionSheetState;
  onChange: (next: SolutionSheetState) => void;
  onCheck: () => void;
  onClose: () => void;
}

export function SolutionSheetDrawer({
  open,
  state,
  onChange,
  onCheck,
  onClose,
}: SolutionSheetDrawerProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-40 flex items-end sm:items-center justify-center bg-slate-950/60 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Megoldólap"
    >
      <div
        className="safe-pb w-full max-w-lg max-h-[90dvh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-[#FAF7F0] shadow-2xl border border-stone-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-stone-200 bg-[#FAF7F0]/95 px-5 py-4 backdrop-blur-sm">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-600 text-white shadow-sm">
              <Compass className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">Megoldólap</h2>
              <p className="text-xs text-slate-600">Titkos koordináták és dobozkódok</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-stone-200/80 text-slate-700 active:bg-stone-300"
            aria-label="Megoldólap bezárása"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-5">
          <SolutionSheetContent state={state} onChange={onChange} onCheck={onCheck} />
        </div>
      </div>
    </div>
  );
}
