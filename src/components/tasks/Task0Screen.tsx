import type { ScreenRenderProps } from '../../types';

export function Task0Screen(props: ScreenRenderProps) {
  const { state, setInput, renderCheckControls } = props;
  return <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm space-y-4">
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
        </div>;
}
