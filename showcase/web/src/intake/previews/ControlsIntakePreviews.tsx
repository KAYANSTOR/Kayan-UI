import React, { useEffect, useRef, useState } from 'react';
import type { PreviewDemoState } from '../../components/galleryMotionModel';

interface XrPreviewProps {
  id: string;
  mode?: 'card' | 'lab';
  demo?: PreviewDemoState;
}

const labCls = (mode?: 'card' | 'lab') => (mode === 'lab' ? ' xr-is-lab' : '');

/** #001 — Recessed 7x7 Dot-Matrix LED Sun/Moon Theme Switch */
const SUN_MATRIX: Array<[number, number]> = [
  [3, 0], [3, 1], [3, 5], [3, 6],
  [0, 3], [1, 3], [5, 3], [6, 3],
  [1, 1], [5, 1], [1, 5], [5, 5],
  [2, 2], [3, 2], [4, 2],
  [2, 3], [3, 3], [4, 3],
  [2, 4], [3, 4], [4, 4],
];

const MOON_MATRIX: Array<[number, number]> = [
  [3, 1], [4, 1],
  [2, 2], [3, 2],
  [1, 3], [2, 3],
  [1, 4], [2, 4], [3, 4],
  [2, 5], [3, 5], [4, 5], [5, 4],
  [5, 1], [5, 2],
];

function DotMatrixThemeSwitchPreview({ demo, mode }: { demo?: PreviewDemoState; mode?: 'card' | 'lab' }) {
  const [night, setNight] = useState(false);

  useEffect(() => {
    if (!demo?.active) return;
    setNight(demo.tick % 2 === 1);
  }, [demo?.active, demo?.tick]);

  const activeSet = new Set((night ? MOON_MATRIX : SUN_MATRIX).map(([x, y]) => `${x},${y}`));

  return (
    <div className={`xr-stage-box xr-dot-switch-wrap${night ? ' is-night' : ''}${labCls(mode)}`}>
      <div className="xr-dot-switch__bezel">
        <button
          type="button"
          role="switch"
          aria-checked={night}
          aria-label="تبديل المظهر بمصفوفة نقاط LED"
          className={`xr-dot-switch${night ? ' is-night' : ''}`}
          onClick={() => setNight((v) => !v)}
        >
          <span className="xr-dot-switch__track-stars" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="xr-dot-switch__thumb" aria-hidden="true">
            <svg viewBox="0 0 28 28" width="28" height="28" className="xr-dot-switch__matrix">
              {Array.from({ length: 7 }, (_, row) =>
                Array.from({ length: 7 }, (_, col) => {
                  const lit = activeSet.has(`${col},${row}`);
                  return (
                    <circle
                      key={`${col}-${row}`}
                      cx={3.5 + col * 3.5}
                      cy={3.5 + row * 3.5}
                      r={lit ? 1.15 : 0.65}
                      className={lit ? 'is-lit' : 'is-dim'}
                    />
                  );
                }),
              )}
            </svg>
          </span>
        </button>
      </div>
      <div className="xr-dot-switch__meta">
        <span className="xr-micro-caption">{night ? 'الوضع الليلي' : 'الوضع النهاري'}</span>
        <span className="xr-micro-sep" aria-hidden="true">·</span>
        <span className="xr-micro-mono" dir="ltr">{night ? '2400K' : '6500K'}</span>
      </div>
    </div>
  );
}

/** #007 — 8-Bit Pixel Dot-Matrix OTP Verification Terminal */
const PIXEL_CHECK: Array<[number, number]> = [
  [1, 5], [2, 6], [3, 7], [4, 8],
  [5, 7], [6, 6], [7, 5], [8, 4], [9, 3], [10, 2], [11, 1],
  [2, 5], [3, 6], [4, 7], [5, 6], [6, 5], [7, 4], [8, 3], [9, 2],
];

function PixelOtpVerifyPreview({ demo, mode }: { demo?: PreviewDemoState; mode?: 'card' | 'lab' }) {
  const [step, setStep] = useState(2);
  const [customDigits, setCustomDigits] = useState(['3', '4', '8', '2']);

  useEffect(() => {
    if (!demo?.active) return;
    setStep(demo.tick % 5);
  }, [demo?.active, demo?.tick]);

  const verified = step === 4;

  const advance = () => setStep((s) => (s + 1) % 5);

  const handleDigitClick = (idx: number) => {
    if (mode === 'lab') {
      const nextDigits = [...customDigits];
      nextDigits[idx] = String((Number(nextDigits[idx]) + 1) % 10);
      setCustomDigits(nextDigits);
      setStep(Math.min(4, idx + 1));
    } else {
      advance();
    }
  };

  return (
    <div className={`xr-pixel-otp${verified ? ' is-verified' : ''}${labCls(mode)}`}>
      <div className="xr-pixel-otp__scan" aria-hidden="true" />
      <div className="xr-pixel-otp__top">
        <span className="xr-pixel-otp__eyebrow">تحقق من هاتفك</span>
        <span className="xr-pixel-otp__step" dir="ltr">{verified ? '4/4' : `${step}/4`}</span>
      </div>
      {verified ? (
        <button type="button" className="xr-pixel-otp__check" onClick={advance} aria-label="إعادة عرض التحقق">
          <svg viewBox="0 0 48 36" width="68" height="48" aria-hidden="true">
            {PIXEL_CHECK.map(([cx, cy], i) => (
              <rect key={i} x={cx * 3.6} y={cy * 3.4} width="2.8" height="2.8" rx="0.4" />
            ))}
          </svg>
          <span>تم التحقق بنجاح</span>
        </button>
      ) : (
        <div className="xr-pixel-otp__cells" dir="ltr">
          {customDigits.map((d, i) => {
            const filled = i < step;
            const active = i === step;
            return (
              <button
                key={i}
                type="button"
                className={`xr-pixel-otp__cell${filled ? ' is-filled' : ''}${active ? ' is-active' : ''}`}
                onClick={() => handleDigitClick(i)}
                aria-label={`خانة الرمز ${i + 1}`}
              >
                <span>{filled ? d : active ? '_' : '·'}</span>
              </button>
            );
          })}
        </div>
      )}
      <div className="xr-pixel-otp__bar" aria-hidden="true">
        <span style={{ transform: `scaleX(${step / 4})` }} />
      </div>
    </div>
  );
}

/** #009 — Fluid Plan Checkout to Serrated Receipt Morph */
function PaymentCheckoutMorphPreview({ demo, mode }: { demo?: PreviewDemoState; mode?: 'card' | 'lab' }) {
  const [phase, setPhase] = useState<'review' | 'processing' | 'done'>('review');

  useEffect(() => {
    if (!demo?.active) return;
    const seq: Array<'review' | 'processing' | 'done'> = ['review', 'processing', 'done'];
    setPhase(seq[demo.tick % seq.length]);
  }, [demo?.active, demo?.tick]);

  const cycle = () =>
    setPhase((p) => (p === 'review' ? 'processing' : p === 'processing' ? 'done' : 'review'));

  return (
    <div className={`xr-pay-morph is-${phase}${labCls(mode)}`}>
      {phase === 'done' ? (
        <div className="xr-pay-morph__receipt">
          <div className="xr-pay-morph__receipt-top">
            <span className="xr-pay-morph__badge" aria-hidden="true">
              <svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4.5 10.5l3.5 3.5 7.5-8" />
              </svg>
            </span>
            <div>
              <strong>تم تأكيد الدفع</strong>
              <small dir="ltr">#KY-8824</small>
            </div>
          </div>
          <div className="xr-pay-morph__divider" aria-hidden="true" />
          <div className="xr-pay-morph__rows">
            <span>باقة كيان الاحترافية</span>
            <b dir="ltr">149.00 SAR</b>
            <span>البطاقة المنتهية</span>
            <b dir="ltr">•••• 4242</b>
          </div>
          <button type="button" className="xr-pay-morph__btn is-done" onClick={cycle}>
            إعادة العرض
          </button>
        </div>
      ) : (
        <div className="xr-pay-morph__plan">
          <div className="xr-pay-morph__head">
            <div>
              <strong>باقة كيان الاحترافية</strong>
              <small>فوترة شهرية مرنة</small>
            </div>
            <span className="xr-pay-morph__price" dir="ltr">149 SAR</span>
          </div>
          <div className="xr-pay-morph__specs">
            <span>تصديرات غير محدودة</span>
            <span>·</span>
            <span>حفظ السمات</span>
          </div>
          <button type="button" className={`xr-pay-morph__btn${phase === 'processing' ? ' is-busy' : ''}`} onClick={cycle}>
            {phase === 'processing' ? (
              <>
                <span className="xr-mini-spinner" aria-hidden="true" />
                <span>جارٍ تأكيد البطاقة…</span>
              </>
            ) : (
              <span>إتمام الدفع التجريبي</span>
            )}
          </button>
        </div>
      )}
    </div>
  );
}

/** #012 — Floating Document Fan Drop & Liquid Wave Upload Pill */
function FileDropUploadPreview({ demo, mode }: { demo?: PreviewDemoState; mode?: 'card' | 'lab' }) {
  const [stage, setStage] = useState<'hover' | 'uploading' | 'done'>('hover');

  useEffect(() => {
    if (!demo?.active) return;
    const seq: Array<'hover' | 'uploading' | 'done'> = ['hover', 'uploading', 'done'];
    setStage(seq[demo.tick % seq.length]);
  }, [demo?.active, demo?.tick]);

  const next = () =>
    setStage((s) => (s === 'hover' ? 'uploading' : s === 'uploading' ? 'done' : 'hover'));

  return (
    <div className={`xr-drop-upload is-${stage}${labCls(mode)}`}>
      <div className="xr-drop-upload__fan" aria-hidden="true">
        <span className="xr-drop-upload__sheet is-back" />
        <span className="xr-drop-upload__sheet is-mid" />
        <span className="xr-drop-upload__sheet is-front">
          <svg viewBox="0 0 36 44" width="32" height="38" fill="none">
            <path d="M5 4h18l8 8v28a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" stroke="currentColor" strokeWidth="1.8" />
            <path d="M23 4v8h8" stroke="currentColor" strokeWidth="1.8" />
            <path d="M10 21h16M10 27h12M10 33h8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" opacity="0.65" />
          </svg>
          <em dir="ltr">PDF</em>
        </span>
      </div>
      <button type="button" className="xr-drop-upload__pill" onClick={next}>
        <span className="xr-drop-upload__fill" aria-hidden="true">
          <span className="xr-drop-upload__shimmer" />
        </span>
        <span className="xr-drop-upload__label">
          {stage === 'hover' ? (
            <>
              <svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M10 13V4m0 0L6.5 7.5M10 4l3.5 3.5M4 15.5h12" />
              </svg>
              <span>أفلت الملف للرفع</span>
            </>
          ) : stage === 'uploading' ? (
            <span>جارٍ الرفع · <b dir="ltr">74%</b></span>
          ) : (
            <>
              <svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4.5 10.5l3.5 3.5 7.5-8" />
              </svg>
              <span>تم الرفع بنجاح</span>
            </>
          )}
        </span>
      </button>
    </div>
  );
}

/** #017 — Curved Collapsible Glass Sidebar Rail with Crisp SVG Icons */
const SIDEBAR_ITEMS = [
  {
    label: 'نظرة عامة',
    badge: '',
    path: 'M4 4h5v5H4zM11 4h5v5h-5zM4 11h5v5H4zM11 11h5v5h-5z',
  },
  {
    label: 'المشاريع',
    badge: '4',
    path: 'M3 6a2 2 0 0 1 2-2h4l2 2h4a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6z',
  },
  {
    label: 'العملاء',
    badge: '',
    path: 'M10 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm-6 8a6 6 0 0 1 12 0',
  },
  {
    label: 'التقارير',
    badge: '2',
    path: 'M4 15V9m6 6V5m6 10v-4',
  },
];

function CurvedGlassSidebarPreview({ demo, mode }: { demo?: PreviewDemoState; mode?: 'card' | 'lab' }) {
  const [expanded, setExpanded] = useState(true);
  const [active, setActive] = useState(1);

  useEffect(() => {
    if (!demo?.active) return;
    const phase = demo.tick % 4;
    setExpanded(phase !== 0);
    setActive(phase % SIDEBAR_ITEMS.length);
  }, [demo?.active, demo?.tick]);

  return (
    <div className={`xr-curved-rail-stage${labCls(mode)}`}>
      <nav
        className={`xr-curved-rail${expanded ? ' is-expanded' : ''}`}
        aria-label="شريط تنقل زجاجي منحني"
      >
        <button
          type="button"
          className="xr-curved-rail__toggle"
          onClick={() => setExpanded((e) => !e)}
          aria-expanded={expanded}
          aria-label={expanded ? 'طي الشريط الجانبي' : 'توسيع الشريط الجانبي'}
        >
          <span className="xr-curved-rail__avatar">ك</span>
          {expanded && (
            <span className="xr-curved-rail__brand-wrap">
              <strong className="xr-curved-rail__brand">كيان</strong>
              <small>مساحة العمل</small>
            </span>
          )}
          {expanded && (
            <span className="xr-curved-rail__chev" aria-hidden="true">
              <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M6 4l4 4-4 4" />
              </svg>
            </span>
          )}
        </button>
        <div className="xr-curved-rail__items">
          {SIDEBAR_ITEMS.map((item, idx) => (
            <button
              key={item.label}
              type="button"
              className={`xr-curved-rail__item${active === idx ? ' is-active' : ''}`}
              onClick={() => setActive(idx)}
            >
              <svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={item.path} />
              </svg>
              {expanded && <span className="xr-curved-rail__text">{item.label}</span>}
              {expanded && item.badge && <em className="xr-curved-rail__badge" dir="ltr">{item.badge}</em>}
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}

/** #024 — Glass Capsule Top Nav + Precision Radial Action Fan Dial */
const RADIAL_ACTIONS = [
  { label: 'إضافة', path: 'M10 4v12M4 10h12' },
  { label: 'مفضلة', path: 'M10 16s-6-3.7-6-8a3.4 3.4 0 0 1 6-2.1A3.4 3.4 0 0 1 16 8c0 4.3-6 8-6 8z' },
  { label: 'مشاركة', path: 'M13 4l4 4-4 4M17 8H9a4 4 0 0 0-4 4v4' },
  { label: 'تنبيه', path: 'M10 3a4 4 0 0 0-4 4v3l-1.5 2.5h11L14 10V7a4 4 0 0 0-4-4z' },
];

function GlassNavRadialDialPreview({ demo, mode }: { demo?: PreviewDemoState; mode?: 'card' | 'lab' }) {
  const [tab, setTab] = useState(0);
  const [fanOpen, setFanOpen] = useState(true);
  const [picked, setPicked] = useState<string | null>(null);
  const tabs = ['الرئيسية', 'بحث', 'محفوظات', 'حسابي'];

  useEffect(() => {
    if (!demo?.active) return;
    setTab(demo.tick % tabs.length);
    setFanOpen(demo.tick % 2 === 1);
  }, [demo?.active, demo?.tick]);

  return (
    <div className={`xr-radial-nav-stage${labCls(mode)}`}>
      <div className="xr-radial-nav__bar" role="tablist" aria-label="تبويبات زجاجية">
        {tabs.map((t, i) => (
          <button
            key={t}
            type="button"
            role="tab"
            aria-selected={tab === i}
            className={`xr-radial-nav__tab${tab === i ? ' is-active' : ''}`}
            onClick={() => setTab(i)}
          >
            {t}
          </button>
        ))}
      </div>
      <div className={`xr-radial-dial${fanOpen ? ' is-open' : ''}`}>
        <span className="xr-radial-dial__arc" aria-hidden="true" />
        {RADIAL_ACTIONS.map((act, i) => (
          <button
            key={act.label}
            type="button"
            className={`xr-radial-dial__orb xr-radial-dial__orb--${i}${picked === act.label ? ' is-picked' : ''}`}
            onClick={() => setPicked(act.label)}
            aria-label={act.label}
            title={act.label}
          >
            <svg viewBox="0 0 20 20" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d={act.path} />
            </svg>
          </button>
        ))}
        <button
          type="button"
          className="xr-radial-dial__trigger"
          onClick={() => setFanOpen((v) => !v)}
          aria-expanded={fanOpen}
          aria-label="تبديل مروحة الإجراءات"
        >
          <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            <path d="M10 4v12M4 10h12" />
          </svg>
        </button>
      </div>
    </div>
  );
}

/** #028 + #032 (UPDATED) — Morphing Glassy OTP Portal + 2x2 Diamond Constellation */
function GlassOtpPortalPreview({ demo, mode }: { demo?: PreviewDemoState; mode?: 'card' | 'lab' }) {
  const [phase, setPhase] = useState<'emblem' | 'entry' | 'constellation'>('entry');

  useEffect(() => {
    if (!demo?.active) return;
    const seq: Array<'emblem' | 'entry' | 'constellation'> = ['emblem', 'entry', 'constellation'];
    setPhase(seq[demo.tick % seq.length]);
  }, [demo?.active, demo?.tick]);

  const next = () =>
    setPhase((p) => (p === 'emblem' ? 'entry' : p === 'entry' ? 'constellation' : 'emblem'));

  return (
    <div className={`xr-glass-otp is-${phase}${labCls(mode)}`}>
      <span className="xr-glass-otp__aura xr-glass-otp__aura--a" aria-hidden="true" />
      <span className="xr-glass-otp__aura xr-glass-otp__aura--b" aria-hidden="true" />
      {phase === 'emblem' ? (
        <button type="button" className="xr-glass-otp__emblem" onClick={next} aria-label="فتح بوابة التحقق">
          <span className="xr-glass-otp__ring" aria-hidden="true">
            <span className="xr-glass-otp__core" />
          </span>
          <small>تأكيد الهوية الآمن</small>
        </button>
      ) : (
        <div className="xr-glass-otp__card">
          <div className="xr-glass-otp__title-row">
            <strong>{phase === 'constellation' ? 'هوية موثّقة' : 'رمز التحقق'}</strong>
            <small dir="ltr">00:42</small>
          </div>
          <div className={`xr-glass-otp__boxes${phase === 'constellation' ? ' is-diamond' : ''}`} dir="ltr">
            {['2', '6', '4', '8'].map((d, i) => (
              <span key={i} className={`xr-glass-otp__box xr-glass-otp__box--${i}`}>
                <b>{d}</b>
              </span>
            ))}
          </div>
          <button
            type="button"
            className={`xr-glass-otp__cta${phase === 'constellation' ? ' is-ok' : ''}`}
            onClick={next}
          >
            {phase === 'constellation' ? 'تم التحقق بنجاح' : 'تأكيد الرمز'}
          </button>
        </div>
      )}
    </div>
  );
}

/** #035 — Floating Glassy Navbar Pill with Gliding Specular Indicator */
function GlassNavbarPillPreview({ demo, mode }: { demo?: PreviewDemoState; mode?: 'card' | 'lab' }) {
  const [idx, setIdx] = useState(0);
  const links = ['الرئيسية', 'الخدمات', 'الأعمال', 'تواصل'];

  useEffect(() => {
    if (!demo?.active) return;
    setIdx(demo.tick % links.length);
  }, [demo?.active, demo?.tick]);

  return (
    <div className={`xr-glass-nav-stage${labCls(mode)}`}>
      <span className="xr-glass-nav-stage__glow" aria-hidden="true" />
      <nav className="xr-glass-nav" aria-label="شريط علوي زجاجي عائم">
        <span className="xr-glass-nav__brand" aria-hidden="true">ك</span>
        <div className="xr-glass-nav__links" role="tablist">
          {links.map((label, i) => (
            <button
              key={label}
              type="button"
              role="tab"
              aria-selected={idx === i}
              className={`xr-glass-nav__link${idx === i ? ' is-active' : ''}`}
              onClick={() => setIdx(i)}
            >
              {label}
            </button>
          ))}
        </div>
        <button type="button" className="xr-glass-nav__cta" onClick={() => setIdx((v) => (v + 1) % links.length)}>
          ابدأ
        </button>
      </nav>
    </div>
  );
}

/** #038 — Translucent Editorial Glass Overlay Menu */
function GlassEditorialMenuPreview({ demo, mode }: { demo?: PreviewDemoState; mode?: 'card' | 'lab' }) {
  const [active, setActive] = useState(0);
  const items = [
    { num: '01', label: 'الرئيسية' },
    { num: '02', label: 'استكشاف الأعمال' },
    { num: '03', label: 'عن الاستوديو' },
    { num: '04', label: 'تواصل معنا' },
  ];

  useEffect(() => {
    if (!demo?.active) return;
    setActive(demo.tick % items.length);
  }, [demo?.active, demo?.tick]);

  return (
    <div className={`xr-editorial-menu-stage${labCls(mode)}`}>
      <nav className="xr-editorial-menu" aria-label="قائمة زجاجية تحريرية">
        {items.map((item, i) => (
          <button
            key={item.num}
            type="button"
            className={`xr-editorial-menu__item${active === i ? ' is-active' : ''}`}
            onClick={() => setActive(i)}
          >
            <span className="xr-editorial-menu__num" dir="ltr">{item.num}</span>
            <span className="xr-editorial-menu__label">{item.label}</span>
            <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" className="xr-editorial-menu__arrow" aria-hidden="true">
              <path d="M10 3L5 8l5 5" />
            </svg>
          </button>
        ))}
        <div className="xr-editorial-menu__foot">
          <span>الرياض</span>
          <span aria-hidden="true">·</span>
          <span>توثيق</span>
          <span aria-hidden="true">·</span>
          <span>مجتمع</span>
        </div>
      </nav>
    </div>
  );
}

/** #060 — 3D Flip-Capable Virtual Card Glass Checkout */
function GlassCardCheckoutPreview({ demo, mode }: { demo?: PreviewDemoState; mode?: 'card' | 'lab' }) {
  const [focused, setFocused] = useState<'front' | 'cvc' | 'paid'>('front');

  useEffect(() => {
    if (!demo?.active) return;
    const seq: Array<'front' | 'cvc' | 'paid'> = ['front', 'cvc', 'paid'];
    setFocused(seq[demo.tick % seq.length]);
  }, [demo?.active, demo?.tick]);

  const cycle = () =>
    setFocused((f) => (f === 'front' ? 'cvc' : f === 'cvc' ? 'paid' : 'front'));

  return (
    <div className={`xr-glass-checkout is-${focused}${labCls(mode)}`}>
      <div className="xr-vcard-scene" onClick={cycle} role="button" tabIndex={0}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); cycle(); } }}
        aria-label="تبديل وجه البطاقة الافتراضية"
      >
        <div className="xr-vcard-flipper">
          <div className="xr-vcard xr-vcard--front">
            <div className="xr-vcard__top">
              <svg viewBox="0 0 28 20" width="24" height="17" className="xr-vcard__chip-svg" aria-hidden="true">
                <rect x="1" y="1" width="26" height="18" rx="4" fill="url(#xrChipGrad)" stroke="rgba(255,255,255,0.4)" />
                <path d="M1 8h26M1 12h26M10 1v18M18 1v18" stroke="rgba(120,53,15,0.45)" strokeWidth="1" />
                <defs>
                  <linearGradient id="xrChipGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#fde68a" />
                    <stop offset="100%" stopColor="#d97706" />
                  </linearGradient>
                </defs>
              </svg>
              <span className="xr-vcard__net" dir="ltr">KAYAN PAY</span>
            </div>
            <div className="xr-vcard__num" dir="ltr">4242 •••• •••• 8091</div>
            <div className="xr-vcard__foot">
              <span>سارة العتيبي</span>
              <span dir="ltr">08/29</span>
            </div>
          </div>
          <div className="xr-vcard xr-vcard--back">
            <div className="xr-vcard__magstripe" aria-hidden="true" />
            <div className="xr-vcard__cvc-strip" dir="ltr">
              <span>CVC</span>
              <b>842</b>
            </div>
          </div>
        </div>
      </div>
      <div className="xr-glass-checkout__bar">
        <div className="xr-glass-checkout__steps" role="tablist" aria-label="خطوات البطاقة">
          {(['front', 'cvc', 'paid'] as const).map((st) => (
            <button
              key={st}
              type="button"
              className={focused === st ? 'is-active' : ''}
              onClick={() => setFocused(st)}
            >
              {st === 'front' ? 'الرقم' : st === 'cvc' ? 'CVC' : 'تأكيد'}
            </button>
          ))}
        </div>
        <button type="button" className={`xr-glass-checkout__cta${focused === 'paid' ? ' is-paid' : ''}`} onClick={cycle}>
          {focused === 'paid' ? 'تم الدفع' : 'دفع 149 SAR'}
        </button>
      </div>
    </div>
  );
}

/** #072 — Organic Fluid Symbiotic Morph Buttons */
function OrganicFluidButtonsPreview({ demo, mode }: { demo?: PreviewDemoState; mode?: 'card' | 'lab' }) {
  const [activeBtn, setActiveBtn] = useState(0);

  useEffect(() => {
    if (!demo?.active) return;
    setActiveBtn(demo.tick % 2);
  }, [demo?.active, demo?.tick]);

  return (
    <div className={`xr-organic-btns${labCls(mode)}`}>
      <button
        type="button"
        className={`xr-organic-btn xr-organic-btn--ember${activeBtn === 0 ? ' is-pulse' : ''}`}
        onClick={() => setActiveBtn(0)}
      >
        <span className="xr-organic-btn__blob" aria-hidden="true" />
        <span className="xr-organic-btn__sheen" aria-hidden="true" />
        <span className="xr-organic-btn__txt">انقر هنا</span>
      </button>
      <button
        type="button"
        className={`xr-organic-btn xr-organic-btn--obsidian${activeBtn === 1 ? ' is-pulse' : ''}`}
        onClick={() => setActiveBtn(1)}
      >
        <span className="xr-organic-btn__blob" aria-hidden="true" />
        <span className="xr-organic-btn__sheen" aria-hidden="true" />
        <span className="xr-organic-btn__txt">تفعيل حيوي</span>
      </button>
    </div>
  );
}

/** #079 — Morphing Sapphire Glass Login Portal */
function GlassLoginPortalPreview({ demo, mode }: { demo?: PreviewDemoState; mode?: 'card' | 'lab' }) {
  const [phase, setPhase] = useState<'seed' | 'open' | 'welcome'>('open');

  useEffect(() => {
    if (!demo?.active) return;
    const seq: Array<'seed' | 'open' | 'welcome'> = ['seed', 'open', 'welcome'];
    setPhase(seq[demo.tick % seq.length]);
  }, [demo?.active, demo?.tick]);

  return (
    <div className={`xr-login-portal is-${phase}${labCls(mode)}`}>
      {phase === 'seed' ? (
        <button
          type="button"
          className="xr-login-portal__seed"
          onClick={() => setPhase('open')}
          aria-label="فتح بوابة الدخول الزجاجية"
        >
          <span className="xr-login-portal__ring" aria-hidden="true" />
          <span className="xr-login-portal__orb" aria-hidden="true" />
        </button>
      ) : phase === 'welcome' ? (
        <button type="button" className="xr-login-portal__card is-welcome" onClick={() => setPhase('seed')}>
          <span className="xr-login-portal__ok" aria-hidden="true">
            <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4.5 10.5l3.5 3.5 7.5-8" />
            </svg>
          </span>
          <strong>مرحبًا بك في كيان</strong>
          <small>جلسة تجريبية آمنة</small>
        </button>
      ) : (
        <div className="xr-login-portal__card">
          <div className="xr-login-portal__head">
            <strong>أهلًا بعودتك</strong>
            <button type="button" className="xr-login-portal__close" onClick={() => setPhase('seed')} aria-label="طي">
              ×
            </button>
          </div>
          <div className="xr-login-portal__field" dir="ltr">name@kayan.sa</div>
          <div className="xr-login-portal__field" dir="ltr">••••••••••</div>
          <button type="button" className="xr-login-portal__submit" onClick={() => setPhase('welcome')}>
            تسجيل الدخول
          </button>
        </div>
      )}
    </div>
  );
}

/** #093 — macOS-Grade Pointer-Reactive Magnifying Floating Dock */
const DOCK_ITEMS = [
  { label: 'اليوم', color: '#0284c7', path: 'M10 3v2m0 10v2m7-7h-2M5 10H3m11.9-4.9l-1.4 1.4M6.5 13.5l-1.4 1.4m0-9.8l1.4 1.4m7 7l1.4 1.4M10 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6z' },
  { label: 'الاستوديو', color: '#7c3aed', path: 'M4 5h12v10H4zM8 5v10M12 9h4' },
  { label: 'التطبيقات', color: '#0d9488', path: 'M4 4h5v5H4zM11 4h5v5h-5zM4 11h5v5H4zM11 11h5v5h-5z' },
  { label: 'المتجر', color: '#ea580c', path: 'M5 7h10l1 9H4l1-9zm2.5 0a2.5 2.5 0 0 1 5 0' },
  { label: 'بحث', color: '#2563eb', path: 'M9 14a5 5 0 1 0 0-10 5 5 0 0 0 0 10zm7 2l-3.2-3.2' },
];

function MagnifyingFloatingDockPreview({ demo, mode }: { demo?: PreviewDemoState; mode?: 'card' | 'lab' }) {
  const [active, setActive] = useState(2);
  const [hovered, setHovered] = useState<number | null>(null);
  const dockRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!demo?.active || hovered !== null) return;
    setActive(demo.tick % DOCK_ITEMS.length);
  }, [demo?.active, demo?.tick, hovered]);

  const focusIdx = hovered !== null ? hovered : active;

  return (
    <div className={`xr-dock-stage${labCls(mode)}`}>
      <div className="xr-mag-dock__tooltip">{DOCK_ITEMS[focusIdx].label}</div>
      <div
        ref={dockRef}
        className="xr-mag-dock"
        role="tablist"
        aria-label="رصيف أيقونات عائم متفاعل"
        onMouseLeave={() => setHovered(null)}
      >
        {DOCK_ITEMS.map((item, i) => {
          const dist = Math.abs(focusIdx - i);
          const scale = dist === 0 ? 1.32 : dist === 1 ? 1.12 : 0.96;
          const lift = dist === 0 ? -11 : dist === 1 ? -5 : 0;
          return (
            <button
              key={item.label}
              type="button"
              role="tab"
              aria-selected={active === i}
              className={`xr-mag-dock__item${active === i ? ' is-active' : ''}`}
              style={{
                transform: `translateY(${lift}px) scale(${scale})`,
                ['--xr-dock-hue' as string]: item.color,
              }}
              onMouseEnter={() => setHovered(i)}
              onClick={() => setActive(i)}
              aria-label={item.label}
            >
              <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={item.path} />
              </svg>
              {active === i && <span className="xr-mag-dock__dot" aria-hidden="true" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export const CONTROLS_INTAKE_IDS = new Set<string>([
  'xr-dotmatrix-theme-switch',
  'xr-pixel-otp-verify',
  'xr-payment-checkout-morph',
  'xr-file-drop-upload',
  'xr-curved-glass-sidebar',
  'xr-glass-nav-radial-dial',
  'xr-glass-otp-portal',
  'xr-glass-navbar-pill',
  'xr-glass-editorial-menu',
  'xr-glass-card-checkout',
  'xr-organic-fluid-buttons',
  'xr-glass-login-portal',
  'xr-magnifying-floating-dock',
]);

export function ControlsIntakePreview({ id, mode, demo }: XrPreviewProps) {
  switch (id) {
    case 'xr-dotmatrix-theme-switch':
      return <DotMatrixThemeSwitchPreview demo={demo} mode={mode} />;
    case 'xr-pixel-otp-verify':
      return <PixelOtpVerifyPreview demo={demo} mode={mode} />;
    case 'xr-payment-checkout-morph':
      return <PaymentCheckoutMorphPreview demo={demo} mode={mode} />;
    case 'xr-file-drop-upload':
      return <FileDropUploadPreview demo={demo} mode={mode} />;
    case 'xr-curved-glass-sidebar':
      return <CurvedGlassSidebarPreview demo={demo} mode={mode} />;
    case 'xr-glass-nav-radial-dial':
      return <GlassNavRadialDialPreview demo={demo} mode={mode} />;
    case 'xr-glass-otp-portal':
      return <GlassOtpPortalPreview demo={demo} mode={mode} />;
    case 'xr-glass-navbar-pill':
      return <GlassNavbarPillPreview demo={demo} mode={mode} />;
    case 'xr-glass-editorial-menu':
      return <GlassEditorialMenuPreview demo={demo} mode={mode} />;
    case 'xr-glass-card-checkout':
      return <GlassCardCheckoutPreview demo={demo} mode={mode} />;
    case 'xr-organic-fluid-buttons':
      return <OrganicFluidButtonsPreview demo={demo} mode={mode} />;
    case 'xr-glass-login-portal':
      return <GlassLoginPortalPreview demo={demo} mode={mode} />;
    case 'xr-magnifying-floating-dock':
      return <MagnifyingFloatingDockPreview demo={demo} mode={mode} />;
    default:
      return null;
  }
}
