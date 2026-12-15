import type { ScreenRenderProps } from '../../types';

export function Task2aScreen(props: ScreenRenderProps) {
  const { state, setInput, renderCheckControls, renderSolutionSheetQuickButton } = props;
  return <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm space-y-4">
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
          {renderSolutionSheetQuickButton()}
        </div>;
}
