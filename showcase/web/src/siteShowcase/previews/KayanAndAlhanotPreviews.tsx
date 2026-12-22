import React, { useEffect, useState } from 'react';
import type { PreviewDemoState } from '../../components/galleryMotionModel';

export const KAYAN_ALHANOT_EXTRACTED_IDS = new Set([
  'ks-3d-pedestal-stage',
  'ks-sliding-pill-header',
  'ks-service-panel-explorer',
  'ks-project-collection-viewer',
  'ks-quiet-ai-beacon',
  'alh-live-order-sync',
  'alh-ai-product-autofill',
  'alh-triple-feature-marquee',
  'alh-market-growth-chart',
]);

function labCls(mode?: 'card' | 'lab') {
  return mode === 'lab' ? ' sx-is-lab' : '';
}

/* =========================================================================
   1. Kayan Soft — #ks-3d-pedestal-stage
   3D Illuminated Pedestal with 3 Layered Phones & Scene Switcher (01 / 03)
   ========================================================================= */
const PEDESTAL_SCENES = [
  {
    id: 'krotak',
    indexLabel: '01 / 03',
    eyebrow: 'كروتك برو',
    headline: 'أدِر شبكتك من هاتفك',
    metricLabel: 'الرصيد المتاح',
    metricValue: '57,600 ر.ي',
    accent: '#ff5d47',
  },
  {
    id: 'kayan-ai',
    indexLabel: '02 / 03',
    eyebrow: 'كيان AI',
    headline: 'مساعد أعمال ذكي متكامل',
    metricLabel: 'الردود الفورية',
    metricValue: '99.2%',
    accent: '#0ea5e9',
  },
  {
    id: 'kayan-agent',
    indexLabel: '03 / 03',
    eyebrow: 'Kayan Agent',
    headline: 'أتمتة الطلبات والفواتير',
    metricLabel: 'مهام مكتملة',
    metricValue: '1,284',
    accent: '#10b981',
  },
];

function Kayan3DPedestalStage({
  demo,
  mode,
}: {
  demo?: PreviewDemoState;
  mode?: 'card' | 'lab';
}) {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [pausedManual, setPausedManual] = useState(false);

  useEffect(() => {
    if (!demo?.active || pausedManual) return;
    setSceneIdx(demo.tick % PEDESTAL_SCENES.length);
  }, [demo?.active, demo?.tick, pausedManual]);

  const active = PEDESTAL_SCENES[sceneIdx];

  const pickScene = (idx: number) => {
    setPausedManual(true);
    setSceneIdx((idx + PEDESTAL_SCENES.length) % PEDESTAL_SCENES.length);
  };

  return (
    <div
      className={`sx-pedestal${labCls(mode)}`}
      style={{ '--sx-accent': active.accent } as React.CSSProperties}
    >
      <div className="sx-pedestal__grid">
        <div className="sx-pedestal__copy">
          <span className="sx-pedestal__eyebrow">{active.eyebrow}</span>
          <h4 className="sx-pedestal__title">{active.headline}</h4>
          <p className="sx-pedestal__metric">
            <span>{active.metricLabel}</span>
            <strong dir="ltr">{active.metricValue}</strong>
          </p>
        </div>

        <div className="sx-pedestal__stage" aria-hidden="true">
          <div className="sx-pedestal__glow" />
          <div className="sx-pedestal__disc" />
          <div className="sx-pedestal__phones">
            <div className="sx-pedestal__phone is-left">
              <div className="sx-phone-line" />
              <div className="sx-phone-pill" />
              <div className="sx-phone-cards">
                <span />
                <span />
              </div>
            </div>
            <div className="sx-pedestal__phone is-center">
              <div className="sx-phone-notch" />
              <div className="sx-phone-hero-card">
                <small>{active.eyebrow}</small>
                <b dir="ltr">{active.metricValue}</b>
              </div>
              <div className="sx-phone-grid">
                <span />
                <span />
                <span />
                <span />
              </div>
            </div>
            <div className="sx-pedestal__phone is-right">
              <div className="sx-phone-line" />
              <div className="sx-phone-bars">
                <i style={{ height: '42%' }} />
                <i style={{ height: '78%' }} />
                <i style={{ height: '60%' }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="sx-pedestal__rail" role="group" aria-label="مشاهد المنصة">
        <div className="sx-pedestal__tabs">
          {PEDESTAL_SCENES.map((sc, i) => (
            <button
              key={sc.id}
              type="button"
              className={`sx-pedestal__tab${i === sceneIdx ? ' is-active' : ''}`}
              onClick={() => pickScene(i)}
              aria-pressed={i === sceneIdx}
            >
              {sc.eyebrow}
            </button>
          ))}
        </div>
        <div className="sx-pedestal__pager">
          <button
            type="button"
            className="sx-pedestal__arrow"
            onClick={() => pickScene(sceneIdx - 1)}
            aria-label="المشهد السابق"
          >
            ‹
          </button>
          <span className="sx-pedestal__counter" dir="ltr">
            {active.indexLabel}
          </span>
          <button
            type="button"
            className="sx-pedestal__arrow"
            onClick={() => pickScene(sceneIdx + 1)}
            aria-label="المشهد التالي"
          >
            ›
          </button>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   2. Kayan Soft — #ks-sliding-pill-header
   Glass Capsule Header with Sliding Active Indicator, Search & Primary CTA
   ========================================================================= */
const HEADER_NAV_ITEMS = ['الرئيسية', 'الخدمات', 'المعرض', 'المدونة'];

function KayanSlidingPillHeader({
  demo,
  mode,
}: {
  demo?: PreviewDemoState;
  mode?: 'card' | 'lab';
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    if (!demo?.active) return;
    setActiveIdx(demo.tick % HEADER_NAV_ITEMS.length);
  }, [demo?.active, demo?.tick]);

  return (
    <div className={`sx-navshell${labCls(mode)}`}>
      <div className="sx-navpill" role="navigation" aria-label="شريط تنقل كيان">
        <div className="sx-navpill__brand">
          <span className="sx-navpill__mark" aria-hidden="true">
            <svg viewBox="0 0 20 20" width="14" height="14" fill="none">
              <path d="M5 3v14M5 10l8-6M5 10l8 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <strong>كيان</strong>
        </div>

        <div className="sx-navpill__track" role="tablist" aria-label="روابط الشريط">
          {HEADER_NAV_ITEMS.map((item, idx) => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={activeIdx === idx}
              className={`sx-navpill__link${activeIdx === idx ? ' is-active' : ''}`}
              onClick={() => setActiveIdx(idx)}
            >
              <span>{item}</span>
            </button>
          ))}
        </div>

        <div className="sx-navpill__actions">
          <button
            type="button"
            className={`sx-navpill__icon${searchOpen ? ' is-active' : ''}`}
            onClick={() => setSearchOpen((s) => !s)}
            aria-label="بحث سريع"
            aria-expanded={searchOpen}
          >
            <svg viewBox="0 0 20 20" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="9" cy="9" r="5.5" />
              <path d="M13.5 13.5L17 17" strokeLinecap="round" />
            </svg>
          </button>
          <span className="sx-navpill__cta">ابدأ مشروعك</span>
        </div>
      </div>

      <div className={`sx-navshell__drawer${searchOpen ? ' is-open' : ''}`} aria-live="polite">
        {searchOpen
          ? 'بحث فوري: «أنظمة التجارة» · «لوحات التحكم» · «تطبيقات الجوال»'
          : `القسم النشط الآن: ${HEADER_NAV_ITEMS[activeIdx]}`}
      </div>
    </div>
  );
}

/* =========================================================================
   3. Kayan Soft — #ks-service-panel-explorer
   Selectable Service Rail Paired with Interactive Sample Steps & Phone Preview
   ========================================================================= */
const SERVICES_DATA = [
  {
    id: 'platforms',
    num: '01',
    title: 'منصات الويب والأنظمة',
    summary: 'لوحات إدارة ومواقع تفاعلية سريعة بهيكلة معيارية.',
    steps: ['تحليل التدفق', 'هندسة الواجهة', 'ربط البيانات'],
    metric: '18ms',
  },
  {
    id: 'mobile',
    num: '02',
    title: 'تطبيقات الجوال الذكية',
    summary: 'تطبيقات أصلية وعبر المنصات تعمل بكفاءة حتى دون اتصال.',
    steps: ['تجربة اللمس', 'المزامنة المحلية', 'نشر المتاجر'],
    metric: '60fps',
  },
  {
    id: 'automation',
    num: '03',
    title: 'الأتمتة والذكاء العملي',
    summary: 'وكلاء مدمجون لفرز الطلبات والرد التلقائي والتقارير.',
    steps: ['ربط المصادر', 'تدريب السياق', 'مراقبة الأداء'],
    metric: '24/7',
  },
];

function KayanServicePanelExplorer({
  demo,
  mode,
}: {
  demo?: PreviewDemoState;
  mode?: 'card' | 'lab';
}) {
  const [selected, setSelected] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);

  useEffect(() => {
    if (!demo?.active) return;
    setSelected(demo.tick % SERVICES_DATA.length);
    setStepIdx(demo.tick % 3);
  }, [demo?.active, demo?.tick]);

  const current = SERVICES_DATA[selected];

  return (
    <div className={`sx-services${labCls(mode)}`}>
      <div className="sx-services__list" role="tablist" aria-label="اختر الخدمة">
        {SERVICES_DATA.map((svc, idx) => (
          <button
            key={svc.id}
            type="button"
            role="tab"
            aria-selected={selected === idx}
            className={`sx-services__row${selected === idx ? ' is-active' : ''}`}
            onClick={() => {
              setSelected(idx);
              setStepIdx(0);
            }}
          >
            <span className="sx-services__num" dir="ltr">
              {svc.num}
            </span>
            <span className="sx-services__name">{svc.title}</span>
          </button>
        ))}
      </div>

      <div className="sx-services__panel" role="tabpanel">
        <div className="sx-services__head">
          <strong>{current.title}</strong>
          <span className="sx-services__kpi" dir="ltr">
            {current.metric}
          </span>
        </div>
        <p className="sx-services__desc">{current.summary}</p>
        <div className="sx-services__steps">
          {current.steps.map((st, idx) => (
            <button
              key={st}
              type="button"
              className={`sx-services__step${stepIdx === idx ? ' is-active' : ''}`}
              onClick={() => setStepIdx(idx)}
            >
              <span dir="ltr">0{idx + 1}</span>
              <span>{st}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   4. Kayan Soft — #ks-project-collection-viewer
   Tabbed Project Showcase with Frame Zoom Controls & Detail Sheet Preview
   ========================================================================= */
const PROJECTS_COLLECTION = [
  {
    id: 'krotak',
    tab: 'الأنظمة',
    name: 'كروتك برو — Krotak Pro',
    stack: 'Flutter · Sync Engine · Offline POS',
    kpi: '57,600 ر.ي',
    tone: '#f97316',
  },
  {
    id: 'kayan-ai',
    tab: 'الذكاء',
    name: 'كيان AI — المساعد الرقمي',
    stack: 'React · Streaming · Context Tools',
    kpi: '0.4s زمن الرد',
    tone: '#0284c7',
  },
  {
    id: 'qatshi',
    tab: 'التجارة',
    name: 'منصة إدارة المبيعات',
    stack: 'TypeScript · Analytics · Invoices',
    kpi: '99.9% استقرار',
    tone: '#10b981',
  },
];

function KayanProjectCollectionViewer({
  demo,
  mode,
}: {
  demo?: PreviewDemoState;
  mode?: 'card' | 'lab';
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    if (!demo?.active) return;
    setActiveIdx(demo.tick % PROJECTS_COLLECTION.length);
  }, [demo?.active, demo?.tick]);

  const item = PROJECTS_COLLECTION[activeIdx];

  return (
    <div
      className={`sx-proj${labCls(mode)}`}
      style={{ '--sx-proj-tone': item.tone } as React.CSSProperties}
    >
      <div className="sx-proj__bar">
        <div className="sx-proj__tabs" role="tablist" aria-label="تصنيف المشاريع">
          {PROJECTS_COLLECTION.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={activeIdx === idx}
              className={`sx-proj__tab${activeIdx === idx ? ' is-active' : ''}`}
              onClick={() => setActiveIdx(idx)}
            >
              {p.tab}
            </button>
          ))}
        </div>
        <button
          type="button"
          className={`sx-proj__zoom${zoomed ? ' is-active' : ''}`}
          onClick={() => setZoomed((z) => !z)}
          aria-pressed={zoomed}
          aria-label="تبديل تكبير الإطار"
        >
          {zoomed ? '1.2x' : '1.0x'}
        </button>
      </div>

      <div className={`sx-proj__frame${zoomed ? ' is-zoomed' : ''}`}>
        <div className="sx-proj__art" aria-hidden="true">
          <div className="sx-proj__mini-nav">
            <span />
            <span />
            <span />
          </div>
          <div className="sx-proj__mini-body">
            <div className="sx-proj__mini-chart">
              <i style={{ height: '48%' }} />
              <i style={{ height: '82%' }} />
              <i style={{ height: '65%' }} />
              <i style={{ height: '94%' }} />
            </div>
            <div className="sx-proj__mini-metric" dir="ltr">
              {item.kpi}
            </div>
          </div>
        </div>
        <div className="sx-proj__meta">
          <strong>{item.name}</strong>
          <small dir="ltr">{item.stack}</small>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   5. Kayan Soft — #ks-quiet-ai-beacon
   Quiet Guidance Floating Assistant Bubble & Quick Prompt Reply Transition
   ========================================================================= */
const AI_PROMPTS = [
  { q: 'كم تكلفة بناء منصة؟', a: 'تبدأ الباقات المرنة بعد تحليل نطاق المشروع خلال ٢٤ ساعة.' },
  { q: 'هل تدعمون العربية وRTL؟', a: 'نعم، جميع واجهات كيان مبنية أصلاً للعربية واتجاه RTL.' },
];

function KayanQuietAiBeacon({
  demo,
  mode,
}: {
  demo?: PreviewDemoState;
  mode?: 'card' | 'lab';
}) {
  const [open, setOpen] = useState(true);
  const [promptIdx, setPromptIdx] = useState(0);

  useEffect(() => {
    if (!demo?.active) return;
    setOpen(true);
    setPromptIdx(demo.tick % AI_PROMPTS.length);
  }, [demo?.active, demo?.tick]);

  const active = AI_PROMPTS[promptIdx];

  return (
    <div className={`sx-aibeacon${labCls(mode)}`}>
      {open && (
        <div className="sx-aibeacon__card" role="dialog" aria-label="إرشاد المساعد الذكي">
          <div className="sx-aibeacon__head">
            <span>إرشاد هادئ</span>
            <button
              type="button"
              className="sx-aibeacon__close"
              onClick={() => setOpen(false)}
              aria-label="إغلاق بطاقة الإرشاد"
            >
              ×
            </button>
          </div>
          <p className="sx-aibeacon__reply">{active.a}</p>
          <div className="sx-aibeacon__chips">
            {AI_PROMPTS.map((item, idx) => (
              <button
                key={item.q}
                type="button"
                className={`sx-aibeacon__chip${promptIdx === idx ? ' is-active' : ''}`}
                onClick={() => setPromptIdx(idx)}
              >
                {item.q}
              </button>
            ))}
          </div>
        </div>
      )}

      <button
        type="button"
        className="sx-aibeacon__fab"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <span className="sx-aibeacon__bot" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
            <rect x="4" y="6" width="16" height="12" rx="4" stroke="currentColor" strokeWidth="2" />
            <circle cx="9.5" cy="12" r="1.4" fill="currentColor" />
            <circle cx="14.5" cy="12" r="1.4" fill="currentColor" />
            <path d="M12 3v3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </span>
        <span>اسألني</span>
      </button>
    </div>
  );
}

/* =========================================================================
   6. Alhanot — #alh-live-order-sync
   Dual Store-to-Dashboard Order Sync Simulation (#9152036)
   ========================================================================= */
function AlhanotLiveOrderSync({
  demo,
  mode,
}: {
  demo?: PreviewDemoState;
  mode?: 'card' | 'lab';
}) {
  const [phase, setPhase] = useState<'idle' | 'checkout' | 'synced'>('checkout');

  useEffect(() => {
    if (!demo?.active) return;
    const seq: Array<'idle' | 'checkout' | 'synced'> = ['idle', 'checkout', 'synced'];
    setPhase(seq[demo.tick % seq.length]);
  }, [demo?.active, demo?.tick]);

  const cycle = () =>
    setPhase((p) => (p === 'idle' ? 'checkout' : p === 'checkout' ? 'synced' : 'idle'));

  return (
    <div className={`sx-sync is-${phase}${labCls(mode)}`}>
      <div className="sx-sync__grid">
        <div className="sx-sync__dash">
          <div className="sx-sync__dash-bar">
            <strong>لوحة التاجر</strong>
            <span className="sx-sync__saved">{phase === 'synced' ? 'تم التحديث ✓' : 'مباشر'}</span>
          </div>
          <div className={`sx-sync__toast${phase === 'synced' ? ' is-visible' : ''}`}>
            <span>طلب جديد #9152036</span>
            <small>بخور معمول · 12,000 ر.ي</small>
          </div>
        </div>

        <div className="sx-sync__phone">
          <small>المتجر</small>
          <strong>بخور معمول صنعاني</strong>
          <b dir="ltr">12,000 ر.ي</b>
          <button type="button" className="sx-sync__cta" onClick={cycle}>
            {phase === 'synced' ? 'تم الاستلام ✓' : phase === 'checkout' ? 'جارٍ التأكيد…' : 'تأكيد الطلب'}
          </button>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   7. Alhanot — #alh-ai-product-autofill
   Interactive AI Product Composer Demo (Photo -> Name/Desc/Price Autofill)
   ========================================================================= */
function AlhanotAiProductComposer({
  demo,
  mode,
}: {
  demo?: PreviewDemoState;
  mode?: 'card' | 'lab';
}) {
  const [stage, setStage] = useState<'empty' | 'generating' | 'ready'>('ready');

  useEffect(() => {
    if (!demo?.active) return;
    const seq: Array<'empty' | 'generating' | 'ready'> = ['empty', 'generating', 'ready'];
    setStage(seq[demo.tick % seq.length]);
  }, [demo?.active, demo?.tick]);

  const toggle = () =>
    setStage((s) => (s === 'empty' ? 'generating' : s === 'generating' ? 'ready' : 'empty'));

  return (
    <div className={`sx-aicomp is-${stage}${labCls(mode)}`}>
      <div className="sx-aicomp__head">
        <strong>إضافة منتج</strong>
        <button type="button" className="sx-aicomp__gen" onClick={toggle}>
          {stage === 'generating' ? 'يولّد الآن…' : stage === 'ready' ? 'تم التوليد ✓' : 'توليد بالذكاء'}
        </button>
      </div>
      <div className="sx-aicomp__body">
        <div className="sx-aicomp__photo" aria-hidden="true">
          <svg viewBox="0 0 36 36" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.7">
            <rect x="6" y="10" width="24" height="20" rx="5" />
            <path d="M14 10V7a4 4 0 0 1 8 0v3" />
            <circle cx="18" cy="20" r="3.5" />
          </svg>
        </div>
        <div className="sx-aicomp__fields">
          <div className="sx-aicomp__field">
            <small>اسم المنتج</small>
            <span>{stage === 'empty' ? 'بانتظار الصورة…' : 'عطر نسائي فاخر — 100 مل'}</span>
          </div>
          <div className="sx-aicomp__row">
            <div className="sx-aicomp__field">
              <small>السعر</small>
              <span dir="ltr">{stage === 'empty' ? '—' : '88,000 ر.ي'}</span>
            </div>
            <div className="sx-aicomp__field">
              <small>القسم</small>
              <span>{stage === 'empty' ? '—' : 'العطور'}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   8. Alhanot — #alh-triple-feature-marquee
   Three Counter-Scrolling Feature Tracks with Pause Control & Clean Icons
   ========================================================================= */
const MARQUEE_ROW_A = ['الطلبات والفواتير', 'الدفع عند الاستلام', 'المحافظ المحلية', 'الشحن والتوصيل'];
const MARQUEE_ROW_B = ['أكواد الخصم', 'السلة المتروكة', 'إشعارات واتساب', 'تحسين الظهور'];
const MARQUEE_ROW_C = ['تعدّد الفروع', 'فريق العمل', 'إدارة من الهاتف', 'تقارير المبيعات'];

function AlhanotTripleMarquee({
  demo,
  mode,
}: {
  demo?: PreviewDemoState;
  mode?: 'card' | 'lab';
}) {
  const [paused, setPaused] = useState(false);
  const isAnimating = Boolean(demo?.active && !demo?.reducedMotion && !paused);

  return (
    <div className={`sx-marquee${isAnimating ? ' is-running' : ''}${labCls(mode)}`}>
      <div className="sx-marquee__tracks" aria-hidden="true">
        {[MARQUEE_ROW_A, MARQUEE_ROW_B, MARQUEE_ROW_C].map((row, idx) => (
          <div key={idx} className={`sx-marquee__row ${idx === 1 ? 'is-reverse' : 'is-forward'}`}>
            <div className="sx-marquee__strip">
              {[...row, ...row].map((label, j) => (
                <span key={`${label}-${j}`} className="sx-marquee__item">
                  {label}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <button
        type="button"
        className="sx-marquee__toggle"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
      >
        {paused ? 'تشغيل الأشرطة' : 'إيقاف مؤقت'}
      </button>
    </div>
  );
}

/* =========================================================================
   9. Alhanot — #alh-market-growth-chart
   Interactive Market Growth Bar Chart (2021–2030) with Billing Toggle
   ========================================================================= */
const GROWTH_SERIES = [
  { year: '2022', value: 2.6, kind: 'فعلي' },
  { year: '2023', value: 3.1, kind: 'فعلي' },
  { year: '2024', value: 3.6, kind: 'فعلي' },
  { year: '2025', value: 4.4, kind: 'فعلي' },
  { year: '2026', value: 5.3, kind: 'متوقع' },
  { year: '2027', value: 6.2, kind: 'متوقع' },
];

function AlhanotMarketGrowthChart({
  demo,
  mode,
}: {
  demo?: PreviewDemoState;
  mode?: 'card' | 'lab';
}) {
  const [activeBar, setActiveBar] = useState(3);
  const [billing, setBilling] = useState<'monthly' | 'annual'>('annual');

  useEffect(() => {
    if (!demo?.active) return;
    setActiveBar(demo.tick % GROWTH_SERIES.length);
  }, [demo?.active, demo?.tick]);

  const active = GROWTH_SERIES[activeBar];

  return (
    <div className={`sx-growth${labCls(mode)}`}>
      <div className="sx-growth__head">
        <div className="sx-growth__readout">
          <strong dir="ltr">{active.value.toFixed(1)}M</strong>
          <span>
            {active.year} · {active.kind}
          </span>
        </div>
        <div className="sx-growth__billing" role="group" aria-label="دورة الخطة">
          <button
            type="button"
            className={billing === 'monthly' ? 'is-active' : ''}
            onClick={() => setBilling('monthly')}
          >
            شهري
          </button>
          <button
            type="button"
            className={billing === 'annual' ? 'is-active' : ''}
            onClick={() => setBilling('annual')}
          >
            سنوي (-17%)
          </button>
        </div>
      </div>

      <div className="sx-growth__bars" role="list" aria-label="بيانات النمو السنوي">
        {GROWTH_SERIES.map((col, idx) => {
          const pct = Math.round((col.value / 6.6) * 100);
          return (
            <button
              key={col.year}
              type="button"
              className={`sx-growth__col${activeBar === idx ? ' is-active' : ''}${
                col.kind === 'متوقع' ? ' is-proj' : ''
              }`}
              onClick={() => setActiveBar(idx)}
              aria-label={`${col.year}: ${col.value} مليون (${col.kind})`}
            >
              <span className="sx-growth__bar-wrap">
                <i className="sx-growth__bar" style={{ height: `${pct}%` }} />
              </span>
              <small dir="ltr">{col.year.slice(2)}</small>
            </button>
          );
        })}
      </div>

      <div className="sx-growth__foot">
        <span>الباقة الاحترافية:</span>
        <strong dir="ltr">{billing === 'annual' ? '4,160 ر.ي/شهر' : '5,000 ر.ي/شهر'}</strong>
      </div>
    </div>
  );
}

export function KayanAndAlhanotPreview({
  id,
  mode = 'card',
  demo,
}: {
  id: string;
  mode?: 'card' | 'lab';
  demo?: PreviewDemoState;
}) {
  switch (id) {
    case 'ks-3d-pedestal-stage':
      return <Kayan3DPedestalStage mode={mode} demo={demo} />;
    case 'ks-sliding-pill-header':
      return <KayanSlidingPillHeader mode={mode} demo={demo} />;
    case 'ks-service-panel-explorer':
      return <KayanServicePanelExplorer mode={mode} demo={demo} />;
    case 'ks-project-collection-viewer':
      return <KayanProjectCollectionViewer mode={mode} demo={demo} />;
    case 'ks-quiet-ai-beacon':
      return <KayanQuietAiBeacon mode={mode} demo={demo} />;
    case 'alh-live-order-sync':
      return <AlhanotLiveOrderSync mode={mode} demo={demo} />;
    case 'alh-ai-product-autofill':
      return <AlhanotAiProductComposer mode={mode} demo={demo} />;
    case 'alh-triple-feature-marquee':
      return <AlhanotTripleMarquee mode={mode} demo={demo} />;
    case 'alh-market-growth-chart':
      return <AlhanotMarketGrowthChart mode={mode} demo={demo} />;
    default:
      return null;
  }
}
