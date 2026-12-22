import React, { useEffect, useRef, useState } from 'react';
import type { PreviewDemoState } from '../../components/galleryMotionModel';

export const RVIOS_EXTRACTED_IDS = new Set([
  'rvs-organic-marble-canvas',
  'rvs-floating-proof-hero',
  'rvs-live-stores-marquee',
  'rvs-template-shelf-grid',
  'rvx-spatial-cube-hero',
  'rvx-word-scroll-reveal',
  'rvx-services-uptime-accordion',
]);

function labCls(mode?: 'card' | 'lab') {
  return mode === 'lab' ? ' sx-is-lab' : '';
}

/* =========================================================================
   10. RVIOS Store — #rvs-organic-marble-canvas
   Real Procedural Canvas Marble/Silk Fluid Field + Film Grain Overlay
   ========================================================================= */
const MARBLE_PALETTES = [
  { id: 'crimson', label: 'رخامي قرمزي', c1: '#b91c1c', c2: '#fb7185', bg: '#fff5f2' },
  { id: 'amber', label: 'رملي دافئ', c1: '#b45309', c2: '#fbbf24', bg: '#fffbeb' },
  { id: 'ocean', label: 'أطلسي عميق', c1: '#0369a1', c2: '#38bdf8', bg: '#f0f9ff' },
];

function RviosOrganicMarbleCanvas({
  demo,
  mode,
}: {
  demo?: PreviewDemoState;
  mode?: 'card' | 'lab';
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [palIdx, setPalIdx] = useState(0);

  useEffect(() => {
    if (!demo?.active) return;
    setPalIdx(demo.tick % MARBLE_PALETTES.length);
  }, [demo?.active, demo?.tick]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const pal = MARBLE_PALETTES[palIdx];
    const shouldAnimate = Boolean(demo?.active && !demo?.reducedMotion);
    let rafId = 0;
    let phase = 0.7;

    const draw = (t: number) => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, w, h);

      // Layered organic marble ribbons
      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        const baseY = h * (0.22 + i * 0.2);
        ctx.moveTo(0, baseY);
        for (let x = 0; x <= w; x += 18) {
          const wave =
            Math.sin(x * 0.016 + t + i * 1.1) * 18 +
            Math.cos(x * 0.009 - t * 0.7 + i) * 12;
          ctx.lineTo(x, baseY + wave);
        }
        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.closePath();

        const grad = ctx.createLinearGradient(0, baseY - 24, w, baseY + 40);
        grad.addColorStop(0, i % 2 === 0 ? `${pal.c1}26` : `${pal.c2}22`);
        grad.addColorStop(1, `${pal.c2}0d`);
        ctx.fillStyle = grad;
        ctx.fill();
      }
    };

    draw(phase);
    if (!shouldAnimate) return;

    const loop = () => {
      phase += 0.018;
      draw(phase);
      rafId = window.requestAnimationFrame(loop);
    };
    rafId = window.requestAnimationFrame(loop);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [palIdx, demo?.active, demo?.reducedMotion]);

  const pal = MARBLE_PALETTES[palIdx];

  return (
    <div className={`sx-marble${labCls(mode)}`}>
      <canvas
        ref={canvasRef}
        width={340}
        height={176}
        className="sx-marble__canvas"
        aria-label="خامة لونية رخامية حية عبر Canvas"
      />
      <div className="sx-marble__grain" aria-hidden="true" />
      <div className="sx-marble__overlay">
        <div className="sx-marble__top">
          <span className="sx-marble__tag" dir="ltr">
            Canvas · {pal.id}
          </span>
          <strong style={{ fontFamily: "'Zain', 'Tajawal', sans-serif" }}>
            متجرك كاملاً، في رابط واحد.
          </strong>
        </div>
        <div className="sx-marble__swatches" role="group" aria-label="اختر الطيف اللوني">
          {MARBLE_PALETTES.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              className={`sx-marble__btn${palIdx === idx ? ' is-active' : ''}`}
              onClick={() => setPalIdx(idx)}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   11. RVIOS Store — #rvs-floating-proof-hero
   Perspective Device Mockup with 3 Independent Floating Proof Badges
   ========================================================================= */
function RviosFloatingProofHero({
  demo,
  mode,
}: {
  demo?: PreviewDemoState;
  mode?: 'card' | 'lab';
}) {
  const [focusBadge, setFocusBadge] = useState(0);

  useEffect(() => {
    if (!demo?.active) return;
    setFocusBadge(demo.tick % 3);
  }, [demo?.active, demo?.tick]);

  const badges = [
    { title: 'طلب جديد #٢٠٤٩', sub: '٤٥٬٠٠٠ ر.ي · قيد التأكيد' },
    { title: 'متجر موثّق', sub: 'شارة ثقة للزبائن' },
    { title: '٠٪ عمولة', sub: 'مبيعاتك لك كاملة' },
  ];

  return (
    <div className={`sx-float-hero${labCls(mode)}`}>
      <div className="sx-float-hero__device" aria-hidden="true">
        <div className="sx-float-hero__top">
          <span />
          <span />
          <span />
        </div>
        <div className="sx-float-hero__screen">
          <small>عطور السبعة</small>
          <strong>فخامة العود الأصيل</strong>
          <div className="sx-float-hero__cards">
            <i />
            <i />
          </div>
        </div>
      </div>

      <div className="sx-float-hero__badges" role="group" aria-label="شارات الثقة العائمة">
        {badges.map((b, idx) => (
          <button
            key={b.title}
            type="button"
            className={`sx-float-hero__badge is-pos-${idx}${focusBadge === idx ? ' is-focused' : ''}`}
            onClick={() => setFocusBadge(idx)}
          >
            <strong>{b.title}</strong>
            <span>{b.sub}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   12. RVIOS Store — #rvs-live-stores-marquee
   Live Store Directory Marquee + 4-Tab Pocket App Screen Switcher
   ========================================================================= */
const APP_SCREENS = [
  { id: 'dash', label: 'لوحة متجرك', title: 'إجمالي مبيعات اليوم', val: '184,500 ر.ي', sub: '14 طلباً مكتملًا' },
  { id: 'themes', label: 'القوالب', title: '19 قالباً جاهزاً', val: 'روّاد / ذهب / نوار', sub: 'معاينة فورية للهاتف' },
  { id: 'products', label: 'المنتجات', title: 'الكتالوج النشط', val: '42 منتجاً', sub: 'مخزون متزامن' },
  { id: 'orders', label: 'الطلبات', title: 'إشعار لحظي', val: '#2051 جديد', sub: 'الدفع عند الاستلام' },
];

function RviosLiveStoresMarquee({
  demo,
  mode,
}: {
  demo?: PreviewDemoState;
  mode?: 'card' | 'lab';
}) {
  const [tabIdx, setTabIdx] = useState(0);

  useEffect(() => {
    if (!demo?.active) return;
    setTabIdx(demo.tick % APP_SCREENS.length);
  }, [demo?.active, demo?.tick]);

  const scr = APP_SCREENS[tabIdx];

  return (
    <div className={`sx-appsec${labCls(mode)}`}>
      <div className="sx-appsec__tabs" role="tablist" aria-label="شاشات تطبيق المتجر">
        {APP_SCREENS.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={tabIdx === idx}
            className={`sx-appsec__tab${tabIdx === idx ? ' is-active' : ''}`}
            onClick={() => setTabIdx(idx)}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="sx-appsec__phone">
        <div className="sx-appsec__screen" role="tabpanel">
          <small>{scr.title}</small>
          <strong>{scr.val}</strong>
          <span>{scr.sub}</span>
        </div>
      </div>

      <div className="sx-appsec__ticker" aria-hidden="true">
        <span>مجوهرات الياقوت · أعمال</span>
        <span>عطور السبعة · أعمال</span>
        <span>بن حراز · مجاني</span>
      </div>
    </div>
  );
}

/* =========================================================================
   13. RVIOS Store — #rvs-template-shelf-grid
   Multi-Sector Signature Store Templates Grid with Pricing & Palette Filter
   ========================================================================= */
const STORE_TEMPLATES = [
  { id: 'gold', name: 'ذهب', sector: 'مجوهرات', price: '$55', bg: '#f6efe2', ink: '#6b4d14' },
  { id: 'noir', name: 'نوار', sector: 'عطور', price: '$49', bg: '#16161c', ink: '#f3d19c' },
  { id: 'volt', name: 'فولت', sector: 'تقنية', price: '$39', bg: '#0f172a', ink: '#38bdf8' },
  { id: 'basic', name: 'أساسي', sector: 'متنوع', price: 'مجاني', bg: '#f1f5f9', ink: '#0f172a' },
];

function RviosTemplateShelfGrid({
  demo,
  mode,
}: {
  demo?: PreviewDemoState;
  mode?: 'card' | 'lab';
}) {
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    if (!demo?.active) return;
    setSelected(demo.tick % STORE_TEMPLATES.length);
  }, [demo?.active, demo?.tick]);

  return (
    <div className={`sx-tsh${labCls(mode)}`}>
      <div className="sx-tsh__grid">
        {STORE_TEMPLATES.map((tpl, idx) => (
          <button
            key={tpl.id}
            type="button"
            className={`sx-tsh__card${selected === idx ? ' is-active' : ''}`}
            onClick={() => setSelected(idx)}
            aria-pressed={selected === idx}
          >
            <div
              className="sx-tsh__swatch"
              style={{ background: tpl.bg, color: tpl.ink }}
              aria-hidden="true"
            >
              <b>{tpl.name}</b>
            </div>
            <div className="sx-tsh__meta">
              <span>{tpl.sector}</span>
              <strong dir="ltr">{tpl.price}</strong>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   14. RVIOS Main — #rvx-spatial-cube-hero
   Interactive Laptop & 3D Prism Stage Cycling 3 Tracks (01 / 03)
   ========================================================================= */
const STUDIO_TRACKS = [
  { idx: '01 / 03', title: 'المواقع الإلكترونية', desc: 'واجهات تمثّل علامتك وتعمل كأداة نمو حقيقية.' },
  { idx: '02 / 03', title: 'متاجر StoreOS', desc: 'متجرك جاهز في دقائق مع طلبات واتساب منظمة.' },
  { idx: '03 / 03', title: 'أنظمة ولوحات تحكم', desc: 'المبيعات والمخزون والمالية في نظام موحّد.' },
];

function RviosSpatialCubeHero({
  demo,
  mode,
}: {
  demo?: PreviewDemoState;
  mode?: 'card' | 'lab';
}) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!demo?.active) return;
    setStep(demo.tick % STUDIO_TRACKS.length);
  }, [demo?.active, demo?.tick]);

  const current = STUDIO_TRACKS[step];

  return (
    <button
      type="button"
      className={`sx-studio-hero${labCls(mode)}`}
      onClick={() => setStep((s) => (s + 1) % STUDIO_TRACKS.length)}
      aria-label={`التبديل بين مسارات الاستوديو (${current.idx})`}
    >
      <div className="sx-studio-hero__laptop" aria-hidden="true">
        <div className="sx-studio-hero__screen">
          <svg viewBox="0 0 40 32" width="32" height="26" fill="none">
            <path d="M8 6h14l8 8-8 12" stroke="#ef4444" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M16 14h14l-6 10" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.85" />
          </svg>
        </div>
        <div className="sx-studio-hero__base" />
      </div>

      <div className="sx-studio-hero__info">
        <span className="sx-studio-hero__idx" dir="ltr">
          {current.idx}
        </span>
        <strong>{current.title}</strong>
        <small>{current.desc}</small>
      </div>
    </button>
  );
}

/* =========================================================================
   15. RVIOS Main — #rvx-word-scroll-reveal
   Word-by-Word Opacity Reveal Paragraph with Dark / Paper Theme Switch
   ========================================================================= */
const MANIFESTO_WORDS = [
  'نصمّم',
  'ونبني',
  'المنتجات',
  'الرقمية',
  'لا',
  'نبدأ',
  'من',
  'قالب',
  'جاهز،',
  'بل',
  'من',
  'عملك',
  'وجمهورك',
  'وهدفك',
  'لتبقى',
  'بجودة',
  'تدوم.',
];

function RviosWordScrollReveal({
  demo,
  mode,
}: {
  demo?: PreviewDemoState;
  mode?: 'card' | 'lab';
}) {
  const [revealed, setRevealed] = useState(8);
  const [paperTheme, setPaperTheme] = useState(true);

  useEffect(() => {
    if (!demo?.active) return;
    const count = 4 + ((demo.tick * 3) % (MANIFESTO_WORDS.length - 2));
    setRevealed(Math.min(MANIFESTO_WORDS.length, count));
  }, [demo?.active, demo?.tick]);

  return (
    <div className={`sx-wordrev${paperTheme ? ' is-paper' : ' is-dark'}${labCls(mode)}`}>
      <div className="sx-wordrev__head">
        <span dir="ltr">
          {revealed}/{MANIFESTO_WORDS.length}
        </span>
        <div className="sx-wordrev__actions">
          <button
            type="button"
            className="sx-wordrev__btn"
            onClick={() => setRevealed((r) => (r >= MANIFESTO_WORDS.length ? 4 : MANIFESTO_WORDS.length))}
          >
            {revealed >= MANIFESTO_WORDS.length ? 'إعادة التدريج' : 'إظهار الكل'}
          </button>
          <button
            type="button"
            className="sx-wordrev__btn"
            onClick={() => setPaperTheme((p) => !p)}
          >
            {paperTheme ? 'داكن' : 'ورقي'}
          </button>
        </div>
      </div>

      <p className="sx-wordrev__text">
        {MANIFESTO_WORDS.map((word, idx) => (
          <span key={idx} className={idx < revealed ? 'is-lit' : ''}>
            {word}{' '}
          </span>
        ))}
      </p>
    </div>
  );
}

/* =========================================================================
   16. RVIOS Main — #rvx-services-uptime-accordion
   Expandable Service List Synchronized with Live Uptime Monitor Preview
   ========================================================================= */
const ACCORDION_SERVICES = [
  {
    num: '01',
    title: 'المواقع والأنظمة',
    detail: 'من الهوية والواجهة حتى لوحة التحكم بفريق واحد.',
    host: 'madarwaafaq.com',
    uptime: '99.98%',
    latency: '180ms',
  },
  {
    num: '02',
    title: 'المراقبة والصيانة',
    detail: 'تحديث وحماية ومراقبة مستمرة حتى يظل نظامك سريعًا.',
    host: 'azm.rvios.com',
    uptime: '99.99%',
    latency: '124ms',
  },
  {
    num: '03',
    title: 'المتاجر الإلكترونية',
    detail: 'تجربة شراء سلسة مربوطة بالدفع والتوصيل.',
    host: 'dar-alshal.store',
    uptime: '99.95%',
    latency: '142ms',
  },
];

function RviosServicesUptimeAccordion({
  demo,
  mode,
}: {
  demo?: PreviewDemoState;
  mode?: 'card' | 'lab';
}) {
  const [openIdx, setOpenIdx] = useState(0);

  useEffect(() => {
    if (!demo?.active) return;
    setOpenIdx(demo.tick % ACCORDION_SERVICES.length);
  }, [demo?.active, demo?.tick]);

  const active = ACCORDION_SERVICES[openIdx];

  return (
    <div className={`sx-uptime${labCls(mode)}`}>
      <div className="sx-uptime__list">
        {ACCORDION_SERVICES.map((svc, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={svc.num} className={`sx-uptime__item${isOpen ? ' is-open' : ''}`}>
              <button
                type="button"
                className="sx-uptime__trigger"
                aria-expanded={isOpen}
                onClick={() => setOpenIdx(idx)}
              >
                <span dir="ltr">{svc.num}</span>
                <strong>{svc.title}</strong>
              </button>
              <div className="sx-uptime__collapse">
                <p>{svc.detail}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="sx-uptime__monitor">
        <div className="sx-uptime__mhead">
          <code dir="ltr">{active.host}</code>
          <span>تعمل بثبات</span>
        </div>
        <div className="sx-uptime__stats">
          <div>
            <small>التوفر</small>
            <strong dir="ltr">{active.uptime}</strong>
          </div>
          <div>
            <small>الاستجابة</small>
            <strong dir="ltr">{active.latency}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

export function RviosStoreAndMainPreview({
  id,
  mode = 'card',
  demo,
}: {
  id: string;
  mode?: 'card' | 'lab';
  demo?: PreviewDemoState;
}) {
  switch (id) {
    case 'rvs-organic-marble-canvas':
      return <RviosOrganicMarbleCanvas mode={mode} demo={demo} />;
    case 'rvs-floating-proof-hero':
      return <RviosFloatingProofHero mode={mode} demo={demo} />;
    case 'rvs-live-stores-marquee':
      return <RviosLiveStoresMarquee mode={mode} demo={demo} />;
    case 'rvs-template-shelf-grid':
      return <RviosTemplateShelfGrid mode={mode} demo={demo} />;
    case 'rvx-spatial-cube-hero':
      return <RviosSpatialCubeHero mode={mode} demo={demo} />;
    case 'rvx-word-scroll-reveal':
      return <RviosWordScrollReveal mode={mode} demo={demo} />;
    case 'rvx-services-uptime-accordion':
      return <RviosServicesUptimeAccordion mode={mode} demo={demo} />;
    default:
      return null;
  }
}
