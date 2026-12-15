import type { ScreenRenderProps } from '../../types';
import { ZoomableImage, HelpBox, ChoiceList } from './TaskComponents';
import { TASK_2B_CHOICES as TASK_1B_CHOICES } from '../../data/gameData';

export function Task1bScreen(props: ScreenRenderProps) {
  const { screen, state, onZoomImage, isSolved, setChoice, renderCheckControls, renderSolutionSheetQuickButton } = props;
  return <div className="space-y-4">
          <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm space-y-3">
            <h1 className="font-serif text-2xl font-bold text-rose-700">1. feladat b)</h1>
            <p className="text-base leading-relaxed text-slate-800">
              A templomot 1838-ban árvíz sújtotta. A miniszterelnök felkér téged árvízvédelmi
              miniszternek, és a te feladatod, hogy megvédd a templomot a víztől! A következő
              térképre annyi gátat kell elhelyezned, amennyi a templom tetején lévő keresztek
              számának négyzete. <span className="font-semibold">(A kettős kereszt nem számít!)</span>
            </p>
          </div>

          <ZoomableImage
            src="./images/task-1b-flood-map.jpg"
            alt="Árvízvédelmi térkép"
            onZoom={onZoomImage}
          />

          {screen.hint && <HelpBox text={screen.hint} />}

          <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-wide text-slate-600">
              Hány gátat helyeztél el?
            </h2>
            <ChoiceList
              options={TASK_1B_CHOICES}
              selected={state.choices.task1b ?? ''}
              onSelect={setChoice}
            />
            {renderCheckControls()}
            {isSolved && renderSolutionSheetQuickButton('Írj be a Megoldólapra a K után 19-et!')}
          </div>

          {isSolved && (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm leading-relaxed text-emerald-950">
              Gratulálok, a feladatot teljesítetted! Ezért a templom megmenekül, és a távolból
              felhangzik a vidám diákok éneke. Rögtön tudod, hogy be kell csatlakoznod a menetbe, és
              követed őket egészen az egyetem épületéig.
            </div>
          )}
        </div>;
}
