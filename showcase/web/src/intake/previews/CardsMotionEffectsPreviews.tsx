import React, { useEffect, useState } from 'react';
import type { PreviewDemoState } from '../../components/galleryMotionModel';

interface XrPreviewProps {
  id: string;
  mode?: 'card' | 'lab';
  demo?: PreviewDemoState;
}

const labCls = (mode?: 'card' | 'lab') => (mode === 'lab' ? ' xr-is-lab' : '');

/** #011 — Iridescent AI Orb Expanding into Live Analytics Suite */
function AiOrbDashboardPreview({ demo, mode }: { demo?: PreviewDemoState; mode?: 'card' | 'lab' }) {
  const [expanded, setExpanded] = useState(true);

  useEffect(() => {
    if (!demo?.active) return;
    setExpanded(demo.tick % 2 === 1);
  }, [demo?.active, demo?.tick]);

  return (
    <div
      className={`xr-ai-orb-dash${expanded ? ' is-expanded' : ''}${labCls(mode)}`}
      onClick={() => setExpanded((v) => !v)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setExpanded((v) => !v);
        }
      }}
      aria-label="تبديل كرة الذكاء الاصطناعي إلى لوحة تحليلات"
    >
      {!expanded ? (
        <div className="xr-ai-orb-dash__orb-wrap">
          <div className="xr-ai-orb-dash__orb-halo" aria-hidden="true">
            <span className="xr-ai-orb-dash__ring xr-ai-orb-dash__ring--a" />
            <span className="xr-ai-orb-dash__ring xr-ai-orb-dash__ring--b" />
            <span className="xr-ai-orb-dash__orb" />
          </div>
          <small>مساعد التحليلات الذكي</small>
        </div>
      ) : (
        <div className="xr-ai-orb-dash__grid">
          <div className="xr-ai-orb-dash__head">
            <span className="xr-ai-orb-dash__mini-orb" aria-hidden="true" />
            <strong>ملخّص الأداء الذكي</strong>
            <em dir="ltr">+24.6%</em>
          </div>
          <svg viewBox="0 0 200 38" className="xr-ai-orb-dash__spark" aria-hidden="true">
            <defs>
              <linearGradient id="xrOrbSpark" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--k-accent-1)" stopOpacity="0.38" />
                <stop offset="100%" stopColor="var(--k-accent-1)" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M2 30 Q 28 24, 52 26 T 104 16 T 156 12 T 198 5 L198 38 L2 38 Z" fill="url(#xrOrbSpark)" />
            <path d="M2 30 Q 28 24, 52 26 T 104 16 T 156 12 T 198 5" fill="none" stroke="var(--k-accent-1)" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="198" cy="5" r="3" fill="var(--k-accent-1)" />
          </svg>
          <div className="xr-ai-orb-dash__kpis">
            <div>
              <span>الإيراد</span>
              <b dir="ltr">48.2K</b>
            </div>
            <div>
              <span>الطلبات</span>
              <b dir="ltr">1,240</b>
            </div>
            <div>
              <span>التحويل</span>
              <b dir="ltr">4.8%</b>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/** #013 — Tactile Stitched-Leather Skeuomorphism Panel */
function TactileLeatherPanelPreview({ demo, mode }: { demo?: PreviewDemoState; mode?: 'card' | 'lab' }) {
  const [tab, setTab] = useState(0);
  const tabs = [
    { label: 'الرئيسية', stat: '82%', sub: 'معدل الإنجاز الأسبوعي', w1: '84%', w2: '58%' },
    { label: 'المهام', stat: '14/18', sub: 'المهام المكتملة اليوم', w1: '78%', w2: '90%' },
    { label: 'المحفظة', stat: '9,420', sub: 'الرصيد المخصّص (SAR)', w1: '92%', w2: '50%' },
  ];

  useEffect(() => {
    if (!demo?.active) return;
    setTab(demo.tick % tabs.length);
  }, [demo?.active, demo?.tick]);

  const current = tabs[tab];

  return (
    <div className={`xr-leather-shell${labCls(mode)}`}>
      <div className="xr-leather-stitch" aria-hidden="true" />
      <div className="xr-leather-rail">
        {tabs.map((item, i) => (
          <button
            key={item.label}
            type="button"
            className={`xr-leather-btn${tab === i ? ' is-active' : ''}`}
            onClick={() => setTab(i)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="xr-leather-paper">
        <div className="xr-leather-paper__head">
          <span className="xr-leather-paper__eyebrow">{current.label}</span>
          <b dir="ltr">{current.stat}</b>
        </div>
        <small>{current.sub}</small>
        <div className="xr-leather-paper__bars" aria-hidden="true">
          <span style={{ width: current.w1 }} />
          <span style={{ width: current.w2 }} />
        </div>
      </div>
    </div>
  );
}

/** #019 — Particle-Dispersion Edge Metric Carousel */
const PCAR_PARTICLES = [
  [12, 8], [28, 4], [52, 6], [76, 4], [96, 10],
  [8, 36], [108, 28], [6, 68], [112, 64],
  [18, 98], [46, 104], [82, 102], [104, 94],
];

function ParticleCardCarouselPreview({ demo, mode }: { demo?: PreviewDemoState; mode?: 'card' | 'lab' }) {
  const [idx, setIdx] = useState(0);
  const slides = [
    { val: '2.8x', label: 'سرعة الاستجابة', trend: 'M4 18 L18 14 L32 16 L46 8 L60 4', tone: 'teal' },
    { val: '212°', label: 'التوازن الحراري', trend: 'M4 16 L18 11 L32 13 L46 6 L60 9', tone: 'violet' },
    { val: '99.4%', label: 'استقرار النظام', trend: 'M4 14 L18 12 L32 9 L46 7 L60 4', tone: 'amber' },
  ];

  useEffect(() => {
    if (!demo?.active) return;
    setIdx(demo.tick % slides.length);
  }, [demo?.active, demo?.tick]);

  return (
    <div className={`xr-pcar${labCls(mode)}`}>
      {slides.map((s, i) => {
        const offset = (i - idx + slides.length) % slides.length;
        const pos = offset === 0 ? 'center' : offset === 1 ? 'right' : 'left';
        return (
          <button
            key={s.val}
            type="button"
            className={`xr-pcar__card is-${pos} is-${s.tone}`}
            onClick={() => setIdx(i)}
            aria-label={s.label}
          >
            {pos === 'center' && (
              <svg viewBox="0 0 120 110" className="xr-pcar__dust" aria-hidden="true">
                {PCAR_PARTICLES.map(([x, y], pIdx) => (
                  <circle key={pIdx} cx={x} cy={y} r={pIdx % 3 === 0 ? 1.5 : 1} />
                ))}
              </svg>
            )}
            <strong dir="ltr">{s.val}</strong>
            <span>{s.label}</span>
            <svg viewBox="0 0 64 22" width="60" height="18" className="xr-pcar__spark" aria-hidden="true">
              <path d={s.trend} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        );
      })}
    </div>
  );
}

/** #046 — 3-Tier Multi-Style Glassy Navigation Docks */
const MULTI_DOCK_ITEMS = [
  { label: 'الرئيسية', path: 'M4 9l6-5 6 5v7a1 1 0 0 1-1 1h-3v-4H8v4H5a1 1 0 0 1-1-1V9z' },
  { label: 'المتجر', path: 'M5 7h10l1 9H4l1-9zm2.5 0a2.5 2.5 0 0 1 5 0' },
  { label: 'الخدمات', path: 'M4 4h5v5H4zM11 4h5v5h-5zM4 11h5v5H4zM11 11h5v5h-5z' },
  { label: 'الحساب', path: 'M10 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm-6 8a6 6 0 0 1 12 0' },
];

function MultiDockNavTabsPreview({ demo, mode }: { demo?: PreviewDemoState; mode?: 'card' | 'lab' }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!demo?.active) return;
    setActive(demo.tick % MULTI_DOCK_ITEMS.length);
  }, [demo?.active, demo?.tick]);

  return (
    <div className={`xr-multidock${labCls(mode)}`}>
      <div className="xr-multidock__row xr-multidock__row--solid" role="tablist" aria-label="شريط تبويب متكامل">
        {MULTI_DOCK_ITEMS.map((item, i) => (
          <button
            key={item.label}
            type="button"
            role="tab"
            aria-selected={active === i}
            className={`xr-multidock__btn${active === i ? ' is-active' : ''}`}
            onClick={() => setActive(i)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="xr-multidock__row xr-multidock__row--pill" role="tablist" aria-label="رصيف أيقونات قابل للتمدد">
        {MULTI_DOCK_ITEMS.map((item, i) => (
          <button
            key={item.label}
            type="button"
            role="tab"
            aria-selected={active === i}
            className={`xr-multidock__icon${active === i ? ' is-active' : ''}`}
            onClick={() => setActive(i)}
            aria-label={item.label}
          >
            <svg viewBox="0 0 20 20" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d={item.path} />
            </svg>
            {active === i && <small>{item.label}</small>}
          </button>
        ))}
      </div>
      <div className="xr-multidock__row xr-multidock__row--glass" role="tablist" aria-label="شريط كرات زجاجي">
        {MULTI_DOCK_ITEMS.map((item, i) => (
          <button
            key={item.label}
            type="button"
            role="tab"
            aria-selected={active === i}
            className={`xr-multidock__orb${active === i ? ' is-active' : ''}`}
            onClick={() => setActive(i)}
            aria-label={item.label}
          >
            <svg viewBox="0 0 20 20" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d={item.path} />
            </svg>
          </button>
        ))}
      </div>
    </div>
  );
}

/** #062 — Soft 3D Claymorphism Cards */
function ClaymorphismCardsPreview({ demo, mode }: { demo?: PreviewDemoState; mode?: 'card' | 'lab' }) {
  const [view, setView] = useState<'overview' | 'deals'>('overview');

  useEffect(() => {
    if (!demo?.active) return;
    setView(demo.tick % 2 === 1 ? 'deals' : 'overview');
  }, [demo?.active, demo?.tick]);

  return (
    <div className={`xr-clay-stage${labCls(mode)}`}>
      <div className="xr-clay-tabs" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={view === 'overview'}
          className={`xr-clay-tab${view === 'overview' ? ' is-active' : ''}`}
          onClick={() => setView('overview')}
        >
          اللوحة
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={view === 'deals'}
          className={`xr-clay-tab${view === 'deals' ? ' is-active' : ''}`}
          onClick={() => setView('deals')}
        >
          الصفقات
        </button>
      </div>
      <div className="xr-clay-cards">
        <div className="xr-clay-card is-primary">
          <span className="xr-clay-card__puck" aria-hidden="true">
            <svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M4 14l4-4 3 3 5-6" />
            </svg>
          </span>
          <span>{view === 'overview' ? 'المبيعات' : 'صفقات نشطة'}</span>
          <strong dir="ltr">{view === 'overview' ? '122K' : '38'}</strong>
        </div>
        <div className="xr-clay-card is-mint">
          <span className="xr-clay-card__puck" aria-hidden="true">
            <svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 10.5l3.2 3.2L15 7" />
            </svg>
          </span>
          <span>{view === 'overview' ? 'النمو' : 'الإغلاق'}</span>
          <strong dir="ltr">{view === 'overview' ? '+25.8%' : '91%'}</strong>
        </div>
      </div>
    </div>
  );
}

/** #071 — Interactive Horizontal Wardrobe Rail Selector (Sculpted SVG Garments) */
const GARMENTS = [
  { name: 'معطف كتان', price: '340 SAR', fill: '#d6bc96', stroke: '#a18155', path: 'M14 8 L22 4 L30 8 L38 15 L33 21 L30 18 L30 44 L14 44 L14 18 L11 21 L6 15 Z' },
  { name: 'سترة صوف', price: '420 SAR', fill: '#334155', stroke: '#64748b', path: 'M14 8 L22 5 L30 8 L39 14 L34 22 L30 19 L30 40 L14 40 L14 19 L10 22 L5 14 Z' },
  { name: 'جاكيت يومي', price: '290 SAR', fill: '#0f766e', stroke: '#2dd4bf', path: 'M15 8 L22 5 L29 8 L38 16 L33 22 L29 19 L29 38 L15 38 L15 19 L11 22 L6 16 Z' },
  { name: 'كنزة خفيفة', price: '210 SAR', fill: '#b45309', stroke: '#f59e0b', path: 'M15 9 L22 6 L29 9 L37 16 L32 22 L29 19 L29 36 L15 36 L15 19 L12 22 L7 16 Z' },
];

function WardrobeRailSelectorPreview({ demo, mode }: { demo?: PreviewDemoState; mode?: 'card' | 'lab' }) {
  const [selected, setSelected] = useState(1);

  useEffect(() => {
    if (!demo?.active) return;
    setSelected(demo.tick % GARMENTS.length);
  }, [demo?.active, demo?.tick]);

  return (
    <div className={`xr-wardrobe${labCls(mode)}`}>
      <div className="xr-wardrobe__rod" aria-hidden="true" />
      <div className="xr-wardrobe__items">
        {GARMENTS.map((g, i) => (
          <button
            key={g.name}
            type="button"
            className={`xr-wardrobe__item${selected === i ? ' is-selected' : ''}`}
            onClick={() => setSelected(i)}
            aria-pressed={selected === i}
            aria-label={g.name}
          >
            <svg viewBox="0 0 44 50" width="44" height="50" aria-hidden="true">
              <path d="M22 1 C24.5 1 25.5 3.8 22 5.5 L12 10 M22 5.5 L32 10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />
              <path d={g.path} fill={g.fill} stroke={g.stroke} strokeWidth="1.2" strokeLinejoin="round" />
              <path d="M22 8 V42" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
            </svg>
          </button>
        ))}
      </div>
      <div className="xr-wardrobe__meta">
        <strong>{GARMENTS[selected].name}</strong>
        <span aria-hidden="true">·</span>
        <span className="xr-wardrobe__price" dir="ltr">{GARMENTS[selected].price}</span>
      </div>
    </div>
  );
}

/** #090 — 64-Point 3D Fibonacci-Lattice Luminous Particle Dispersion Sphere */
const FIB_POINTS = Array.from({ length: 64 }, (_, i) => {
  const phi = Math.acos(1 - (2 * (i + 0.5)) / 64);
  const theta = Math.PI * (1 + Math.sqrt(5)) * i;
  const x = Math.sin(phi) * Math.cos(theta);
  const y = Math.cos(phi);
  const z = Math.sin(phi) * Math.sin(theta);
  return { x, y, z, i };
});

function ParticleSphereEffectPreview({ demo, mode }: { demo?: PreviewDemoState; mode?: 'card' | 'lab' }) {
  const [dispersed, setDispersed] = useState(false);
  const [angle, setAngle] = useState(0);

  useEffect(() => {
    if (!demo?.active) return;
    setDispersed(demo.tick % 2 === 1);
    setAngle((a) => a + 0.55);
  }, [demo?.active, demo?.tick]);

  const cosA = Math.cos(angle);
  const sinA = Math.sin(angle);

  const projected = FIB_POINTS.map((p) => {
    const rx = p.x * cosA - p.z * sinA;
    const rz = p.x * sinA + p.z * cosA;
    const spread = dispersed ? 1.55 + ((p.i % 5) * 0.14) : 1;
    const cx = 70 + rx * 38 * spread;
    const cy = 54 + p.y * 38 * (dispersed ? 1.25 : 1);
    const depth = (rz + 1) / 2;
    return {
      cx,
      cy,
      r: 0.95 + depth * 1.45,
      opacity: 0.28 + depth * 0.72,
      front: rz > 0,
    };
  });

  return (
    <button
      type="button"
      className={`xr-psphere${dispersed ? ' is-dispersed' : ''}${labCls(mode)}`}
      onClick={() => {
        setDispersed((v) => !v);
        setAngle((a) => a + 0.6);
      }}
      aria-label="تبديل تبدّد وتجمّع كرة الجسيمات ثلاثية الأبعاد"
    >
      <svg viewBox="0 0 140 108" width="160" height="122" aria-hidden="true">
        <defs>
          <radialGradient id="xrSphereCore" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={dispersed ? '#a78bfa' : '#38bdf8'} stopOpacity="0.28" />
            <stop offset="100%" stopColor="#020617" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="70" cy="54" r="46" fill="url(#xrSphereCore)" />
        {projected.map((d, i) => (
          <circle
            key={i}
            cx={d.cx}
            cy={d.cy}
            r={d.r}
            opacity={d.opacity}
            className={`xr-psphere__dot${d.front ? ' is-front' : ''}`}
          />
        ))}
      </svg>
      <span>{dispersed ? 'تبدّد سديمي' : 'تجمّع كروي ثلاثي الأبعاد'}</span>
    </button>
  );
}

/** #092 — 5-Card 3D Glassy Coverflow Stack with Geometric Artwork */
const COVERFLOW_ITEMS = [
  { title: 'موجة صافية', tag: '01', tone: 'rose', shape: 'circle' },
  { title: 'مسار كوني', tag: '02', tone: 'gold', shape: 'diamond' },
  { title: 'عمق زجاجي', tag: '03', tone: 'cyan', shape: 'rings' },
  { title: 'أفق ليلي', tag: '04', tone: 'violet', shape: 'bars' },
  { title: 'ضوء أخضر', tag: '05', tone: 'emerald', shape: 'grid' },
];

function GlassCoverflowCarouselPreview({ demo, mode }: { demo?: PreviewDemoState; mode?: 'card' | 'lab' }) {
  const [idx, setIdx] = useState(2);

  useEffect(() => {
    if (!demo?.active) return;
    setIdx(demo.tick % COVERFLOW_ITEMS.length);
  }, [demo?.active, demo?.tick]);

  return (
    <div className={`xr-coverflow-wrap${labCls(mode)}`}>
      <div className="xr-coverflow">
        {COVERFLOW_ITEMS.map((item, i) => {
          const diff = i - idx;
          if (Math.abs(diff) > 2) return null;
          const x = diff * 54;
          const rotY = diff * -28;
          const scale = diff === 0 ? 1 : Math.abs(diff) === 1 ? 0.84 : 0.7;
          const zIndex = 5 - Math.abs(diff);
          const opacity = diff === 0 ? 1 : Math.abs(diff) === 1 ? 0.82 : 0.5;
          return (
            <button
              key={item.tag}
              type="button"
              className={`xr-coverflow__card is-${item.tone}${diff === 0 ? ' is-center' : ''}`}
              style={{
                transform: `translateX(${x}px) rotateY(${rotY}deg) scale(${scale})`,
                zIndex,
                opacity,
              }}
              onClick={() => setIdx(i)}
            >
              <svg viewBox="0 0 40 40" width="32" height="32" className="xr-coverflow__art" aria-hidden="true">
                {item.shape === 'circle' && <circle cx="20" cy="20" r="13" fill="none" stroke="currentColor" strokeWidth="2.4" />}
                {item.shape === 'diamond' && <rect x="11" y="11" width="18" height="18" rx="3" transform="rotate(45 20 20)" fill="none" stroke="currentColor" strokeWidth="2.4" />}
                {item.shape === 'rings' && (
                  <>
                    <circle cx="16" cy="20" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
                    <circle cx="24" cy="20" r="9" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.65" />
                  </>
                )}
                {item.shape === 'bars' && <path d="M10 28V16M17 28V10M24 28V14M31 28V18" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />}
                {item.shape === 'grid' && <path d="M11 11h7v7h-7zM22 11h7v7h-7zM11 22h7v7h-7zM22 22h7v7h-7z" fill="currentColor" opacity="0.85" />}
              </svg>
              <em dir="ltr">{item.tag}</em>
              <strong>{item.title}</strong>
            </button>
          );
        })}
      </div>
      <div className="xr-coverflow__dots" aria-hidden="true">
        {COVERFLOW_ITEMS.map((item, i) => (
          <span key={item.tag} className={idx === i ? 'is-active' : ''} />
        ))}
      </div>
    </div>
  );
}

/** #095 — Thermal Receipt Printer with Serrated Tear & Vector Barcode */
function ThermalReceiptPrinterPreview({ demo, mode }: { demo?: PreviewDemoState; mode?: 'card' | 'lab' }) {
  const [state, setState] = useState<'idle' | 'printing' | 'torn'>('printing');

  useEffect(() => {
    if (!demo?.active) return;
    const seq: Array<'idle' | 'printing' | 'torn'> = ['idle', 'printing', 'torn'];
    setState(seq[demo.tick % seq.length]);
  }, [demo?.active, demo?.tick]);

  const cycle = () =>
    setState((s) => (s === 'idle' ? 'printing' : s === 'printing' ? 'torn' : 'idle'));

  return (
    <div className={`xr-printer is-${state}${labCls(mode)}`}>
      <div className="xr-printer__housing">
        <span className="xr-printer__model" dir="ltr">KAYAN POS-80</span>
        <span className="xr-printer__led" aria-hidden="true" />
      </div>
      <div className="xr-printer__slot-lip" aria-hidden="true" />
      <div className="xr-printer__paper" aria-live="polite">
        <div className="xr-printer__paper-head">
          <strong>محمصة كيان</strong>
          <small dir="ltr">#0418</small>
        </div>
        <div className="xr-printer__line">
          <span>قهوة مقطّرة V60</span>
          <b dir="ltr">24.00</b>
        </div>
        <div className="xr-printer__line is-total">
          <span>الإجمالي</span>
          <b dir="ltr">24.00 SAR</b>
        </div>
        <svg viewBox="0 0 100 14" width="100%" height="12" className="xr-printer__barcode" aria-hidden="true">
          {[4, 8, 11, 16, 20, 22, 27, 31, 35, 38, 43, 47, 51, 56, 59, 64, 68, 73, 76, 81, 86, 90, 94].map((x, idx) => (
            <rect key={x} x={x} y="1" width={idx % 3 === 0 ? 2.4 : 1.2} height="12" fill="#1e293b" />
          ))}
        </svg>
      </div>
      <button type="button" className="xr-printer__btn" onClick={cycle}>
        {state === 'idle' ? 'طباعة الإيصال' : state === 'printing' ? 'قصّ الإيصال' : 'طباعة جديدة'}
      </button>
    </div>
  );
}

/** #097 — Basketball Hoop-Shot Upload Loader (Pure Custom Vector SVG Arc & Net) */
function HoopShotUploadPreview({ demo, mode }: { demo?: PreviewDemoState; mode?: 'card' | 'lab' }) {
  const [shot, setShot] = useState(1);

  useEffect(() => {
    if (!demo?.active) return;
    setShot(demo.tick);
  }, [demo?.active, demo?.tick]);

  const scoring = shot % 2 === 1;
  const uploadedCount = Math.max(1, Math.floor(shot / 2) + 1);

  return (
    <button
      type="button"
      className={`xr-hoop-upload${scoring ? ' is-scoring' : ''}${labCls(mode)}`}
      onClick={() => setShot((s) => s + 1)}
      aria-label="تجربة رفع ملف برمية سلة"
    >
      <div className="xr-hoop-upload__head">
        <span>رفع الملفات</span>
        <em dir="ltr">{uploadedCount} ملفات</em>
      </div>
      <div className="xr-hoop-upload__arena" aria-hidden="true">
        <svg viewBox="0 0 200 76" width="100%" height="76" className="xr-hoop-upload__svg">
          <path d="M32 54 Q 96 2 152 34" fill="none" stroke="var(--k-accent-1)" strokeWidth="1.4" strokeDasharray="3 4" opacity="0.45" />
          <g className="xr-hoop-upload__file">
            <rect x="20" y="38" width="22" height="26" rx="4" fill="var(--k-surface-1)" stroke="var(--k-accent-1)" strokeWidth="1.8" />
            <path d="M25 46h12M25 51h9M25 56h6" stroke="var(--k-accent-1)" strokeWidth="1.5" strokeLinecap="round" />
          </g>
          <g className="xr-hoop-upload__hoop">
            <rect x="164" y="10" width="24" height="36" rx="4" fill="var(--k-surface-1)" stroke="var(--k-border)" strokeWidth="2" />
            <rect x="170" y="20" width="12" height="12" rx="1.5" fill="none" stroke="#f97316" strokeWidth="1.4" />
            <line x1="142" y1="34" x2="165" y2="34" stroke="#f97316" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M144 35 L148 54 L160 54 L164 35 M149 35 L151 54 M159 35 L157 54 M146 44 H162" fill="none" stroke="var(--k-text-muted)" strokeWidth="1.2" className="xr-hoop-upload__net-svg" />
          </g>
        </svg>
      </div>
    </button>
  );
}

/** #112 — Hanging Lanyard Pendulum Badge with Holographic Pass & QR SVG */
function HangingLanyardBadgePreview({ demo, mode }: { demo?: PreviewDemoState; mode?: 'card' | 'lab' }) {
  const [swing, setSwing] = useState(1);

  useEffect(() => {
    if (!demo?.active) return;
    setSwing(demo.tick % 3);
  }, [demo?.active, demo?.tick]);

  return (
    <button
      type="button"
      className={`xr-lanyard-stage is-swing-${swing}${labCls(mode)}`}
      onClick={() => setSwing((s) => (s + 1) % 3)}
      aria-label="تحريك البطاقة المعلّقة"
    >
      <span className="xr-lanyard__strap" aria-hidden="true" />
      <span className="xr-lanyard__clip" aria-hidden="true" />
      <div className="xr-lanyard__badge">
        <span className="xr-lanyard__slot" aria-hidden="true" />
        <span className="xr-lanyard__sheen" aria-hidden="true" />
        <div className="xr-lanyard__row">
          <div>
            <span className="xr-lanyard__kicker">مؤتمر التصميم</span>
            <strong>نورة الشمري</strong>
            <small>متحدّث رئيسي · كيان</small>
          </div>
          <svg viewBox="0 0 24 24" width="24" height="24" className="xr-lanyard__qr" aria-hidden="true">
            <path d="M2 2h7v7H2zM4 4v3h3V4zM15 2h7v7h-7zM17 4v3h3V4zM2 15h7v7H2zM4 17v3h3v-3zM12 12h3v3h-3zM16 15h3v3h-3zM19 19h3v3h-3zM12 19h4v3h-4z" fill="currentColor" />
          </svg>
        </div>
      </div>
    </button>
  );
}

/** #113 — Pointer-Spotlight Glowing Interactive Pricing Cards */
function InteractivePricingCardsPreview({ demo, mode }: { demo?: PreviewDemoState; mode?: 'card' | 'lab' }) {
  const [plan, setPlan] = useState<'team' | 'enterprise'>('enterprise');
  const [annual, setAnnual] = useState(true);

  useEffect(() => {
    if (!demo?.active) return;
    setPlan(demo.tick % 2 === 0 ? 'team' : 'enterprise');
  }, [demo?.active, demo?.tick]);

  return (
    <div className={`xr-pricing-wrap${labCls(mode)}`}>
      <div className="xr-pricing__cycle" role="tablist" aria-label="دورة الفوترة">
        <button type="button" role="tab" aria-selected={!annual} className={!annual ? 'is-active' : ''} onClick={() => setAnnual(false)}>
          شهري
        </button>
        <button type="button" role="tab" aria-selected={annual} className={annual ? 'is-active' : ''} onClick={() => setAnnual(true)}>
          سنوي -20%
        </button>
      </div>
      <div className="xr-pricing">
        <button
          type="button"
          className={`xr-pricing__card${plan === 'team' ? ' is-selected' : ''}`}
          onClick={() => setPlan('team')}
        >
          <span>للفرق الناشئة</span>
          <strong dir="ltr">{annual ? '239' : '299'} SAR</strong>
          <small>١٠ مقاعد · تصدير CSS</small>
        </button>
        <button
          type="button"
          className={`xr-pricing__card${plan === 'enterprise' ? ' is-selected' : ''}`}
          onClick={() => setPlan('enterprise')}
        >
          <span>للمؤسسات</span>
          <strong dir="ltr">{annual ? '710' : '890'} SAR</strong>
          <small>سمات غير محدودة</small>
        </button>
      </div>
    </div>
  );
}

/** #114 — Eye-Tracking Expressive Geometric Mascots Login */
function MascotPeekLoginPreview({ demo, mode }: { demo?: PreviewDemoState; mode?: 'card' | 'lab' }) {
  const [field, setField] = useState<'email' | 'password'>('email');
  const [gaze, setGaze] = useState({ x: 0, y: 1.5 });

  useEffect(() => {
    if (!demo?.active) return;
    const next = demo.tick % 2 === 1 ? 'password' : 'email';
    setField(next);
    setGaze(next === 'email' ? { x: (demo.tick % 3) - 1, y: 1.8 } : { x: 0, y: 0 });
  }, [demo?.active, demo?.tick]);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (field === 'password') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 4;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 3;
    setGaze({ x: Math.max(-2.2, Math.min(2.2, nx)), y: Math.max(-1.8, Math.min(2.2, ny)) });
  };

  return (
    <div className={`xr-mascot-login is-${field}${labCls(mode)}`} onMouseMove={handleMove}>
      <svg viewBox="0 0 180 62" width="168" height="58" className="xr-mascot-login__svg" aria-hidden="true">
        {/* Mint Mascot */}
        <g transform={field === 'password' ? 'translate(0, 4)' : 'translate(0, 0)'}>
          <rect x="20" y="18" width="42" height="44" rx="16" fill="#10b981" />
          {field === 'password' ? (
            <>
              <path d="M30 34 Q34 38 38 34 M44 34 Q48 38 52 34" fill="none" stroke="#064e3b" strokeWidth="2.2" strokeLinecap="round" />
              <rect x="25" y="42" width="12" height="8" rx="4" fill="#34d399" />
              <rect x="45" y="42" width="12" height="8" rx="4" fill="#34d399" />
            </>
          ) : (
            <>
              <circle cx="34" cy="34" r="5" fill="#fff" />
              <circle cx="48" cy="34" r="5" fill="#fff" />
              <circle cx={34 + gaze.x} cy={34 + gaze.y} r="2.3" fill="#0f172a" />
              <circle cx={48 + gaze.x} cy={34 + gaze.y} r="2.3" fill="#0f172a" />
            </>
          )}
        </g>
        {/* Amber Tall Center Mascot */}
        <g transform={field === 'password' ? 'translate(0, 3)' : 'translate(0, 0)'}>
          <rect x="68" y="6" width="44" height="56" rx="18" fill="#f59e0b" />
          {field === 'password' ? (
            <>
              <path d="M78 26 Q82 30 86 26 M94 26 Q98 30 102 26" fill="none" stroke="#451a03" strokeWidth="2.3" strokeLinecap="round" />
              <rect x="74" y="34" width="13" height="9" rx="4.5" fill="#fbbf24" />
              <rect x="93" y="34" width="13" height="9" rx="4.5" fill="#fbbf24" />
            </>
          ) : (
            <>
              <circle cx="82" cy="26" r="5.4" fill="#fff" />
              <circle cx="98" cy="26" r="5.4" fill="#fff" />
              <circle cx={82 + gaze.x} cy={26 + gaze.y} r="2.5" fill="#0f172a" />
              <circle cx={98 + gaze.x} cy={26 + gaze.y} r="2.5" fill="#0f172a" />
              <path d="M85 37 Q90 41 95 37" fill="none" stroke="#451a03" strokeWidth="2" strokeLinecap="round" />
            </>
          )}
        </g>
        {/* Sky Mascot */}
        <g transform={field === 'password' ? 'translate(0, 4)' : 'translate(0, 0)'}>
          <rect x="118" y="20" width="42" height="42" rx="16" fill="#0ea5e9" />
          {field === 'password' ? (
            <path d="M128 36 Q132 40 136 36 M142 36 Q146 40 150 36" fill="none" stroke="#082f49" strokeWidth="2.2" strokeLinecap="round" />
          ) : (
            <>
              <circle cx="132" cy="36" r="5" fill="#fff" />
              <circle cx="146" cy="36" r="5" fill="#fff" />
              <circle cx={132 + gaze.x} cy={36 + gaze.y} r="2.3" fill="#0f172a" />
              <circle cx={146 + gaze.x} cy={36 + gaze.y} r="2.3" fill="#0f172a" />
            </>
          )}
        </g>
      </svg>
      <div className="xr-mascot-login__form">
        <button
          type="button"
          className={`xr-mascot-login__input${field === 'email' ? ' is-focus' : ''}`}
          onClick={() => setField('email')}
        >
          <span>البريد الإلكتروني</span>
          <small dir="ltr">name@kayan.sa</small>
        </button>
        <button
          type="button"
          className={`xr-mascot-login__input${field === 'password' ? ' is-focus' : ''}`}
          onClick={() => setField('password')}
        >
          <span>كلمة المرور</span>
          <small>{field === 'password' ? 'أعين مغلقة' : '••••••••'}</small>
        </button>
      </div>
    </div>
  );
}

/** #126 — Fly-to-Cart Spring Morph Product Card (Sculpted Sneaker SVG) */
function FlyToCartCardPreview({ demo, mode }: { demo?: PreviewDemoState; mode?: 'card' | 'lab' }) {
  const [added, setAdded] = useState(false);
  const [tone, setTone] = useState<'sky' | 'ember'>('sky');

  useEffect(() => {
    if (!demo?.active) return;
    setAdded(demo.tick % 2 === 1);
  }, [demo?.active, demo?.tick]);

  const accent = tone === 'sky' ? '#0284c7' : '#ea580c';

  return (
    <div className={`xr-flycart${added ? ' is-added' : ''}${labCls(mode)}`}>
      <div className="xr-flycart__stage">
        <span className="xr-flycart__shoe" aria-hidden="true">
          <svg viewBox="0 0 96 46" width="84" height="40">
            <path d="M12 34 C12 22 24 14 34 14 L46 22 C58 24 72 25 82 30 C86 32 86 38 80 38 H16 C13 38 12 36 12 34 Z" fill={accent} />
            <path d="M14 36 H82 C83 39 80 41 76 41 H18 C14 41 13 38 14 36 Z" fill="#f8fafc" />
            <path d="M36 18 L44 23 M42 19 L50 24" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" opacity="0.85" />
          </svg>
        </span>
        <span className="xr-flycart__flyer" style={{ background: accent }} aria-hidden="true" />
        <span className="xr-flycart__cart" aria-live="polite">
          <svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 4h2l1.8 8.5h8.7L17 6.5H6.2" />
            <circle cx="8" cy="16" r="1.2" />
            <circle cx="14.5" cy="16" r="1.2" />
          </svg>
          <b dir="ltr">{added ? '1' : '0'}</b>
        </span>
      </div>
      <div className="xr-flycart__meta">
        <div>
          <strong>حذاء جري خفيف</strong>
          <div className="xr-flycart__swatches">
            <button type="button" className={`xr-swatch is-sky${tone === 'sky' ? ' is-on' : ''}`} onClick={() => setTone('sky')} aria-label="لون أزرق" />
            <button type="button" className={`xr-swatch is-ember${tone === 'ember' ? ' is-on' : ''}`} onClick={() => setTone('ember')} aria-label="لون برتقالي" />
          </div>
        </div>
        <span className="xr-flycart__price" dir="ltr">249 SAR</span>
      </div>
      <button
        type="button"
        className={`xr-flycart__btn${added ? ' is-added' : ''}`}
        onClick={() => setAdded((v) => !v)}
      >
        {added ? 'تمت الإضافة للسلة' : 'أضف إلى السلة'}
      </button>
    </div>
  );
}

export const CARDS_MOTION_EFFECTS_INTAKE_IDS = new Set<string>([
  'xr-ai-orb-dashboard',
  'xr-tactile-leather-panel',
  'xr-particle-card-carousel',
  'xr-multi-dock-nav-tabs',
  'xr-claymorphism-cards',
  'xr-wardrobe-rail-selector',
  'xr-particle-sphere-effect',
  'xr-glass-coverflow-carousel',
  'xr-thermal-receipt-printer',
  'xr-hoop-shot-upload',
  'xr-hanging-lanyard-badge',
  'xr-interactive-pricing-cards',
  'xr-mascot-peek-login',
  'xr-fly-to-cart-card',
]);

export function CardsMotionEffectsIntakePreview({ id, mode, demo }: XrPreviewProps) {
  switch (id) {
    case 'xr-ai-orb-dashboard':
      return <AiOrbDashboardPreview demo={demo} mode={mode} />;
    case 'xr-tactile-leather-panel':
      return <TactileLeatherPanelPreview demo={demo} mode={mode} />;
    case 'xr-particle-card-carousel':
      return <ParticleCardCarouselPreview demo={demo} mode={mode} />;
    case 'xr-multi-dock-nav-tabs':
      return <MultiDockNavTabsPreview demo={demo} mode={mode} />;
    case 'xr-claymorphism-cards':
      return <ClaymorphismCardsPreview demo={demo} mode={mode} />;
    case 'xr-wardrobe-rail-selector':
      return <WardrobeRailSelectorPreview demo={demo} mode={mode} />;
    case 'xr-particle-sphere-effect':
      return <ParticleSphereEffectPreview demo={demo} mode={mode} />;
    case 'xr-glass-coverflow-carousel':
      return <GlassCoverflowCarouselPreview demo={demo} mode={mode} />;
    case 'xr-thermal-receipt-printer':
      return <ThermalReceiptPrinterPreview demo={demo} mode={mode} />;
    case 'xr-hoop-shot-upload':
      return <HoopShotUploadPreview demo={demo} mode={mode} />;
    case 'xr-hanging-lanyard-badge':
      return <HangingLanyardBadgePreview demo={demo} mode={mode} />;
    case 'xr-interactive-pricing-cards':
      return <InteractivePricingCardsPreview demo={demo} mode={mode} />;
    case 'xr-mascot-peek-login':
      return <MascotPeekLoginPreview demo={demo} mode={mode} />;
    case 'xr-fly-to-cart-card':
      return <FlyToCartCardPreview demo={demo} mode={mode} />;
    default:
      return null;
  }
}
