import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { RotateCcw, Sparkles } from 'lucide-react';
import type { LabValues } from '../catalog/componentMeta';
import type { PreviewDemoState } from '../components/galleryMotionModel';
import { computeTiltAndSpotlight, splitKineticSegments } from './motionAdvancedModel';

const KINETIC_PHRASES = [
  { id: 'ar-motion', labelAr: 'عربي حركي', text: 'واجهات عربية نابضة بسلاسة' },
  { id: 'ar-craft', labelAr: 'دقة 60fps', text: 'ميلان ثلاثي الأبعاد وإضاءة متتبّعة' },
  { id: 'bilingual', labelAr: 'ثنائي اللغة', text: 'Kayan UI · حركة عربية متقنة' },
] as const;

interface SpotlightTiltKineticProps {
  mode?: 'card' | 'lab';
  lab?: LabValues;
  replayKey?: number;
  demo?: PreviewDemoState;
}

export function SpotlightTiltKinetic({
  mode = 'card',
  lab,
  replayKey = 0,
  demo,
}: SpotlightTiltKineticProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const systemReduced = useReducedMotion();
  const isReduced = Boolean(systemReduced || demo?.reducedMotion);

  const maxTilt = Math.max(4, Math.min(20, Number(lab?.maxTilt ?? 12)));
  const spotlightSize = Math.max(120, Math.min(340, Number(lab?.spotlightSize ?? 210)));
  const kineticStyle = String(lab?.kineticStyle ?? 'blur-rise') as
    | 'blur-rise'
    | 'wave-lift'
    | 'split-mask';

  const [phraseIdx, setPhraseIdx] = useState(0);
  const [localReplay, setLocalReplay] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const [tiltReadout, setTiltReadout] = useState({ rx: 0, ry: 0 });

  const activePhrase = KINETIC_PHRASES[phraseIdx];
  const segments = useMemo(() => splitKineticSegments(activePhrase.text), [activePhrase.text]);

  // Reset CSS vars cleanly when reduced motion toggles
  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    if (isReduced) {
      el.style.setProperty('--m3-rx', '0deg');
      el.style.setProperty('--m3-ry', '0deg');
      el.style.setProperty('--m3-spot-x', '50%');
      el.style.setProperty('--m3-spot-y', '50%');
      setTiltReadout({ rx: 0, ry: 0 });
    }
  }, [isReduced]);

  const applyPointerPosition = (clientX: number, clientY: number) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const res = computeTiltAndSpotlight(clientX, clientY, rect, maxTilt, isReduced);
    el.style.setProperty('--m3-rx', `${res.rotateX}deg`);
    el.style.setProperty('--m3-ry', `${res.rotateY}deg`);
    el.style.setProperty('--m3-spot-x', `${res.spotXPercent}%`);
    el.style.setProperty('--m3-spot-y', `${res.spotYPercent}%`);
    setTiltReadout({ rx: res.rotateX, ry: res.rotateY });
  };

  const resetTilt = () => {
    setIsHovering(false);
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--m3-rx', '0deg');
    el.style.setProperty('--m3-ry', '0deg');
    el.style.setProperty('--m3-spot-x', '50%');
    el.style.setProperty('--m3-spot-y', '50%');
    setTiltReadout({ rx: 0, ry: 0 });
  };

  const cyclePhrase = () => {
    setPhraseIdx((prev) => (prev + 1) % KINETIC_PHRASES.length);
    setLocalReplay((k) => k + 1);
  };

  const triggerReplay = () => {
    setLocalReplay((k) => k + 1);
  };

  const animSeed = `${activePhrase.id}-${kineticStyle}-${replayKey}-${localReplay}`;

  return (
    <div
      className={`m3-widget m3-tilt-wrap${mode === 'card' ? ' is-card' : ' is-lab'}`}
      dir="rtl"
      data-testid="motion3-tilt-kinetic-root"
    >
      <div
        ref={cardRef}
        className={`m3-tilt-card${isHovering ? ' is-hovering' : ''}${isReduced ? ' is-reduced' : ''}`}
        style={
          {
            '--m3-spot-size': `${spotlightSize}px`,
          } as React.CSSProperties
        }
        onPointerEnter={(e) => {
          setIsHovering(true);
          applyPointerPosition(e.clientX, e.clientY);
        }}
        onPointerMove={(e) => {
          applyPointerPosition(e.clientX, e.clientY);
        }}
        onPointerLeave={resetTilt}
        onBlur={resetTilt}
        tabIndex={0}
        aria-label="بطاقة ميلان ثلاثية الأبعاد بإضاءة متتبّعة ونص حركي"
        data-testid="m3-tilt-card"
      >
        <div className="m3-tilt-card__spotlight" aria-hidden="true" />
        <div className="m3-tilt-card__grid" aria-hidden="true" />

        <div className="m3-tilt-card__inner">
          <div className="m3-tilt-card__meta">
            <span className="m3-tilt-card__kicker">
              <Sparkles size={13} aria-hidden="true" />
              <span>بطاقة ميلان 3D · نص حركي</span>
            </span>
            <span className="m3-tabular-readout" dir="ltr" data-testid="m3-tilt-readout">
              {tiltReadout.rx.toFixed(0)}° / {tiltReadout.ry.toFixed(0)}°
            </span>
          </div>

          <h3 className="m3-kinetic-heading" key={animSeed} data-testid="m3-kinetic-heading">
            {segments.map((word, index) => {
              const initial = isReduced
                ? { opacity: 1, y: 0, filter: 'blur(0px)' }
                : kineticStyle === 'wave-lift'
                  ? { opacity: 0, y: 18, scale: 0.94 }
                  : kineticStyle === 'split-mask'
                    ? { opacity: 0, y: 22 }
                    : { opacity: 0, y: 12, filter: 'blur(6px)' };

              const animate =
                kineticStyle === 'wave-lift'
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 1, y: 0, filter: 'blur(0px)' };

              return (
                <span key={`${word}-${index}`} className="m3-kinetic-word-slot">
                  <motion.span
                    className="m3-kinetic-word"
                    initial={initial}
                    animate={animate}
                    transition={
                      isReduced
                        ? { duration: 0 }
                        : {
                            type: 'spring',
                            stiffness: 290,
                            damping: 22,
                            delay: index * 0.065,
                          }
                    }
                  >
                    {word}
                  </motion.span>
                </span>
              );
            })}
          </h3>

          {mode === 'lab' && (
            <p className="m3-tilt-card__desc">
              حرّك المؤشر أو المس البطاقة لتجربة الميلان ثلاثي الأبعاد والبقعة الضوئية الملاحقة، ثم أعد تشغيل النص الحركي مع الحفاظ على ترابط الحروف العربية.
            </p>
          )}

          <div className="m3-tilt-card__actions">
            <button
              type="button"
              className="m3-btn m3-btn--primary"
              onClick={cyclePhrase}
              data-testid="m3-kinetic-cycle-btn"
            >
              تبديل العبارة ({activePhrase.labelAr})
            </button>
            <button
              type="button"
              className="m3-btn m3-btn--ghost"
              onClick={triggerReplay}
              aria-label="إعادة حركة النص"
              data-testid="m3-kinetic-replay-btn"
            >
              <RotateCcw size={14} aria-hidden="true" />
              <span>إعادة</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
