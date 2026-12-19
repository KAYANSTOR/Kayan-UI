import React, { useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import {
  DotButton,
  EMBLA_SLIDES,
  EmblaSlideArtwork,
  NextButton,
  PrevButton,
  SelectedSnapDisplay,
  useDotButton,
  usePrevNextButtons,
  useSelectedSnapDisplay,
} from './emblaControls';

/* 1. Default Carousel */
export function EmblaDefaultCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ direction: 'rtl' });
  const { prevBtnDisabled, nextBtnDisabled, onPrevButtonClick, onNextButtonClick } =
    usePrevNextButtons(emblaApi);
  const { selectedIndex, scrollSnaps, onDotButtonClick } = useDotButton(emblaApi);
  const { selectedSnap, snapCount } = useSelectedSnapDisplay(emblaApi);

  return (
    <div className="emb-carousel" dir="rtl" data-testid="embla-default">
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

/* 2. Loop Carousel */
export function EmblaLoopCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, direction: 'rtl' });
  const { prevBtnDisabled, nextBtnDisabled, onPrevButtonClick, onNextButtonClick } =
    usePrevNextButtons(emblaApi);
  const { selectedIndex, scrollSnaps, onDotButtonClick } = useDotButton(emblaApi);
  const { selectedSnap, snapCount } = useSelectedSnapDisplay(emblaApi);

  return (
    <div className="emb-carousel" dir="rtl" data-testid="embla-loop">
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

/* 3. Right-to-Left (RTL) Native Carousel with live RTL/LTR direction toggle */
function EmblaDirectionInner({ dir }: { dir: 'rtl' | 'ltr' }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ direction: dir, loop: false });
  const { prevBtnDisabled, nextBtnDisabled, onPrevButtonClick, onNextButtonClick } =
    usePrevNextButtons(emblaApi);
  const { selectedIndex, scrollSnaps, onDotButtonClick } = useDotButton(emblaApi);

  return (
    <div className="emb-carousel" dir={dir}>
      <div className="emb-viewport" ref={emblaRef}>
        <div className="emb-container">
          {EMBLA_SLIDES.slice(0, 5).map((slide) => (
            <div className="emb-slide emb-slide--70" key={slide.id}>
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

export function EmblaRtlCarousel() {
  const [dir, setDir] = useState<'rtl' | 'ltr'>('rtl');
  return (
    <div className="emb-stack" data-testid="embla-rtl">
      <div className="emb-option-bar" role="group" aria-label="اتجاه التمرير">
        <span className="emb-option-label">الاتجاه:</span>
        {(['rtl', 'ltr'] as const).map((d) => (
          <button
            key={d}
            type="button"
            className={`emb-seg-btn${dir === d ? ' is-active' : ''}`}
            aria-pressed={dir === d}
            onClick={() => setDir(d)}
          >
            {d === 'rtl' ? 'RTL (عربي — من اليمين)' : 'LTR (من اليسار)'}
          </button>
        ))}
      </div>
      <EmblaDirectionInner key={dir} dir={dir} />
    </div>
  );
}

/* 4. Slides to Scroll */
export function EmblaSlidesToScrollCarousel() {
  const [step, setStep] = useState<'auto' | 1 | 2 | 3>('auto');
  const [emblaRef, emblaApi] = useEmblaCarousel({
    slidesToScroll: step,
    direction: 'rtl',
    align: 'start',
  });
  const { prevBtnDisabled, nextBtnDisabled, onPrevButtonClick, onNextButtonClick } =
    usePrevNextButtons(emblaApi);
  const { selectedIndex, scrollSnaps, onDotButtonClick } = useDotButton(emblaApi);
  const { selectedSnap, snapCount } = useSelectedSnapDisplay(emblaApi);

  const extendedSlides = [...EMBLA_SLIDES, ...EMBLA_SLIDES.slice(0, 3)].map((s, i) => ({
    ...s,
    id: i + 1,
  }));

  return (
    <div className="emb-stack" data-testid="embla-slides-to-scroll">
      <div className="emb-option-bar" role="group" aria-label="عدد الشرائح في كل خطوة">
        <span className="emb-option-label">slidesToScroll:</span>
        {(['auto', 1, 2, 3] as const).map((val) => (
          <button
            key={String(val)}
            type="button"
            className={`emb-seg-btn${step === val ? ' is-active' : ''}`}
            aria-pressed={step === val}
            onClick={() => setStep(val)}
          >
            {val === 'auto' ? 'تلقائي (auto)' : `${val} شرائح`}
          </button>
        ))}
      </div>

      <div className="emb-carousel" dir="rtl">
        <div className="emb-viewport" ref={emblaRef}>
          <div className="emb-container">
            {extendedSlides.map((slide) => (
              <div className="emb-slide emb-slide--third" key={slide.id}>
                <EmblaSlideArtwork slide={slide} compact />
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
    </div>
  );
}

/* 5. Drag Free */
export function EmblaDragFreeCarousel() {
  const [loop, setLoop] = useState(false);
  const [emblaRef, emblaApi] = useEmblaCarousel({
    dragFree: true,
    loop,
    direction: 'rtl',
    containScroll: 'trimSnaps',
  });
  const { prevBtnDisabled, nextBtnDisabled, onPrevButtonClick, onNextButtonClick } =
    usePrevNextButtons(emblaApi);
  const { selectedIndex, scrollSnaps, onDotButtonClick } = useDotButton(emblaApi);

  return (
    <div className="emb-stack" data-testid="embla-drag-free">
      <div className="emb-option-bar">
        <span className="emb-option-label">اسحب الشرائح بحرية (القصور الذاتي):</span>
        <button
          type="button"
          className={`emb-seg-btn${loop ? ' is-active' : ''}`}
          aria-pressed={loop}
          onClick={() => setLoop((v) => !v)}
        >
          {loop ? 'التكرار اللانهائي: مفعّل' : 'التكرار اللانهائي: متوقف'}
        </button>
      </div>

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
    </div>
  );
}

/* 6. Align (start / center / end) */
export function EmblaAlignCarousel() {
  const [align, setAlign] = useState<'start' | 'center' | 'end'>('center');
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align,
    direction: 'rtl',
    containScroll: false,
  });
  const { prevBtnDisabled, nextBtnDisabled, onPrevButtonClick, onNextButtonClick } =
    usePrevNextButtons(emblaApi);
  const { selectedIndex, scrollSnaps, onDotButtonClick } = useDotButton(emblaApi);

  return (
    <div className="emb-stack" data-testid="embla-align">
      <div className="emb-option-bar" role="group" aria-label="محاذاة الشريحة النشطة">
        <span className="emb-option-label">align:</span>
        {(
          [
            { id: 'start', label: 'البداية (start)' },
            { id: 'center', label: 'المنتصف (center)' },
            { id: 'end', label: 'النهاية (end)' },
          ] as const
        ).map((opt) => (
          <button
            key={opt.id}
            type="button"
            className={`emb-seg-btn${align === opt.id ? ' is-active' : ''}`}
            aria-pressed={align === opt.id}
            onClick={() => setAlign(opt.id)}
          >
            {opt.label}
          </button>
        ))}
      </div>

      <div className="emb-carousel" dir="rtl">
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
    </div>
  );
}

/* 7. Variable Widths */
const VARIABLE_WIDTHS = ['68%', '34%', '82%', '46%', '58%', '36%'];

export function EmblaVariableWidthsCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'start',
    direction: 'rtl',
    containScroll: 'trimSnaps',
  });
  const { prevBtnDisabled, nextBtnDisabled, onPrevButtonClick, onNextButtonClick } =
    usePrevNextButtons(emblaApi);
  const { selectedIndex, scrollSnaps, onDotButtonClick } = useDotButton(emblaApi);

  return (
    <div className="emb-carousel" dir="rtl" data-testid="embla-variable-widths">
      <div className="emb-viewport" ref={emblaRef}>
        <div className="emb-container">
          {EMBLA_SLIDES.map((slide, i) => (
            <div
              className="emb-slide emb-slide--variable"
              style={{ flex: `0 0 ${VARIABLE_WIDTHS[i % VARIABLE_WIDTHS.length]}` }}
              key={slide.id}
            >
              <EmblaSlideArtwork
                slide={{
                  ...slide,
                  metric: `عرض ${VARIABLE_WIDTHS[i % VARIABLE_WIDTHS.length]}`,
                }}
                compact
              />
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

/* 8. Y-Axis (Vertical) Carousel */
export function EmblaYAxisCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ axis: 'y', loop: true });
  const { prevBtnDisabled, nextBtnDisabled, onPrevButtonClick, onNextButtonClick } =
    usePrevNextButtons(emblaApi);
  const { selectedIndex, scrollSnaps, onDotButtonClick } = useDotButton(emblaApi);
  const { selectedSnap, snapCount } = useSelectedSnapDisplay(emblaApi);

  return (
    <div className="emb-carousel emb-carousel--vertical" dir="rtl" data-testid="embla-y-axis">
      <div className="emb-viewport emb-viewport--vertical" ref={emblaRef}>
        <div className="emb-container emb-container--vertical">
          {EMBLA_SLIDES.map((slide) => (
            <div className="emb-slide emb-slide--vertical" key={slide.id}>
              <EmblaSlideArtwork slide={slide} height={220} />
            </div>
          ))}
        </div>
      </div>
      <div className="emb-controls">
        <div className="emb-buttons">
          <PrevButton
            vertical
            labelAr="الشريحة العلوية"
            onClick={onPrevButtonClick}
            disabled={prevBtnDisabled}
          />
          <NextButton
            vertical
            labelAr="الشريحة السفلية"
            onClick={onNextButtonClick}
            disabled={nextBtnDisabled}
          />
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
