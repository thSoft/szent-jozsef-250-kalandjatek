import { X, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';
import { useState } from 'react';

interface ImageZoomModalProps {
  src: string | null;
  alt?: string;
  onClose: () => void;
}

export function ImageZoomModal({ src, alt, onClose }: ImageZoomModalProps) {
  const [scale, setScale] = useState(1);

  if (!src) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-slate-950/95 text-white"
      role="dialog"
      aria-modal="true"
      aria-label={alt ?? 'Kép nagyítása'}
    >
      <div className="safe-pt flex items-center justify-between gap-2 border-b border-white/10 px-4 py-3">
        <span className="truncate text-sm font-medium text-slate-200">{alt ?? 'Kép nagyítása'}</span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setScale((s) => Math.max(1, +(s - 0.5).toFixed(1)))}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white active:bg-white/20"
            aria-label="Kicsinyítés"
          >
            <ZoomOut className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => setScale(1)}
            className="flex h-10 px-2.5 items-center justify-center rounded-xl bg-white/10 text-xs font-semibold text-white active:bg-white/20"
            aria-label="Alapméret"
          >
            <RotateCcw className="mr-1 h-3.5 w-3.5" />
            {Math.round(scale * 100)}%
          </button>
          <button
            type="button"
            onClick={() => setScale((s) => Math.min(3.5, +(s + 0.5).toFixed(1)))}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white active:bg-white/20"
            aria-label="Nagyítás"
          >
            <ZoomIn className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={onClose}
            className="ml-1 flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500 text-slate-950 font-bold active:bg-amber-400"
            aria-label="Bezárás"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-3 flex items-center justify-center">
        <div
          className="origin-center transition-transform duration-150"
          style={{
            width: `${scale * 100}%`,
            maxWidth: scale === 1 ? '100%' : 'none',
          }}
        >
          <img
            src={src}
            alt={alt ?? ''}
            className="mx-auto h-auto w-full rounded-lg object-contain select-none"
          />
        </div>
      </div>
    </div>
  );
}
