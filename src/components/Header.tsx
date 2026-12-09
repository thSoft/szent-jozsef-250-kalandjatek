import {Compass, ListChecks, MapIcon} from "lucide-react";
import type {GameState, ScreenDefinition} from "../types.ts";

export default function Header(props: {
	onOpenJump: () => void,
	currentScreen: ScreenDefinition,
	solvedCount: number,
	totalCheckable: number,
	onOpenMap: () => void,
	onOpenSolutionSheet: () => void,
	state: GameState,
	nPreview: string,
	ePreview: string,
	progressPercent: number
}) {
	return <header className="safe-pt sticky top-0 z-30 border-b border-stone-200/90 bg-[#FAF7F0]/95 backdrop-blur-md">
		<div className="mx-auto flex max-w-lg items-center justify-between gap-2 px-3 py-2.5">
			<button
				type="button"
				onClick={props.onOpenJump}
				className="flex min-w-0 items-center gap-2 rounded-xl border border-stone-200 bg-white px-2.5 py-2 text-left shadow-2xs active:bg-stone-50"
				aria-label="Állomások listája"
			>
				<ListChecks className="h-4 w-4 shrink-0 text-[#1E3A5F]"/>
				<div className="min-w-0">
					<div className="truncate text-xs font-extrabold text-slate-900">
						{props.currentScreen.headerLabel}
					</div>
					<div className="text-[10px] font-semibold text-slate-500">
						{props.solvedCount}/{props.totalCheckable} kész
					</div>
				</div>
			</button>

			<div className="flex items-center gap-1.5">
				<button
					type="button"
					onClick={props.onOpenMap}
					className="flex h-10 items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-2.5 text-xs font-bold text-[#1E3A5F] shadow-2xs active:bg-stone-50"
					aria-label="Térkép megnyitása"
				>
					<MapIcon className="h-4 w-4"/>
					<span className="hidden min-[380px]:inline">Térkép</span>
				</button>

				<button
					type="button"
					onClick={props.onOpenSolutionSheet}
					className={`flex h-10 items-center gap-1.5 rounded-xl px-3 text-xs font-extrabold shadow-xs active:scale-[0.98] transition ${props.state.solutionSheet.isValid
						? 'bg-emerald-700 text-white'
						: 'bg-amber-500 text-slate-950'
					}`}
					aria-label="Megoldólap megnyitása"
				>
					<Compass className="h-4 w-4 shrink-0"/>
					<div className="text-left leading-tight">
						<div>Megoldólap</div>
						<div className="text-[9px] font-bold opacity-85">
							{props.nPreview} · {props.ePreview}
						</div>
					</div>
				</button>
			</div>
		</div>

		{/* Progress Bar */}
		<div className="h-1 w-full bg-stone-200">
			<div
				className="h-full bg-[#1E3A5F] transition-all duration-300"
				style={{width: `${props.progressPercent}%`}}
			/>
		</div>
	</header>
}
