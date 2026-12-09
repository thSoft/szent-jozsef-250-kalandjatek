import type { ScreenRenderProps } from '../../types';
import { ZoomableImage } from './TaskComponents';

export function IntroScreen(props: ScreenRenderProps) {
  const { state, onUpdateState, onZoomImage, onNext } = props;
  return <div className="space-y-4">
          <ZoomableImage
            src="./images/intro-cover.png"
            alt="Szent helyek, rejtett történetek – Szabadtéri kalandjáték"
            onZoom={onZoomImage}
          />

          <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm space-y-3">
            <h1 className="font-serif text-2xl font-bold text-[#1E3A5F]">Üdv Kalandor!</h1>
            <p className="text-base leading-relaxed text-slate-700">
              Nagyon örülök, hogy éppen a Te kezedbe került a mágikus iránytű és a nagyító, mert a
              Józsefvárosi Szent József plébánia óriási bajban van! Sajnos a jubileumi ünnep
              veszélybe került, és a Te segítségedre van szükségünk.
            </p>
            <p className="text-base leading-relaxed text-slate-700">
              Ahhoz, hogy megmentsd a 250. évfordulót, szükség van az éles eszedre, és ennek a
              feladatlapnak a helyes megfejtésére, hogy megszerezd a három eltűnt tárgyat! Sok
              sikert kívánok, légy gyors, hiszen minden perc drága!
            </p>
          </div>

          {/* Team & Start Time */}
          <div className="rounded-3xl border border-stone-200 bg-white p-4 shadow-sm space-y-3">
            <h2 className="text-sm font-bold uppercase tracking-wide text-slate-600">
              Csapatadatok (opcionális)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Csapatnév / név
                </label>
                <input
                  type="text"
                  placeholder="pl. Felfedezők"
                  value={state.teamName}
                  onChange={(e) =>
                    onUpdateState((prev) => ({ ...prev, teamName: e.target.value }))
                  }
                  className="h-11 w-full rounded-xl border border-stone-300 bg-stone-50 px-3 text-base text-slate-900 focus:border-[#1E3A5F] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Indulás ideje
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="pl. 14:00"
                    value={state.startTime}
                    onChange={(e) =>
                      onUpdateState((prev) => ({ ...prev, startTime: e.target.value }))
                    }
                    className="h-11 flex-1 rounded-xl border border-stone-300 bg-stone-50 px-3 text-base text-slate-900 focus:border-[#1E3A5F] focus:bg-white focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const now = new Date();
                      const hh = String(now.getHours()).padStart(2, '0');
                      const mm = String(now.getMinutes()).padStart(2, '0');
                      onUpdateState((prev) => ({ ...prev, startTime: `${hh}:${mm}` }));
                    }}
                    className="h-11 rounded-xl bg-stone-100 px-3 text-xs font-bold text-slate-700 border border-stone-200 active:bg-stone-200"
                  >
                    Most
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-blue-200/80 bg-white p-4 shadow-sm space-y-3">
            <h2 className="text-base font-bold text-[#1E3A5F]">
              Íme, a térkép! Jól nézd meg, ugyanis ebben a sorrendben kell haladnod!
            </h2>
            <ZoomableImage
              src="./images/route-map-part-1.jpg"
              alt="Útvonaltérkép 1. rész"
              caption="A 3-as szám a Mindszenty József tér"
              onZoom={onZoomImage}
            />
            <ZoomableImage
              src="./images/route-map-part-2.jpg"
              alt="Útvonaltérkép 2. rész"
              onZoom={onZoomImage}
            />
          </div>

          <button
            type="button"
            onClick={onNext}
            className="flex h-12 w-full items-center justify-center rounded-2xl bg-amber-500 text-base font-extrabold text-slate-950 shadow-sm active:scale-[0.99]"
          >
            Kaland indítása → 0. feladat
          </button>
        </div>;
}
