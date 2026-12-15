import {CheckCircle2, ExternalLink, XCircle} from 'lucide-react';
import {SECRET_URL, SOLUTION_SHEET_SOLUTION} from '../data/gameData';
import type {SolutionSheetState} from '../types';

interface SolutionSheetContentProps {
	state: SolutionSheetState;
	onChange: (next: SolutionSheetState) => void;
	onCheck: () => void;
	showClosingNote?: boolean;
}

const COORDINATE_ROWS = [
	{
		label: 'É:',
		degKey: 'northDeg' as const,
		decKey: 'northDec' as const,
		degAria: 'Északi szélesség fok',
		decAria: 'Északi szélesség tizedesjegyek',
	},
	{
		label: 'K:',
		degKey: 'eastDeg' as const,
		decKey: 'eastDec' as const,
		degAria: 'Keleti hosszúság fok',
		decAria: 'Keleti hosszúság tizedesjegyek',
	},
];

export function SolutionSheetContent({
										 state,
										 onChange,
										 onCheck,
										 showClosingNote = false,
									 }: SolutionSheetContentProps) {
	const updateField = (field: keyof SolutionSheetState, value: string) => {
		onChange({
			...state,
			[field]: value,
			checked: false,
			isValid: false,
		});
	};

	return (
		<div className="space-y-4">
			{/* Coordinates card */}
			<div className="rounded-3xl border border-amber-200 bg-white p-4 sm:p-5 shadow-sm space-y-4">
				<h3 className="text-sm font-bold uppercase tracking-wide text-amber-800">
					GPS Koordináták (É / K)
				</h3>

				<div className="space-y-3.5">
					{COORDINATE_ROWS.map((row) => (
						<div key={row.label} className="flex items-center gap-2">
							<span className="w-10 text-lg font-extrabold text-rose-700">{row.label}</span>
							<input
								type="text"
								inputMode="numeric"
								maxLength={2}
								placeholder="__"
								value={state[row.degKey]}
								onChange={(e) =>
									updateField(row.degKey, e.target.value.replace(/\D/g, '').slice(0, 2))
								}
								className="h-12 w-16 rounded-xl border-2 border-stone-300 bg-stone-50 text-center text-xl font-bold tracking-widest text-slate-900 focus:border-[#1E3A5F] focus:bg-white focus:outline-none"
								aria-label={row.degAria}
							/>
							<span className="text-2xl font-bold text-slate-500">,</span>
							<input
								type="text"
								inputMode="numeric"
								maxLength={4}
								placeholder="____"
								value={state[row.decKey]}
								onChange={(e) =>
									updateField(row.decKey, e.target.value.replace(/\D/g, '').slice(0, 4))
								}
								className="h-12 w-32 rounded-xl border-2 border-stone-300 bg-stone-50 text-center text-xl font-bold tracking-[0.25em] text-slate-900 focus:border-[#1E3A5F] focus:bg-white focus:outline-none"
								aria-label={row.decAria}
							/>
						</div>
					))}
				</div>

				<div className="rounded-xl bg-stone-50 p-3 text-xs text-slate-600 space-y-1 border border-stone-200/70">
					<p className="font-semibold text-slate-700">Melyik feladat adja a számokat?</p>
					<p>
						• <strong>É:</strong> 1/a feladat (2 jegy) , 2/a feladat (2 jegy) + 2/b feladat (2 jegy)
					</p>
					<p>
						• <strong>K:</strong> 1/b feladat (2 jegy) , 5/b feladat (2 jegy) + 7. feladat (2 jegy)
					</p>
				</div>

				<button
					type="button"
					onClick={onCheck}
					className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[#1E3A5F] px-4 text-base font-bold text-white shadow-sm active:scale-[0.99] transition"
				>
					Megoldólap ellenőrzése
				</button>

				{state.checked && (
					<div
						className={`flex items-start gap-2.5 rounded-2xl p-3.5 text-sm font-medium ${state.isValid
							? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
							: 'bg-rose-50 text-rose-900 border border-rose-200'
						}`}
					>
						{state.isValid ? (
							<CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600"/>
						) : (
							<XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600"/>
						)}
						<div className="space-y-2 flex-1">
							<p>
								{state.isValid
									? `Gratulálok! A titkos koordináták helyesek (É ${SOLUTION_SHEET_SOLUTION.northDeg},${SOLUTION_SHEET_SOLUTION.northDec12}${SOLUTION_SHEET_SOLUTION.northDec34} · K ${SOLUTION_SHEET_SOLUTION.eastDeg},${SOLUTION_SHEET_SOLUTION.eastDec12}${SOLUTION_SHEET_SOLUTION.eastDec34})!`
									: 'A koordináták még nem teljesek vagy nem egyeznek a megoldókulccsal.'}
							</p>
							{state.isValid && (
								<div className="flex flex-wrap gap-2 pt-1">
									<a
										href={`https://maps.google.com/?q=${SOLUTION_SHEET_SOLUTION.northDeg}.${SOLUTION_SHEET_SOLUTION.northDec12}${SOLUTION_SHEET_SOLUTION.northDec34},${SOLUTION_SHEET_SOLUTION.eastDeg}.${SOLUTION_SHEET_SOLUTION.eastDec12}${SOLUTION_SHEET_SOLUTION.eastDec34}`}
										target="_blank"
										rel="noreferrer"
										className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-bold text-white"
									>
										Térkép megnyitása <ExternalLink className="h-3.5 w-3.5"/>
									</a>
									<a
										href={SECRET_URL}
										target="_blank"
										rel="noreferrer"
										className="inline-flex items-center gap-1.5 rounded-lg bg-white border border-emerald-300 px-3 py-1.5 text-xs font-bold text-emerald-900"
									>
										Golgota tér infó <ExternalLink className="h-3.5 w-3.5"/>
									</a>
								</div>
							)}
						</div>
					</div>
				)}

				{showClosingNote && (
					<p className="text-xs leading-relaxed text-slate-600">
						Vedd elő a telefonodat, és írd be a térképbe a koordinátákat! Ha van kedved, látogass el
						a titkos helyszínre, és nézz körbe!
					</p>
				)}
			</div>

		</div>
	);
}
