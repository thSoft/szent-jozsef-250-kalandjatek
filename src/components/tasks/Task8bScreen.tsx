import { Shirt } from 'lucide-react';
import type { ScreenRenderProps } from '../../types';
import { ZoomableImage, HelpBox } from './TaskComponents';

export function Task8bScreen(props: ScreenRenderProps) {
  const { screen, state, onZoomImage, isSolved, setInput, renderCheckControls } = props;
  return <div className="space-y-4">
          <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm space-y-4">
            <h1 className="font-serif text-2xl font-bold text-rose-700">
              Az utolsó rejtvény
            </h1>
            <p className="text-base leading-relaxed text-slate-800">
              Mihelyt megfejtetted a pap nevét, annak a szelleme megjelenik előtted. Bölcsen rád
              néz, és felad egy rejtvényt. Ha jól válaszolsz, a szoborcsoport árvái odaadják neked
              a pokrócukat:
            </p>

            <div className="rounded-2xl bg-rose-50/70 border border-rose-200 p-4 space-y-1.5">
              <div className="text-xs font-bold uppercase tracking-wider text-rose-800">
                Íme a rejtvény:
              </div>
              <p className="font-serif text-xl font-bold text-rose-950">
                Se keze, se lába, mégis mindenkit összehív. Mi az?
              </p>
            </div>

            {screen.hint && <HelpBox text={screen.hint} />}

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                A rejtvény megfejtése
              </label>
              <input
                type="text"
                placeholder="Mi az?"
                value={state.inputs.task8b ?? ''}
                onChange={(e) => setInput('task8b', e.target.value)}
                className="h-12 w-full rounded-xl border-2 border-stone-300 bg-stone-50 px-4 text-base font-bold text-slate-900 focus:border-[#1E3A5F] focus:bg-white focus:outline-none"
              />
            </div>

            {renderCheckControls()}
          </div>

          {isSolved && (
            <div className="space-y-3 rounded-3xl border border-amber-200 bg-white p-4 shadow-sm">
              <div className="flex items-center gap-2 text-sm font-bold text-amber-900">
                <Shirt className="h-4 w-4 text-amber-600" />
                3. megszerzett tárgy: Az ünnepi miseruha!
              </div>
              <div className="mx-auto max-w-[260px]">
                <ZoomableImage
                  src="./images/task-8b-vestment.png"
                  alt="Az ünnepi miseruha"
                  onZoom={onZoomImage}
                />
              </div>
              <p className="text-sm leading-relaxed text-slate-700">
                A szoborcsoporton lévő pokrócnak vélt tárgy színessé válik,
                és az alak átnyújtja neked az ünnepi miseruhát.
              </p>
              <p className="text-sm font-semibold leading-relaxed text-[#1E3A5F]">
                Ezután a szobor elnémul, és megkondulnak a templomban a harangok! Kezet fogsz a
                plébánossal, aki egy oklevéllel és rengeteg csokival jutalmaz meg téged, hogy
                megmentetted a jubileumi misét!
              </p>
            </div>
          )}
        </div>;
}
