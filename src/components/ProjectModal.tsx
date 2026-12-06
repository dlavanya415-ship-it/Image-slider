import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

export interface ProjectModalItem {
  id: string;
  imageUrl: string;
  alt: string;
  title: string;
  subtitle?: string;
  description?: string;
  badge?: string;
  price?: string;
  location?: string;
  typology?: string;
  area?: string;
  year?: string;
  notes?: string;
}

interface ProjectModalProps {
  slide: ProjectModalItem | null;
  onClose: () => void;
}

export function ProjectModal({ slide, onClose }: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!slide) return;
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [slide, onClose]);

  if (!slide) return null;

  const summaryText = slide.notes || slide.description || slide.subtitle;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-zinc-950/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl rounded-2xl bg-white text-zinc-900 border border-zinc-200 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close project brief"
          className="absolute top-3.5 right-3.5 z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-zinc-950/80 hover:bg-zinc-950 text-white border border-white/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        <div className="aspect-[16/9] w-full bg-zinc-900 overflow-hidden">
          <img
            src={slide.imageUrl}
            alt={slide.alt}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
        </div>

        <div className="p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
            {slide.badge && <span className="font-medium text-zinc-700">{slide.badge}</span>}
            {slide.badge && slide.location && <span aria-hidden="true">·</span>}
            {slide.location && <span>{slide.location}</span>}
            {slide.typology && (
              <>
                <span aria-hidden="true">·</span>
                <span>{slide.typology}</span>
              </>
            )}
            {slide.area && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{slide.area}</span>
              </>
            )}
            {slide.year && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{slide.year}</span>
              </>
            )}
          </div>

          <div className="flex items-baseline justify-between gap-4">
            <h3
              id="project-modal-title"
              className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950"
            >
              {slide.title}
            </h3>
            {slide.price && (
              <span className="font-mono text-lg font-semibold tabular-nums text-zinc-950 shrink-0">
                {slide.price}
              </span>
            )}
          </div>

          {summaryText && (
            <p className="text-sm sm:text-base text-zinc-700 leading-relaxed">{summaryText}</p>
          )}

          <div className="pt-2 flex items-center justify-end gap-3 border-t border-zinc-200/80">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] px-5 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              Close Brief
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
