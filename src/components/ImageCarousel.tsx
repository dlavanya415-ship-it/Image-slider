import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, ImageOff, Pause, Play } from 'lucide-react';
import type { CarouselSlide } from '../data/slides';

export type CarouselTransitionMode = 'slide' | 'crossfade';

export interface ImageCarouselProps {
  slides: CarouselSlide[];
  autoPlay?: boolean;
  autoPlayIntervalMs?: number;
  transitionMode?: CarouselTransitionMode;
  activeIndex?: number;
  onSlideChange?: (index: number) => void;
  onSlideLinkClick?: (slide: CarouselSlide, event: React.MouseEvent<HTMLAnchorElement>) => void;
  ariaLabel?: string;
}

export function ImageCarousel({
  slides,
  autoPlay = true,
  autoPlayIntervalMs = 5500,
  transitionMode = 'slide',
  activeIndex: controlledIndex,
  onSlideChange,
  onSlideLinkClick,
  ariaLabel = 'Featured projects image carousel',
}: ImageCarouselProps) {
  const carouselId = useId();
  const isControlled = controlledIndex !== undefined;
  const [internalIndex, setInternalIndex] = useState(0);
  const currentIndex = isControlled
    ? Math.max(0, Math.min(controlledIndex, Math.max(slides.length - 1, 0)))
    : internalIndex;

  const [isHovered, setIsHovered] = useState(false);
  const [isFocusedWithin, setIsFocusedWithin] = useState(false);
  const [isPausedByUser, setIsPausedByUser] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [shouldAnnounce, setShouldAnnounce] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  // Pointer/touch swipe state
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffsetPx, setDragOffsetPx] = useState(0);
  const pointerStartRef = useRef<{ x: number; y: number; pointerId: number } | null>(null);
  const swipeLockedAxisRef = useRef<'x' | 'y' | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);

  const slideCount = slides.length;

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener('change', updatePreference);
    return () => mediaQuery.removeEventListener('change', updatePreference);
  }, []);

  const commitIndex = useCallback(
    (nextIdx: number, announce = true) => {
      if (slideCount === 0) return;
      const wrapped = ((nextIdx % slideCount) + slideCount) % slideCount;
      setShouldAnnounce(announce);
      if (!isControlled) {
        setInternalIndex(wrapped);
      }
      onSlideChange?.(wrapped);
    },
    [isControlled, onSlideChange, slideCount]
  );

  const goToNext = useCallback(
    (announce = true) => {
      commitIndex(currentIndex + 1, announce);
    },
    [commitIndex, currentIndex]
  );

  const goToPrev = useCallback(
    (announce = true) => {
      commitIndex(currentIndex - 1, announce);
    },
    [commitIndex, currentIndex]
  );

  const isAutoPlayActive =
    autoPlay &&
    slideCount > 1 &&
    !isHovered &&
    !isFocusedWithin &&
    !isPausedByUser &&
    !isDragging &&
    !prefersReducedMotion;

  useEffect(() => {
    if (!isAutoPlayActive) return;
    const timer = window.setInterval(() => {
      goToNext(false);
    }, autoPlayIntervalMs);
    return () => window.clearInterval(timer);
  }, [autoPlayIntervalMs, goToNext, isAutoPlayActive]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (slideCount <= 1) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goToNext(true);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goToPrev(true);
    } else if (e.key === 'Home') {
      e.preventDefault();
      commitIndex(0, true);
    } else if (e.key === 'End') {
      e.preventDefault();
      commitIndex(slideCount - 1, true);
    }
  };

  const handleFocus = () => {
    setIsFocusedWithin(true);
  };

  const handleBlur = (e: React.FocusEvent<HTMLElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
      setIsFocusedWithin(false);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (slideCount <= 1) return;
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    const target = e.target as HTMLElement;
    if (target.closest('button, a')) return;

    pointerStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      pointerId: e.pointerId,
    };
    swipeLockedAxisRef.current = null;
    setIsDragging(true);
    setDragOffsetPx(0);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !pointerStartRef.current) return;
    if (e.pointerId !== pointerStartRef.current.pointerId) return;

    const dx = e.clientX - pointerStartRef.current.x;
    const dy = e.clientY - pointerStartRef.current.y;

    if (!swipeLockedAxisRef.current) {
      if (Math.abs(dx) > 8 || Math.abs(dy) > 8) {
        swipeLockedAxisRef.current = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
      }
    }

    if (swipeLockedAxisRef.current === 'x') {
      setDragOffsetPx(dx);
    }
  };

  const finishPointerDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !pointerStartRef.current) return;
    const dx = e.clientX - pointerStartRef.current.x;
    const width = viewportRef.current?.clientWidth ?? 600;
    const threshold = Math.min(80, Math.max(36, width * 0.1));

    if (swipeLockedAxisRef.current === 'x' && Math.abs(dx) >= threshold) {
      if (dx < 0) {
        goToNext(true);
      } else {
        goToPrev(true);
      }
    }

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    pointerStartRef.current = null;
    swipeLockedAxisRef.current = null;
    setIsDragging(false);
    setDragOffsetPx(0);
  };

  if (slideCount === 0) {
    return (
      <div className="rounded-2xl border border-zinc-200 bg-zinc-100 aspect-[4/3] sm:aspect-[16/9] flex items-center justify-center p-8 text-center">
        <p className="text-sm text-zinc-600">No slides configured. Add entries to the slides array to display content.</p>
      </div>
    );
  }

  const activeSlide = slides[currentIndex];
  const paddedIndex = String(currentIndex + 1).padStart(2, '0');
  const paddedTotal = String(slideCount).padStart(2, '0');

  return (
    <section
      id={carouselId}
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={handleFocus}
      onBlur={handleBlur}
      className="group relative w-full rounded-2xl bg-zinc-950 overflow-hidden shadow-sm border border-zinc-200/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-4 focus-visible:ring-offset-[#fafafa]"
    >
      {/* Screen-reader live announcement on manual slide transitions */}
      <div className="sr-only" aria-live={shouldAnnounce ? 'polite' : 'off'} aria-atomic="true">
        {`Slide ${currentIndex + 1} of ${slideCount}: ${activeSlide.title}. ${activeSlide.subtitle}`}
      </div>

      {/* Aspect-Ratio Locked Viewport */}
      <div
        ref={viewportRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishPointerDrag}
        onPointerCancel={finishPointerDrag}
        style={{ touchAction: 'pan-y' }}
        className={`relative w-full aspect-[4/3] sm:aspect-[16/9] max-h-[680px] overflow-hidden select-none ${
          slideCount > 1 ? 'cursor-grab active:cursor-grabbing' : ''
        }`}
      >
        {transitionMode === 'slide' ? (
          <div
            className="flex h-full w-full will-change-transform"
            style={{
              transform: `translate3d(calc(-${currentIndex * 100}% + ${dragOffsetPx}px), 0, 0)`,
              transition:
                isDragging || prefersReducedMotion
                  ? 'none'
                  : 'transform 620ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {slides.map((slide, index) => {
              const isActive = index === currentIndex;
              const isNear =
                Math.abs(index - currentIndex) <= 1 ||
                (currentIndex === 0 && index === slideCount - 1) ||
                (currentIndex === slideCount - 1 && index === 0);

              return (
                <SlideFrame
                  key={slide.id}
                  slide={slide}
                  isActive={isActive}
                  eagerLoad={isNear}
                  hasFailed={Boolean(failedImages[slide.id])}
                  onImageError={() =>
                    setFailedImages((prev) => ({ ...prev, [slide.id]: true }))
                  }
                  onSlideLinkClick={onSlideLinkClick}
                  prefersReducedMotion={prefersReducedMotion}
                />
              );
            })}
          </div>
        ) : (
          <div className="relative h-full w-full">
            {slides.map((slide, index) => {
              const isActive = index === currentIndex;
              return (
                <div
                  key={slide.id}
                  aria-hidden={!isActive}
                  style={{
                    transition: prefersReducedMotion
                      ? 'none'
                      : 'opacity 650ms cubic-bezier(0.16, 1, 0.3, 1), transform 800ms cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                  className={`absolute inset-0 h-full w-full ${
                    isActive
                      ? 'opacity-100 scale-100 z-10 pointer-events-auto'
                      : 'opacity-0 scale-[1.015] z-0 pointer-events-none'
                  }`}
                >
                  <SlideFrame
                    slide={slide}
                    isActive={isActive}
                    eagerLoad={isActive || Math.abs(index - currentIndex) <= 1}
                    hasFailed={Boolean(failedImages[slide.id])}
                    onImageError={() =>
                      setFailedImages((prev) => ({ ...prev, [slide.id]: true }))
                    }
                    onSlideLinkClick={onSlideLinkClick}
                    prefersReducedMotion={prefersReducedMotion}
                  />
                </div>
              );
            })}
          </div>
        )}

        {/* Left & Right Edge Arrow Buttons */}
        {slideCount > 1 && (
          <>
            <button
              type="button"
              onClick={() => goToPrev(true)}
              aria-label="Previous slide"
              className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-zinc-950/75 hover:bg-zinc-950 text-white border border-white/25 shadow-lg backdrop-blur-md transition-[background-color,transform] duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => goToNext(true)}
              aria-label="Next slide"
              className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-zinc-950/75 hover:bg-zinc-950 text-white border border-white/25 shadow-lg backdrop-blur-md transition-[background-color,transform] duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </>
        )}

        {/* Top-Right Compact Counter & Play/Pause Control */}
        <div className="absolute top-3.5 right-3.5 sm:top-5 sm:right-5 z-20 flex items-center gap-2">
          <span
            aria-hidden="true"
            className="inline-flex items-center h-9 px-3 rounded-full bg-zinc-950/70 text-white/95 border border-white/15 backdrop-blur-md font-mono text-xs tabular-nums tracking-tight"
          >
            {paddedIndex} / {paddedTotal}
          </span>

          {autoPlay && slideCount > 1 && (
            <button
              type="button"
              onClick={() => setIsPausedByUser((prev) => !prev)}
              aria-label={isPausedByUser ? 'Resume automatic slideshow' : 'Pause automatic slideshow'}
              aria-pressed={isPausedByUser}
              className="inline-flex items-center justify-center w-10 h-10 sm:w-9 sm:h-9 rounded-full bg-zinc-950/70 hover:bg-zinc-950 text-white border border-white/20 backdrop-blur-md transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
            >
              {isPausedByUser || prefersReducedMotion ? (
                <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
              ) : (
                <Pause className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </button>
          )}
        </div>

        {/* Bottom Clickable Dot Indicators */}
        {slideCount > 1 && (
          <div className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 z-20">
            <div
              role="tablist"
              aria-label="Slide pagination"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-zinc-950/70 border border-white/15 backdrop-blur-md"
            >
              {slides.map((slide, index) => {
                const isActive = index === currentIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Go to slide ${index + 1} of ${slideCount}: ${slide.title}`}
                    onClick={() => commitIndex(index, true)}
                    className="group/dot relative inline-flex items-center justify-center min-w-[28px] min-h-[36px] sm:min-h-[28px] px-1 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <span
                      className={`block h-2 rounded-full transition-[width,background-color] duration-200 ${
                        isActive
                          ? 'w-6 bg-white'
                          : 'w-2 bg-white/45 group-hover/dot:bg-white/80'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Subtle Auto-Play Progress Bar */}
        {autoPlay && slideCount > 1 && !prefersReducedMotion && (
          <div
            aria-hidden="true"
            className="absolute bottom-0 inset-x-0 h-[3px] bg-white/15 z-20 pointer-events-none"
          >
            <div
              key={`${currentIndex}-${isAutoPlayActive ? 'run' : 'pause'}`}
              className="h-full bg-white/90 origin-left"
              style={{
                animation: isAutoPlayActive
                  ? `carouselProgress ${autoPlayIntervalMs}ms linear forwards`
                  : 'none',
                transform: isAutoPlayActive ? undefined : 'scaleX(0)',
              }}
            />
          </div>
        )}
      </div>
    </section>
  );
}

interface SlideFrameProps {
  slide: CarouselSlide;
  isActive: boolean;
  eagerLoad: boolean;
  hasFailed: boolean;
  onImageError: () => void;
  onSlideLinkClick?: (slide: CarouselSlide, event: React.MouseEvent<HTMLAnchorElement>) => void;
  prefersReducedMotion: boolean;
}

function SlideFrame({
  slide,
  isActive,
  eagerLoad,
  hasFailed,
  onImageError,
  onSlideLinkClick,
  prefersReducedMotion,
}: SlideFrameProps) {
  return (
    <article
      role="group"
      aria-roledescription="slide"
      aria-hidden={!isActive}
      className="relative w-full h-full shrink-0 overflow-hidden bg-zinc-900"
    >
      {!hasFailed ? (
        <img
          src={slide.imageUrl}
          alt={slide.alt}
          referrerPolicy="no-referrer"
          loading={eagerLoad ? 'eager' : 'lazy'}
          draggable={false}
          onError={onImageError}
          className="w-full h-full object-cover object-center select-none"
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-950 p-8 text-center">
          <ImageOff className="w-10 h-10 text-zinc-500 mb-3" aria-hidden="true" />
          <p className="font-display text-lg font-medium text-zinc-200">{slide.title}</p>
          <p className="text-sm text-zinc-400 mt-1 max-w-md">{slide.alt}</p>
        </div>
      )}

      {/* Measured contrast scrim ensuring >= 4.5:1 text legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10 pointer-events-none"
      />

      {/* Slide Content Overlay */}
      <div
        style={{
          transition: prefersReducedMotion
            ? 'none'
            : 'opacity 420ms cubic-bezier(0.16, 1, 0.3, 1), transform 420ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className={`absolute inset-x-0 bottom-14 sm:bottom-16 px-14 sm:px-20 z-10 flex flex-col md:flex-row md:items-end justify-between gap-3 md:gap-8 ${
          isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
        }`}
      >
        <div className="max-w-2xl space-y-1.5 sm:space-y-2">
          {(slide.location || slide.year) && (
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-300 tracking-wide">
              {slide.location && <span>{slide.location}</span>}
              {slide.location && slide.year && <span aria-hidden="true">·</span>}
              {slide.year && <span className="font-mono tabular-nums">{slide.year}</span>}
            </div>
          )}

          <h2 className="font-display text-lg sm:text-3xl lg:text-4xl font-semibold tracking-tight text-white leading-tight">
            {slide.title}
          </h2>

          <p className="text-xs sm:text-base text-zinc-200 leading-relaxed max-w-xl line-clamp-2 sm:line-clamp-none">
            {slide.subtitle}
          </p>
        </div>

        {slide.link && (
          <div className="shrink-0">
            <a
              href={slide.link}
              tabIndex={isActive ? 0 : -1}
              onClick={(e) => onSlideLinkClick?.(slide, e)}
              className="inline-flex items-center gap-2 min-h-[40px] sm:min-h-[44px] px-4 sm:px-5 py-2 sm:py-2.5 rounded-lg bg-white text-zinc-950 hover:bg-zinc-100 text-xs sm:text-sm font-semibold shadow-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
            >
              <span>{slide.ctaLabel || 'Explore Project'}</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        )}
      </div>
    </article>
  );
}
