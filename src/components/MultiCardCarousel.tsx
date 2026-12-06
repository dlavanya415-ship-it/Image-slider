import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, ImageOff, Pause, Play } from 'lucide-react';
import type { MultiCardSlide } from '../data/editions';

export type MultiCarouselStepMode = 'item' | 'page';

export interface MultiCardCarouselProps {
  slides: MultiCardSlide[];
  stepMode?: MultiCarouselStepMode;
  loop?: boolean;
  autoPlay?: boolean;
  autoPlayIntervalMs?: number;
  gapPx?: number;
  showDots?: boolean;
  visibleCounts?: {
    mobile?: number;
    tablet?: number;
    desktop?: number;
    wide?: number;
  };
  onCardAction?: (slide: MultiCardSlide, event: React.MouseEvent<HTMLAnchorElement>) => void;
  ariaLabel?: string;
}

function getVisibleCountForWidth(
  width: number,
  counts: Required<NonNullable<MultiCardCarouselProps['visibleCounts']>>
): number {
  if (width >= 1280) return counts.wide;
  if (width >= 1024) return counts.desktop;
  if (width >= 640) return counts.tablet;
  return counts.mobile;
}

export function MultiCardCarousel({
  slides,
  stepMode = 'item',
  loop = true,
  autoPlay = true,
  autoPlayIntervalMs = 4800,
  gapPx = 20,
  showDots = true,
  visibleCounts,
  onCardAction,
  ariaLabel = 'Multi-card architectural editions carousel',
}: MultiCardCarouselProps) {
  const carouselId = useId();
  const resolvedCounts = useMemo(
    () => ({
      mobile: visibleCounts?.mobile ?? 1,
      tablet: visibleCounts?.tablet ?? 2,
      desktop: visibleCounts?.desktop ?? 3,
      wide: visibleCounts?.wide ?? 4,
    }),
    [visibleCounts]
  );

  const [visibleCount, setVisibleCount] = useState<number>(() => {
    if (typeof window === 'undefined') return resolvedCounts.wide;
    return getVisibleCountForWidth(window.innerWidth, resolvedCounts);
  });

  const [rawIndex, setRawIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocusedWithin, setIsFocusedWithin] = useState(false);
  const [isPausedByUser, setIsPausedByUser] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [shouldAnnounce, setShouldAnnounce] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  // Pointer / touch swipe + mouse drag state
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffsetPx, setDragOffsetPx] = useState(0);
  const pointerStartRef = useRef<{ x: number; y: number; pointerId: number } | null>(null);
  const swipeLockedAxisRef = useRef<'x' | 'y' | null>(null);
  const suppressNextClickRef = useRef(false);
  const viewportRef = useRef<HTMLDivElement | null>(null);

  const totalSlides = slides.length;
  const effectiveVisibleCount = Math.min(Math.max(1, visibleCount), Math.max(1, totalSlides));
  const maxIndex = Math.max(0, totalSlides - effectiveVisibleCount);
  const currentIndex = Math.min(rawIndex, maxIndex);

  // Sync responsive visible slide count cleanly on viewport resize
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const updateCount = () => {
      const nextCount = getVisibleCountForWidth(window.innerWidth, resolvedCounts);
      setVisibleCount(nextCount);
    };
    updateCount();

    window.addEventListener('resize', updateCount);
    return () => window.removeEventListener('resize', updateCount);
  }, [resolvedCounts]);

  // Respect user reduced-motion preference
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setPrefersReducedMotion(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Canonical stops for page stepping & pagination dots
  const pageStops = useMemo(() => {
    if (maxIndex === 0) return [0];
    const stops: number[] = [];
    for (let i = 0; i < maxIndex; i += effectiveVisibleCount) {
      stops.push(i);
    }
    if (stops[stops.length - 1] !== maxIndex) {
      stops.push(maxIndex);
    }
    return stops;
  }, [effectiveVisibleCount, maxIndex]);

  const itemStops = useMemo(() => {
    return Array.from({ length: maxIndex + 1 }, (_, i) => i);
  }, [maxIndex]);

  const activeStops = stepMode === 'page' ? pageStops : itemStops;

  const canGoPrev = loop ? maxIndex > 0 : currentIndex > 0;
  const canGoNext = loop ? maxIndex > 0 : currentIndex < maxIndex;

  const commitIndex = useCallback(
    (nextIdx: number, announce = true) => {
      setShouldAnnounce(announce);
      setRawIndex(Math.max(0, Math.min(nextIdx, maxIndex)));
    },
    [maxIndex]
  );

  const goToNext = useCallback(
    (announce = true) => {
      if (maxIndex === 0) return;

      if (stepMode === 'page') {
        const nextPage = pageStops.find((stop) => stop > currentIndex);
        if (nextPage !== undefined) {
          commitIndex(nextPage, announce);
        } else if (loop) {
          commitIndex(0, announce);
        }
        return;
      }

      if (currentIndex < maxIndex) {
        commitIndex(currentIndex + 1, announce);
      } else if (loop) {
        commitIndex(0, announce);
      }
    },
    [commitIndex, currentIndex, loop, maxIndex, pageStops, stepMode]
  );

  const goToPrev = useCallback(
    (announce = true) => {
      if (maxIndex === 0) return;

      if (stepMode === 'page') {
        const prevPages = pageStops.filter((stop) => stop < currentIndex);
        if (prevPages.length > 0) {
          commitIndex(prevPages[prevPages.length - 1], announce);
        } else if (loop) {
          commitIndex(pageStops[pageStops.length - 1], announce);
        }
        return;
      }

      if (currentIndex > 0) {
        commitIndex(currentIndex - 1, announce);
      } else if (loop) {
        commitIndex(maxIndex, announce);
      }
    },
    [commitIndex, currentIndex, loop, maxIndex, pageStops, stepMode]
  );

  const isAutoPlayRunning =
    autoPlay &&
    maxIndex > 0 &&
    !isHovered &&
    !isFocusedWithin &&
    !isPausedByUser &&
    !isDragging &&
    !prefersReducedMotion &&
    (loop || currentIndex < maxIndex);

  useEffect(() => {
    if (!isAutoPlayRunning) return;
    const timer = window.setInterval(() => {
      goToNext(false);
    }, autoPlayIntervalMs);
    return () => window.clearInterval(timer);
  }, [autoPlayIntervalMs, goToNext, isAutoPlayRunning]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (maxIndex === 0) return;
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
      commitIndex(maxIndex, true);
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
    if (maxIndex === 0) return;
    if (e.button !== 0 && e.pointerType === 'mouse') return;

    const target = e.target as HTMLElement;
    if (target.closest('button, a')) return;

    pointerStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      pointerId: e.pointerId,
    };
    swipeLockedAxisRef.current = null;
    suppressNextClickRef.current = false;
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
      if (Math.abs(dx) > 6 || Math.abs(dy) > 6) {
        swipeLockedAxisRef.current = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
      }
    }

    if (swipeLockedAxisRef.current === 'x') {
      suppressNextClickRef.current = true;
      // Add gentle rubber-band resistance when dragging past bounded ends
      const hittingStart = !loop && currentIndex === 0 && dx > 0;
      const hittingEnd = !loop && currentIndex === maxIndex && dx < 0;
      setDragOffsetPx(hittingStart || hittingEnd ? dx * 0.28 : dx);
    }
  };

  const finishPointerDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !pointerStartRef.current) return;
    const dx = e.clientX - pointerStartRef.current.x;
    const width = viewportRef.current?.clientWidth ?? 640;
    const cardWidth = (width - (effectiveVisibleCount - 1) * gapPx) / effectiveVisibleCount;
    const threshold = Math.min(72, Math.max(32, cardWidth * 0.18));

    if (swipeLockedAxisRef.current === 'x' && Math.abs(dx) >= threshold) {
      if (dx < 0 && canGoNext) {
        goToNext(true);
      } else if (dx > 0 && canGoPrev) {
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

  const handleViewportClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (suppressNextClickRef.current) {
      e.preventDefault();
      e.stopPropagation();
      suppressNextClickRef.current = false;
    }
  };

  // Closest active stop for highlighting the active pagination indicator
  const activeStopIndex = useMemo(() => {
    const exact = activeStops.indexOf(currentIndex);
    if (exact !== -1) return exact;
    let closestIdx = 0;
    let minDiff = Infinity;
    activeStops.forEach((stop, i) => {
      const diff = Math.abs(stop - currentIndex);
      if (diff < minDiff) {
        minDiff = diff;
        closestIdx = i;
      }
    });
    return closestIdx;
  }, [activeStops, currentIndex]);

  if (totalSlides === 0) {
    return (
      <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-10 text-center">
        <p className="text-sm text-zinc-600">
          No slides configured. Add items to the slides array to populate this carousel.
        </p>
      </div>
    );
  }

  const visibleStart = currentIndex + 1;
  const visibleEnd = Math.min(totalSlides, currentIndex + effectiveVisibleCount);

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
      className="relative rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-4 focus-visible:ring-offset-[#fafafa]"
    >
      {/* Screen-reader polite status announcement for manual navigation */}
      <div className="sr-only" aria-live={shouldAnnounce ? 'polite' : 'off'} aria-atomic="true">
        {`Showing items ${visibleStart} to ${visibleEnd} of ${totalSlides}`}
      </div>

      {/* Top Navigation & Status Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
        <div className="flex items-center gap-3 text-xs text-zinc-500">
          <span className="font-mono tabular-nums text-zinc-800 font-medium">
            {String(visibleStart).padStart(2, '0')}–{String(visibleEnd).padStart(2, '0')} /{' '}
            {String(totalSlides).padStart(2, '0')}
          </span>
          <span aria-hidden="true">·</span>
          <span>
            {effectiveVisibleCount === 1
              ? '1 card per view'
              : `${effectiveVisibleCount} cards per view`}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {autoPlay && maxIndex > 0 && (
            <button
              type="button"
              onClick={() => setIsPausedByUser((prev) => !prev)}
              aria-label={
                isPausedByUser ? 'Resume automatic rotation' : 'Pause automatic rotation'
              }
              aria-pressed={isPausedByUser}
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 rounded-lg border border-zinc-300 bg-white hover:border-zinc-950 hover:bg-zinc-50 text-xs font-medium text-zinc-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              {isPausedByUser || prefersReducedMotion ? (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                  <span>Play</span>
                </>
              ) : (
                <>
                  <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Pause</span>
                </>
              )}
            </button>
          )}

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => goToPrev(true)}
              disabled={!canGoPrev}
              aria-label={
                stepMode === 'page'
                  ? `Previous ${effectiveVisibleCount} slides`
                  : 'Previous slide'
              }
              className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-zinc-300 bg-white text-zinc-950 hover:border-zinc-950 hover:bg-zinc-50 transition-colors disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:border-zinc-300 disabled:hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => goToNext(true)}
              disabled={!canGoNext}
              aria-label={
                stepMode === 'page'
                  ? `Next ${effectiveVisibleCount} slides`
                  : 'Next slide'
              }
              className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-zinc-300 bg-white text-zinc-950 hover:border-zinc-950 hover:bg-zinc-50 transition-colors disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:border-zinc-300 disabled:hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Viewport */}
      <div
        ref={viewportRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishPointerDrag}
        onPointerCancel={finishPointerDrag}
        onClickCapture={handleViewportClickCapture}
        style={{ touchAction: 'pan-y' }}
        className={`overflow-hidden select-none ${
          maxIndex > 0 ? 'cursor-grab active:cursor-grabbing' : ''
        }`}
      >
        <div
          className="flex items-stretch will-change-transform"
          style={{
            gap: `${gapPx}px`,
            transform: `translate3d(calc(-${currentIndex} * ((100% + ${gapPx}px) / ${effectiveVisibleCount}) + ${dragOffsetPx}px), 0, 0)`,
            transition:
              isDragging || prefersReducedMotion
                ? 'none'
                : 'transform 560ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          {slides.map((slide, idx) => {
            const isVisible =
              idx >= currentIndex && idx < currentIndex + effectiveVisibleCount;
            const hasFailed = Boolean(failedImages[slide.id]);

            return (
              <article
                key={slide.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`Slide ${idx + 1} of ${totalSlides}: ${slide.title}`}
                aria-hidden={!isVisible}
                style={{
                  flex: `0 0 calc((100% - ${(effectiveVisibleCount - 1) * gapPx}px) / ${effectiveVisibleCount})`,
                }}
                className={`flex flex-col rounded-xl border border-zinc-200 bg-white overflow-hidden transition-[border-color,box-shadow] duration-200 ${
                  isVisible ? 'hover:border-zinc-400' : 'opacity-95'
                }`}
              >
                {/* Consistent 4:3 Image Framing with object-cover */}
                <div className="relative aspect-[4/3] w-full bg-zinc-100 overflow-hidden shrink-0">
                  {!hasFailed ? (
                    <img
                      src={slide.imageUrl}
                      alt={slide.alt}
                      referrerPolicy="no-referrer"
                      loading={idx < effectiveVisibleCount + 2 ? 'eager' : 'lazy'}
                      draggable={false}
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [slide.id]: true }))
                      }
                      className="w-full h-full object-cover object-center transition-transform duration-500 ease-out hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-zinc-100 p-6 text-center">
                      <ImageOff className="w-8 h-8 text-zinc-400 mb-2" aria-hidden="true" />
                      <p className="font-display text-sm font-medium text-zinc-700">
                        {slide.title}
                      </p>
                    </div>
                  )}
                </div>

                {/* Uniform Card Content Layout */}
                <div className="flex-1 flex flex-col p-5">
                  {(slide.badge || slide.location) && (
                    <div className="flex flex-wrap items-center gap-1.5 text-xs text-zinc-500 mb-2">
                      {slide.badge && (
                        <span className="font-medium text-zinc-700">{slide.badge}</span>
                      )}
                      {slide.badge && slide.location && <span aria-hidden="true">·</span>}
                      {slide.location && <span className="truncate">{slide.location}</span>}
                    </div>
                  )}

                  <h3 className="font-display text-lg font-semibold tracking-tight text-zinc-950 leading-snug">
                    {slide.title}
                  </h3>

                  {slide.description && (
                    <p className="mt-2 mb-4 text-sm text-zinc-600 leading-relaxed line-clamp-2">
                      {slide.description}
                    </p>
                  )}

                  {(slide.price || slide.link) && (
                    <div className="mt-auto pt-4 border-t border-zinc-100 flex items-center justify-between gap-3">
                      {slide.price ? (
                        <span className="font-mono text-sm font-medium tabular-nums text-zinc-950">
                          {slide.price}
                        </span>
                      ) : (
                        <span />
                      )}

                      {slide.link && (
                        <a
                          href={slide.link}
                          tabIndex={isVisible ? 0 : -1}
                          onClick={(e) => onCardAction?.(slide, e)}
                          className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold text-zinc-950 bg-zinc-100 hover:bg-zinc-950 hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                        >
                          <span>{slide.ctaLabel || 'Explore'}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Bottom Pagination Dots & Progress Indicator */}
      {showDots && maxIndex > 0 && (
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label={
              stepMode === 'page' ? 'Carousel pages' : 'Carousel starting slide position'
            }
            className="inline-flex items-center gap-1.5"
          >
            {activeStops.map((stopIndex, dotIdx) => {
              const isActive = dotIdx === activeStopIndex;
              const pageEnd = Math.min(totalSlides, stopIndex + effectiveVisibleCount);
              const label =
                stepMode === 'page'
                  ? `Go to page ${dotIdx + 1} (items ${stopIndex + 1} to ${pageEnd} of ${totalSlides})`
                  : `Start at slide ${stopIndex + 1} of ${totalSlides}`;

              return (
                <button
                  key={stopIndex}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={label}
                  onClick={() => commitIndex(stopIndex, true)}
                  className="group/dot inline-flex items-center justify-center min-w-[28px] min-h-[36px] px-1 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                >
                  <span
                    className={`block h-2 rounded-full transition-[width,background-color] duration-200 ${
                      isActive
                        ? 'w-7 bg-zinc-950'
                        : 'w-2 bg-zinc-300 group-hover/dot:bg-zinc-500'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <p className="text-xs text-zinc-500">
            Drag, swipe, or use Left/Right arrows · Pauses on hover or focus
          </p>
        </div>
      )}
    </section>
  );
}
