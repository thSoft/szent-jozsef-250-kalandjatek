import type { ScreenRenderProps } from '../../types';
import { ZoomableImage, HelpBox } from './TaskComponents';

export function Task3Screen(props: ScreenRenderProps) {
  const { screen, state, onZoomImage, isSolved, setInput, renderCheckControls } = props;
  return <div className="space-y-4">
          <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm space-y-4">
            <h1 className="font-serif text-2xl font-bold text-rose-700">
              3. feladat – A doboz kódja
            </h1>
            <p className="text-base leading-relaxed text-slate-800">
              Tovább haladtok, és egy komor, szürke épület elé érkeztek. Kicsit megszeppentek, ám az
              egyik pinceablakból egy halk szó szűrődik ki. Odamerészkedtek az ablakhoz, és
              Mindszenty bíboros néz rátok. Megkínáljátok vízzel. A bíboros egy rejtvényben
              elmondja az őrségváltás idejét, mikor megpróbál majd megszökni. Azt is elmondja, ez
              a szám nyitja a dobozt!
            </p>

            <div className="rounded-2xl bg-rose-50/60 border border-rose-200/80 p-4 space-y-2 text-base leading-relaxed text-rose-950">
              <p>
                A bíboros elmondása szerint a Szent József templom harangja negyedkor 1-et üt,
                félkor 2-őt, háromnegyedkor 3-at, egészkor meg annyit, ahány óra van.
              </p>
              <p>
                <strong>A történet a következő:</strong> Egy rab ül a börtönben, és csak a
                harangszóból tudja, hány óra van. Úgy gondolja, nemrég az éjféli harangszót
                hallotta, ám kiderült, tévedett. Egyszer csak megszólal a harang, és üt kettőt, majd
                rövid időn belül hármat. Kisvártatva elüti az egészet, vagyis egyet üt.{' '}
                <strong>Hány óra van?</strong>
              </p>
            </div>

            {screen.hint && <HelpBox text={screen.hint} />}

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                Ide írd le a megfejtésedben szereplő számot:
              </label>
              <input
                type="text"
                inputMode="numeric"
                placeholder="Szám..."
                value={state.inputs.task3 ?? ''}
                onChange={(e) => setInput('task3', e.target.value)}
                className="h-12 w-full rounded-xl border-2 border-stone-300 bg-stone-50 px-4 text-base font-bold text-slate-900 focus:border-[#1E3A5F] focus:bg-white focus:outline-none"
              />
            </div>

            {renderCheckControls()}
          </div>

          {isSolved && (
            <div className="space-y-3 rounded-3xl border border-amber-200 bg-white p-4 shadow-sm">
              <ZoomableImage
                src="./images/task-3-opened-box.png"
                alt="Kinyitott doboz zsoltárrészlettel"
                onZoom={onZoomImage}
              />
            </div>
          )}
        </div>;
}
