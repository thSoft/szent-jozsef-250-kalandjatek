import type { ScreenRenderProps } from '../../types';
import { ZoomableImage, HelpBox, ChoiceList } from './TaskComponents';
import { TASK_2A_CHOICES as TASK_1A_CHOICES } from '../../data/gameData';

export function Task1aScreen(props: ScreenRenderProps) {
  const { screen, state, onZoomImage, isSolved, setChoice, renderCheckControls, renderSolutionSheetQuickButton } = props;
  return <div className="space-y-4">
          <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm space-y-3">
            <h1 className="font-serif text-2xl font-bold text-rose-700">1. feladat a)</h1>
            <p className="text-base leading-relaxed text-slate-800">
              1777-et jelez az időgép, és úgy hallod a helyi káplántól, Batthyány József
              hercegprímás elrendelte egy plébánia megépítését Alsó-külvárosban. A pap kap egy
              szakadt térképet, és igencsak gondolkodóba esik, hol is lenne jó felépíteni a helyi
              hitélet központját. Ám álmában meghallja Isten hangját, aki kijelöli a plébánia
              számára a legjobb helyet!
            </p>
            <p className="text-sm font-semibold italic text-slate-600">
              (a plébánia ott állt, ahol ma is áll!)
            </p>

            <div className="rounded-2xl bg-[#FAF7F0] border border-stone-200/80 p-4 font-serif text-base leading-relaxed text-slate-800 space-y-3">
              <p>
                Kálvária-hegy magaslik,
                <br />
                Szél jár rajta, harang kondul,
                <br />
                Régi idők emléke szól,
                <br />
                Múlt századok hangja fordul.
              </p>
              <p>
                Diákok jönnek, könyv a kézben,
                <br />
                Tudásvágy ég mindegyikben,
                <br />
                Föltekintenek a keresztre,
                <br />
                Remény költözik a szívükbe.
              </p>
              <p>
                Ezerhétszáz-hetvenhétben
                <br />
                Nagy kérdés állt a közepében:
                <br />
                Hová épüljön a plébánia,
                <br />
                Hol legyen a hitnek háza?
              </p>
            </div>
          </div>

          <ZoomableImage
            src="./images/task-1a-historical-map.jpg"
            alt="1777-es régi térkép (1., 2., 3. pontokkal)"
            onZoom={onZoomImage}
          />

          {screen.hint && <HelpBox text={screen.hint} />}

          <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-wide text-slate-600">
              Válaszd ki a helyes állítást!
            </h2>
            <ChoiceList
              options={TASK_1A_CHOICES}
              selected={state.choices.task1a ?? ''}
              onSelect={setChoice}
            />
            {renderCheckControls()}
            {isSolved && renderSolutionSheetQuickButton('Írd be a 47-et a Megoldólapra')}
          </div>
        </div>;
}
