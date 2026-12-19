import React, { useCallback, useEffect, useRef, useState } from 'react';
import type { EmblaCarouselType } from 'embla-carousel';
import useEmblaCarousel from 'embla-carousel-react';
import {
  EMBLA_SLIDES,
  EmblaSlideArtwork,
  NextButton,
  PrevButton,
  usePrevNextButtons,
} from './emblaControls';

/* ==========================================================================
   18. Thumbs Gallery (Dual Synchronized Embla Instances)
   ========================================================================== */
export function EmblaThumbsCarousel() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [emblaMainRef, emblaMainApi] = useEmblaCarousel({ direction: 'rtl' });
  const [emblaThumbsRef, emblaThumbsApi] = useEmblaCarousel({
    containScroll: 'keepSnaps',
    dragFree: true,
    direction: 'rtl',
  });

  const onThumbClick = useCallback(
    (index: number) => {
      if (!emblaMainApi || !emblaThumbsApi) return;
      emblaMainApi.scrollTo(index);
    },
    [emblaMainApi, emblaThumbsApi],
  );

  const onSelect = useCallback(() => {
    if (!emblaMainApi || !emblaThumbsApi) return;
    setSelectedIndex(emblaMainApi.selectedScrollSnap());
    emblaThumbsApi.scrollTo(emblaMainApi.selectedScrollSnap());
  }, [emblaMainApi, emblaThumbsApi]);

  useEffect(() => {
    if (!emblaMainApi) return;
    onSelect();
    emblaMainApi.on('select', onSelect).on('reInit', onSelect);
    return () => {
      emblaMainApi.off('select', onSelect).off('reInit', onSelect);
    };
  }, [emblaMainApi, onSelect]);

  return (
    <div className="emb-carousel" dir="rtl" data-testid="embla-thumbs">
      <div className="emb-viewport" ref={emblaMainRef}>
        <div className="emb-container">
          {EMBLA_SLIDES.map((slide) => (
            <div className="emb-slide" key={slide.id}>
              <EmblaSlideArtwork slide={slide} />
            </div>
          ))}
        </div>
      </div>

      <div className="emb-thumbs">
        <div className="emb-thumbs__viewport" ref={emblaThumbsRef}>
          <div className="emb-thumbs__container">
            {EMBLA_SLIDES.map((slide, index) => (
              <div className="emb-thumbs__slide" key={slide.id}>
                <button
                  type="button"
                  onClick={() => onThumbClick(index)}
                  className={`emb-thumb-btn${index === selectedIndex ? ' is-selected' : ''}`}
                  aria-current={index === selectedIndex ? 'true' : undefined}
                >
                  <span className="emb-tabular" dir="ltr">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <small>{slide.tagAr}</small>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   19. Scroll Progress Bar
   ========================================================================== */
export function EmblaProgressCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    dragFree: true,
    direction: 'rtl',
  });
  const [scrollProgress, setScrollProgress] = useState(0);
  const { prevBtnDisabled, nextBtnDisabled, onPrevButtonClick, onNextButtonClick } =
    usePrevNextButtons(emblaApi);

  const onScroll = useCallback((api: EmblaCarouselType) => {
    const progress = Math.max(0, Math.min(1, api.scrollProgress()));
    setScrollProgress(progress * 100);
  }, []);

  useEffect(() => {
    if (!emblaApi) return;
    onScroll(emblaApi);
    emblaApi.on('reInit', onScroll).on('scroll', onScroll).on('slideFocus', onScroll);
    return () => {
      emblaApi.off('reInit', onScroll).off('scroll', onScroll).off('slideFocus', onScroll);
    };
  }, [emblaApi, onScroll]);

  return (
    <div className="emb-carousel" dir="rtl" data-testid="embla-progress">
      <div className="emb-viewport" ref={emblaRef}>
        <div className="emb-container">
          {EMBLA_SLIDES.map((slide) => (
            <div className="emb-slide emb-slide--65" key={slide.id}>
              <EmblaSlideArtwork slide={slide} />
            </div>
          ))}
        </div>
      </div>

      <div className="emb-controls">
        <div className="emb-buttons">
          <PrevButton onClick={onPrevButtonClick} disabled={prevBtnDisabled} />
          <NextButton onClick={onNextButtonClick} disabled={nextBtnDisabled} />
        </div>

        <div className="emb-progress-wrap">
          <div className="emb-progress-track">
            <div
              className="emb-progress-bar"
              style={{ transform: `translate3d(${scrollProgress - 100}%, 0px, 0px)` }}
            />
          </div>
          <span className="emb-tabular emb-meta-text" dir="ltr">
            {Math.round(scrollProgress)}%
          </span>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   20. Interactive Bidirectional Scrollbar
   ========================================================================== */
export function EmblaScrollbarCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    dragFree: true,
    direction: 'rtl',
  });
  const [value, setValue] = useState(0);
  const { prevBtnDisabled, nextBtnDisabled, onPrevButtonClick, onNextButtonClick } =
    usePrevNextButtons(emblaApi);

  const syncFromEmbla = useCallback((api: EmblaCarouselType) => {
    const progress = Math.max(0, Math.min(1, api.scrollProgress()));
    setValue(Math.round(progress * 1000));
  }, []);

  useEffect(() => {
    if (!emblaApi) return;
    syncFromEmbla(emblaApi);
    emblaApi.on('reInit', syncFromEmbla).on('scroll', syncFromEmbla);
    return () => {
      emblaApi.off('reInit', syncFromEmbla).off('scroll', syncFromEmbla);
    };
  }, [emblaApi, syncFromEmbla]);

  const handleScrub = (nextVal: number) => {
    setValue(nextVal);
    if (!emblaApi) return;
    const engine = emblaApi.internalEngine();
    const ratio = nextVal / 1000;
    const { min, max } = engine.limit;
    const targetLocation =
      engine.options.direction === 'rtl'
        ? min + (max - min) * ratio
        : max - (max - min) * ratio;
    engine.location.set(targetLocation);
    engine.target.set(targetLocation);
    engine.translate.to(targetLocation);
  };

  return (
    <div className="emb-carousel" dir="rtl" data-testid="embla-scrollbar">
      <div className="emb-viewport" ref={emblaRef}>
        <div className="emb-container">
          {EMBLA_SLIDES.map((slide) => (
            <div className="emb-slide emb-slide--half" key={slide.id}>
              <EmblaSlideArtwork slide={slide} compact />
            </div>
          ))}
        </div>
      </div>

      <div className="emb-controls emb-controls--scrollbar">
        <div className="emb-buttons">
          <PrevButton onClick={onPrevButtonClick} disabled={prevBtnDisabled} />
          <NextButton onClick={onNextButtonClick} disabled={nextBtnDisabled} />
        </div>
        <label className="emb-scrollbar-label">
          <span>شريط تمرير مزدوج التزامن</span>
          <input
            type="range"
            min={0}
            max={1000}
            value={value}
            onChange={(e) => handleScrub(Number(e.target.value))}
            className="emb-scrollbar-range"
            aria-label="التحكم بموضع شريط الشرائح"
          />
        </label>
        <span className="emb-tabular emb-meta-text" dir="ltr">
          {Math.round(value / 10)}%
        </span>
      </div>
    </div>
  );
}

/* ==========================================================================
   21. Lazy Load Carousel (Real slidesInView deferred loading)
   ========================================================================== */
export function EmblaLazyLoadCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ direction: 'rtl' });
  const [slidesInView, setSlidesInView] = useState<number[]>([0]);
  const [loadedSlides, setLoadedSlides] = useState<number[]>([0]);
  const { prevBtnDisabled, nextBtnDisabled, onPrevButtonClick, onNextButtonClick } =
    usePrevNextButtons(emblaApi);

  const updateSlidesInView = useCallback((api: EmblaCarouselType) => {
    setSlidesInView((prev) => {
      if (prev.length === api.slideNodes().length) {
        api.off('slidesInView', updateSlidesInView);
      }
      const newlyVisible = api.slidesInView().filter((idx) => !prev.includes(idx));
      if (newlyVisible.length === 0) return prev;

      // Simulate realistic media decode completion per entered slide
      newlyVisible.forEach((idx) => {
        window.setTimeout(() => {
          setLoadedSlides((cur) => (cur.includes(idx) ? cur : [...cur, idx]));
        }, 380);
      });

      return [...prev, ...newlyVisible];
    });
  }, []);

  useEffect(() => {
    if (!emblaApi) return;
    updateSlidesInView(emblaApi);
    emblaApi.on('slidesInView', updateSlidesInView).on('reInit', updateSlidesInView);
    return () => {
      emblaApi.off('slidesInView', updateSlidesInView).off('reInit', updateSlidesInView);
    };
  }, [emblaApi, updateSlidesInView]);

  const resetLazyCache = () => {
    setSlidesInView([0]);
    setLoadedSlides([0]);
    emblaApi?.scrollTo(0);
    if (emblaApi) {
      emblaApi.on('slidesInView', updateSlidesInView);
    }
  };

  return (
    <div className="emb-stack" data-testid="embla-lazy-load">
      <div className="emb-option-bar">
        <span className="emb-meta-text">
          تم تحميل <strong className="emb-tabular">{loadedSlides.length}</strong> من{' '}
          <strong className="emb-tabular">{EMBLA_SLIDES.length}</strong> شرائح عند دخولها العرض
        </span>
        <button type="button" className="emb-seg-btn" onClick={resetLazyCache}>
          إعادة تجربة التحميل الكسول
        </button>
      </div>

      <div className="emb-carousel" dir="rtl">
        <div className="emb-viewport" ref={emblaRef}>
          <div className="emb-container">
            {EMBLA_SLIDES.map((slide, idx) => {
              const inView = slidesInView.includes(idx);
              const isLoaded = loadedSlides.includes(idx);
              return (
                <div className="emb-slide" key={slide.id}>
                  <div className="emb-lazy-frame">
                    {!isLoaded && (
                      <div className="emb-lazy-spinner" aria-live="polite">
                        <span className="emb-spinner-ring" aria-hidden="true" />
                        <span>
                          {inView ? `جارٍ تحميل الشريحة ${idx + 1}…` : `بانتظار دخول الشريحة ${idx + 1}`}
                        </span>
                      </div>
                    )}
                    {inView && (
                      <div className={`emb-lazy-content${isLoaded ? ' is-loaded' : ''}`}>
                        <EmblaSlideArtwork slide={slide} />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="emb-controls">
          <div className="emb-buttons">
            <PrevButton onClick={onPrevButtonClick} disabled={prevBtnDisabled} />
            <NextButton onClick={onNextButtonClick} disabled={nextBtnDisabled} />
          </div>
          <span className="emb-meta-text">مرّر للأمام لمشاهدة تحميل الشرائح عند الطلب</span>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   22. Infinite Scroll Carousel (Dynamic Slide Appending with Location Preservation)
   ========================================================================== */
const MAX_INFINITE_SLIDES = 24;

export function EmblaInfiniteScrollCarousel() {
  const [slideCount, setSlideCount] = useState(5);
  const [hasMoreToLoad, setHasMoreToLoad] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const scrollListenerRef = useRef<() => void>(() => undefined);
  const listenForScrollRef = useRef(true);
  const hasMoreToLoadRef = useRef(true);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    direction: 'rtl',
    watchSlides: (api) => {
      const reloadEmbla = () => {
        const oldEngine = api.internalEngine();
        api.reInit();
        const newEngine = api.internalEngine();
        const copyEngineModules = ['scrollBody', 'location', 'offsetLocation', 'previousLocation', 'target'] as const;
        copyEngineModules.forEach((mod) => {
          Object.assign(newEngine[mod], oldEngine[mod]);
        });
        newEngine.translate.to(oldEngine.location.get());
        const { index } = newEngine.scrollTarget.byDistance(0, false);
        newEngine.index.set(index);
        newEngine.animation.start();
        setLoadingMore(false);
        listenForScrollRef.current = true;
      };

      const reloadAfterPointerUp = () => {
        api.off('pointerUp', reloadAfterPointerUp);
        reloadEmbla();
      };

      const engine = api.internalEngine();
      if (hasMoreToLoadRef.current && engine.dragHandler.pointerDown()) {
        const boundsActive = engine.limit.reachedMax(engine.target.get());
        engine.scrollBounds.toggleActive(boundsActive);
        api.on('pointerUp', reloadAfterPointerUp);
      } else {
        reloadEmbla();
      }
    },
  });

  const { prevBtnDisabled, nextBtnDisabled, onPrevButtonClick, onNextButtonClick } =
    usePrevNextButtons(emblaApi);

  const onScroll = useCallback((api: EmblaCarouselType) => {
    if (!listenForScrollRef.current) return;
    const lastSlide = api.slideNodes().length - 1;
    const lastSlideInView = api.slidesInView().includes(lastSlide);
    if (!lastSlideInView || !hasMoreToLoadRef.current) return;

    listenForScrollRef.current = false;
    setLoadingMore(true);

    window.setTimeout(() => {
      setSlideCount((cur) => {
        const next = Math.min(MAX_INFINITE_SLIDES, cur + 4);
        if (next >= MAX_INFINITE_SLIDES) {
          hasMoreToLoadRef.current = false;
          setHasMoreToLoad(false);
        }
        return next;
      });
    }, 650);
  }, []);

  useEffect(() => {
    if (!emblaApi) return;
    scrollListenerRef.current = () => onScroll(emblaApi);
    emblaApi.on('scroll', scrollListenerRef.current);
    return () => {
      emblaApi.off('scroll', scrollListenerRef.current);
    };
  }, [emblaApi, onScroll]);

  const resetInfinite = () => {
    hasMoreToLoadRef.current = true;
    listenForScrollRef.current = true;
    setHasMoreToLoad(true);
    setLoadingMore(false);
    setSlideCount(5);
    emblaApi?.scrollTo(0);
  };

  return (
    <div className="emb-stack" data-testid="embla-infinite-scroll">
      <div className="emb-option-bar">
        <span className="emb-meta-text">
          الشرائح الحالية: <strong className="emb-tabular">{slideCount}</strong> / {MAX_INFINITE_SLIDES}
        </span>
        <button type="button" className="emb-seg-btn" onClick={resetInfinite}>
          إعادة الضبط (5 شرائح)
        </button>
      </div>

      <div className="emb-carousel" dir="rtl">
        <div className="emb-viewport" ref={emblaRef}>
          <div className="emb-container">
            {Array.from({ length: slideCount }, (_, idx) => {
              const base = EMBLA_SLIDES[idx % EMBLA_SLIDES.length];
              return (
                <div className="emb-slide emb-slide--half" key={idx}>
                  <EmblaSlideArtwork
                    slide={{ ...base, id: idx + 1, metric: `دفعة #${Math.floor(idx / 4) + 1}` }}
                    compact
                  />
                </div>
              );
            })}
            {hasMoreToLoad && (
              <div className="emb-slide emb-slide--loader">
                <div className="emb-infinite-loader">
                  <span className="emb-spinner-ring" aria-hidden="true" />
                  <span>{loadingMore ? 'جارٍ جلب شرائح جديدة…' : 'مرّر لتحميل المزيد'}</span>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="emb-controls">
          <div className="emb-buttons">
            <PrevButton onClick={onPrevButtonClick} disabled={prevBtnDisabled} />
            <NextButton onClick={onNextButtonClick} disabled={nextBtnDisabled} />
          </div>
          <span className="emb-meta-text">
            {hasMoreToLoad ? 'يضيف 4 شرائح تلقائيًا عند الوصول للنهاية' : 'تم تحميل جميع الشرائح (24)'}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   23. iOS Style 3D Wheel Picker (Exact Embla 3D Cylinder Math — Default & Loop)
   ========================================================================== */
export const CIRCLE_DEGREES = 360;
export const WHEEL_ITEM_SIZE = 32;
export const WHEEL_ITEM_COUNT = 18;
export const WHEEL_ITEMS_IN_VIEW = 4;
export const WHEEL_ITEM_RADIUS = CIRCLE_DEGREES / WHEEL_ITEM_COUNT;
export const IN_VIEW_DEGREES = WHEEL_ITEM_RADIUS * WHEEL_ITEMS_IN_VIEW;
export const WHEEL_RADIUS = Math.round(
  WHEEL_ITEM_SIZE / 2 / Math.tan(Math.PI / WHEEL_ITEM_COUNT),
);

export function isInWheelView(wheelLocation: number, slidePosition: number): boolean {
  return Math.abs(wheelLocation - slidePosition) < IN_VIEW_DEGREES;
}

function setSlideStyles(
  emblaApi: EmblaCarouselType,
  index: number,
  loop: boolean,
  slideCount: number,
  totalRadius: number,
) {
  const slideNode = emblaApi.slideNodes()[index];
  const wheelLocation = emblaApi.scrollProgress() * totalRadius;
  const positionDefault = emblaApi.scrollSnapList()[index] * totalRadius;
  const positionLoopStart = positionDefault + totalRadius;
  const positionLoopEnd = positionDefault - totalRadius;

  let inView = false;
  let angle = index * -WHEEL_ITEM_RADIUS;

  if (isInWheelView(wheelLocation, positionDefault)) {
    inView = true;
  }

  if (loop && isInWheelView(wheelLocation, positionLoopEnd)) {
    inView = true;
    angle = -CIRCLE_DEGREES + (slideCount - index) * WHEEL_ITEM_RADIUS;
  }

  if (loop && isInWheelView(wheelLocation, positionLoopStart)) {
    inView = true;
    angle = -(totalRadius % CIRCLE_DEGREES) - index * WHEEL_ITEM_RADIUS;
  }

  if (inView) {
    slideNode.style.opacity = '1';
    slideNode.style.transform = `translateY(-${index * 100}%) rotateX(${angle}deg) translateZ(${WHEEL_RADIUS}px)`;
  } else {
    slideNode.style.opacity = '0';
    slideNode.style.transform = 'none';
  }
}

function IosPickerWheel({
  slideCount,
  perspective,
  loop,
  label,
  onSelectValue,
}: {
  slideCount: number;
  perspective: 'left' | 'right';
  loop: boolean;
  label: string;
  onSelectValue: (val: number) => void;
}) {
  const rootNodeRef = useRef<HTMLDivElement>(null);
  const totalRadius = slideCount * WHEEL_ITEM_RADIUS;
  const rotationOffset = loop ? 0 : WHEEL_ITEM_RADIUS;
  const slides = Array.from({ length: slideCount }, (_, i) => i);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop,
    axis: 'y',
    dragFree: true,
    containScroll: false,
    watchSlides: false,
  });

  const inactivateEmblaTransform = useCallback((api: EmblaCarouselType) => {
    const { translate, slideLooper } = api.internalEngine();
    translate.clear();
    translate.toggleActive(false);
    slideLooper.loopPoints.forEach(({ translate: looperTranslate }) => {
      looperTranslate.clear();
      looperTranslate.toggleActive(false);
    });
  }, []);

  const rotateWheel = useCallback(
    (api: EmblaCarouselType) => {
      const rotation = slideCount * WHEEL_ITEM_RADIUS - rotationOffset;
      const wheelRotation = rotation * api.scrollProgress();
      api.containerNode().style.transform = `translateZ(${WHEEL_RADIUS}px) rotateX(${wheelRotation}deg)`;
      api.slideNodes().forEach((_, index) => {
        setSlideStyles(api, index, loop, slideCount, totalRadius);
      });
    },
    [slideCount, rotationOffset, loop, totalRadius],
  );

  useEffect(() => {
    if (!emblaApi) return;

    const onPointerUp = (api: EmblaCarouselType) => {
      const { scrollTo, target, location } = api.internalEngine();
      const diffToTarget = target.get() - location.get();
      const factor = Math.abs(diffToTarget) < WHEEL_ITEM_SIZE / 2.5 ? 10 : 0.1;
      const distance = diffToTarget * factor;
      scrollTo.distance(distance, true);
    };

    const onScroll = (api: EmblaCarouselType) => {
      rotateWheel(api);
    };

    const onSelect = (api: EmblaCarouselType) => {
      onSelectValue(api.selectedScrollSnap());
    };

    const onReInit = (api: EmblaCarouselType) => {
      inactivateEmblaTransform(api);
      rotateWheel(api);
    };

    inactivateEmblaTransform(emblaApi);
    rotateWheel(emblaApi);
    onSelect(emblaApi);

    emblaApi
      .on('pointerUp', onPointerUp)
      .on('scroll', onScroll)
      .on('select', onSelect)
      .on('reInit', onReInit);

    return () => {
      emblaApi
        .off('pointerUp', onPointerUp)
        .off('scroll', onScroll)
        .off('select', onSelect)
        .off('reInit', onReInit);
    };
  }, [emblaApi, inactivateEmblaTransform, rotateWheel, onSelectValue]);

  const handleWheelKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!emblaApi) return;
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      emblaApi.scrollPrev();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      emblaApi.scrollNext();
    }
  };

  const handleMouseWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (!emblaApi || Math.abs(e.deltaY) < 4) return;
    e.preventDefault();
    if (e.deltaY > 0) {
      emblaApi.scrollNext();
    } else {
      emblaApi.scrollPrev();
    }
  };

  return (
    <div className="emb-ios-wheel" ref={rootNodeRef}>
      <div
        className="emb-ios-wheel__scene"
        tabIndex={0}
        role="spinbutton"
        aria-label={`عجلة اختيار ${label}`}
        onKeyDown={handleWheelKeyDown}
        onWheel={handleMouseWheel}
      >
        <div
          className={`emb-ios-wheel__viewport emb-ios-wheel__viewport--${perspective}`}
          ref={emblaRef}
        >
          <div className="emb-ios-wheel__container">
            {slides.map((index) => (
              <div className="emb-ios-wheel__slide emb-tabular" key={index}>
                {String(index).padStart(2, '0')}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="emb-ios-wheel__label">{label}</div>
    </div>
  );
}

export function EmblaIosPickerCarousel() {
  const [loop, setLoop] = useState(true);
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);

  return (
    <div className="emb-stack" data-testid="embla-ios-picker">
      <div className="emb-option-bar">
        <span className="emb-option-label">وضع العجلة الثلاثية الأبعاد:</span>
        <button
          type="button"
          className={`emb-seg-btn${!loop ? ' is-active' : ''}`}
          aria-pressed={!loop}
          onClick={() => setLoop(false)}
        >
          قياسي (Default)
        </button>
        <button
          type="button"
          className={`emb-seg-btn${loop ? ' is-active' : ''}`}
          aria-pressed={loop}
          onClick={() => setLoop(true)}
        >
          دائري لانهائي (Loop)
        </button>
        <span className="emb-meta-text emb-tabular" dir="ltr">
          {String(hours).padStart(2, '0')}:{String(minutes).padStart(2, '0')}
        </span>
      </div>

      <div className="emb-ios-picker" dir="ltr">
        <IosPickerWheel
          key={`h-${loop}`}
          slideCount={24}
          perspective="left"
          loop={loop}
          label="ساعة"
          onSelectValue={setHours}
        />
        <IosPickerWheel
          key={`m-${loop}`}
          slideCount={60}
          perspective="right"
          loop={loop}
          label="دقيقة"
          onSelectValue={setMinutes}
        />
      </div>
    </div>
  );
}
