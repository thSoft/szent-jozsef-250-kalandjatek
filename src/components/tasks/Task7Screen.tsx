import type { ScreenRenderProps } from '../../types';
import { LETTER_VALUE_ROWS } from '../../data/gameData';

export function Task7Screen(props: ScreenRenderProps) {
  const { state, setInput, renderCheckControls, renderSolutionSheetQuickButton } = props;
  return <div className="space-y-4">
          <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm space-y-3">
            <h1 className="font-serif text-2xl font-bold text-rose-700">
              A bölcsőde építésze
            </h1>
            <p className="text-base leading-relaxed text-slate-800">
              Szép munka! Innen utad egyenesen a Nagytemplom utcába vezet, melyet nem véletlenül a
              Szent József templom miatt neveztek el így. Elmész egészen a 3-as házszámig, amelyből
              gyereksírás szűrődik ki. Nem is hinnéd, de a kis egyszintes ház az első bölcsőde volt
              a kerületben, és nem más, mint Brunszvik Júlia grófnő alapította. Ennek a keresztény
              hölgynek jutott ugyanis először eszébe, hogy a munkásnők gyerekeinek ellátását
              intézményesíteni kellene.
            </p>
            <p className="text-base font-semibold leading-relaxed text-rose-700">
              A feladatod, hogy leolvasd, ki építette az épületet, majd a betűkhöz rendelt számokat
              összeadd. Az így kapott számot írd a megoldólapodra!
            </p>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                Az építész neve
              </label>
              <input
                type="text"
                placeholder="Írd be az építész nevét..."
                value={state.inputs.task7 ?? ''}
                onChange={(e) => setInput('task7', e.target.value)}
                className="h-12 w-full rounded-xl border-2 border-stone-300 bg-stone-50 px-4 text-base font-bold text-slate-900 focus:border-[#1E3A5F] focus:bg-white focus:outline-none"
              />
            </div>

            {renderCheckControls()}
            {renderSolutionSheetQuickButton()}
          </div>

          {/* Letter Value Table */}
          <div className="rounded-3xl border border-stone-200 bg-white p-4 shadow-sm">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-2.5">
              Betű – Érték táblázat
            </h2>
            <div className="overflow-hidden rounded-xl border border-stone-200">
              <table className="w-full text-center text-sm">
                <thead className="bg-stone-100 text-xs font-bold text-slate-700">
                  <tr>
                    <th className="py-2">Betű</th>
                    <th className="py-2 border-r border-stone-200">Érték</th>
                    <th className="py-2">Betű</th>
                    <th className="py-2">Érték</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {LETTER_VALUE_ROWS.map(([l1, v1, l2, v2]) => (
                    <tr key={l1} className="odd:bg-white even:bg-stone-50/50">
                      <td className="py-1.5 font-bold text-slate-900">{l1}</td>
                      <td className="py-1.5 border-r border-stone-200 font-semibold text-[#1E3A5F]">
                        {v1}
                      </td>
                      <td className="py-1.5 font-bold text-slate-900">{l2}</td>
                      <td className="py-1.5 font-semibold text-[#1E3A5F]">{v2}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>;
}
