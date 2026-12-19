import React, { useCallback, useEffect, useRef, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import AutoScroll from 'embla-carousel-auto-scroll';
import AutoHeight from 'embla-carousel-auto-height';
import Fade from 'embla-carousel-fade';
import ClassNames from 'embla-carousel-class-names';
import {
  DotButton,
  EMBLA_SLIDES,
  EmblaSlideArtwork,
  NextButton,
  PrevButton,
  SelectedSnapDisplay,
  useAutoplay,
  useAutoplayProgress,
  useAutoScroll,
  useDotButton,
  usePrevNextButtons,
  useSelectedSnapDisplay,
} from './emblaControls';

/* 9. Autoplay Plugin + Real Progress Timer */
function AutoplayInner({
  delay,
  stopOnInteraction,
}: {
  delay: number;
  stopOnInteraction: boolean;
}) {
  const progressNode = useRef<HTMLDivElement>(null);
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, direction: 'rtl' },
    [Autoplay({ playOnInit: true, delay, stopOnInteraction })],
  );

  const { prevBtnDisabled, nextBtnDisabled, onPrevButtonClick, onNextButtonClick } =
    usePrevNextButtons(emblaApi);
  const { autoplayIsPlaying, toggleAutoplay, onAutoplayButtonClick } = useAutoplay(emblaApi);
  const { showAutoplayProgress } = useAutoplayProgress(emblaApi, progressNode);
  const { selectedSnap, snapCount } = useSelectedSnapDisplay(emblaApi);

  return (
    <div className="emb-carousel" dir="rtl">
      <div className="emb-viewport" ref={emblaRef}>
        <div className="emb-container">
          {EMBLA_SLIDES.map((slide) => (
            <div className="emb-slide" key={slide.id}>
              <EmblaSlideArtwork slide={slide} />
            </div>
          ))}
        </div>
      </div>

      <div className="emb-controls">
        <div className="emb-buttons">
          <PrevButton
            onClick={() => onAutoplayButtonClick(onPrevButtonClick)}
            disabled={prevBtnDisabled}
          />
          <NextButton
            onClick={() => onAutoplayButtonClick(onNextButtonClick)}
            disabled={nextBtnDisabled}
          />
          <button
            type="button"
            className="emb-action-btn"
            onClick={toggleAutoplay}
            data-testid="embla-autoplay-toggle"
          >
            {autoplayIsPlaying ? 'إيقاف مؤقت' : 'تشغيل تلقائي'}
          </button>
        </div>

        <div
          className={`emb-progress-track${showAutoplayProgress ? '' : ' is-hidden'}`}
          aria-hidden="true"
        >
          <div className="emb-progress-bar emb-progress-bar--autoplay" ref={progressNode} />
        </div>

        <SelectedSnapDisplay selectedSnap={selectedSnap} snapCount={snapCount} />
      </div>
    </div>
  );
}

export function EmblaAutoplayCarousel() {
  const [delay, setDelay] = useState(3000);
  const [stopOnInteraction, setStopOnInteraction] = useState(false);

  return (
    <div className="emb-stack" data-testid="embla-autoplay">
      <div className="emb-option-bar">
        <span className="emb-option-label">زمن الانتقال:</span>
        {[2000, 3000, 5000].map((ms) => (
          <button
            key={ms}
            type="button"
            className={`emb-seg-btn${delay === ms ? ' is-active' : ''}`}
            onClick={() => setDelay(ms)}
          >
            {ms / 1000} ثوانٍ
          </button>
        ))}
        <button
          type="button"
          className={`emb-seg-btn${stopOnInteraction ? ' is-active' : ''}`}
          onClick={() => setStopOnInteraction((v) => !v)}
        >
          {stopOnInteraction ? 'يتوقف عند اللمس' : 'يستمر بعد اللمس'}
        </button>
      </div>
      <AutoplayInner
        key={`${delay}-${stopOnInteraction}`}
        delay={delay}
        stopOnInteraction={stopOnInteraction}
      />
    </div>
  );
}

/* 10. Auto Scroll Plugin (Continuous Marquee) */
function AutoScrollInner({
  speed,
  direction,
}: {
  speed: number;
  direction: 'forward' | 'backward';
}) {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, direction: 'rtl', dragFree: true },
    [AutoScroll({ playOnInit: true, speed, direction, stopOnInteraction: false })],
  );
  const { prevBtnDisabled, nextBtnDisabled, onPrevButtonClick, onNextButtonClick } =
    usePrevNextButtons(emblaApi);
  const { isPlaying, toggleAutoScroll, onAutoScrollButtonClick } = useAutoScroll(emblaApi);

  return (
    <div className="emb-carousel" dir="rtl">
      <div className="emb-viewport" ref={emblaRef}>
        <div className="emb-container">
          {EMBLA_SLIDES.map((slide) => (
            <div className="emb-slide emb-slide--half" key={slide.id}>
              <EmblaSlideArtwork slide={slide} compact />
            </div>
          ))}
        </div>
      </div>
      <div className="emb-controls">
        <div className="emb-buttons">
          <PrevButton
            onClick={() => onAutoScrollButtonClick(onPrevButtonClick)}
            disabled={prevBtnDisabled}
          />
          <NextButton
            onClick={() => onAutoScrollButtonClick(onNextButtonClick)}
            disabled={nextBtnDisabled}
          />
          <button
            type="button"
            className="emb-action-btn"
            onClick={toggleAutoScroll}
            data-testid="embla-autoscroll-toggle"
          >
            {isPlaying ? 'إيقاف التدفق' : 'استئناف التدفق'}
          </button>
        </div>
        <span className="emb-meta-text" dir="ltr">
          speed: {speed}px · {direction}
        </span>
      </div>
    </div>
  );
}

export function EmblaAutoScrollCarousel() {
  const [speed, setSpeed] = useState(1.6);
  const [direction, setDirection] = useState<'forward' | 'backward'>('forward');

  return (
    <div className="emb-stack" data-testid="embla-auto-scroll">
      <div className="emb-option-bar">
        <span className="emb-option-label">السرعة:</span>
        {[0.8, 1.6, 3].map((sp) => (
          <button
            key={sp}
            type="button"
            className={`emb-seg-btn${speed === sp ? ' is-active' : ''}`}
            onClick={() => setSpeed(sp)}
          >
            {sp}x
          </button>
        ))}
        <button
          type="button"
          className="emb-seg-btn"
          onClick={() => setDirection((d) => (d === 'forward' ? 'backward' : 'forward'))}
        >
          الاتجاه: {direction === 'forward' ? 'أمامي' : 'عكسي'}
        </button>
      </div>
      <AutoScrollInner key={`${speed}-${direction}`} speed={speed} direction={direction} />
    </div>
  );
}

/* 11. Auto Height Plugin */
const AUTO_HEIGHT_SIZES = [150, 270, 185, 310, 165, 240];

export function EmblaAutoHeightCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { direction: 'rtl' },
    [AutoHeight()],
  );
  const { prevBtnDisabled, nextBtnDisabled, onPrevButtonClick, onNextButtonClick } =
    usePrevNextButtons(emblaApi);
  const { selectedIndex, scrollSnaps, onDotButtonClick } = useDotButton(emblaApi);

  return (
    <div className="emb-carousel emb-carousel--autoheight" dir="rtl" data-testid="embla-auto-height">
      <div className="emb-viewport" ref={emblaRef}>
        <div className="emb-container emb-container--autoheight">
          {EMBLA_SLIDES.map((slide, idx) => {
            const h = AUTO_HEIGHT_SIZES[idx % AUTO_HEIGHT_SIZES.length];
            return (
              <div className="emb-slide" key={slide.id}>
                <EmblaSlideArtwork
                  slide={{ ...slide, metric: `ارتفاع ${h}px` }}
                  height={h}
                />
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
        <div className="emb-dots">
          {scrollSnaps.map((_, idx) => (
            <DotButton
              key={idx}
              index={idx}
              selected={idx === selectedIndex}
              onClick={() => onDotButtonClick(idx)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/* 12. Fade Plugin */
export function EmblaFadeCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, duration: 30, direction: 'rtl' },
    [Fade()],
  );
  const { prevBtnDisabled, nextBtnDisabled, onPrevButtonClick, onNextButtonClick } =
    usePrevNextButtons(emblaApi);
  const { selectedIndex, scrollSnaps, onDotButtonClick } = useDotButton(emblaApi);
  const { selectedSnap, snapCount } = useSelectedSnapDisplay(emblaApi);

  return (
    <div className="emb-carousel" dir="rtl" data-testid="embla-fade">
      <div className="emb-viewport" ref={emblaRef}>
        <div className="emb-container">
          {EMBLA_SLIDES.map((slide) => (
            <div className="emb-slide" key={slide.id}>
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
        <SelectedSnapDisplay selectedSnap={selectedSnap} snapCount={snapCount} />
        <div className="emb-dots">
          {scrollSnaps.map((_, idx) => (
            <DotButton
              key={idx}
              index={idx}
              selected={idx === selectedIndex}
              onClick={() => onDotButtonClick(idx)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/* 13. Class Names Plugin */
export function EmblaClassNamesCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: 'center', direction: 'rtl' },
    [ClassNames()],
  );
  const { prevBtnDisabled, nextBtnDisabled, onPrevButtonClick, onNextButtonClick } =
    usePrevNextButtons(emblaApi);
  const { selectedIndex, scrollSnaps, onDotButtonClick } = useDotButton(emblaApi);

  return (
    <div className="emb-carousel emb-carousel--classnames" dir="rtl" data-testid="embla-class-names">
      <div className="emb-viewport" ref={emblaRef}>
        <div className="emb-container">
          {EMBLA_SLIDES.map((slide) => (
            <div className="emb-slide emb-slide--65 emb-cn-slide" key={slide.id}>
              <EmblaSlideArtwork slide={slide} />
              <div className="emb-cn-caption" dir="ltr">
                <span className="emb-cn-snapped">.is-snapped</span>
                <span className="emb-cn-inview">.is-in-view</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="emb-controls">
        <div className="emb-buttons">
          <PrevButton onClick={onPrevButtonClick} disabled={prevBtnDisabled} />
          <NextButton onClick={onNextButtonClick} disabled={nextBtnDisabled} />
        </div>
        <div className="emb-dots">
          {scrollSnaps.map((_, idx) => (
            <DotButton
              key={idx}
              index={idx}
              selected={idx === selectedIndex}
              onClick={() => onDotButtonClick(idx)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/* 14. Accessibility & Keyboard Carousel */
export function EmblaAccessibilityCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ direction: 'rtl' });
  const { prevBtnDisabled, nextBtnDisabled, onPrevButtonClick, onNextButtonClick } =
    usePrevNextButtons(emblaApi);
  const { selectedIndex, scrollSnaps, onDotButtonClick } = useDotButton(emblaApi);
  const { selectedSnap, snapCount } = useSelectedSnapDisplay(emblaApi);
  const [announcement, setAnnouncement] = useState('الشريحة 1 من 6');

  const announceCurrent = useCallback(() => {
    if (!emblaApi) return;
    const idx = emblaApi.selectedScrollSnap();
    const total = emblaApi.scrollSnapList().length;
    const slide = EMBLA_SLIDES[idx];
    setAnnouncement(`الشريحة ${idx + 1} من ${total}: ${slide?.titleAr ?? ''}`);
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    announceCurrent();
    emblaApi.on('select', announceCurrent);
    return () => {
      emblaApi.off('select', announceCurrent);
    };
  }, [emblaApi, announceCurrent]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (!emblaApi) return;
    // RTL: ArrowLeft advances forward, ArrowRight goes back
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      emblaApi.scrollNext();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      emblaApi.scrollPrev();
    } else if (e.key === 'Home') {
      e.preventDefault();
      emblaApi.scrollTo(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      emblaApi.scrollTo(emblaApi.scrollSnapList().length - 1);
    }
  };

  return (
    <section
      className="emb-carousel emb-carousel--a11y"
      dir="rtl"
      role="region"
      aria-roledescription="carousel"
      aria-label="شريط شرائح Embla متاح بالكامل للوصول"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      data-testid="embla-accessibility"
    >
      <div className="emb-a11y-live" role="status" aria-live="polite" aria-atomic="true">
        <span>إعلان قارئ الشاشة (aria-live):</span>
        <strong>{announcement}</strong>
      </div>

      <div className="emb-viewport" ref={emblaRef}>
        <div className="emb-container">
          {EMBLA_SLIDES.map((slide, idx) => (
            <div
              className="emb-slide"
              key={slide.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`شريحة ${idx + 1} من ${EMBLA_SLIDES.length}`}
            >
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
        <SelectedSnapDisplay selectedSnap={selectedSnap} snapCount={snapCount} />
        <div className="emb-dots">
          {scrollSnaps.map((_, idx) => (
            <DotButton
              key={idx}
              index={idx}
              selected={idx === selectedIndex}
              onClick={() => onDotButtonClick(idx)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
