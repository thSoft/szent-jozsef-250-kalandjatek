import type {ScreenRenderProps} from '../../types';

export function Task5bScreen(props: ScreenRenderProps) {
	const {state, setInput, renderCheckControls, renderSolutionSheetQuickButton} = props;
	return <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm space-y-4">
		<h1 className="font-serif text-2xl font-bold text-rose-700">5. feladat b)</h1>
		<p className="text-base font-semibold leading-relaxed text-rose-700">
			Ha benézel a kerítésen, a templom falán látsz egy keresztet két évszámmal. A százas
			helyiértéken lévő számokat írd a megoldólapra! (Felülről lefelé haladj!) A dobozra
			pedig írd az ezres helyiértéken lévő számok összegét!
		</p>

		<div>
			<label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
				Százas helyiértékek felülről lefelé (Megoldólapra)
			</label>
			<input
				type="text"
				inputMode="numeric"
				maxLength={2}
				placeholder="két számjegy"
				value={state.inputs.task5b_hundreds ?? ''}
				onChange={(e) => setInput('task5b_hundreds', e.target.value.replace(/\D/g, '').slice(0, 2))}
				className="h-12 w-full rounded-xl border-2 border-stone-300 bg-stone-50 px-4 text-base font-bold text-slate-900 focus:border-[#1E3A5F] focus:bg-white focus:outline-none"
			/>
		</div>
		<div>
			<label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
				Ezres helyiértékek összege (Doboz)
			</label>
			<input
				type="text"
				inputMode="numeric"
				maxLength={1}
				placeholder="összeg"
				value={state.inputs.task5b_thousands ?? ''}
				onChange={(e) => setInput('task5b_thousands', e.target.value.replace(/\D/g, '').slice(0, 1))}
				className="h-12 w-full rounded-xl border-2 border-stone-300 bg-stone-50 px-4 text-base font-bold text-slate-900 focus:border-[#1E3A5F] focus:bg-white focus:outline-none"
			/>
		</div>

		{renderCheckControls()}
		{renderSolutionSheetQuickButton()}
	</div>;
}
