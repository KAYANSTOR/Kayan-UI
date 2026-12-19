import React, { useCallback, useEffect, useRef, useState } from 'react';
import type { EmblaCarouselType } from 'embla-carousel';

/* ==========================================================================
   Shared Embla Carousel Hooks & Controls (MIT — davidjerleke/embla-carousel)
   ========================================================================== */

export function numberWithinRange(number: number, min: number, max: number): number {
  return Math.min(Math.max(number, min), max);
}

/* 1. Prev / Next Buttons Hook */
export function usePrevNextButtons(
  emblaApi: EmblaCarouselType | undefined,
  onButtonClick?: (emblaApi: EmblaCarouselType) => void,
) {
  const [prevBtnDisabled, setPrevBtnDisabled] = useState(true);
  const [nextBtnDisabled, setNextBtnDisabled] = useState(true);

  const onPrevButtonClick = useCallback(() => {
    if (!emblaApi) return;
    emblaApi.scrollPrev();
    if (onButtonClick) onButtonClick(emblaApi);
  }, [emblaApi, onButtonClick]);

  const onNextButtonClick = useCallback(() => {
    if (!emblaApi) return;
    emblaApi.scrollNext();
    if (onButtonClick) onButtonClick(emblaApi);
  }, [emblaApi, onButtonClick]);

  const onSelect = useCallback((api: EmblaCarouselType) => {
    setPrevBtnDisabled(!api.canScrollPrev());
    setNextBtnDisabled(!api.canScrollNext());
  }, []);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect(emblaApi);
    emblaApi.on('reInit', onSelect).on('select', onSelect);
    return () => {
      emblaApi.off('reInit', onSelect).off('select', onSelect);
    };
  }, [emblaApi, onSelect]);

  return {
    prevBtnDisabled,
    nextBtnDisabled,
    onPrevButtonClick,
    onNextButtonClick,
  };
}

export function PrevButton({
  className = '',
  labelAr = 'الشريحة السابقة',
  vertical = false,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  labelAr?: string;
  vertical?: boolean;
}) {
  return (
    <button
      type="button"
      className={`emb-arrow-btn ${className}`.trim()}
      aria-label={labelAr}
      {...rest}
    >
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {vertical ? <path d="m18 15-6-6-6 6" /> : <path d="m9 18 6-6-6-6" />}
      </svg>
    </button>
  );
}

export function NextButton({
  className = '',
  labelAr = 'الشريحة التالية',
  vertical = false,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  labelAr?: string;
  vertical?: boolean;
}) {
  return (
    <button
      type="button"
      className={`emb-arrow-btn ${className}`.trim()}
      aria-label={labelAr}
      {...rest}
    >
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {vertical ? <path d="m6 9 6 6 6-6" /> : <path d="m15 18-6-6 6-6" />}
      </svg>
    </button>
  );
}

/* 2. Dot Navigation Hook */
export function useDotButton(
  emblaApi: EmblaCarouselType | undefined,
  onButtonClick?: (emblaApi: EmblaCarouselType) => void,
) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const onDotButtonClick = useCallback(
    (index: number) => {
      if (!emblaApi) return;
      emblaApi.scrollTo(index);
      if (onButtonClick) onButtonClick(emblaApi);
    },
    [emblaApi, onButtonClick],
  );

  const onInit = useCallback((api: EmblaCarouselType) => {
    setScrollSnaps(api.scrollSnapList());
  }, []);

  const onSelect = useCallback((api: EmblaCarouselType) => {
    setSelectedIndex(api.selectedScrollSnap());
  }, []);

  useEffect(() => {
    if (!emblaApi) return;
    onInit(emblaApi);
    onSelect(emblaApi);
    emblaApi.on('reInit', onInit).on('reInit', onSelect).on('select', onSelect);
    return () => {
      emblaApi.off('reInit', onInit).off('reInit', onSelect).off('select', onSelect);
    };
  }, [emblaApi, onInit, onSelect]);

  return {
    selectedIndex,
    scrollSnaps,
    onDotButtonClick,
  };
}

export function DotButton({
  selected,
  index,
  onClick,
}: {
  selected: boolean;
  index: number;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      className={`emb-dot${selected ? ' is-selected' : ''}`}
      onClick={onClick}
      aria-label={`الانتقال إلى الشريحة ${index + 1}`}
      aria-current={selected ? 'true' : undefined}
    />
  );
}

/* 3. Selected Snap Display Hook */
export function useSelectedSnapDisplay(emblaApi: EmblaCarouselType | undefined) {
  const [selectedSnap, setSelectedSnap] = useState(0);
  const [snapCount, setSnapCount] = useState(0);

  const updateScrollSnapState = useCallback((api: EmblaCarouselType) => {
    setSnapCount(api.scrollSnapList().length);
    setSelectedSnap(api.selectedScrollSnap());
  }, []);

  useEffect(() => {
    if (!emblaApi) return;
    updateScrollSnapState(emblaApi);
    emblaApi.on('select', updateScrollSnapState).on('reInit', updateScrollSnapState);
    return () => {
      emblaApi.off('select', updateScrollSnapState).off('reInit', updateScrollSnapState);
    };
  }, [emblaApi, updateScrollSnapState]);

  return { selectedSnap, snapCount };
}

export function SelectedSnapDisplay({
  selectedSnap,
  snapCount,
}: {
  selectedSnap: number;
  snapCount: number;
}) {
  return (
    <div className="emb-snap-display" dir="ltr" aria-live="polite">
      {selectedSnap + 1} / {Math.max(1, snapCount)}
    </div>
  );
}

/* 4. Autoplay Controls & Real Timer Progress Hook */
export function useAutoplay(emblaApi: EmblaCarouselType | undefined) {
  const [autoplayIsPlaying, setAutoplayIsPlaying] = useState(false);

  const onAutoplayButtonClick = useCallback(
    (callback: () => void) => {
      const autoplay = emblaApi?.plugins()?.autoplay as
        | {
            options?: { stopOnInteraction?: boolean };
            reset?: () => void;
            stop?: () => void;
          }
        | undefined;
      if (!autoplay) {
        callback();
        return;
      }
      const resetOrStop =
        autoplay.options?.stopOnInteraction === false ? autoplay.reset : autoplay.stop;
      resetOrStop?.();
      callback();
    },
    [emblaApi],
  );

  const toggleAutoplay = useCallback(() => {
    const autoplay = emblaApi?.plugins()?.autoplay as
      | { isPlaying: () => boolean; play: () => void; stop: () => void }
      | undefined;
    if (!autoplay) return;
    const playOrStop = autoplay.isPlaying() ? autoplay.stop : autoplay.play;
    playOrStop();
  }, [emblaApi]);

  useEffect(() => {
    const autoplay = emblaApi?.plugins()?.autoplay as
      | { isPlaying: () => boolean }
      | undefined;
    if (!emblaApi || !autoplay) return;

    setAutoplayIsPlaying(autoplay.isPlaying());
    const onPlay = () => setAutoplayIsPlaying(true);
    const onStop = () => setAutoplayIsPlaying(false);
    const onReInit = () => setAutoplayIsPlaying(autoplay.isPlaying());

    emblaApi
      .on('autoplay:play' as never, onPlay)
      .on('autoplay:stop' as never, onStop)
      .on('reInit', onReInit);

    return () => {
      emblaApi
        .off('autoplay:play' as never, onPlay)
        .off('autoplay:stop' as never, onStop)
        .off('reInit', onReInit);
    };
  }, [emblaApi]);

  return { autoplayIsPlaying, toggleAutoplay, onAutoplayButtonClick };
}

export function useAutoplayProgress(
  emblaApi: EmblaCarouselType | undefined,
  progressNode: React.RefObject<HTMLDivElement | null>,
) {
  const [showAutoplayProgress, setShowAutoplayProgress] = useState(false);
  const animationName = useRef('');
  const timeoutId = useRef<number>(0);
  const rafId = useRef<number>(0);

  const startProgress = useCallback(
    (timeUntilNext: number | null) => {
      const node = progressNode.current;
      if (!node || timeUntilNext === null) return;

      if (!animationName.current) {
        const style = window.getComputedStyle(node);
        animationName.current = style.animationName;
      }

      node.style.animationName = 'none';
      node.style.transform = 'translate3d(0,0,0)';

      rafId.current = window.requestAnimationFrame(() => {
        timeoutId.current = window.setTimeout(() => {
          node.style.animationName = animationName.current || 'emb-autoplay-progress';
          node.style.animationDuration = `${timeUntilNext}ms`;
        }, 0);
      });

      setShowAutoplayProgress(true);
    },
    [progressNode],
  );

  useEffect(() => {
    const autoplay = emblaApi?.plugins()?.autoplay as
      | { timeUntilNext: () => number | null }
      | undefined;
    if (!emblaApi || !autoplay) return;

    const onTimerSet = () => startProgress(autoplay.timeUntilNext());
    const onTimerStopped = () => setShowAutoplayProgress(false);

    emblaApi
      .on('autoplay:timerset' as never, onTimerSet)
      .on('autoplay:timerstopped' as never, onTimerStopped);

    return () => {
      emblaApi
        .off('autoplay:timerset' as never, onTimerSet)
        .off('autoplay:timerstopped' as never, onTimerStopped);
    };
  }, [emblaApi, startProgress]);

  useEffect(() => {
    return () => {
      window.cancelAnimationFrame(rafId.current);
      window.clearTimeout(timeoutId.current);
    };
  }, []);

  return { showAutoplayProgress };
}

/* 5. Auto Scroll Controls Hook */
export function useAutoScroll(emblaApi: EmblaCarouselType | undefined) {
  const [isPlaying, setIsPlaying] = useState(false);

  const onAutoScrollButtonClick = useCallback(
    (callback: () => void) => {
      const autoScroll = emblaApi?.plugins()?.autoScroll as
        | {
            options?: { stopOnInteraction?: boolean };
            reset?: () => void;
            stop?: () => void;
          }
        | undefined;
      if (!autoScroll) {
        callback();
        return;
      }
      const resetOrStop =
        autoScroll.options?.stopOnInteraction === false ? autoScroll.reset : autoScroll.stop;
      resetOrStop?.();
      callback();
    },
    [emblaApi],
  );

  const toggleAutoScroll = useCallback(() => {
    const autoScroll = emblaApi?.plugins()?.autoScroll as
      | { isPlaying: () => boolean; play: () => void; stop: () => void }
      | undefined;
    if (!autoScroll) return;
    const playOrStop = autoScroll.isPlaying() ? autoScroll.stop : autoScroll.play;
    playOrStop();
  }, [emblaApi]);

  useEffect(() => {
    const autoScroll = emblaApi?.plugins()?.autoScroll as
      | { isPlaying: () => boolean }
      | undefined;
    if (!emblaApi || !autoScroll) return;

    setIsPlaying(autoScroll.isPlaying());
    const onPlay = () => setIsPlaying(true);
    const onStop = () => setIsPlaying(false);
    const onReInit = () => setIsPlaying(autoScroll.isPlaying());

    emblaApi
      .on('autoScroll:play' as never, onPlay)
      .on('autoScroll:stop' as never, onStop)
      .on('reInit', onReInit);

    return () => {
      emblaApi
        .off('autoScroll:play' as never, onPlay)
        .off('autoScroll:stop' as never, onStop)
        .off('reInit', onReInit);
    };
  }, [emblaApi]);

  return { isPlaying, toggleAutoScroll, onAutoScrollButtonClick };
}

/* 6. Bespoke Hermetic Slide Visuals (Obsidian & Luminous Sky Palette — Zero External URLs) */
export interface EmblaSlideData {
  id: number;
  titleAr: string;
  subtitleAr: string;
  tagAr: string;
  metric: string;
  gradient: string;
  pattern: 'rings' | 'grid' | 'waves' | 'prism' | 'orbits' | 'beams';
}

export const EMBLA_SLIDES: EmblaSlideData[] = [
  {
    id: 1,
    titleAr: 'محرك تمرير فيزيائي دقيق',
    subtitleAr: 'استجابة لمس وسحب بلا تقطّع مع قصور ذاتي طبيعي.',
    tagAr: 'فيزياء التمرير',
    metric: '60 FPS',
    gradient: 'linear-gradient(135deg, #0b1220 0%, #0369a1 58%, #38bdf8 100%)',
    pattern: 'rings',
  },
  {
    id: 2,
    titleAr: 'هندسة RTL عربية أصلية',
    subtitleAr: 'حساب اتجاه الشرائح ونقاط الالتقاط من اليمين إلى اليسار.',
    tagAr: 'توافق RTL',
    metric: 'RTL / LTR',
    gradient: 'linear-gradient(135deg, #0f172a 0%, #0284c7 52%, #0ea5e9 100%)',
    pattern: 'grid',
  },
  {
    id: 3,
    titleAr: 'منظومة إضافات رسمية معيارية',
    subtitleAr: 'Autoplay وAutoScroll وFade وAutoHeight وClassNames.',
    tagAr: 'إضافات رسمية',
    metric: '5 Plugins',
    gradient: 'linear-gradient(135deg, #111827 0%, #1d4ed8 54%, #38bdf8 100%)',
    pattern: 'waves',
  },
  {
    id: 4,
    titleAr: 'تحويلات Tween لحظية متزامنة',
    subtitleAr: 'Parallax وScale وOpacity مرتبطة مباشرة بـ scrollProgress.',
    tagAr: 'تحريك متزامن',
    metric: '0.00ms Lag',
    gradient: 'linear-gradient(135deg, #090d16 0%, #0f766e 52%, #38bdf8 100%)',
    pattern: 'prism',
  },
  {
    id: 5,
    titleAr: 'مزامنة متعددة المثيلات',
    subtitleAr: 'شريط مصغّرات تفاعلي ومؤشر تقدم وشريط تمرير مزدوج.',
    tagAr: 'مزامنة حية',
    metric: 'Dual Sync',
    gradient: 'linear-gradient(135deg, #0c1322 0%, #075985 55%, #7dd3fc 100%)',
    pattern: 'orbits',
  },
  {
    id: 6,
    titleAr: 'منتقي أسطواني ثلاثي الأبعاد',
    subtitleAr: 'محاكاة عجلة iOS الدوّارة بزاوية perspective 1000px.',
    tagAr: 'عجلة 3D',
    metric: '360° Wheel',
    gradient: 'linear-gradient(135deg, #0a0f1c 0%, #1e3a8a 52%, #0ea5e9 100%)',
    pattern: 'beams',
  },
];

export function EmblaSlideArtwork({
  slide,
  compact = false,
  height,
}: {
  slide: EmblaSlideData;
  compact?: boolean;
  height?: number;
}) {
  return (
    <div
      className={`emb-artwork${compact ? ' is-compact' : ''}`}
      style={{ background: slide.gradient, minHeight: height ? `${height}px` : undefined }}
    >
      <svg
        className="emb-artwork__svg"
        viewBox="0 0 600 320"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        {slide.pattern === 'rings' && (
          <g fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5">
            <circle cx="460" cy="160" r="62" />
            <circle cx="460" cy="160" r="110" />
            <circle cx="460" cy="160" r="158" />
            <circle cx="460" cy="160" r="206" strokeDasharray="6 8" />
          </g>
        )}
        {slide.pattern === 'grid' && (
          <g fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="1">
            <path d="M0 64 H600 M0 128 H600 M0 192 H600 M0 256 H600" />
            <path d="M100 0 V320 M200 0 V320 M300 0 V320 M400 0 V320 M500 0 V320" />
            <rect x="380" y="64" width="120" height="128" rx="16" fill="rgba(56,189,248,0.18)" />
          </g>
        )}
        {slide.pattern === 'waves' && (
          <g fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="2">
            <path d="M0 220 Q150 150 300 220 T600 220" />
            <path d="M0 250 Q150 180 300 250 T600 250" strokeOpacity="0.6" />
            <path d="M0 190 Q150 120 300 190 T600 190" strokeOpacity="0.4" />
          </g>
        )}
        {slide.pattern === 'prism' && (
          <g fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.6">
            <polygon points="440,42 545,230 335,230" fill="rgba(255,255,255,0.08)" />
            <polygon points="480,78 565,248 395,248" />
          </g>
        )}
        {slide.pattern === 'orbits' && (
          <g fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5">
            <ellipse cx="450" cy="160" rx="140" ry="52" transform="rotate(-18 450 160)" />
            <ellipse cx="450" cy="160" rx="140" ry="52" transform="rotate(22 450 160)" />
            <circle cx="450" cy="160" r="14" fill="rgba(255,255,255,0.35)" />
          </g>
        )}
        {slide.pattern === 'beams' && (
          <g fill="rgba(255,255,255,0.1)">
            <rect x="350" y="34" width="220" height="36" rx="18" />
            <rect x="380" y="92" width="190" height="36" rx="18" fillOpacity="0.16" />
            <rect x="340" y="150" width="230" height="36" rx="18" fillOpacity="0.24" />
            <rect x="390" y="208" width="180" height="36" rx="18" fillOpacity="0.12" />
          </g>
        )}
      </svg>

      <div className="emb-artwork__content">
        <div className="emb-artwork__meta">
          <span>{slide.tagAr}</span>
          <span aria-hidden="true">·</span>
          <span className="emb-tabular" dir="ltr">
            {String(slide.id).padStart(2, '0')} · {slide.metric}
          </span>
        </div>
        <h4>{slide.titleAr}</h4>
        {!compact && <p>{slide.subtitleAr}</p>}
      </div>
    </div>
  );
}
