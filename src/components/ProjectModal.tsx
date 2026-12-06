import React, { useCallback, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export interface ProjectModalItem {
  id: string;
  category?: string;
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
  items: ProjectModalItem[];
  activeIndex: number | null;
  onSelectIndex: (index: number) => void;
  onClose: () => void;
}

export function ProjectModal({
  items,
  activeIndex,
  onSelectIndex,
  onClose,
}: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const currentSlide = isOpen ? items[activeIndex] : null;
  const totalItems = items.length;

  const goToPrev = useCallback(() => {
    if (!isOpen || totalItems <= 1 || activeIndex === null) return;
    onSelectIndex((activeIndex - 1 + totalItems) % totalItems);
  }, [activeIndex, isOpen, onSelectIndex, totalItems]);

  const goToNext = useCallback(() => {
    if (!isOpen || totalItems <= 1 || activeIndex === null) return;
    onSelectIndex((activeIndex + 1) % totalItems);
  }, [activeIndex, isOpen, onSelectIndex, totalItems]);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Focus close button when modal opens
    window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    return () => {
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus?.();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goToPrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goToNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goToNext, goToPrev, isOpen, onClose]);

  if (!isOpen || !currentSlide || activeIndex === null) return null;

  const descriptionText =
    currentSlide.notes || currentSlide.description || currentSlide.subtitle;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-zinc-950/85 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl rounded-2xl bg-white text-zinc-900 border border-zinc-200 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top-Right Close Button & Counter */}
        <div className="absolute top-3.5 right-3.5 z-20 flex items-center gap-2">
          {totalItems > 1 && (
            <span
              aria-hidden="true"
              className="inline-flex items-center h-11 px-3.5 rounded-full bg-zinc-950/75 text-white border border-white/20 backdrop-blur-md font-mono text-xs tabular-nums"
            >
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(totalItems).padStart(2, '0')}
            </span>
          )}

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close lightbox preview"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-zinc-950/80 hover:bg-zinc-950 text-white border border-white/25 shadow-lg backdrop-blur-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Full-Resolution Photo Container with Prev/Next Navigation */}
        <div className="relative w-full bg-zinc-950 flex items-center justify-center overflow-hidden">
          <img
            key={currentSlide.id}
            src={currentSlide.imageUrl}
            alt={currentSlide.alt}
            referrerPolicy="no-referrer"
            className="w-full max-h-[60vh] object-contain mx-auto select-none"
          />

          {totalItems > 1 && (
            <>
              <button
                type="button"
                onClick={goToPrev}
                aria-label="Previous image in lightbox"
                className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-zinc-950/80 hover:bg-zinc-950 text-white border border-white/25 shadow-lg backdrop-blur-md transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={goToNext}
                aria-label="Next image in lightbox"
                className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-zinc-950/80 hover:bg-zinc-950 text-white border border-white/25 shadow-lg backdrop-blur-md transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        {/* Details Footer */}
        <div className="p-5 sm:p-7 space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
            {currentSlide.category && (
              <span className="font-medium text-zinc-800">{currentSlide.category}</span>
            )}
            {currentSlide.category && currentSlide.location && (
              <span aria-hidden="true">·</span>
            )}
            {currentSlide.location && <span>{currentSlide.location}</span>}
            {currentSlide.typology && (
              <>
                <span aria-hidden="true">·</span>
                <span>{currentSlide.typology}</span>
              </>
            )}
            {currentSlide.area && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{currentSlide.area}</span>
              </>
            )}
            {currentSlide.year && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{currentSlide.year}</span>
              </>
            )}
          </div>

          <div className="flex items-baseline justify-between gap-4">
            <h3
              id="lightbox-modal-title"
              className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-zinc-950"
            >
              {currentSlide.title}
            </h3>
            {currentSlide.price && (
              <span className="font-mono text-base sm:text-lg font-semibold tabular-nums text-zinc-950 shrink-0">
                {currentSlide.price}
              </span>
            )}
          </div>

          {descriptionText && (
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
              {descriptionText}
            </p>
          )}

          <div className="pt-3 border-t border-zinc-200/80 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              {totalItems > 1 && (
                <>
                  <button
                    type="button"
                    onClick={goToPrev}
                    aria-label="Previous slide"
                    className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-lg border border-zinc-300 bg-white hover:border-zinc-950 text-xs font-medium text-zinc-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                    <span>Previous</span>
                  </button>
                  <button
                    type="button"
                    onClick={goToNext}
                    aria-label="Next slide"
                    className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-lg border border-zinc-300 bg-white hover:border-zinc-950 text-xs font-medium text-zinc-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="min-h-[40px] px-5 py-2 rounded-lg bg-zinc-950 hover:bg-zinc-800 text-white text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              Close Preview
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
