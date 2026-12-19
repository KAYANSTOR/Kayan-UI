import React, { useState } from 'react';
import { KayanButton, KayanCard, KayanMetricCard } from '../../components';

const DEFAULT_HERO_CAPABILITIES = [
  {
    index: '01 / 03',
    title: 'المنتجات الرقمية',
    subtitle: 'مصممة حول عملك وجمهورك بدقة هندسية وتجربة عربية أصيلة.',
  },
  {
    index: '02 / 03',
    title: 'أنظمة التشغيل ولوحات البيانات',
    subtitle: 'بيانات حية وسير عمل منظم في واجهة واحدة سريعة الاستجابة.',
  },
  {
    index: '03 / 03',
    title: 'التجارة والمنصات القابلة للنمو',
    subtitle: 'بنية مرنة تدعم التحويل الفوري والاستقرار التشغيلي المستمر.',
  },
];

export function RVIOSHero({
  eyebrow = 'RVIOS / DIGITAL STUDIO',
  title = 'نبني الأنظمة، نصمم المستقبل.',
  description = 'واجهات ومنتجات رقمية واضحة، سريعة، وقابلة للنمو.',
  primaryLabel = 'ابدأ مشروعك',
  secondaryLabel = 'شاهد الأعمال',
  onPrimary,
  onSecondary,
}: {
  eyebrow?: string;
  title?: string;
  description?: string;
  primaryLabel?: string;
  secondaryLabel?: string;
  onPrimary?: () => void;
  onSecondary?: () => void;
}) {
  const [capIndex, setCapIndex] = useState(0);
  const currentCap = DEFAULT_HERO_CAPABILITIES[capIndex] ?? DEFAULT_HERO_CAPABILITIES[0];

  return (
    <section className="rvios-hero" aria-labelledby="rvios-hero-title">
      <div className="rvios-hero__copy">
        <span className="rvios-kicker">{eyebrow}</span>
        <h1 id="rvios-hero-title">{title}</h1>
        <p>{description}</p>
        <div className="rvios-actions">
          <KayanButton size="lg" onClick={onPrimary}>
            {primaryLabel}
          </KayanButton>
          <KayanButton size="lg" variant="ghost" onClick={onSecondary}>
            {secondaryLabel}
            <span aria-hidden="true"> ↗</span>
          </KayanButton>
        </div>
      </div>

      <div className="rvios-hero__signal" aria-label="مستعرض القدرات التفاعلي">
        <div className="rvios-signal-orb" aria-hidden="true">
          <span className="rvios-signal-orb__ring rvios-signal-orb__ring--outer" />
          <span className="rvios-signal-orb__ring rvios-signal-orb__ring--inner" />
          <span className="rvios-signal-orb__core" />
        </div>
        <div className="rvios-hero__signal-meta">
          <span className="rvios-hero__signal-index" dir="ltr">
            {currentCap.index}
          </span>
          <div className="rvios-hero__switcher" role="tablist" aria-label="تبديل القدرة">
            {DEFAULT_HERO_CAPABILITIES.map((cap, idx) => (
              <button
                key={cap.index}
                type="button"
                role="tab"
                aria-selected={capIndex === idx}
                aria-label={cap.title}
                className={`rvios-hero__switch-btn${capIndex === idx ? ' is-active' : ''}`}
                onClick={() => setCapIndex(idx)}
              >
                0{idx + 1}
              </button>
            ))}
          </div>
        </div>
        <strong>{currentCap.title}</strong>
        <small>{currentCap.subtitle}</small>
      </div>
    </section>
  );
}

export function RVIOSServiceRail({
  services = [
    ['01', 'المواقع الإلكترونية', 'مواقع تمثّل علامتك وتعمل كأداة حقيقية لعملك.'],
    ['02', 'الأنظمة ولوحات التحكم', 'بياناتك وعملياتك في لوحة واحدة واضحة.'],
    ['03', 'المتاجر الإلكترونية', 'تجربة شراء سلسة وإدارة عملية من اليوم الأول.'],
  ],
  active = 0,
  onChange,
}: {
  services?: Array<[string, string, string]>;
  active?: number;
  onChange?: (index: number) => void;
}) {
  const safeActive = Math.min(Math.max(0, active), Math.max(0, services.length - 1));
  const total = String(services.length).padStart(2, '0');

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') {
      e.preventDefault();
      onChange?.((idx + 1) % services.length);
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowRight') {
      e.preventDefault();
      onChange?.((idx - 1 + services.length) % services.length);
    }
  };

  return (
    <div className="rvios-service-rail" role="tablist" aria-label="الخدمات">
      <div className="rvios-service-rail__tabs">
        {services.map(([number, label], i) => (
          <button
            key={number}
            type="button"
            role="tab"
            aria-selected={safeActive === i}
            className={safeActive === i ? 'is-active' : ''}
            onClick={() => onChange?.(i)}
            onKeyDown={(e) => handleKeyDown(e, i)}
          >
            <span dir="ltr">{number}</span>
            <strong>{label}</strong>
          </button>
        ))}
      </div>
      <div className="rvios-service-rail__detail" role="tabpanel" key={safeActive}>
        <span className="rvios-kicker" dir="ltr">
          {services[safeActive]?.[0]} / {total}
        </span>
        <h2>{services[safeActive]?.[1]}</h2>
        <p>{services[safeActive]?.[2]}</p>
      </div>
    </div>
  );
}

export function RVIOSTrustMetrics() {
  return (
    <div className="rvios-trust-metrics">
      <KayanMetricCard label="التوفر" value="99.98%" change="آخر ٣٠ يومًا" trend="positive" />
      <KayanMetricCard label="زمن الاستجابة" value="180ms" change="مستقر" trend="neutral" />
      <KayanMetricCard label="آخر نسخة احتياطية" value="02:00" change="اليوم" trend="positive" />
      <KayanMetricCard label="تحديثات معلقة" value="0" change="كل شيء محدث" trend="positive" />
    </div>
  );
}

export function RVIOSServiceList({
  items = [
    'تصميم وتطوير المواقع الإلكترونية',
    'بناء الأنظمة وتطبيقات الويب',
    'تصميم وتطوير المتاجر الإلكترونية',
    'تصميم وتطوير صفحات الهبوط',
    'صيانة وتطوير المواقع والأنظمة',
  ],
}: {
  items?: string[];
}) {
  const [selected, setSelected] = useState<number | null>(0);
  return (
    <div className="rvios-service-list">
      {items.map((item, i) => {
        const isActive = selected === i;
        return (
          <KayanCard
            key={item}
            variant="interactive"
            padding="md"
            className={`rvios-service-item${isActive ? ' is-selected' : ''}`}
            onClick={() => setSelected(isActive ? null : i)}
          >
            <div className="rvios-service-row">
              <span className="rvios-service-row__number" dir="ltr">
                0{i + 1}
              </span>
              <h3>{item}</h3>
              <span className="rvios-service-row__arrow" aria-hidden="true">
                ↗
              </span>
            </div>
          </KayanCard>
        );
      })}
    </div>
  );
}

export function RVIOSProductShowcase() {
  return (
    <section className="rvios-product-showcase">
      <div>
        <span className="rvios-kicker">RVIOS PRODUCTS</span>
        <h2>أدوات نبنيها ونشغّلها بأنفسنا.</h2>
        <p>منتجات رقمية تعالج العمل اليومي، من المتجر إلى لوحة الإدارة.</p>
      </div>
      <div className="rvios-product-grid">
        <KayanCard variant="elevated" padding="lg">
          <span className="rvios-product-mark">S</span>
          <h3>RVIOS Store</h3>
          <p>متجرك الإلكتروني، بتصميم يبيع عنك.</p>
          <a href="#store">افتح متجرك مجانًا ↗</a>
        </KayanCard>
        <KayanCard variant="interactive" padding="lg">
          <span className="rvios-product-mark rvios-product-mark--dark">A</span>
          <h3>تطبيق RVIOS</h3>
          <p>متجرك كله في جيبك، من المعاينة إلى الطلب.</p>
          <a href="#app">حمّل التطبيق ↗</a>
        </KayanCard>
      </div>
    </section>
  );
}

export function RVIOSTestimonial({
  quote = 'فهموا نطاق عملنا قبل أن يصمّموا، وكل قطعة تتكلم اللغة نفسها.',
  name = 'سعود القحطاني',
  role = 'مدير شركة مدار وآفاق',
  projectLabel = 'شاهد المشروع',
}: {
  quote?: string;
  name?: string;
  role?: string;
  projectLabel?: string;
}) {
  return (
    <figure className="rvios-testimonial">
      <blockquote>“{quote}”</blockquote>
      <figcaption>
        <div className="rvios-testimonial__author">
          <strong>{name}</strong>
          <span>{role}</span>
        </div>
        <a href="#work">{projectLabel} ↗</a>
      </figcaption>
    </figure>
  );
}

export function RVIOSProcessTimeline() {
  const steps: Array<[string, string, string]> = [
    ['01', 'نفهم', 'نحلل عملك وجمهورك ومنافسيك.'],
    ['02', 'نصمّم', 'هوية وتجربة توافق عليها.'],
    ['03', 'نبني', 'تطوير على مراحل قصيرة.'],
    ['04', 'نُطلق', 'نشر واختبار وتهيئة.'],
    ['05', 'نعتني', 'صيانة وتطوير مستمر.'],
  ];
  const [activeStep, setActiveStep] = useState(2);

  return (
    <div className="rvios-process-timeline" role="list" aria-label="مراحل التنفيذ">
      {steps.map(([n, t, d], idx) => {
        const isDone = idx <= activeStep;
        const isCurrent = idx === activeStep;
        return (
          <button
            type="button"
            className={`rvios-process-step${isDone ? ' is-done' : ''}${
              isCurrent ? ' is-current' : ''
            }`}
            key={n}
            aria-pressed={isCurrent}
            onClick={() => setActiveStep(idx)}
          >
            <span className="rvios-process-step__rail" aria-hidden="true" />
            <span className="rvios-process-step__num" dir="ltr">
              {n}
            </span>
            <h3>{t}</h3>
            <p>{d}</p>
          </button>
        );
      })}
    </div>
  );
}

export function RVIOSWhatsAppCta({
  href = '#contact',
  label = 'راسلنا على واتساب',
}: {
  href?: string;
  label?: string;
}) {
  return (
    <a className="rvios-whatsapp-cta" href={href}>
      <span className="rvios-whatsapp-cta__icon" aria-hidden="true">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" />
        </svg>
      </span>
      <span>{label}</span>
      <span className="rvios-whatsapp-cta__arrow" aria-hidden="true">
        ↗
      </span>
    </a>
  );
}
