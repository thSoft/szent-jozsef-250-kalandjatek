import type { ScreenRenderProps } from '../../types';
import { ZoomableImage } from './TaskComponents';

export function Task2bScreen(props: ScreenRenderProps) {
  const { state, onZoomImage, setInput, renderCheckControls, renderSolutionSheetQuickButton } = props;
  return <div className="space-y-4">
          <div className="mx-auto max-w-[240px]">
            <ZoomableImage
              src="./images/task-2b-box.jpeg"
              alt="A professzor által átadott dobozka"
              onZoom={onZoomImage}
            />
          </div>

          <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm space-y-4">
            <h1 className="font-serif text-2xl font-bold text-rose-700">2. feladat b)</h1>
            <p className="text-base leading-relaxed text-slate-800">
              A szép impozáns épület ablakából egy professzor hajol ki, és ad át neked egy
              dobozkát, azzal az üzenettel, hogy el kell menned a bebörtönzött Mindszenty
              bíboroshoz! Ám, mielőtt tovább haladnátok, még egy feladványt meg kell oldanotok.
            </p>
            <p className="text-base font-semibold leading-relaxed text-rose-700">
              A diákok által állított emléktáblán található számból vond ki azt a számot, mely
              Karácsony Sándor utolsó tanári éve volt itt! Az így kapott számot írd fel a
              megoldólapodra!
            </p>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                A kivonás eredménye (Megoldólapra)
              </label>
              <input
                type="text"
                inputMode="numeric"
                placeholder="kétjegyű szám"
                value={state.inputs.task2b ?? ''}
                onChange={(e) => setInput('task2b', e.target.value)}
                className="h-12 w-full rounded-xl border-2 border-stone-300 bg-stone-50 px-4 text-base font-bold text-slate-900 focus:border-[#1E3A5F] focus:bg-white focus:outline-none"
              />
            </div>

            {renderCheckControls()}
            {renderSolutionSheetQuickButton()}
          </div>
        </div>;
}
