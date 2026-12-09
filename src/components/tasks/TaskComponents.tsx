import { ChevronDown, ChevronUp, Lightbulb, ZoomIn } from 'lucide-react';
import { useState } from 'react';
import type { ChoiceOption } from '../../types';

export function ZoomableImage({
  src,
  alt,
  caption,
  onZoom,
}: {
  src: string;
  alt: string;
  caption?: string;
  onZoom: (src: string, alt: string) => void;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
      <button
        type="button"
        onClick={() => onZoom(src, alt)}
        className="relative block w-full text-left"
      >
        <img src={src} alt={alt} className="h-auto w-full object-contain" />
        <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-slate-900/75 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-xs">
          <ZoomIn className="h-3.5 w-3.5" /> Nagyítás
        </span>
      </button>
      {caption && (
        <div className="border-t border-stone-100 bg-stone-50/70 px-3.5 py-2 text-xs font-semibold text-emerald-700">
          {caption}
        </div>
      )}
    </div>
  );
}

export function HelpBox({ text }: { text: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-2xl border border-amber-200 bg-amber-50/70 overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-bold text-amber-900"
      >
        <span className="flex items-center gap-2">
          <Lightbulb className="h-4 w-4 text-amber-600" />
          Súgó {open ? 'elrejtése' : 'megjelenítése'}
        </span>
        {open ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
      </button>
      {open && (
        <div className="border-t border-amber-200/70 px-4 py-3 text-sm leading-relaxed text-amber-950">
          {text}
        </div>
      )}
    </div>
  );
}

export function ChoiceList({
  options,
  selected,
  onSelect,
}: {
  options: ChoiceOption[];
  selected: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="space-y-2.5">
      {options.map((opt) => {
        const isSelected = selected === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => onSelect(opt.id)}
            className={`flex w-full items-start gap-3 rounded-2xl border-2 px-4 py-3.5 text-left transition ${isSelected
              ? 'border-[#1E3A5F] bg-[#1E3A5F]/5 text-slate-900 shadow-xs'
              : 'border-stone-200 bg-white text-slate-700 active:bg-stone-50'
              }`}
          >
            <span
              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${isSelected ? 'border-[#1E3A5F] bg-[#1E3A5F]' : 'border-stone-300 bg-white'
                }`}
            >
              {isSelected && <span className="h-2 w-2 rounded-full bg-white" />}
            </span>
            <span className="text-base font-medium leading-snug">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
