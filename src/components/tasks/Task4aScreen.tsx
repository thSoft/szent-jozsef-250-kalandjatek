import type { ScreenRenderProps } from '../../types';

export function Task4aScreen(props: ScreenRenderProps) {
  const { state, setInput, renderCheckControls } = props;
  return <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm space-y-4">
          <h1 className="font-serif text-2xl font-bold text-rose-700">4. feladat a)</h1>
          <div className="rounded-2xl bg-[#FAF7F0] border border-stone-200 p-4 text-sm leading-relaxed text-slate-700 space-y-2">
            <p>
              A Kálvária-hegy, ahogy régen nevezték, nem véletlenül kapta a nevét. 1893-ban a
              Kálvária térre vezető utca házfalain voltak a stációk, egészen 1971-ig. A kápolnát
              1971-ben felrobbantották, a stációkat átmenetileg az Epreskertbe és a Rezső térre
              költöztették.
            </p>
            <p>
              A stációk 2022-ben lettek újra felavatva, de már nem a Kálvária, hanem a Golgota
              téren.
            </p>
          </div>

          <p className="text-base font-semibold leading-relaxed text-rose-700">
            A tér közepén áll egy szökőkút. Számold meg, hány emberből áll!
          </p>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
              Emberek száma a szökőkúton
            </label>
            <input
              type="text"
              inputMode="numeric"
              placeholder="szám"
              value={state.inputs.task4a ?? ''}
              onChange={(e) => setInput('task4a', e.target.value)}
              className="h-12 w-full rounded-xl border-2 border-stone-300 bg-stone-50 px-4 text-base font-bold text-slate-900 focus:border-[#1E3A5F] focus:bg-white focus:outline-none"
            />
          </div>

          {renderCheckControls()}
        </div>;
}
