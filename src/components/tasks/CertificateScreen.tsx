import {useEffect, useRef, useState} from 'react';
import type {ScreenRenderProps} from '../../types';

const CERTIFICATE_DATE = new Intl.DateTimeFormat('hu-HU', {
	year: 'numeric',
	month: 'long',
	day: 'numeric',
}).format(new Date());

export function CertificateScreen({state, onUpdateState}: ScreenRenderProps) {
	const canvasRef = useRef<HTMLCanvasElement>(null);
	const [canvasReady, setCanvasReady] = useState(false);
	const [downloadError, setDownloadError] = useState('');

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;

		setCanvasReady(false);
		const image = new Image();
		image.onload = () => {
			const context = canvas.getContext('2d');
			if (!context) {
				setDownloadError('Az oklevél előnézete nem tölthető be ezen az eszközön.');
				return;
			}

			canvas.width = image.naturalWidth;
			canvas.height = image.naturalHeight;
			context.drawImage(image, 0, 0);

			if (state.teamName.trim()) {
				const nameFontSize = Math.min(42, canvas.width * 0.06);
				context.fillStyle = '#172d48';
				context.textAlign = 'center';
				context.textBaseline = 'alphabetic';
				context.font = `italic 600 ${nameFontSize}px Georgia, "Times New Roman", serif`;
				context.fillText(state.teamName.trim(), canvas.width / 2, canvas.height * 0.417, canvas.width * 0.75);
			}

			context.fillStyle = '#172d48';
			context.textAlign = 'center';
			context.textBaseline = 'alphabetic';
			context.font = `italic ${Math.min(23, canvas.width * 0.02)}px Georgia, "Times New Roman", serif`;
			context.fillText(CERTIFICATE_DATE, canvas.width * 0.292, canvas.height * 0.747, canvas.width * 0.19);
			setDownloadError('');
			setCanvasReady(true);
		};
		image.onerror = () => {
			setDownloadError('Az oklevél képe nem tölthető be.');
		};
		image.src = './images/certificate.jpg';

		return () => {
			image.onload = null;
			image.onerror = null;
		};
	}, [state.teamName]);

	const downloadCertificate = () => {
		const canvas = canvasRef.current;
		if (!canvas) return;

		try {
			canvas.toBlob((blob) => {
				if (!blob) {
					setDownloadError('Az oklevél letöltése nem sikerült. Próbáld újra.');
					return;
				}
				const url = URL.createObjectURL(blob);
				const link = document.createElement('a');
				link.href = url;
				link.download = 'oklevel.jpg';
				link.click();
				window.setTimeout(() => URL.revokeObjectURL(url), 1000);
				setDownloadError('');
			}, 'image/jpeg', 0.95);
		} catch {
			setDownloadError('Az oklevél letöltése nem sikerült. Próbáld újra.');
		}
	};

	return (
		<div className="space-y-4">
			<div className="rounded-3xl border border-amber-200 bg-white p-5 text-center shadow-sm">
				<h1 className="font-serif text-2xl font-bold text-rose-700">
					Gratulálunk, sikeresen teljesítetted a küldetést!
				</h1>
				<p className="mt-2 text-sm leading-relaxed text-slate-700">
					Megfejtetted a rejtvényeket, megtaláltad a koordinátákat, és segítettél megmenteni
					a 250. évfordulót. Köszönjük a részvételedet!
				</p>
			</div>
			<div className="rounded-3xl border border-stone-200 bg-white p-4 shadow-sm">
				<label htmlFor="certificate-name"
					   className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">
					Név az oklevélre
				</label>
				<input
					id="certificate-name"
					type="text"
					maxLength={80}
					placeholder="Írd be a nevet vagy csapatnevet"
					value={state.teamName}
					onChange={(event) => onUpdateState((prev) => ({...prev, teamName: event.target.value}))}
					className="mb-4 h-11 w-full rounded-xl border border-stone-300 bg-stone-50 px-3 text-base text-slate-900 focus:border-[#1E3A5F] focus:bg-white focus:outline-none"
				/>
				<canvas
					ref={canvasRef}
					role="img"
					aria-label={`Oklevél ${state.teamName || 'név nélkül'} részére, dátum: ${CERTIFICATE_DATE}`}
					className="h-auto w-full rounded-2xl border border-stone-200 shadow-sm"
				/>
				<button
					type="button"
					onClick={downloadCertificate}
					disabled={!canvasReady}
					className="mt-4 flex h-12 w-full items-center justify-center rounded-xl bg-[#1E3A5F] px-4 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-50"
				>
					Oklevél letöltése
				</button>
				{downloadError && <p role="alert" className="mt-2 text-sm text-rose-700">{downloadError}</p>}
			</div>
		</div>
	);
}
