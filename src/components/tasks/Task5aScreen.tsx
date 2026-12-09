import type { ScreenRenderProps } from '../../types';
import { ZoomableImage, HelpBox, ChoiceList } from './TaskComponents';
import { TASK_5A_CHOICES } from '../../data/gameData';

export function Task5aScreen(props: ScreenRenderProps) {
  const { screen, state, onZoomImage, setChoice, renderCheckControls } = props;
  return <div className="space-y-4">
          <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm space-y-3">
            <h1 className="font-serif text-2xl font-bold text-rose-700">5. feladat</h1>
            <p className="text-sm leading-relaxed text-slate-600">
              Harangoznak. Már dél lenne? A harangszó irányába indulsz, és látod, hogy a hívek
              tömött sorokban mennek a misére. Úgy döntesz, körülnézel a templomban, hátha valamelyik
              pad alatt maradt az imakönyv, amire szükséged van. Körülnézel, ám az egyik pad alól
              megint csak egy számzáras ládika kandikál ki. Már meg se lepődsz, bár kezd kicsit
              eleged lenni a fejtörőkből.
            </p>
            <p className="text-base font-semibold leading-relaxed text-rose-700">
              A 31. számú háznak a falán látsz egy mozaikképet, ám a csínytevő utcagyerekek kicsit
              átfestették. Találd meg a különbségeket!
            </p>
          </div>

          <ZoomableImage
            src="./images/task-5a-mosaic.png"
            alt="Mozaikkép a 31-es ház faláról"
            onZoom={onZoomImage}
          />

          {screen.hint && <HelpBox text={screen.hint} />}

          <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-wide text-slate-600">
              Hány eltérést látsz?
            </h2>
            <ChoiceList
              options={TASK_5A_CHOICES}
              selected={state.choices.task5a ?? ''}
              onSelect={setChoice}
            />
            {renderCheckControls()}
          </div>
        </div>;
}
