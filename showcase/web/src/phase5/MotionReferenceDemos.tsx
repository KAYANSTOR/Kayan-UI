import React, { useEffect, useRef, useState } from 'react';
import {
  IconMorph,
  LogoWipe,
  MorphButton,
  ShapeMorph,
  icons,
} from '../../../../packages/web/src';
import type { MorphButtonState } from '../../../../packages/web/src/components/fluid/morph-button/MorphButton.tsx';
import { shapes } from '../../../../packages/fluid-motion/src/index.ts';
import {
  resolveEasingCss,
  resolveEffectiveDuration,
  type MotionLabSettings,
} from './motionCatalog';

interface DemoProps {
  settings: MotionLabSettings;
}

/* ==========================================================================
   1. LOCAL Verification: Existing Fluid Morphs + Logo Wipe (Source-First)
   ========================================================================== */

export function LocalFluidVerificationDemo({ settings }: DemoProps) {
  const [iconOn, setIconOn] = useState(false);
  const [btnState, setBtnState] = useState<MorphButtonState>('idle');
  const [wipeView, setWipeView] = useState<'alpha' | 'beta'>('alpha');
  const [businessCount, setBusinessCount] = useState(12);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    setIconOn(false);
    setBtnState('idle');
    setWipeView('alpha');
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, [settings.replayNonce]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const cycleMorphButton = () => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (btnState === 'idle') {
      setBtnState('loading');
      timerRef.current = window.setTimeout(
        () => setBtnState('done'),
        settings.reducedMotionSim ? 120 : Math.max(420, settings.durationMs),
      );
    } else {
      setBtnState('idle');
    }
  };

  return (
    <div className="p5-local-grid" data-testid="p5-local-fluid-demo">
      <div className="p5-local-cell">
        <span className="p5-cell-label">ShapeMorph (محلي)</span>
        <div className="p5-local-stage">
          <ShapeMorph
            logo={shapes.circle}
            play={settings.playing && !settings.reducedMotionSim}
            label="تحوّل الشكل المحلي"
          />
        </div>
        <small>مصدر: packages/web · Fluid</small>
      </div>

      <div className="p5-local-cell">
        <span className="p5-cell-label">IconMorph (محلي)</span>
        <div className="p5-local-stage">
          <IconMorph
            on={iconOn}
            off={icons.menu}
            onIcon={icons.close}
            label="تبديل الأيقونة المتحوّلة"
            onClick={() => setIconOn((v) => !v)}
          />
        </div>
        <button type="button" className="emb-seg-btn" onClick={() => setIconOn((v) => !v)}>
          {iconOn ? 'إغلاق ← قائمة' : 'قائمة ← إغلاق'}
        </button>
      </div>

      <div className="p5-local-cell">
        <span className="p5-cell-label">MorphButton (محلي)</span>
        <div className="p5-local-stage">
          <MorphButton
            state={btnState}
            labels={{ idle: 'إرسال تجريبي', done: 'تم التنفيذ' }}
            onClick={cycleMorphButton}
          />
        </div>
        <small>النقر السريع يلغي المؤقّت السابق بأمان</small>
      </div>

      <div className="p5-local-cell p5-local-cell--wide">
        <div className="p5-cell-head">
          <span className="p5-cell-label">LogoWipe (ستارة شعار موضعية)</span>
          <div className="p5-inline-actions">
            <button
              type="button"
              className="emb-seg-btn"
              onClick={() => setWipeView((v) => (v === 'alpha' ? 'beta' : 'alpha'))}
              data-testid="p5-logo-wipe-trigger"
            >
              تبديل المشهد بالستارة
            </button>
            <button
              type="button"
              className="emb-seg-btn"
              onClick={() => setBusinessCount((c) => c + 1)}
            >
              تحديث بيانات منفصلة ({businessCount})
            </button>
          </div>
        </div>
        <div className="p5-wipe-frame">
          <LogoWipe logo={shapes.circle} view={wipeView}>
            <div className={`p5-wipe-scene is-${wipeView}`}>
              <strong>
                {wipeView === 'alpha' ? 'المشهد الأول — لوحة المشاريع' : 'المشهد الثاني — سجل الإصدارات'}
              </strong>
              <p>
                عدد العناصر الفعلي في البيانات: <strong className="emb-tabular">{businessCount}</strong>{' '}
                (لا يتأثر بإعادة تشغيل الحركة أو إيقافها).
              </p>
            </div>
          </LogoWipe>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   2. G02 / G03: Edge-Triggered Liquid Quick-Actions (Click, Drag/Touch, Keyboard)
   ========================================================================== */

const LIQUID_ACTIONS = [
  { id: 'share', labelAr: 'مشاركة سريعة', descAr: 'إرسال رابط المعاينة للفريق' },
  { id: 'bookmark', labelAr: 'حفظ في المفضلة', descAr: 'إضافة العنصر لمجموعتك الخاصة' },
  { id: 'copy', labelAr: 'نسخ الشيفرة', descAr: 'نسخ نموذج TSX مباشرة للحافظة' },
  { id: 'pin', labelAr: 'تثبيت في الاستوديو', descAr: 'فتح العنصر للتخصيص الموضعي' },
];

export function LiquidEdgeQuickActionsDemo({ settings }: DemoProps) {
  const [open, setOpen] = useState(false);
  const [dragProgress, setDragProgress] = useState(0); // 0..1
  const [isDragging, setIsDragging] = useState(false);
  const [lastAction, setLastAction] = useState<string>('لم يُختر إجراء بعد');
  const stageRef = useRef<HTMLDivElement>(null);
  const dragStartXRef = useRef<number | null>(null);
  const pointerIdRef = useRef<number | null>(null);

  useEffect(() => {
    setOpen(false);
    setDragProgress(0);
    setIsDragging(false);
  }, [settings.replayNonce]);

  const effectiveProgress = isDragging ? dragProgress : open ? 1 : 0;
  const dur = resolveEffectiveDuration(settings, 0.92);
  const easing = resolveEasingCss(settings.easing);
  const bulge = Math.round((34 + effectiveProgress * 185) * Math.min(1.25, settings.intensity));

  // Curved SVG liquid boundary anchored at right edge in RTL (x=320 -> pulling left)
  const curveX = Math.max(24, 320 - bulge);
  const ctrlX = Math.max(8, curveX - (isDragging ? 38 : open ? 18 : 26));
  const wavePath = `M 320 0 L ${curveX} 0 C ${ctrlX} 68, ${ctrlX} 172, ${curveX} 240 L 320 240 Z`;

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    pointerIdRef.current = e.pointerId;
    dragStartXRef.current = e.clientX;
    setIsDragging(true);
    setDragProgress(open ? 1 : 0.08);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!isDragging || dragStartXRef.current === null || !stageRef.current) return;
    const width = Math.max(180, stageRef.current.clientWidth * 0.65);
    // In RTL, dragging from right edge toward left decreases clientX
    const delta = dragStartXRef.current - e.clientX;
    const base = open ? 1 : 0;
    const next = Math.max(0, Math.min(1, base + delta / width));
    setDragProgress(next);
  };

  const finishDrag = (e: React.PointerEvent<HTMLButtonElement>, canceled = false) => {
    if (!isDragging) return;
    if (pointerIdRef.current !== null && e.currentTarget.hasPointerCapture(pointerIdRef.current)) {
      e.currentTarget.releasePointerCapture(pointerIdRef.current);
    }
    const moved = dragStartXRef.current !== null ? Math.abs(dragStartXRef.current - e.clientX) : 0;
    setIsDragging(false);
    dragStartXRef.current = null;
    pointerIdRef.current = null;

    if (canceled) {
      setDragProgress(open ? 1 : 0);
      return;
    }
    // Treat crisp click (< 8px drag) as toggle
    if (moved < 8) {
      setOpen((prev) => !prev);
      setDragProgress(open ? 0 : 1);
      return;
    }
    const shouldOpen = dragProgress >= 0.42;
    setOpen(shouldOpen);
    setDragProgress(shouldOpen ? 1 : 0);
  };

  return (
    <div
      className="p5-liquid-stage"
      ref={stageRef}
      data-testid="p5-g02-liquid-edge"
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          setOpen(false);
          setDragProgress(0);
        }
      }}
    >
      <div className="p5-liquid-backdrop">
        <div className="p5-liquid-canvas-copy">
          <span className="p5-cell-label">لوحة العمل — مستقلة عن انتقال المصادقة</span>
          <strong>اسحب لسان الحافة السائل نحو اليسار أو انقر عليه لفتح الإجراءات</strong>
          <p>
            الحالة الحالية: <strong>{open ? 'اللوحة السائلة مفتوحة' : 'مغلقة عند الحافة'}</strong> ·
            آخر إجراء مختار: <strong>{lastAction}</strong>
          </p>
          <div className="p5-inline-actions">
            <button
              type="button"
              className="emb-seg-btn"
              onClick={() => setOpen((v) => !v)}
              data-testid="p5-liquid-toggle-btn"
            >
              {open ? 'طي اللوحة السائلة' : 'فتح الإجراءات السائلة'}
            </button>
            <button
              type="button"
              className="emb-seg-btn"
              onClick={() => {
                setIsDragging(false);
                setOpen(false);
                setDragProgress(0);
              }}
            >
              إلغاء وإعادة للحافة
            </button>
          </div>
        </div>

        {/* SVG Liquid Wave Overlay (RTL inline-start = right edge) */}
        <svg
          className="p5-liquid-svg"
          viewBox="0 0 320 240"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d={wavePath}
            className="p5-liquid-svg__path"
            style={{
              transition: isDragging ? 'none' : `d ${dur}ms ${easing}`,
            }}
          />
        </svg>

        {/* Tactile Edge Handle supporting Pointer Drag, Touch, Click & Keyboard */}
        <button
          type="button"
          className={`p5-liquid-handle${open ? ' is-open' : ''}`}
          aria-expanded={open}
          aria-label={open ? 'إغلاق لوحة الإجراءات السائلة' : 'سحب أو فتح لوحة الإجراءات السائلة'}
          style={{
            insetInlineStart: `${Math.round(effectiveProgress * 64)}%`,
            transition: isDragging ? 'none' : `inset-inline-start ${dur}ms ${easing}`,
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={(e) => finishDrag(e, false)}
          onPointerCancel={(e) => finishDrag(e, true)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') {
              e.preventDefault();
              setOpen(true);
            } else if (e.key === 'ArrowRight' || e.key === 'Escape') {
              e.preventDefault();
              setOpen(false);
            }
          }}
        >
          <span aria-hidden="true">{open ? '→' : '←'}</span>
        </button>

        {/* Liquid Connected Quick Actions Drawer */}
        <div
          className={`p5-liquid-drawer${open ? ' is-open' : ''}`}
          aria-hidden={!open}
          style={{
            transition: `opacity ${dur}ms ${easing}, transform ${dur}ms ${easing}`,
          }}
        >
          {LIQUID_ACTIONS.map((act, idx) => (
            <button
              key={act.id}
              type="button"
              tabIndex={open ? 0 : -1}
              className="p5-liquid-action"
              style={{
                transitionDelay: settings.reducedMotionSim || !open ? '0ms' : `${idx * 45}ms`,
              }}
              onClick={() => {
                setLastAction(act.labelAr);
                setOpen(false);
              }}
            >
              <strong>{act.labelAr}</strong>
              <small>{act.descAr}</small>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   3. V07: Radial Light/Dark Reveal from Trigger Coordinates + Sun/Moon Flip
   ========================================================================== */

export function RadialThemeRevealV07Demo({ settings }: DemoProps) {
  const [darkLocal, setDarkLocal] = useState(false);
  const [ripple, setRipple] = useState<{
    key: number;
    cx: number;
    cy: number;
    radius: number;
    targetDark: boolean;
  } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const cleanupRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (cleanupRef.current) window.clearTimeout(cleanupRef.current);
    };
  }, []);

  const triggerReveal = (e: React.MouseEvent<HTMLButtonElement>) => {
    const nextDark = !darkLocal;
    if (cleanupRef.current) {
      window.clearTimeout(cleanupRef.current);
      cleanupRef.current = null;
    }

    if (settings.reducedMotionSim || !containerRef.current) {
      setRipple(null);
      setDarkLocal(nextDark);
      return;
    }

    const box = containerRef.current.getBoundingClientRect();
    const btn = e.currentTarget.getBoundingClientRect();
    const cx = btn.left - box.left + btn.width / 2;
    const cy = btn.top - box.top + btn.height / 2;
    const radius = Math.ceil(
      Math.hypot(Math.max(cx, box.width - cx), Math.max(cy, box.height - cy)) + 16,
    );
    const dur = resolveEffectiveDuration(settings, 1.05);

    setDarkLocal(nextDark);
    setRipple({ key: Date.now(), cx, cy, radius, targetDark: nextDark });
    cleanupRef.current = window.setTimeout(() => {
      setRipple(null);
    }, dur + 80);
  };

  const dur = resolveEffectiveDuration(settings, 1.05);
  const easing = resolveEasingCss(settings.easing);

  return (
    <div
      ref={containerRef}
      className={`p5-v07-stage${darkLocal ? ' is-dark' : ''}`}
      data-testid="p5-v07-radial"
    >
      {ripple && (
        <span
          key={ripple.key}
          className={`p5-v07-wave${ripple.targetDark ? ' to-dark' : ' to-light'}`}
          style={
            {
              '--v07-cx': `${ripple.cx}px`,
              '--v07-cy': `${ripple.cy}px`,
              '--v07-r': `${ripple.radius}px`,
              animationDuration: `${dur}ms`,
              animationTimingFunction: easing,
            } as React.CSSProperties
          }
          aria-hidden="true"
        />
      )}

      <div className="p5-v07-content">
        <div className="p5-v07-head">
          <div>
            <span className="p5-cell-label">V07 · معاينة موضعية معزولة</span>
            <strong>{darkLocal ? 'الوضع الداكن الليلي' : 'الوضع الفاتح النهاري'}</strong>
          </div>

          <button
            type="button"
            className={`p5-v07-trigger${darkLocal ? ' is-dark' : ''}`}
            onClick={triggerReveal}
            aria-pressed={darkLocal}
            aria-label="تبديل السمة الموضعية بكشف دائري"
            data-testid="p5-v07-trigger"
          >
            <span
              className="p5-v07-icon-flip"
              style={{
                transition: `transform ${resolveEffectiveDuration(settings, 0.85)}ms ${easing}`,
              }}
              aria-hidden="true"
            >
              {darkLocal ? (
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="4.5" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
                </svg>
              )}
            </span>
            <span>{darkLocal ? 'التبديل للفاتح' : 'التبديل للداكن'}</span>
          </button>
        </div>

        <p className="p5-v07-desc">
          تنطلق الموجة الدائرية من مركز الزر نفسه مع دوران وانقلاب رمز الشمس/القمر، وتتحمل النقر
          المتتالي السريع دون تشوّه.
        </p>
      </div>
    </div>
  );
}

/* ==========================================================================
   4. V01: Fixed-Frame Login / Signup with 2 Morphing SVG Masks + Separate Fades
   ========================================================================== */

export function FixedFrameAuthV01Demo({ settings }: DemoProps) {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [textVisible, setTextVisible] = useState(true);
  const [notice, setNotice] = useState('');
  const fadeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setMode('login');
    setTextVisible(true);
    setNotice('');
  }, [settings.replayNonce]);

  useEffect(() => {
    return () => {
      if (fadeTimerRef.current) window.clearTimeout(fadeTimerRef.current);
    };
  }, []);

  const switchMode = (nextMode: 'login' | 'signup') => {
    if (nextMode === mode) return;
    if (fadeTimerRef.current) {
      window.clearTimeout(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }

    if (settings.reducedMotionSim) {
      setMode(nextMode);
      setTextVisible(true);
      return;
    }

    // Separate text fade-out -> SVG masks sweep -> text fade-in
    setTextVisible(false);
    setMode(nextMode);
    fadeTimerRef.current = window.setTimeout(() => {
      setTextVisible(true);
    }, Math.min(260, Math.round(settings.durationMs * 0.35)));
  };

  const dur = resolveEffectiveDuration(settings, 1.15);
  const easing = resolveEasingCss(settings.easing);
  const isSignup = mode === 'signup';

  return (
    <div className={`p5-v01-frame${isSignup ? ' is-signup' : ''}`} data-testid="p5-v01-auth">
      {/* Two Morphing SVG Wave Masks (Primary + Trailing Secondary Veil) */}
      <div
        className="p5-v01-mask-layer"
        style={{
          transition: `transform ${dur}ms ${easing}`,
        }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 260 320" preserveAspectRatio="none" className="p5-v01-svg p5-v01-svg--back">
          <path d="M0,0 L218,0 C258,86 196,214 236,320 L0,320 Z" />
        </svg>
        <svg viewBox="0 0 260 320" preserveAspectRatio="none" className="p5-v01-svg p5-v01-svg--front">
          <path d="M0,0 L196,0 C244,104 176,226 218,320 L0,320 Z" />
        </svg>
      </div>

      {/* Brand / Copy Side with Separate Text Fade */}
      <div
        className={`p5-v01-aside${textVisible ? ' is-shown' : ''}`}
        style={{
          transition: `opacity ${resolveEffectiveDuration(settings, 0.42)}ms ease, transform ${resolveEffectiveDuration(settings, 0.42)}ms ${easing}`,
        }}
      >
        <span className="p5-v01-kicker">V01 · إطار ثابت الأبعاد (بيانات تجريبية)</span>
        <h4>{isSignup ? 'مرحبًا بك في كيان' : 'عودة سريعة لمساحتك'}</h4>
        <p>
          {isSignup
            ? 'أنشئ مساحة تصميم تجريبية واستعرض كيف تعبر أقنعة SVG المتموّجة بشكل مستقل عن تلاشي النصوص.'
            : 'سجّل الدخول لمعاينة ثبات أبعاد الإطار وفصل حركة القناع عن حركة العناوين والحقول.'}
        </p>
        <button
          type="button"
          className="p5-v01-switch-btn"
          onClick={() => switchMode(isSignup ? 'login' : 'signup')}
          data-testid="p5-v01-switch-btn"
        >
          {isSignup ? 'لديك حساب؟ تسجيل الدخول' : 'مستخدم جديد؟ إنشاء حساب'}
        </button>
      </div>

      {/* Form Side (Demo-only, no real authentication) */}
      <form
        className={`p5-v01-form${textVisible ? ' is-shown' : ''}`}
        style={{
          transition: `opacity ${resolveEffectiveDuration(settings, 0.42)}ms ease, transform ${resolveEffectiveDuration(settings, 0.42)}ms ${easing}`,
        }}
        onSubmit={(e) => {
          e.preventDefault();
          setNotice(
            isSignup
              ? 'معاينة تجريبية: تم التحقق من نموذج إنشاء الحساب دون إرسال بيانات.'
              : 'معاينة تجريبية: تم التحقق من نموذج تسجيل الدخول محليًا فقط.',
          );
        }}
      >
        <h5>{isSignup ? 'إنشاء حساب تجريبي' : 'تسجيل الدخول التجريبي'}</h5>
        {isSignup && (
          <label className="p5-v01-field">
            <span>الاسم الكامل</span>
            <input type="text" defaultValue="سارة المنصور" aria-label="الاسم الكامل" />
          </label>
        )}
        <label className="p5-v01-field">
          <span>البريد الإلكتروني</span>
          <input type="email" defaultValue="demo@kayan-ui.local" dir="ltr" aria-label="البريد الإلكتروني" />
        </label>
        <button type="submit" className="emb-action-btn">
          {isSignup ? 'معاينة إنشاء الحساب' : 'معاينة تسجيل الدخول'}
        </button>
        {notice && <small className="p5-v01-notice">{notice}</small>}
      </form>
    </div>
  );
}

/* ==========================================================================
   5. V02: Button Expanding into a Live Tracking Card
   ========================================================================== */

const V02_STEPS = [
  { label: 'تم التأكيد', time: '09:10' },
  { label: 'التغليف', time: '11:25' },
  { label: 'في الطريق', time: '14:40' },
  { label: 'التسليم', time: '16:00' },
];

export function ButtonToTrackerV02Demo({ settings }: DemoProps) {
  const [expanded, setExpanded] = useState(false);
  const [stepIdx, setStepIdx] = useState(2);

  useEffect(() => {
    setExpanded(false);
    setStepIdx(2);
  }, [settings.replayNonce]);

  const dur = resolveEffectiveDuration(settings, 0.92);
  const easing = resolveEasingCss(settings.easing);

  return (
    <div
      className="p5-v02-stage"
      data-testid="p5-v02-tracker"
      onKeyDown={(e) => {
        if (e.key === 'Escape' && expanded) setExpanded(false);
      }}
    >
      <div
        className={`p5-v02-shell${expanded ? ' is-expanded' : ''}`}
        style={{
          transition: `max-width ${dur}ms ${easing}, border-radius ${dur}ms ${easing}, background-color ${dur}ms ease, box-shadow ${dur}ms ease`,
        }}
      >
        {!expanded ? (
          <button
            type="button"
            className="p5-v02-cta"
            onClick={() => setExpanded(true)}
            aria-expanded={false}
            data-testid="p5-v02-expand-btn"
          >
            <span>تتبع الشحنة</span>
            <strong className="emb-tabular" dir="ltr">
              #KY-502
            </strong>
            <span aria-hidden="true">↗</span>
          </button>
        ) : (
          <div className="p5-v02-card" role="region" aria-label="بطاقة تتبع الشحنة KY-502">
            <div className="p5-v02-card__head">
              <div>
                <span className="p5-cell-label">تتبّع مباشر · #KY-502</span>
                <strong>{V02_STEPS[stepIdx].label} — الوصول المتوقع 20 دقيقة</strong>
              </div>
              <button
                type="button"
                className="emb-seg-btn"
                onClick={() => setExpanded(false)}
                aria-label="طي بطاقة التتبع إلى زر"
                data-testid="p5-v02-collapse-btn"
              >
                طي للزر ×
              </button>
            </div>

            <div className="p5-v02-steps">
              {V02_STEPS.map((st, idx) => (
                <button
                  key={st.label}
                  type="button"
                  className={`p5-v02-step${idx <= stepIdx ? ' is-active' : ''}`}
                  onClick={() => setStepIdx(idx)}
                >
                  <span className="emb-tabular">{idx + 1}</span>
                  <strong>{st.label}</strong>
                  <small className="emb-tabular" dir="ltr">
                    {st.time}
                  </small>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ==========================================================================
   6. V03: Glass Quick-Action Bubbles Inside the Panel
   ========================================================================== */

const V03_BUBBLES = [
  { id: 'share', label: 'مشاركة', dx: -116, dy: -22 },
  { id: 'save', label: 'حفظ', dx: -44, dy: -74 },
  { id: 'copy', label: 'نسخ', dx: 44, dy: -74 },
  { id: 'theme', label: 'سمة', dx: 116, dy: -22 },
];

export function GlassActionBubblesV03Demo({ settings }: DemoProps) {
  const [open, setOpen] = useState(true);
  const [picked, setPicked] = useState<string>('مشاركة');

  useEffect(() => {
    setOpen(true);
  }, [settings.replayNonce]);

  const dur = resolveEffectiveDuration(settings, 0.78);
  const easing = resolveEasingCss(settings.easing);
  const spread = Math.max(0.75, Math.min(1.25, settings.intensity));

  return (
    <div className="p5-v03-panel" data-testid="p5-v03-bubbles">
      <div className="p5-v03-status">
        <span>V03 · فقاعات الإجراءات الزجاجية</span>
        <strong>الإجراء النشط: {picked}</strong>
      </div>

      <div className="p5-v03-arena">
        {V03_BUBBLES.map((bubble, idx) => (
          <button
            key={bubble.id}
            type="button"
            tabIndex={open ? 0 : -1}
            className={`p5-v03-bubble${open ? ' is-open' : ''}${picked === bubble.label ? ' is-picked' : ''}`}
            style={{
              transform: open
                ? `translate(${Math.round(bubble.dx * spread)}px, ${Math.round(bubble.dy * spread)}px) scale(1)`
                : 'translate(0px, 0px) scale(0.45)',
              opacity: open ? 1 : 0,
              transition: `transform ${dur}ms ${easing} ${settings.reducedMotionSim || !open ? 0 : idx * 45}ms, opacity ${Math.round(dur * 0.7)}ms ease`,
            }}
            onClick={() => setPicked(bubble.label)}
          >
            {bubble.label}
          </button>
        ))}

        <button
          type="button"
          className={`p5-v03-hub${open ? ' is-open' : ''}`}
          aria-expanded={open}
          aria-label={open ? 'إخفاء فقاعات الإجراءات الزجاجية' : 'فتح فقاعات الإجراءات الزجاجية'}
          onClick={() => setOpen((v) => !v)}
          data-testid="p5-v03-hub"
        >
          {open ? '×' : '+'}
        </button>
      </div>
    </div>
  );
}

/* ==========================================================================
   7. V08: Button Shimmer Sweep (GPU-Composited Specular Diagonal Sweep)
   ========================================================================== */

export function ButtonShimmerV08Demo({ settings }: DemoProps) {
  const [autoSweep, setAutoSweep] = useState(true);
  const [pulseCount, setPulseCount] = useState(0);

  const dur = resolveEffectiveDuration(settings, 1.35);
  const activeLoop = autoSweep && settings.playing && !settings.reducedMotionSim;

  return (
    <div className="p5-v08-stage" data-testid="p5-v08-shimmer">
      <div className="p5-v08-buttons">
        <button
          type="button"
          key={`p-${pulseCount}`}
          className={`p5-shimmer-btn p5-shimmer-btn--primary${activeLoop ? ' is-looping' : ''}${
            settings.reducedMotionSim ? ' is-reduced' : ''
          }`}
          style={{ '--v08-dur': `${Math.max(420, dur)}ms` } as React.CSSProperties}
          onClick={() => setPulseCount((c) => c + 1)}
        >
          <span>اعتماد الهوية البصرية</span>
        </button>

        <button
          type="button"
          key={`g-${pulseCount}`}
          className={`p5-shimmer-btn p5-shimmer-btn--glass${activeLoop ? ' is-looping' : ''}${
            settings.reducedMotionSim ? ' is-reduced' : ''
          }`}
          style={{ '--v08-dur': `${Math.max(420, dur)}ms` } as React.CSSProperties}
          onClick={() => setPulseCount((c) => c + 1)}
        >
          <span>تصدير حزمة التوكنز</span>
        </button>
      </div>

      <div className="p5-inline-actions">
        <button
          type="button"
          className={`emb-seg-btn${autoSweep ? ' is-active' : ''}`}
          aria-pressed={autoSweep}
          onClick={() => setAutoSweep((v) => !v)}
        >
          {autoSweep ? 'العبور الدوري: مفعّل' : 'العبور بالتمرير/النقر فقط'}
        </button>
        <span className="emb-meta-text emb-tabular">
          عدد الومضات اليدوية: {pulseCount}
        </span>
      </div>
    </div>
  );
}

/* ==========================================================================
   8. V05 / V06: Selected Scroll-Depth Card (V05) + Explicit BLOCKED Notice (V06)
   ========================================================================== */

export function SelectedV05V06Demo({ settings }: DemoProps) {
  const [scrollRatio, setScrollRatio] = useState(0.45);
  const dur = resolveEffectiveDuration(settings, 0.7);
  const easing = resolveEasingCss(settings.easing);

  const shiftY = settings.reducedMotionSim
    ? 0
    : Math.round((0.5 - scrollRatio) * 28 * settings.intensity);
  const scale = settings.reducedMotionSim
    ? 1
    : Number((0.94 + scrollRatio * 0.08 * Math.min(1.2, settings.intensity)).toFixed(3));

  return (
    <div className="p5-v05-grid" data-testid="p5-v05-v06">
      <div className="p5-v05-card">
        <span className="p5-cell-label">V05 · استجابة التمرير الموضعي (منفّذ)</span>
        <div
          className="p5-v05-scroll-box"
          onScroll={(e) => {
            const el = e.currentTarget;
            const max = Math.max(1, el.scrollHeight - el.clientHeight);
            setScrollRatio(Number((el.scrollTop / max).toFixed(2)));
          }}
        >
          <div className="p5-v05-scroll-track">
            <div
              className="p5-v05-floating-card"
              style={{
                transform: `translateY(${shiftY}px) scale(${scale})`,
                transition: `transform ${dur}ms ${easing}`,
              }}
            >
              <strong>بطاقة عمق مرتبطة بالتمرير</strong>
              <span className="emb-tabular" dir="ltr">
                progress: {Math.round(scrollRatio * 100)}%
              </span>
            </div>
          </div>
        </div>
        <label className="ath-inline-range">
          <span>محاكي التمرير:</span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={scrollRatio}
            onChange={(e) => setScrollRatio(Number(e.target.value))}
            aria-label="محاكي تقدم التمرير V05"
          />
        </label>
      </div>

      <div className="p5-v06-blocked">
        <span className="p5-blocked-tag">BLOCKED · V06</span>
        <strong>عناصر V06 ذات الأدلة البصرية غير الكافية</strong>
        <p>
          وفق قواعد المرحلة 05، تُؤجَّل المؤثرات التي لا تتوفر لها إطارات أو مرجع سلوكي كافٍ بدل
          تخمين حركتها، وتُسجَّل بشفافية في سجل الـ 126 مقطعًا أدناه.
        </p>
      </div>
    </div>
  );
}
