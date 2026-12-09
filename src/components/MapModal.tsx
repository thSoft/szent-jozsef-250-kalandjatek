import { MapPin, X, ZoomIn } from 'lucide-react';

interface MapModalProps {
  open: boolean;
  onClose: () => void;
  onZoomImage: (src: string, alt: string) => void;
}

export function MapModal({ open, onClose, onZoomImage }: MapModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-40 flex items-end sm:items-center justify-center bg-slate-950/60 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Útvonaltérkép"
    >
      <div
        className="safe-pb w-full max-w-lg max-h-[88dvh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-[#FAF7F0] shadow-2xl border border-stone-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-stone-200 bg-[#FAF7F0]/95 px-5 py-4 backdrop-blur-sm">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1E3A5F] text-white">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">Útvonaltérkép</h2>
              <p className="text-xs text-slate-600">Ebben a sorrendben haladj (1–9)</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-stone-200/80 text-slate-700 active:bg-stone-300"
            aria-label="Bezárás"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-4 p-5">
          <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
            <button
              type="button"
              onClick={() => onZoomImage('./images/route-map-part-1.jpg', 'Fő térkép (1–9. állomások)')}
              className="group relative block w-full text-left"
            >
              <img src="./images/route-map-part-1.jpg" alt="Útvonaltérkép 1. rész" className="w-full h-auto" />
              <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-slate-900/75 px-3 py-1.5 text-xs font-semibold text-white">
                <ZoomIn className="h-3.5 w-3.5" /> Nagyítás
              </span>
            </button>
            <div className="border-t border-stone-100 px-3.5 py-2 text-xs font-medium text-emerald-700">
              A 3-as szám a Mindszenty József tér
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
            <button
              type="button"
              onClick={() => onZoomImage('./images/route-map-part-2.jpg', 'Térkép 2. rész (4–6. állomások)')}
              className="group relative block w-full text-left"
            >
              <img src="./images/route-map-part-2.jpg" alt="Útvonaltérkép 2. rész" className="w-full h-auto" />
              <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-slate-900/75 px-3 py-1.5 text-xs font-semibold text-white">
                <ZoomIn className="h-3.5 w-3.5" /> Nagyítás
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
