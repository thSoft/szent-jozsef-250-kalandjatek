import { BookOpen, KeyRound, Shirt, Sparkles } from 'lucide-react';
import type { ScreenRenderProps } from '../../types';
import { SolutionSheetContent } from '../SolutionSheetContent';

export function SummaryScreen(props: ScreenRenderProps) {
  const { state, onUpdateState, onCheckSolutionSheet } = props;
  return <div className="space-y-4">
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
                results: {
                  ...prev.results,
                  summary: {checked: false, isCorrect: false},
                },
              }))
            }
            onCheck={onCheckSolutionSheet}
            showClosingNote
          />
        </div>;
}
