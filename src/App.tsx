import {type KeyboardEventHandler, useEffect, useState} from 'react';
import {ImageZoomModal} from './components/ImageZoomModal';
import {MapModal} from './components/MapModal';
import {SolutionSheetDrawer} from './components/SolutionSheetDrawer';
import {ScreenJumpModal} from './components/ScreenJumpModal';
import {TaskScreen} from './components/TaskScreen';
import {isScreenUnlocked, SCREENS, validateSolutionSheet} from './data/gameData';
import type {GameState, ScreenDefinition} from './types';
import {clearGameState, loadGameState, saveGameState,} from './utils/storage';
import BottomNavigation from "./components/BottomNavigation.tsx";
import Header from "./components/Header.tsx";

export function App() {
	const [state, setState] = useState<GameState>(() => loadGameState());
	const [solutionSheetOpen, setSolutionSheetOpen] = useState(false);
	const [mapOpen, setMapOpen] = useState(false);
	const [jumpOpen, setJumpOpen] = useState(false);
	const [zoomImg, setZoomImg] = useState<{ src: string; alt: string } | null>(null);

	useEffect(() => {
		saveGameState(state);
	}, [state]);

	const safeIndex = Math.max(0, Math.min(state.currentIndex, SCREENS.length - 1));
	const currentScreen = SCREENS[safeIndex];

	const solvedCount = SCREENS.filter(
		(s) => s.hasCheckableTask && state.results[s.id]?.isCorrect,
	).length;
	const totalCheckable = SCREENS.filter((s) => s.hasCheckableTask).length;
	const progressPercent = Math.round((safeIndex / (SCREENS.length - 1)) * 100);

	const canGoNext =
		safeIndex < SCREENS.length - 1 && isScreenUnlocked(safeIndex + 1, state.results);

	const goTo = (index: number) => {
		const clamped = Math.max(0, Math.min(index, SCREENS.length - 1));
		if (!isScreenUnlocked(clamped, state.results)) return;
		setState((prev) => ({...prev, currentIndex: clamped}));
		window.scrollTo({top: 0, behavior: 'smooth'});
	};

	const handleCheckTask = (screen: ScreenDefinition) => {
		setState((prev) => {
			const res = screen.validateSolution(prev);
			return {
				...prev,
				results: {...prev.results, [screen.id]: res},
			};
		});
	};

	const handleCheckSolutionSheet = () => {
		setState((prev) => {
			const solutionSheet = validateSolutionSheet(prev.solutionSheet);
			const summaryIndex = SCREENS.findIndex((screen) => screen.id === 'summary');
			const summaryUnlocked = isScreenUnlocked(summaryIndex, prev.results);

			return {
				...prev,
				solutionSheet,
				results: {
					...prev.results,
					summary: solutionSheet.isValid && summaryUnlocked
						? {
							checked: true,
							isCorrect: true,
							message: 'Helyesek a koordináták! Megnyílt az okleveled.',
						}
						: {checked: false, isCorrect: false},
				},
			};
		});
	};

	const handleSolutionSheetChange = (next: GameState['solutionSheet']) => {
		setState((prev) => ({
			...prev,
			solutionSheet: next,
			results: {
				...prev.results,
				summary: {checked: false, isCorrect: false},
			},
		}));
	};

	const handleReset = () => {
		setState(clearGameState());
		window.scrollTo({top: 0, behavior: 'smooth'});
	};

	const nPreview = `${state.solutionSheet.northDeg || '__'},${state.solutionSheet.northDec || '____'}`;
	const ePreview = `${state.solutionSheet.eastDeg || '__'},${state.solutionSheet.eastDec || '____'}`;

	const onKeyDown: KeyboardEventHandler = (e) => {
		if (e.key === 'Escape') {
			setZoomImg(null);
			setJumpOpen(false);
			setMapOpen(false);
			setSolutionSheetOpen(false);
		}
	};
	return (
		<div className="min-h-dvh flex flex-col bg-[#FAF7F0] text-slate-800" onKeyDown={onKeyDown}>
			{/* Sticky Top Header */}
			<Header onOpenJump={() => setJumpOpen(true)} currentScreen={currentScreen} solvedCount={solvedCount}
					totalCheckable={totalCheckable} onOpenMap={() => setMapOpen(true)}
					onOpenSolutionSheet={() => setSolutionSheetOpen(true)} state={state} nPreview={nPreview}
					ePreview={ePreview}
					progressPercent={progressPercent}/>

			{/* Main Single-Task Content */}
			<main className="mx-auto w-full max-w-lg flex-1 px-4 py-5 pb-24">
				<TaskScreen
					screen={currentScreen}
					state={state}
					onUpdateState={setState}
					onCheckTask={handleCheckTask}
					onOpenSolutionSheet={() => setSolutionSheetOpen(true)}
					onCheckSolutionSheet={handleCheckSolutionSheet}
					onZoomImage={(src, alt) => setZoomImg({src, alt})}
					onNext={() => goTo(safeIndex + 1)}
				/>
			</main>

			{/* Sticky Bottom Navigation */}
			<BottomNavigation safeIndex={safeIndex} onPrevious={() => goTo(safeIndex - 1)}
							  onOpenJump={() => setJumpOpen(true)}
							  canGoNext={canGoNext} onNext={() => goTo(safeIndex + 1)}/>

			{/* Modals & Drawers */}
			<SolutionSheetDrawer
				open={solutionSheetOpen}
				state={state.solutionSheet}
				onChange={handleSolutionSheetChange}
				onCheck={handleCheckSolutionSheet}
				onClose={() => setSolutionSheetOpen(false)}
			/>

			<MapModal
				open={mapOpen}
				onClose={() => setMapOpen(false)}
				onZoomImage={(src, alt) => setZoomImg({src, alt})}
			/>

			<ScreenJumpModal
				open={jumpOpen}
				currentIndex={safeIndex}
				results={state.results}
				onSelect={goTo}
				onReset={handleReset}
				onClose={() => setJumpOpen(false)}
			/>

			<ImageZoomModal
				src={zoomImg?.src ?? null}
				alt={zoomImg?.alt}
				onClose={() => setZoomImg(null)}
			/>
		</div>
	);
}

export default App;
