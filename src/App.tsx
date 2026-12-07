import {
  ChevronLeft,
  ChevronRight,
  Compass,
  ListChecks,
  Map as MapIcon,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { ImageZoomModal } from './components/ImageZoomModal';
import { MapModal } from './components/MapModal';
import { SolutionSheetDrawer } from './components/SolutionSheetDrawer';
import { ScreenJumpModal } from './components/ScreenJumpModal';
import { TaskScreen } from './components/TaskScreen';
import { SCREENS } from './data/gameData';
import type { GameState, ScreenId } from './types';
import {
  clearGameState,
  isScreenUnlocked,
  loadGameState,
  saveGameState,
  validateSolutionSheet,
  validateTask,
} from './utils/storage';

export function App() {
  const [state, setState] = useState<GameState>(() => loadGameState());
  const [megoldolapOpen, setMegoldolapOpen] = useState(false);
  const [mapOpen, setMapOpen] = useState(false);
  const [jumpOpen, setJumpOpen] = useState(false);
  const [zoomImg, setZoomImg] = useState<{ src: string; alt: string } | null>(null);

  useEffect(() => {
    saveGameState(state);
  }, [state]);

  const safeIndex = Math.max(0, Math.min(state.currentIndex, SCREENS.length - 1));
  const currentScreen = SCREENS[safeIndex];

  const solvedCount = SCREENS.filter(
    (s) => s.hasCheckableTask && state.results[s.id]?.isCorrect,
  ).length;
  const totalCheckable = SCREENS.filter((s) => s.hasCheckableTask).length;
  const progressPct = Math.round((safeIndex / (SCREENS.length - 1)) * 100);

  const canGoNext =
    safeIndex < SCREENS.length - 1 && isScreenUnlocked(safeIndex + 1, state.results);

  const goTo = (index: number) => {
    const clamped = Math.max(0, Math.min(index, SCREENS.length - 1));
    if (!isScreenUnlocked(clamped, state.results)) return;
    setState((prev) => ({ ...prev, currentIndex: clamped }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCheckTask = (screenId: ScreenId) => {
    setState((prev) => {
      const res = validateTask(screenId, prev);
      return {
        ...prev,
        results: { ...prev.results, [screenId]: res },
      };
    });
  };

  const handleCheckMegoldolap = () => {
    setState((prev) => ({
      ...prev,
      solutionSheet: validateSolutionSheet(prev.solutionSheet),
    }));
  };

  const handleReset = () => {
    setState(clearGameState());
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const nPreview = `${state.solutionSheet.northDeg || '__'},${state.solutionSheet.northDec || '____'}`;
  const ePreview = `${state.solutionSheet.eastDeg || '__'},${state.solutionSheet.eastDec || '____'}`;

  return (
    <div className="min-h-dvh flex flex-col bg-[#FAF7F0] text-slate-800">
      {/* Sticky Top Header */}
      <header className="safe-pt sticky top-0 z-30 border-b border-stone-200/90 bg-[#FAF7F0]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-lg items-center justify-between gap-2 px-3 py-2.5">
          <button
            type="button"
            onClick={() => setJumpOpen(true)}
            className="flex min-w-0 items-center gap-2 rounded-xl border border-stone-200 bg-white px-2.5 py-2 text-left shadow-2xs active:bg-stone-50"
            aria-label="Állomások listája"
          >
            <ListChecks className="h-4 w-4 shrink-0 text-[#1E3A5F]" />
            <div className="min-w-0">
              <div className="truncate text-xs font-extrabold text-slate-900">
                {currentScreen.headerLabel}
              </div>
              <div className="text-[10px] font-semibold text-slate-500">
                {solvedCount}/{totalCheckable} kész
              </div>
            </div>
          </button>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setMapOpen(true)}
              className="flex h-10 items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-2.5 text-xs font-bold text-[#1E3A5F] shadow-2xs active:bg-stone-50"
              aria-label="Térkép megnyitása"
            >
              <MapIcon className="h-4 w-4" />
              <span className="hidden min-[380px]:inline">Térkép</span>
            </button>

            <button
              type="button"
              onClick={() => setMegoldolapOpen(true)}
              className={`flex h-10 items-center gap-1.5 rounded-xl px-3 text-xs font-extrabold shadow-xs active:scale-[0.98] transition ${state.solutionSheet.isValid
                ? 'bg-emerald-700 text-white'
                : 'bg-amber-500 text-slate-950'
                }`}
              aria-label="Megoldólap megnyitása"
            >
              <Compass className="h-4 w-4 shrink-0" />
              <div className="text-left leading-tight">
                <div>Megoldólap</div>
                <div className="text-[9px] font-bold opacity-85">
                  {nPreview} · {ePreview}
                </div>
              </div>
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="h-1 w-full bg-stone-200">
          <div
            className="h-full bg-[#1E3A5F] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </header>

      {/* Main Single-Task Content */}
      <main className="mx-auto w-full max-w-lg flex-1 px-4 py-5 pb-24">
        <TaskScreen
          screen={currentScreen}
          state={state}
          onUpdateState={setState}
          onCheckTask={handleCheckTask}
          onOpenSolutionSheet={() => setMegoldolapOpen(true)}
          onCheckSolutionSheet={handleCheckMegoldolap}
          onZoomImage={(src, alt) => setZoomImg({ src, alt })}
          onNext={() => goTo(safeIndex + 1)}
        />
      </main>

      {/* Sticky Bottom Navigation */}
      <nav
        aria-label="Feladatok közötti lépés"
        className="safe-pb fixed bottom-0 left-0 right-0 z-30 border-t border-stone-200/90 bg-[#FAF7F0]/95 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-lg items-center justify-between gap-3 px-4 py-2.5">
          <button
            type="button"
            disabled={safeIndex === 0}
            onClick={() => goTo(safeIndex - 1)}
            className="flex h-11 flex-1 items-center justify-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3 text-sm font-bold text-slate-700 disabled:opacity-40 active:bg-stone-50"
          >
            <ChevronLeft className="h-4 w-4" /> Előző
          </button>

          <button
            type="button"
            onClick={() => setJumpOpen(true)}
            className="px-2 text-xs font-bold text-slate-500"
          >
            {safeIndex + 1} / {SCREENS.length}
          </button>


          <button
            type="button"
            disabled={!canGoNext}
            onClick={() => goTo(safeIndex + 1)}
            className="flex h-11 flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#1E3A5F] px-3 text-sm font-bold text-white disabled:opacity-40 disabled:cursor-not-allowed active:opacity-90"
          >
            {safeIndex < SCREENS.length - 1 ? <>Következő <ChevronRight className="h-4 w-4" /></> : <>Gratulálok!</>}
          </button>
        </div>
      </nav>

      {/* Modals & Drawers */}
      <SolutionSheetDrawer
        open={megoldolapOpen}
        state={state.solutionSheet}
        onChange={(next) => setState((prev) => ({ ...prev, solutionSheet: next }))}
        onCheck={handleCheckMegoldolap}
        onClose={() => setMegoldolapOpen(false)}
      />

      <MapModal
        open={mapOpen}
        onClose={() => setMapOpen(false)}
        onZoomImage={(src, alt) => setZoomImg({ src, alt })}
      />

      <ScreenJumpModal
        open={jumpOpen}
        currentIndex={safeIndex}
        results={state.results}
        onSelect={goTo}
        onReset={handleReset}
        onClose={() => setJumpOpen(false)}
      />

      <ImageZoomModal
        src={zoomImg?.src ?? null}
        alt={zoomImg?.alt}
        onClose={() => setZoomImg(null)}
      />
    </div>
  );
}

export default App;
