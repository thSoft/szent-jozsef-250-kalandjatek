import {ChevronLeft, ChevronRight} from "lucide-react";
import {SCREENS} from "../data/gameData.ts";

export default function BottomNavigation(props: {
	safeIndex: number,
	onPrevious: () => void,
	onOpenJump: () => void,
	canGoNext: boolean,
	onNext: () => void
}) {
	return <nav
		aria-label="Feladatok közötti lépés"
		className="safe-pb fixed bottom-0 left-0 right-0 z-30 border-t border-stone-200/90 bg-[#FAF7F0]/95 backdrop-blur-md"
	>
		<div className="mx-auto flex max-w-lg items-center justify-between gap-3 px-4 py-2.5">
			<button
				type="button"
				disabled={props.safeIndex === 0}
				onClick={props.onPrevious}
				className="flex h-11 flex-1 items-center justify-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3 text-sm font-bold text-slate-700 disabled:opacity-40 active:bg-stone-50"
			>
				<ChevronLeft className="h-4 w-4"/> Előző
			</button>

			<button
				type="button"
				onClick={props.onOpenJump}
				className="px-2 text-xs font-bold text-slate-500"
			>
				{props.safeIndex + 1} / {SCREENS.length}
			</button>


			<button
				type="button"
				disabled={!props.canGoNext}
				onClick={props.onNext}
				className="flex h-11 flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#1E3A5F] px-3 text-sm font-bold text-white disabled:opacity-40 disabled:cursor-not-allowed active:opacity-90"
			>
				{props.safeIndex < SCREENS.length - 1 ? <>Következő <ChevronRight
					className="h-4 w-4"/></> : <>Gratulálok!</>}
			</button>
		</div>
	</nav>
}
