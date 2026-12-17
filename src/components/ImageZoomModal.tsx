import {X} from 'lucide-react';

interface ImageZoomModalProps {
	src: string | null;
	alt?: string;
	onClose: () => void;
}

export function ImageZoomModal({src, alt, onClose}: ImageZoomModalProps) {
	if (!src) return null;

	return (
		<div
			className="fixed inset-0 z-50 flex flex-col bg-slate-950/95 text-white"
			role="dialog"
			aria-modal="true"
			aria-label={alt ?? 'Teljes méretű kép'}
		>
			<div className="safe-pt flex shrink-0 items-center justify-between gap-2 border-b border-white/10 px-4 py-3">
				{alt && <span className="truncate text-sm font-medium text-slate-200">{alt}</span>}
				<div className="flex items-center gap-1.5">
					<button
						type="button"
						onClick={onClose}
						className="ml-1 flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500 text-slate-950 font-bold active:bg-amber-400"
						aria-label="Bezárás"
					>
						<X className="h-5 w-5"/>
					</button>
				</div>
			</div>

			<div className="flex min-h-0 flex-1 items-start justify-center overflow-auto p-3">
				<div
					className="my-auto origin-center transition-transform duration-150"
					style={{
						width: `100%`,
						maxWidth: '100%',
					}}
				>
					<img
						src={src}
						alt={alt}
						className="mx-auto h-auto w-full rounded-lg object-contain select-none"
					/>
				</div>
			</div>
		</div>
	);
}
