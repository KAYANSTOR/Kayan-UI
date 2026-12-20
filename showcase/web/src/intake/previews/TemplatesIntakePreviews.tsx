import React, { useEffect, useState } from 'react';
import type { PreviewDemoState } from '../../components/galleryMotionModel';

interface XrPreviewProps {
  id: string;
  mode?: 'card' | 'lab';
  demo?: PreviewDemoState;
}

const labCls = (mode?: 'card' | 'lab') => (mode === 'lab' ? ' xr-is-lab' : '');

/** #002 — Multi-View SaaS Analytics Dashboard Shell */
function AnalyticsDashboardShellPreview({ demo, mode }: { demo?: PreviewDemoState; mode?: 'card' | 'lab' }) {
  const [view, setView] = useState<'overview' | 'realtime'>('overview');

  useEffect(() => {
    if (!demo?.active) return;
    setView(demo.tick % 2 === 1 ? 'realtime' : 'overview');
  }, [demo?.active, demo?.tick]);

  const bars = view === 'overview' ? [44, 72, 58, 90, 76, 95] : [36, 54, 86, 62, 98, 70];
  const gaugeDash = view === 'overview' ? 78 : 92;

  return (
    <div className={`xr-dash-shell${labCls(mode)}`}>
      <div className="xr-dash-shell__top">
        <div className="xr-dash-shell__tabs" role="tablist" aria-label="عرض التحليلات">
          <button
            type="button"
            role="tab"
            aria-selected={view === 'overview'}
            className={view === 'overview' ? 'is-active' : ''}
            onClick={() => setView('overview')}
          >
            نظرة عامة
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={view === 'realtime'}
            className={view === 'realtime' ? 'is-active' : ''}
            onClick={() => setView('realtime')}
          >
            فوري
          </button>
        </div>
        <div className="xr-dash-shell__metric">
          <strong dir="ltr">{view === 'overview' ? '237,929' : '1,482'}</strong>
          <span>{view === 'overview' ? '+18.4%' : 'نشط الآن'}</span>
        </div>
      </div>
      <div className="xr-dash-shell__main">
        <div className="xr-dash-shell__bars" aria-hidden="true">
          {bars.map((h, i) => (
            <div key={i} className="xr-dash-shell__bar-col">
              <span style={{ height: `${h}%` }} />
            </div>
          ))}
        </div>
        <div className="xr-dash-shell__ring" aria-hidden="true">
          <svg viewBox="0 0 48 48" width="46" height="46">
            <circle cx="24" cy="24" r="19" fill="none" stroke="var(--k-surface-3)" strokeWidth="4.5" />
            <circle
              cx="24"
              cy="24"
              r="19"
              fill="none"
              stroke="var(--k-accent-1)"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeDasharray="119.4"
              strokeDashoffset={119.4 - (119.4 * gaugeDash) / 100}
              transform="rotate(-90 24 24)"
            />
          </svg>
          <b dir="ltr">{gaugeDash}%</b>
        </div>
      </div>
    </div>
  );
}

/** #004 — Sculpted Editorial Interactive Footer */
function InteractiveFooterPreview({ demo, mode }: { demo?: PreviewDemoState; mode?: 'card' | 'lab' }) {
  const [activeCol, setActiveCol] = useState(0);
  const links = ['المكوّنات', 'القوالب', 'الاستوديو', 'التوثيق'];

  useEffect(() => {
    if (!demo?.active) return;
    setActiveCol(demo.tick % links.length);
  }, [demo?.active, demo?.tick]);

  return (
    <div className={`xr-footer-preview${labCls(mode)}`}>
      <div className="xr-footer-preview__top">
        <div className="xr-footer-preview__copy">
          <span className="xr-footer-preview__lead">واجهات عربية تنبض بالدقة.</span>
          <small>نظام تصميم موحّد للويب الحديث</small>
        </div>
        <div className="xr-footer-preview__nav" role="tablist" aria-label="روابط التذييل">
          {links.map((label, i) => (
            <button
              key={label}
              type="button"
              role="tab"
              aria-selected={activeCol === i}
              className={activeCol === i ? 'is-active' : ''}
              onClick={() => setActiveCol(i)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="xr-footer-preview__bottom">
        <div className="xr-footer-preview__wordmark" dir="ltr">KAYAN UI</div>
        <span className="xr-footer-preview__year" dir="ltr">© 2026</span>
      </div>
    </div>
  );
}

/** #005 — Dark Frosted Multi-Pane Glassy Pipeline Dashboard */
function GlassPipelineDashboardPreview({ demo, mode }: { demo?: PreviewDemoState; mode?: 'card' | 'lab' }) {
  const [pane, setPane] = useState<'overview' | 'pipeline'>('overview');

  useEffect(() => {
    if (!demo?.active) return;
    setPane(demo.tick % 2 === 1 ? 'pipeline' : 'overview');
  }, [demo?.active, demo?.tick]);

  return (
    <div className={`xr-glass-dash${labCls(mode)}`}>
      <div className="xr-glass-dash__bar" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={pane === 'overview'}
          className={pane === 'overview' ? 'is-active' : ''}
          onClick={() => setPane('overview')}
        >
          الملخّص التنفيذي
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={pane === 'pipeline'}
          className={pane === 'pipeline' ? 'is-active' : ''}
          onClick={() => setPane('pipeline')}
        >
          مسار الصفقات
        </button>
      </div>
      {pane === 'overview' ? (
        <div className="xr-glass-dash__overview">
          <div className="xr-glass-dash__gauge-wrap">
            <svg viewBox="0 0 64 40" width="64" height="40" aria-hidden="true">
              <path d="M8 34 A 24 24 0 0 1 56 34" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="6" strokeLinecap="round" />
              <path d="M8 34 A 24 24 0 0 1 56 34" fill="none" stroke="#38bdf8" strokeWidth="6" strokeLinecap="round" strokeDasharray="75.4" strokeDashoffset="22" />
            </svg>
            <b dir="ltr">71%</b>
          </div>
          <div className="xr-glass-dash__stats">
            <span>صافي الإيراد الشهري</span>
            <strong dir="ltr">84,200 SAR</strong>
            <small dir="ltr">+14.2% مقابل الربع الماضي</small>
          </div>
        </div>
      ) : (
        <div className="xr-glass-dash__kanban">
          <div className="xr-glass-dash__col">
            <span>جديد</span>
            <b dir="ltr">42K</b>
            <small>4 صفقات</small>
          </div>
          <div className="xr-glass-dash__col is-focus">
            <span>تفاوض</span>
            <b dir="ltr">68K</b>
            <small>3 صفقات</small>
          </div>
          <div className="xr-glass-dash__col">
            <span>مغلق</span>
            <b dir="ltr">114K</b>
            <small>9 صفقات</small>
          </div>
        </div>
      )}
    </div>
  );
}

/** #014 — Spatial 3D E-Commerce Display Shelves with Product Zoom Pedestal */
const SHELF_PRODUCTS = [
  { name: 'سماعة أستوديو', price: '690 SAR', spec: 'عزل ضوضاء نشط · 38 ساعة', icon: 'M6 16v-3a8 8 0 0 1 16 0v3M6 16a2.5 2.5 0 0 0 2.5 2.5H10v-5H8.5A2.5 2.5 0 0 0 6 16zm16 0a2.5 2.5 0 0 1-2.5 2.5H18v-5h1.5A2.5 2.5 0 0 1 22 16z' },
  { name: 'ساعة ذكية', price: '920 SAR', spec: 'هيكل تيتانيوم · شاشة OLED', icon: 'M9 7h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2zm2-4h6v4h-6zm0 18h6v4h-6z' },
  { name: 'مكبّر صوتي', price: '540 SAR', spec: 'صوت مكاني 360° · لاسلكي', icon: 'M8 5h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zm6 12a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z' },
  { name: 'مصباح مكتب', price: '310 SAR', spec: 'إضاءة دافئة متدرجة · لمس', icon: 'M8 11a6 6 0 0 1 12 0H8zm6 0v10m-4 0h8' },
];

function SpatialShelfCommercePreview({ demo, mode }: { demo?: PreviewDemoState; mode?: 'card' | 'lab' }) {
  const [selected, setSelected] = useState<number | null>(null);

  useEffect(() => {
    if (!demo?.active) return;
    setSelected(demo.tick % 2 === 1 ? (Math.floor(demo.tick / 2) % SHELF_PRODUCTS.length) : null);
  }, [demo?.active, demo?.tick]);

  const item = selected !== null ? SHELF_PRODUCTS[selected] : null;

  return (
    <div className={`xr-spatial-shop${item ? ' is-zoomed' : ''}${labCls(mode)}`}>
      {!item ? (
        <div className="xr-spatial-shop__shelves">
          <div className="xr-spatial-shop__wall">
            {SHELF_PRODUCTS.map((prod, i) => (
              <button
                key={prod.name}
                type="button"
                className="xr-spatial-shop__tile"
                onClick={() => setSelected(i)}
                aria-label={prod.name}
              >
                <svg viewBox="0 0 28 28" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={prod.icon} />
                </svg>
              </button>
            ))}
          </div>
          <div className="xr-spatial-shop__ledge" aria-hidden="true" />
          <div className="xr-spatial-shop__caption">اختر منتجًا من الرف المكاني</div>
        </div>
      ) : (
        <div className="xr-spatial-shop__detail">
          <div className="xr-spatial-shop__pedestal" aria-hidden="true">
            <svg viewBox="0 0 28 28" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d={item.icon} />
            </svg>
          </div>
          <div className="xr-spatial-shop__info">
            <strong>{item.name}</strong>
            <small>{item.spec}</small>
            <div className="xr-spatial-shop__foot">
              <b dir="ltr">{item.price}</b>
              <button type="button" className="xr-spatial-shop__back" onClick={() => setSelected(null)}>
                عودة للرف
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/** #036 — Finance Dashboard with 6-Blade Precision Iris Aperture Reveal */
function FinanceApertureDashboardPreview({ demo, mode }: { demo?: PreviewDemoState; mode?: 'card' | 'lab' }) {
  const [open, setOpen] = useState(true);

  useEffect(() => {
    if (!demo?.active) return;
    setOpen(demo.tick % 2 === 1);
  }, [demo?.active, demo?.tick]);

  return (
    <button
      type="button"
      className={`xr-finance-aperture${open ? ' is-open' : ''}${labCls(mode)}`}
      onClick={() => setOpen((v) => !v)}
      aria-label="تبديل فتحة العدسة للوحة المالية"
    >
      {!open ? (
        <div className="xr-finance-aperture__shutter" aria-hidden="true">
          <svg viewBox="0 0 72 72" width="68" height="68">
            <circle cx="36" cy="36" r="32" fill="none" stroke="var(--k-accent-1)" strokeWidth="1.6" opacity="0.5" />
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <path
                key={deg}
                d="M36 8 L50 26 L36 33 Z"
                fill="var(--k-accent-1)"
                opacity="0.82"
                transform={`rotate(${deg} 36 36)`}
              />
            ))}
            <circle cx="36" cy="36" r="8" fill="var(--k-surface-1)" />
          </svg>
          <small>فتح المحفظة</small>
        </div>
      ) : (
        <div className="xr-finance-aperture__body">
          <div className="xr-finance-aperture__row">
            <div>
              <span>الرصيد المتاح</span>
              <strong dir="ltr">128,450 SAR</strong>
            </div>
            <em dir="ltr">+6.2%</em>
          </div>
          <div className="xr-finance-aperture__meter" aria-hidden="true">
            <span className="is-seg-a" style={{ width: '48%' }} />
            <span className="is-seg-b" style={{ width: '22%' }} />
            <span className="is-seg-c" style={{ width: '14%' }} />
          </div>
          <div className="xr-finance-aperture__legend">
            <span>ادخار 48%</span>
            <span>·</span>
            <span>تشغيل 22%</span>
            <span>·</span>
            <span>أخرى 14%</span>
          </div>
        </div>
      )}
    </button>
  );
}

/** #044 — Interactive Pull-Cord Mid-Century Floor Lamp Login */
function LampPullLoginPreview({ demo, mode }: { demo?: PreviewDemoState; mode?: 'card' | 'lab' }) {
  const [lit, setLit] = useState(true);

  useEffect(() => {
    if (!demo?.active) return;
    setLit(demo.tick % 2 === 1);
  }, [demo?.active, demo?.tick]);

  return (
    <div className={`xr-lamp-login${lit ? ' is-lit' : ''}${labCls(mode)}`}>
      <button
        type="button"
        className="xr-lamp-login__lamp"
        onClick={() => setLit((v) => !v)}
        aria-pressed={lit}
        aria-label={lit ? 'سحب الحبل لإطفاء المصباح' : 'سحب الحبل لتشغيل المصباح'}
      >
        <span className="xr-lamp-login__shade" aria-hidden="true">
          <i className="xr-lamp-login__bulb" />
        </span>
        <span className="xr-lamp-login__beam" aria-hidden="true" />
        <span className="xr-lamp-login__stem" aria-hidden="true" />
        <span className="xr-lamp-login__base" aria-hidden="true" />
        <span className="xr-lamp-login__cord" aria-hidden="true">
          <i className="xr-lamp-login__tassel" />
        </span>
      </button>
      <div className="xr-lamp-login__card">
        <div className="xr-lamp-login__head">
          <strong>أهلًا بعودتك</strong>
          <small>{lit ? 'الإضاءة مفعّلة' : 'اسحب الحبل'}</small>
        </div>
        <span className="xr-lamp-login__field" dir="ltr">studio@kayan.sa</span>
        <span className="xr-lamp-login__field" dir="ltr">••••••••</span>
        <button type="button" className="xr-lamp-login__cta" onClick={() => setLit((v) => !v)}>
          {lit ? 'تسجيل الدخول' : 'إضاءة البطاقة'}
        </button>
      </div>
    </div>
  );
}

/** #051 — Liquid Glass Refractive Chromatic Hero Section */
function LiquidGlassHeroPreview({ demo, mode }: { demo?: PreviewDemoState; mode?: 'card' | 'lab' }) {
  const [shifted, setShifted] = useState(false);

  useEffect(() => {
    if (!demo?.active) return;
    setShifted(demo.tick % 2 === 1);
  }, [demo?.active, demo?.tick]);

  return (
    <button
      type="button"
      className={`xr-liquid-hero${shifted ? ' is-shifted' : ''}${labCls(mode)}`}
      onClick={() => setShifted((v) => !v)}
      aria-label="تحريك انكسار الزجاج السائل في الافتتاحية"
    >
      <span className="xr-liquid-hero__ribbon xr-liquid-hero__ribbon--a" aria-hidden="true" />
      <span className="xr-liquid-hero__ribbon xr-liquid-hero__ribbon--b" aria-hidden="true" />
      <div className="xr-liquid-hero__glass">
        <div className="xr-liquid-hero__nav">
          <span>كيان</span>
          <span>المنتج · التسعير</span>
        </div>
        <strong>تجربة مالية بزجاج سائل</strong>
        <span className="xr-liquid-hero__cta">ابدأ التجربة المجانية</span>
      </div>
    </button>
  );
}

/** #066 — Minimal Editorial Portfolio View Switcher (Showcase / List / Slider) */
const PORTFOLIO_WORKS = [
  { num: '01', title: 'الهوية البصرية', tag: 'نظام تصميم' },
  { num: '02', title: 'المتجر المكاني', tag: 'تجربة 3D' },
  { num: '03', title: 'إيقاع الحركة', tag: 'تفاعل حي' },
];

function EditorialPortfolioSwitcherPreview({ demo, mode }: { demo?: PreviewDemoState; mode?: 'card' | 'lab' }) {
  const [layout, setLayout] = useState<'showcase' | 'list' | 'slider'>('showcase');

  useEffect(() => {
    if (!demo?.active) return;
    const seq: Array<'showcase' | 'list' | 'slider'> = ['showcase', 'list', 'slider'];
    setLayout(seq[demo.tick % seq.length]);
  }, [demo?.active, demo?.tick]);

  return (
    <div className={`xr-portfolio is-${layout}${labCls(mode)}`}>
      <div className="xr-portfolio__head">
        <span>معرض أعمال</span>
        <div className="xr-portfolio__modes" role="tablist" aria-label="تخطيط المعرض">
          {(['showcase', 'list', 'slider'] as const).map((m) => (
            <button
              key={m}
              type="button"
              role="tab"
              aria-selected={layout === m}
              className={layout === m ? 'is-active' : ''}
              onClick={() => setLayout(m)}
            >
              {m === 'showcase' ? 'عرض' : m === 'list' ? 'قائمة' : 'شريط'}
            </button>
          ))}
        </div>
      </div>
      <div className="xr-portfolio__strip">
        {PORTFOLIO_WORKS.map((work) => (
          <div key={work.num} className="xr-portfolio__thumb">
            <em dir="ltr">{work.num}</em>
            <strong>{work.title}</strong>
            {layout !== 'showcase' && <small>{work.tag}</small>}
          </div>
        ))}
      </div>
    </div>
  );
}

/** #084 — Split Enterprise Auth Flowing Seamlessly into OTP Verification */
function SplitAuthOtpFlowPreview({ demo, mode }: { demo?: PreviewDemoState; mode?: 'card' | 'lab' }) {
  const [step, setStep] = useState<'login' | 'otp' | 'ok'>('login');

  useEffect(() => {
    if (!demo?.active) return;
    const seq: Array<'login' | 'otp' | 'ok'> = ['login', 'otp', 'ok'];
    setStep(seq[demo.tick % seq.length]);
  }, [demo?.active, demo?.tick]);

  const advance = () => setStep((s) => (s === 'login' ? 'otp' : s === 'otp' ? 'ok' : 'login'));

  return (
    <div className={`xr-split-auth${labCls(mode)}`}>
      <div className="xr-split-auth__brand">
        <span>حجم التسويات</span>
        <strong dir="ltr">518,340</strong>
        <svg viewBox="0 0 80 26" width="76" height="24" aria-hidden="true">
          <path d="M2 22 L18 16 L34 18 L52 8 L78 4" fill="none" stroke="rgba(255,255,255,0.88)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <div className="xr-split-auth__form">
        <strong>{step === 'login' ? 'تسجيل الدخول' : step === 'otp' ? 'رمز التحقق' : 'تم التوثيق'}</strong>
        {step === 'login' ? (
          <div className="xr-split-auth__mock" dir="ltr">user@kayan.sa</div>
        ) : step === 'otp' ? (
          <div className="xr-split-auth__otp" dir="ltr">
            <span>4</span>
            <span>9</span>
            <span>1</span>
            <span>7</span>
          </div>
        ) : (
          <div className="xr-split-auth__verified">جلسة آمنة مفعّلة</div>
        )}
        <button type="button" className={`xr-split-auth__btn${step === 'ok' ? ' is-ok' : ''}`} onClick={advance}>
          {step === 'login' ? 'متابعة للتحقق' : step === 'otp' ? 'تأكيد الرمز' : 'إعادة التدفق'}
        </button>
      </div>
    </div>
  );
}

/** #089 — Frosted Glass Multi-Thread Chat Workspace */
function GlassChatWorkspacePreview({ demo, mode }: { demo?: PreviewDemoState; mode?: 'card' | 'lab' }) {
  const [thread, setThread] = useState(0);
  const [replied, setReplied] = useState(false);
  const threads = [
    { init: 'ت', name: 'فريق التصميم', time: '10:24', msg: 'تم تحديث توكنز الزجاج بدقة.' },
    { init: 'ج', name: 'مراجعة الجودة', time: '10:31', msg: 'جميع الشاشات اجتازت التباين.' },
  ];

  useEffect(() => {
    if (!demo?.active) return;
    setThread(demo.tick % threads.length);
    setReplied(demo.tick % 3 === 2);
  }, [demo?.active, demo?.tick]);

  return (
    <div className={`xr-glass-chat${labCls(mode)}`}>
      <div className="xr-glass-chat__list" role="tablist" aria-label="المحادثات">
        {threads.map((t, i) => (
          <button
            key={t.name}
            type="button"
            role="tab"
            aria-selected={thread === i}
            className={thread === i ? 'is-active' : ''}
            onClick={() => { setThread(i); setReplied(false); }}
          >
            <span className="xr-glass-chat__av">{t.init}</span>
            <span className="xr-glass-chat__name">{t.name}</span>
          </button>
        ))}
      </div>
      <div className="xr-glass-chat__body">
        <div className="xr-glass-chat__bubble">
          <p>{threads[thread].msg}</p>
          <small dir="ltr">{threads[thread].time} ✓✓</small>
        </div>
        {replied ? (
          <div className="xr-glass-chat__reply">ممتاز، جاهز للنشر!</div>
        ) : (
          <div className="xr-glass-chat__foot">
            <div className="xr-glass-chat__typing" aria-label="جارٍ الكتابة">
              <i />
              <i />
              <i />
            </div>
            <button type="button" className="xr-glass-chat__quick" onClick={() => setReplied(true)}>
              رد سريع
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/** #101 — Animated Culinary Glide Hero (Artisanal Ceramic Plate Vector) */
function CulinaryGlideHeroPreview({ demo, mode }: { demo?: PreviewDemoState; mode?: 'card' | 'lab' }) {
  const [dish, setDish] = useState(0);
  const dishes = [
    { name: 'سوشي السلمون الطازج', sub: 'تقديم فوري · 48 SAR', accent: '#ea580c' },
    { name: 'بوكيه النكهات الخضراء', sub: 'اختيار الشيف · 56 SAR', accent: '#16a34a' },
  ];

  useEffect(() => {
    if (!demo?.active) return;
    setDish(demo.tick % dishes.length);
  }, [demo?.active, demo?.tick]);

  return (
    <button
      type="button"
      className={`xr-culinary-hero is-dish-${dish}${labCls(mode)}`}
      onClick={() => setDish((d) => (d + 1) % dishes.length)}
      aria-label="تبديل طبق الافتتاحية المتحركة"
    >
      <div className="xr-culinary-hero__copy">
        <span>مطبخ كيان المختص</span>
        <strong>{dishes[dish].name}</strong>
        <small>{dishes[dish].sub}</small>
        <div className="xr-culinary-hero__dots" aria-hidden="true">
          <i className={dish === 0 ? 'is-on' : ''} />
          <i className={dish === 1 ? 'is-on' : ''} />
        </div>
      </div>
      <div className="xr-culinary-hero__tray" aria-hidden="true">
        <svg viewBox="0 0 80 80" width="76" height="76" className="xr-culinary-hero__plate-svg">
          <circle cx="40" cy="40" r="35" fill="#fffdf9" stroke="#fed7aa" strokeWidth="3" />
          <circle cx="40" cy="40" r="27" fill="none" stroke="#ffedd5" strokeWidth="1.5" strokeDasharray="3 3" />
          <circle cx="30" cy="31" r="8" fill="#1e293b" />
          <circle cx="30" cy="31" r="5.5" fill="#f8fafc" />
          <circle cx="30" cy="31" r="2.8" fill={dishes[dish].accent} />
          <circle cx="51" cy="33" r="8" fill="#1e293b" />
          <circle cx="51" cy="33" r="5.5" fill="#f8fafc" />
          <circle cx="51" cy="33" r="2.8" fill="#16a34a" />
          <circle cx="40" cy="51" r="8" fill="#1e293b" />
          <circle cx="40" cy="51" r="5.5" fill="#f8fafc" />
          <circle cx="40" cy="51" r="2.8" fill="#f59e0b" />
        </svg>
      </div>
    </button>
  );
}

export const TEMPLATES_INTAKE_IDS = new Set<string>([
  'xr-analytics-dashboard-shell',
  'xr-interactive-footer',
  'xr-glass-pipeline-dashboard',
  'xr-spatial-shelf-commerce',
  'xr-finance-aperture-dashboard',
  'xr-lamp-pull-login',
  'xr-liquid-glass-hero',
  'xr-editorial-portfolio-switcher',
  'xr-split-auth-otp-flow',
  'xr-glass-chat-workspace',
  'xr-culinary-glide-hero',
]);

export function TemplatesIntakePreview({ id, mode, demo }: XrPreviewProps) {
  switch (id) {
    case 'xr-analytics-dashboard-shell':
      return <AnalyticsDashboardShellPreview demo={demo} mode={mode} />;
    case 'xr-interactive-footer':
      return <InteractiveFooterPreview demo={demo} mode={mode} />;
    case 'xr-glass-pipeline-dashboard':
      return <GlassPipelineDashboardPreview demo={demo} mode={mode} />;
    case 'xr-spatial-shelf-commerce':
      return <SpatialShelfCommercePreview demo={demo} mode={mode} />;
    case 'xr-finance-aperture-dashboard':
      return <FinanceApertureDashboardPreview demo={demo} mode={mode} />;
    case 'xr-lamp-pull-login':
      return <LampPullLoginPreview demo={demo} mode={mode} />;
    case 'xr-liquid-glass-hero':
      return <LiquidGlassHeroPreview demo={demo} mode={mode} />;
    case 'xr-editorial-portfolio-switcher':
      return <EditorialPortfolioSwitcherPreview demo={demo} mode={mode} />;
    case 'xr-split-auth-otp-flow':
      return <SplitAuthOtpFlowPreview demo={demo} mode={mode} />;
    case 'xr-glass-chat-workspace':
      return <GlassChatWorkspacePreview demo={demo} mode={mode} />;
    case 'xr-culinary-glide-hero':
      return <CulinaryGlideHeroPreview demo={demo} mode={mode} />;
    default:
      return null;
  }
}
