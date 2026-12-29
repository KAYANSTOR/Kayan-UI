import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Bookmark, Check, ChevronDown, Eye, Layers } from 'lucide-react';
import type { LabValues } from '../catalog/componentMeta';
import type { PreviewDemoState } from '../components/galleryMotionModel';

interface ShiftFlutedCardProps {
  mode?: 'card' | 'lab';
  lab?: LabValues;
  demo?: PreviewDemoState;
}

export function ShiftFlutedCard({ mode = 'card', lab, demo }: ShiftFlutedCardProps) {
  const fluteRef = useRef<HTMLDivElement>(null);
  const systemReduced = useReducedMotion();
  const isReduced = Boolean(systemReduced || demo?.reducedMotion);

  const fluteDensity = String(lab?.fluteDensity ?? 'medium') as 'fine' | 'medium' | 'wide';
  const glassFrost = Math.max(4, Math.min(20, Number(lab?.glassFrost ?? 12)));
  const defaultExpanded = lab?.defaultExpanded === true;

  const hoverEnteredAtRef = useRef<number>(0);
  const [pinnedOpen, setPinnedOpen] = useState(defaultExpanded);
  const [hovered, setHovered] = useState(false);
  const [saved, setSaved] = useState(false);
  const [actionNote, setActionNote] = useState('اضغط أو مرّر على البطاقة لكشف الإجراءات');

  useEffect(() => {
    setPinnedOpen(defaultExpanded);
  }, [defaultExpanded]);

  const isOpen = pinnedOpen || hovered;

  const handleFlutePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isReduced || !fluteRef.current) return;
    const rect = fluteRef.current.getBoundingClientRect();
    const pct = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    fluteRef.current.style.setProperty('--m3-flute-light-x', `${pct.toFixed(1)}%`);
  };

  return (
    <div
      className={`m3-widget m3-shift-shell${mode === 'card' ? ' is-card' : ' is-lab'}`}
      dir="rtl"
      data-testid="motion3-shift-fluted-root"
    >
      {/* Fluted Architectural Glass Panel Backdrop */}
      <div
        ref={fluteRef}
        className={`m3-fluted-panel m3-fluted-panel--${fluteDensity}`}
        style={{ '--m3-glass-blur': `${glassFrost}px` } as React.CSSProperties}
        onPointerMove={handleFlutePointerMove}
        data-testid="m3-fluted-panel"
      >
        <div className="m3-fluted-panel__ribs" aria-hidden="true" />
        <div className="m3-fluted-panel__glow" aria-hidden="true" />

        {/* Tactile Shift Card inside the Fluted Glass Stage */}
        <div
          className={`m3-shift-card${isOpen ? ' is-expanded' : ''}`}
          onPointerEnter={(e) => {
            if (mode === 'lab' && e.pointerType === 'mouse') {
              hoverEnteredAtRef.current = Date.now();
              setHovered(true);
            }
          }}
          onPointerLeave={(e) => {
            if (mode === 'lab' && e.pointerType === 'mouse') {
              hoverEnteredAtRef.current = 0;
              setHovered(false);
            }
          }}
          data-expanded={isOpen ? 'true' : 'false'}
          data-testid="m3-shift-card"
        >
          <button
            type="button"
            className="m3-shift-card__header"
            aria-expanded={isOpen}
            onClick={() => {
              if (!pinnedOpen && Date.now() - hoverEnteredAtRef.current < 450) {
                hoverEnteredAtRef.current = 0;
                setPinnedOpen(true);
                return;
              }
              if (pinnedOpen) {
                setPinnedOpen(false);
                setHovered(false);
              } else {
                setPinnedOpen(true);
              }
            }}
            data-testid="m3-shift-toggle-btn"
          >
            <div className="m3-shift-card__identity">
              <span className="m3-shift-card__icon" aria-hidden="true">
                <Layers size={16} />
              </span>
              <span className="m3-shift-card__titles">
                <strong>بطاقة متحوّلة فوق زجاج مضلّع</strong>
                <small>الزجاج المضلّع · كشف انسيابي للتفاصيل</small>
              </span>
            </div>
            <ChevronDown
              size={16}
              className={`m3-shift-card__chevron${isOpen ? ' is-rotated' : ''}`}
              aria-hidden="true"
            />
          </button>

          <AnimatePresence initial={false}>
            {isOpen && (
              <motion.div
                key="shift-drawer"
                initial={isReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={isReduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
                transition={
                  isReduced
                    ? { duration: 0 }
                    : { type: 'spring', stiffness: 360, damping: 28 }
                }
                className="m3-shift-card__drawer"
                data-testid="m3-shift-drawer"
              >
                <p className="m3-shift-card__copy">
                  انزلاق سلس يكشف الأزرار الثانوية مع انكسار بصري للزجاج المضلّع وتباين مريح في الوضعين الفاتح والداكن.
                </p>
                <div className="m3-shift-card__actions">
                  <button
                    type="button"
                    className={`m3-btn m3-btn--primary m3-btn--compact`}
                    onClick={() => {
                      setSaved((prev) => !prev);
                      setActionNote(saved ? 'تم إلغاء الحفظ في المفضّلة' : 'تم حفظ البطاقة في مكتبتك');
                    }}
                    data-testid="m3-shift-save-btn"
                  >
                    {saved ? <Check size={14} aria-hidden="true" /> : <Bookmark size={14} aria-hidden="true" />}
                    <span>{saved ? 'محفوظة' : 'حفظ سريع'}</span>
                  </button>
                  <button
                    type="button"
                    className="m3-btn m3-btn--ghost m3-btn--compact"
                    onClick={() => setActionNote('تم تفعيل معاينة طبقة الزجاج المضلّع')}
                    data-testid="m3-shift-inspect-btn"
                  >
                    <Eye size={14} aria-hidden="true" />
                    <span>فحص الطبقة</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {mode === 'lab' && (
          <p className="m3-shift-status" role="status" aria-live="polite" data-testid="m3-shift-status">
            {actionNote}
          </p>
        )}
      </div>
    </div>
  );
}
