import { BookOpen } from 'lucide-react';
import type { ScreenRenderProps } from '../../types';
import { ZoomableImage, HelpBox } from './TaskComponents';
import { PSALM_FIRSTNAME_COORDS, PSALM_SURNAME_COORDS } from '../../data/gameData';

export function Task6Screen(props: ScreenRenderProps) {
  const { screen, state, onZoomImage, setInput, renderCheckControls } = props;
  return <div className="space-y-4">
          <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm space-y-3">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
              <BookOpen className="h-3.5 w-3.5" /> 2. tárgy: Elveszett imakönyv
            </div>
            <h1 className="font-serif text-2xl font-bold text-rose-700">
              A 93. zsoltár
            </h1>
            <p className="text-base leading-relaxed text-slate-800">
              A doboz kinyílik, és éppen az elveszett imakönyv van benne. Az oldalakat megfújja a
              szél, és a 93. zsoltárhoz lapoz.
            </p>
            <p className="text-base font-semibold leading-relaxed text-rose-700">
              A következő feladatban a sorok és betűszámok alapján kell kitalálnod a következő hölgy
              nevét!
            </p>
          </div>

          <ZoomableImage
            src="./images/task-6-prayerbook.png"
            alt="A kinyitott imakönyv – Zsoltárok 93"
            onZoom={onZoomImage}
          />

          {screen.hint && <HelpBox text={screen.hint} />}

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-stone-200 bg-white p-3.5 shadow-sm">
              <h3 className="text-xs font-bold uppercase tracking-wide text-slate-600 mb-2">
                A vezetéknév betűi
              </h3>
              <ol className="space-y-1 text-sm font-medium text-slate-800">
                {PSALM_SURNAME_COORDS.map((item, i) => (
                  <li key={i} className="rounded-lg bg-stone-50 px-2.5 py-1">
                    {item}
                  </li>
                ))}
              </ol>
            </div>
            <div className="rounded-2xl border border-stone-200 bg-white p-3.5 shadow-sm">
              <h3 className="text-xs font-bold uppercase tracking-wide text-slate-600 mb-2">
                A keresztnév betűi
              </h3>
              <ol className="space-y-1 text-sm font-medium text-slate-800">
                {PSALM_FIRSTNAME_COORDS.map((item, i) => (
                  <li key={i} className="rounded-lg bg-stone-50 px-2.5 py-1">
                    {item}
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                A megfejtés (teljes név)
              </label>
              <input
                type="text"
                placeholder="Vezetéknév Keresztnév"
                value={state.inputs.task6 ?? ''}
                onChange={(e) => setInput('task6', e.target.value)}
                className="h-12 w-full rounded-xl border-2 border-stone-300 bg-stone-50 px-4 text-base font-bold text-slate-900 focus:border-[#1E3A5F] focus:bg-white focus:outline-none"
              />
            </div>
            {renderCheckControls()}
          </div>
        </div>;
}
