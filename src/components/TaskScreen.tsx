import { CheckCircle2, Compass, MapPin, XCircle } from 'lucide-react';
import type { GameState, ScreenDefinition, ScreenRenderProps } from '../types';

interface TaskScreenProps extends Omit<ScreenRenderProps, 'screen' | 'isSolved' | 'setInput' | 'setChoice' | 'renderCheckControls' | 'renderSolutionSheetQuickButton'> {
  screen: ScreenDefinition;
}

export function TaskScreen(props: TaskScreenProps) {
  const { screen, state, onUpdateState, onCheckTask, onOpenSolutionSheet } = props;
  const result = state.results[screen.id];
  const isSolved = Boolean(result?.isCorrect);
  const setInput = (key: string, value: string) => onUpdateState((prev: GameState) => ({
    ...prev,
    inputs: { ...prev.inputs, [key]: value },
    results: { ...prev.results, [screen.id]: { checked: false, isCorrect: false } },
  }));
  const setChoice = (value: string) => onUpdateState((prev: GameState) => ({
    ...prev,
    choices: { ...prev.choices, [screen.id]: value },
    results: { ...prev.results, [screen.id]: { checked: false, isCorrect: false } },
  }));
  const renderCheckControls = () => !screen.hasCheckableTask ? null : (
    <div className="space-y-3 pt-1">
      <button type="button" onClick={() => onCheckTask(screen)} className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[#1E3A5F] px-5 text-base font-bold text-white shadow-sm active:scale-[0.99] transition">Ellenőrzés</button>
      {result?.checked && <div className={"flex items-start gap-2.5 rounded-2xl border p-3.5 text-sm font-medium " + (result.isCorrect ? "border-emerald-200 bg-emerald-50 text-emerald-950" : "border-rose-200 bg-rose-50 text-rose-950")}>
        {result.isCorrect ? <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" /> : <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />}
        <p className="leading-relaxed">{result.message}</p>
      </div>}
    </div>
  );
  const renderMegoldolapQuickBtn = (label = "Megoldólap megnyitása") => <button type="button" onClick={onOpenSolutionSheet} className="flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-4 text-sm font-bold text-amber-900 active:bg-amber-100"><Compass className="h-4 w-4 text-amber-700" />{label}</button>;
  const renderProps: ScreenRenderProps = { ...props, isSolved, setInput, setChoice, renderCheckControls, renderSolutionSheetQuickButton: renderMegoldolapQuickBtn };
  const RenderScreen = screen.renderScreen;
  return <div className="space-y-4">
    <div className="flex items-center justify-between gap-2">
      <div className="inline-flex items-center gap-1.5 rounded-full bg-[#1E3A5F]/10 px-3 py-1 text-xs font-bold text-[#1E3A5F]"><MapPin className="h-3.5 w-3.5" /><span>{screen.locationLabel}</span></div>
      {isSolved && <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-800"><CheckCircle2 className="h-3.5 w-3.5" /> Kész</span>}
    </div>
    <RenderScreen {...renderProps} />
  </div>;
}
