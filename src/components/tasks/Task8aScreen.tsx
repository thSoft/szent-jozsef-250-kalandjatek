import type { ScreenRenderProps } from '../../types';

export function Task8aScreen(props: ScreenRenderProps) {
  const { state, setInput, renderCheckControls } = props;
  return <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm space-y-4">
          <h1 className="font-serif text-2xl font-bold text-rose-700">
            A plébánia előtt
          </h1>
          <p className="text-base leading-relaxed text-slate-800">
            Az időgép ismét a jó dátumot mutatja, és itt az ideje, hogy kezdetét vegye az ünnepi
            szentmise. A zsebedbe nyúlsz, az imakönyv és a templom kulcsa benne lapul. Ám egy valami
            még hiányzik! A Horváth Mihály tér déli felére mész, és megállsz a plébánia épülete
            előtt. Egy szoborcsoport olvad bele a környezetébe, és szinte megszólít téged. Odalépsz
            elé, és látod, hogy az alakok mintha egy pokrócba lennének burkolódzva. Az egyik alak
            szája megmozdul.
          </p>
          <p className="text-base leading-relaxed text-slate-800">
            Ahhoz, hogy a harmadik hiányzó tárgyat megkapd, még meg kell fejtened az utolsó
            rejtvényt!
          </p>
          <p className="text-base font-semibold leading-relaxed text-rose-700">
            Állj a plébánia és a tér jobb oldalán futó utca sarkára! Olvasd le, kinek a neve áll az
            emléktáblán!
          </p>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
              Név az emléktáblán
            </label>
            <input
              type="text"
              placeholder="Írd be a nevet..."
              value={state.inputs.task8a ?? ''}
              onChange={(e) => setInput('task8a', e.target.value)}
              className="h-12 w-full rounded-xl border-2 border-stone-300 bg-stone-50 px-4 text-base font-bold text-slate-900 focus:border-[#1E3A5F] focus:bg-white focus:outline-none"
            />
          </div>

          {renderCheckControls()}
        </div>;
}
