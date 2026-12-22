import React, { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { PlusIcon } from 'lucide-react';
import type { LabValues } from '../catalog/componentMeta';
import type { PreviewDemoState } from '../components/galleryMotionModel';
import {
  MorphingDialog,
  MorphingDialogClose,
  MorphingDialogContainer,
  MorphingDialogContent,
  MorphingDialogDescription,
  MorphingDialogImage,
  MorphingDialogSubtitle,
  MorphingDialogTitle,
  MorphingDialogTrigger,
} from './vendor/morphing-dialog';
import { TextMorph } from './vendor/text-morph';
import { Spotlight } from './vendor/spotlight';

export const MOTION_PRIMITIVES_PREVIEW_IDS = new Set([
  'mp-morphing-dialog',
  'mp-text-morph',
  'mp-spotlight',
]);

/**
 * Original synthetic SVG architectural lamp illustration (Kayan palette)
 * used as a zero-hotlink, fully licensed visual asset for MorphingDialogImage.
 */
const KAYAN_LAMP_ART_SVG = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 280" fill="none">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="480" y2="280" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#0f172a"/>
        <stop offset="55%" stop-color="#0c4a6e"/>
        <stop offset="100%" stop-color="#0369a1"/>
      </linearGradient>
      <radialGradient id="glow" cx="52%" cy="44%" r="44%">
        <stop offset="0%" stop-color="#bae6fd" stop-opacity="0.72"/>
        <stop offset="48%" stop-color="#38bdf8" stop-opacity="0.22"/>
        <stop offset="100%" stop-color="#0f172a" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="shade" x1="170" y1="68" x2="310" y2="148" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#f8fafc"/>
        <stop offset="100%" stop-color="#bae6fd"/>
      </linearGradient>
    </defs>
    <rect width="480" height="280" fill="url(#bg)"/>
    <rect width="480" height="280" fill="url(#glow)"/>
    <circle cx="240" cy="140" r="96" stroke="#7dd3fc" stroke-opacity="0.22" stroke-width="1.5"/>
    <circle cx="240" cy="140" r="134" stroke="#e0f2fe" stroke-opacity="0.12" stroke-width="1"/>
    <path d="M188 122 C188 86 212 66 240 66 C268 66 292 86 292 122 Z" fill="url(#shade)"/>
    <ellipse cx="240" cy="122" rx="52" ry="11" fill="#e0f2fe" fill-opacity="0.88"/>
    <rect x="234" y="124" width="12" height="82" rx="6" fill="#cbd5e1"/>
    <ellipse cx="240" cy="212" rx="48" ry="11" fill="#f1f5f9"/>
    <ellipse cx="240" cy="216" rx="68" ry="12" fill="#020617" fill-opacity="0.28"/>
    <text x="456" y="34" text-anchor="end" fill="#e0f2fe" fill-opacity="0.85" font-family="ui-monospace, monospace" font-size="13" font-weight="700">KAYAN STUDIO · K-27</text>
  </svg>`,
)}`;

function useSystemReducedMotion(demoReduced?: boolean): boolean {
  const [sysReduced, setSysReduced] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setSysReduced(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  return Boolean(demoReduced || sysReduced);
}

interface MorphingDialogPreviewProps {
  mode: 'card' | 'lab';
  lab?: LabValues;
}

function MorphingDialogDemo({ mode, lab }: MorphingDialogPreviewProps) {
  const feel = String(lab?.feel ?? 'smooth');
  const transition =
    feel === 'bouncy'
      ? { type: 'spring' as const, bounce: 0.22, duration: 0.42 }
      : feel === 'snappy'
        ? { type: 'spring' as const, bounce: 0.02, duration: 0.18 }
        : { type: 'spring' as const, bounce: 0.05, duration: 0.25 };

  return (
    <div className={`mp01-demo-wrap mp01-demo-wrap--dialog ${mode === 'lab' ? 'is-lab' : 'is-card'}`}>
      <MorphingDialog transition={transition}>
        <MorphingDialogTrigger
          style={{ borderRadius: '14px' }}
          className="mp01-md-card"
          ariaLabel="فتح بطاقة مصباح كيان K-27"
        >
          <MorphingDialogImage
            src={KAYAN_LAMP_ART_SVG}
            alt="رسم معماري لمصباح مكتب كيان K-27 بألوان كيان"
            className="mp01-md-card__img"
          />
          <div className="mp01-md-card__body">
            <div className="mp01-md-card__titles">
              <MorphingDialogTitle className="mp01-md-card__title">
                مصباح كيان K-27
              </MorphingDialogTitle>
              <MorphingDialogSubtitle className="mp01-md-card__sub">
                تصميم معماري متوازن
              </MorphingDialogSubtitle>
            </div>
            <span className="mp01-md-plus" aria-hidden="true">
              <PlusIcon size={15} />
            </span>
          </div>
        </MorphingDialogTrigger>

        <MorphingDialogContainer>
          <MorphingDialogContent
            style={{ borderRadius: '24px' }}
            className="mp01-md-modal"
          >
            <MorphingDialogImage
              src={KAYAN_LAMP_ART_SVG}
              alt="رسم معماري لمصباح مكتب كيان K-27 بألوان كيان"
              className="mp01-md-modal__img"
            />
            <div className="mp01-md-modal__body">
              <MorphingDialogTitle className="mp01-md-modal__title">
                مصباح كيان K-27
              </MorphingDialogTitle>
              <MorphingDialogSubtitle className="mp01-md-modal__sub">
                تصميم معماري متوازن · انتقال layoutId نابضي
              </MorphingDialogSubtitle>
              <MorphingDialogDescription
                disableLayoutAnimation
                variants={{
                  initial: { opacity: 0, scale: 0.8, y: 100 },
                  animate: { opacity: 1, scale: 1, y: 0 },
                  exit: { opacity: 0, scale: 0.8, y: 100 },
                }}
                className="mp01-md-modal__desc"
              >
                <p>
                  يتحوّل هذا الحوار مباشرة من البطاقة إلى نافذة تفصيلية عبر معرّف
                  تخطيط مشترك (<code>layoutId</code>) مع حصر التركيز داخل النافذة،
                  والإغلاق عبر مفتاح <code>Escape</code> أو النقر خارج البطاقة، ثم
                  استعادة التركيز تلقائيًا إلى زر الفتح.
                </p>
                <a
                  className="mp01-md-modal__link"
                  href="https://motion-primitives.com/docs/morphing-dialog"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  توثيق motion-primitives ↗
                </a>
              </MorphingDialogDescription>
            </div>
            <MorphingDialogClose className="mp01-md-modal__close" ariaLabel="إغلاق الحوار" />
          </MorphingDialogContent>
        </MorphingDialogContainer>
      </MorphingDialog>
    </div>
  );
}

const TEXT_MORPH_PAIRS: Record<string, [string, string]> = {
  upstream: ['Continue', 'Confirm'],
  kayan: ['Kayan UI', 'Kayan Pro'],
  deploy: ['Deploy', 'Deployed'],
};

interface TextMorphPreviewProps {
  mode: 'card' | 'lab';
  lab?: LabValues;
  demo?: PreviewDemoState;
  reduced: boolean;
}

function TextMorphDemo({ mode, lab, demo, reduced }: TextMorphPreviewProps) {
  const pairKey = String(lab?.pair ?? 'upstream');
  const pair = TEXT_MORPH_PAIRS[pairKey] ?? TEXT_MORPH_PAIRS.upstream;
  const [toggled, setToggled] = useState(false);
  const [userInteracted, setUserInteracted] = useState(false);
  const [customText, setCustomText] = useState('');

  useEffect(() => {
    setToggled(false);
    setUserInteracted(false);
    setCustomText('');
  }, [pairKey]);

  const isCard = mode === 'card';
  const activeIndex =
    isCard && !userInteracted && demo?.active && !reduced
      ? demo.tick % 2
      : toggled
        ? 1
        : 0;

  const activeText =
    mode === 'lab' && customText.trim() !== '' ? customText : pair[activeIndex];

  return (
    <div className={`mp01-demo-wrap mp01-demo-wrap--text ${mode === 'lab' ? 'is-lab' : 'is-card'}`}>
      <button
        type="button"
        className="mp01-tm-btn"
        onClick={() => {
          setUserInteracted(true);
          setCustomText('');
          setToggled((prev) => !prev);
        }}
        aria-live="polite"
      >
        <span dir="ltr" className="mp01-tm-btn__word">
          <TextMorph as="span">{activeText}</TextMorph>
        </span>
      </button>

      <span className="mp01-demo-hint">
        {activeIndex === 0 ? 'اضغط للتأكيد وتحوّل الأحرف المشتركة' : 'تم التحوّل — اضغط للعودة'}
      </span>

      {mode === 'lab' && (
        <label className="mp01-tm-input-wrap">
          <span>جرّب نصًا مخصّصًا (لاتيني لإبراز انتقال الأحرف):</span>
          <input
            type="text"
            dir="ltr"
            className="mp01-tm-input"
            value={customText}
            onChange={(e) => setCustomText(e.target.value)}
            placeholder="Type to morph characters..."
            maxLength={28}
          />
        </label>
      )}
    </div>
  );
}

const SPOTLIGHT_WAYPOINTS: Array<[number, number]> = [
  [0.24, 0.3],
  [0.76, 0.34],
  [0.68, 0.72],
  [0.3, 0.68],
];

interface SpotlightPreviewProps {
  mode: 'card' | 'lab';
  lab?: LabValues;
  demo?: PreviewDemoState;
  reduced: boolean;
}

function SpotlightDemo({ mode, lab, demo, reduced }: SpotlightPreviewProps) {
  const surfaceRef = useRef<HTMLDivElement>(null);
  const [userInteracted, setUserInteracted] = useState(false);
  const [focusCoords, setFocusCoords] = useState<[number, number]>([0.5, 0.5]);

  const size =
    typeof lab?.size === 'number' ? lab.size : mode === 'lab' ? 168 : 136;
  const bounce =
    typeof lab?.bounce === 'number' ? lab.bounce : 0.15;
  const variant = String(lab?.variant ?? 'border');

  const dispatchSpotAtRatio = useCallback((rx: number, ry: number, enter = true) => {
    const el = surfaceRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    if (enter) {
      el.dispatchEvent(new MouseEvent('mouseenter', { bubbles: false }));
    }
    el.dispatchEvent(
      new MouseEvent('mousemove', {
        bubbles: false,
        clientX: rect.left + rect.width * rx,
        clientY: rect.top + rect.height * ry,
      }),
    );
  }, []);

  const dispatchSpotLeave = useCallback(() => {
    const el = surfaceRef.current;
    if (!el) return;
    el.dispatchEvent(new MouseEvent('mouseleave', { bubbles: false }));
  }, []);

  useEffect(() => {
    if (mode !== 'card' || userInteracted || reduced || !demo?.active) {
      if (mode === 'card' && !userInteracted) {
        dispatchSpotLeave();
      }
      return;
    }
    const [rx, ry] = SPOTLIGHT_WAYPOINTS[demo.tick % SPOTLIGHT_WAYPOINTS.length];
    dispatchSpotAtRatio(rx, ry, true);
  }, [mode, userInteracted, reduced, demo?.active, demo?.tick, dispatchSpotAtRatio, dispatchSpotLeave]);

  const handleTouchPoint = (event: React.TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];
    const el = surfaceRef.current;
    if (!touch || !el) return;
    setUserInteracted(true);
    el.dispatchEvent(new MouseEvent('mouseenter', { bubbles: false }));
    el.dispatchEvent(
      new MouseEvent('mousemove', {
        bubbles: false,
        clientX: touch.clientX,
        clientY: touch.clientY,
      }),
    );
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const step = 0.12;
    let [rx, ry] = focusCoords;
    let moved = false;
    if (event.key === 'ArrowLeft') {
      rx = Math.max(0.1, rx - step);
      moved = true;
    } else if (event.key === 'ArrowRight') {
      rx = Math.min(0.9, rx + step);
      moved = true;
    } else if (event.key === 'ArrowUp') {
      ry = Math.max(0.1, ry - step);
      moved = true;
    } else if (event.key === 'ArrowDown') {
      ry = Math.min(0.9, ry + step);
      moved = true;
    }
    if (moved) {
      event.preventDefault();
      setUserInteracted(true);
      setFocusCoords([rx, ry]);
      dispatchSpotAtRatio(rx, ry, true);
    }
  };

  return (
    <div className={`mp01-demo-wrap mp01-demo-wrap--spotlight ${mode === 'lab' ? 'is-lab' : 'is-card'}`}>
      <div
        ref={surfaceRef}
        tabIndex={0}
        role="region"
        aria-label="بطاقة بقعة الضوء التفاعلية — حرّك المؤشر أو المس أو استخدم الأسهم"
        className={`mp01-spot-shell mp01-spot-shell--${variant}${reduced ? ' is-reduced' : ''}`}
        onMouseEnter={() => setUserInteracted(true)}
        onTouchStart={handleTouchPoint}
        onTouchMove={handleTouchPoint}
        onTouchEnd={() => dispatchSpotLeave()}
        onFocus={() => {
          setUserInteracted(true);
          dispatchSpotAtRatio(focusCoords[0], focusCoords[1], true);
        }}
        onBlur={() => dispatchSpotLeave()}
        onKeyDown={handleKeyDown}
      >
        <Spotlight
          className={`mp01-spot-beam mp01-spot-beam--${variant}`}
          size={size}
          springOptions={{ bounce, duration: reduced ? 0.01 : 0.14 }}
        />
        <div className="mp01-spot-inner">
          <div className="mp01-spot-mark" aria-hidden="true">
            <svg viewBox="0 0 36 36" width="26" height="26" fill="none">
              <circle cx="18" cy="18" r="14" stroke="currentColor" strokeWidth="2" strokeOpacity="0.35" />
              <circle cx="18" cy="18" r="6" fill="currentColor" />
            </svg>
          </div>
          <strong className="mp01-spot-title">بقعة ضوء نابضية</strong>
          <span className="mp01-spot-caption">
            حرّك المؤشر أو المس البطاقة أو استخدم الأسهم
          </span>
        </div>
      </div>
    </div>
  );
}

export interface MotionPrimitivesPreviewProps {
  id: string;
  mode?: 'card' | 'lab';
  lab?: LabValues;
  demo?: PreviewDemoState;
}

export function MotionPrimitivesPreview({
  id,
  mode = 'card',
  lab,
  demo,
}: MotionPrimitivesPreviewProps) {
  const reduced = useSystemReducedMotion(demo?.reducedMotion);

  let content: React.ReactNode = null;
  if (id === 'mp-morphing-dialog') {
    content = <MorphingDialogDemo mode={mode} lab={lab} />;
  } else if (id === 'mp-text-morph') {
    content = <TextMorphDemo mode={mode} lab={lab} demo={demo} reduced={reduced} />;
  } else if (id === 'mp-spotlight') {
    content = <SpotlightDemo mode={mode} lab={lab} demo={demo} reduced={reduced} />;
  }

  if (!content) return null;

  return (
    <MotionConfig reducedMotion={reduced ? 'always' : 'user'}>
      {content}
    </MotionConfig>
  );
}
