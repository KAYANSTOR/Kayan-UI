import React, { useMemo, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  Search,
  Send,
  Star,
} from 'lucide-react';
import type { RoadmapPreviewProps } from './Phase5Shaders3D';
import { computeAnnualPrice, formatMoneySAR } from './roadmapHelpers';
import { useInViewPause } from './useInViewPause';

/* -------------------------------------------------------------------------- */
/* 8.1 SaaS Split Hero & Logo Cloud (inspired by markmead/hyperui)            */
/* -------------------------------------------------------------------------- */
export function SaasSplitHero({ mode = 'card' }: RoadmapPreviewProps) {
  const isLab = mode === 'lab';
  return (
    <div
      className={`rm-shell rm-hero-block${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="mkt8-saas-split-hero-root"
    >
      <div className="rm-hero-grid">
        <div className="rm-hero-copy">
          <span className="rm-lime-tag">إصدار 2026</span>
          <strong>نظام واحد لإدارة أعمالك المالية</strong>
          <p>واجهات عربية جاهزة عالية السرعة لفرق المنتجات والتجارة الإلكترونية.</p>
          <div className="rm-hero-ctas">
            <span className="rm-btn-ink">ابدأ مجانًا</span>
            <span className="rm-pill">شاهد العرض</span>
          </div>
        </div>
        <div className="rm-hero-visual" aria-hidden="true">
          <div className="rm-hero-card">
            <span className="rm-dot-lime" />
            <div className="rm-hero-bars">
              <i style={{ width: '78%' }} />
              <i style={{ width: '54%' }} />
              <i style={{ width: '90%' }} />
            </div>
          </div>
        </div>
      </div>
      <div className="rm-logo-cloud">
        <span>شركاء النجاح:</span>
        <b>كروتك</b>
        <b>الحانوت</b>
        <b>أفق</b>
        <b>مدار</b>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 8.2 Interactive Pricing Matrix (inspired by themesberg/flowbite)           */
/* -------------------------------------------------------------------------- */
const PLANS = [
  { id: 'starter', name: 'البداية', monthly: 79, features: ['3 مشاريع', 'دعم عربي'] },
  { id: 'pro', name: 'الاحترافي', monthly: 149, popular: true, features: ['مشاريع غير محدودة', 'تقارير متقدمة'] },
  { id: 'scale', name: 'الشركات', monthly: 299, features: ['أدوار وصلاحيات', 'دعم مخصص'] },
];

export function InteractivePricingMatrix({ mode = 'card' }: RoadmapPreviewProps) {
  const isLab = mode === 'lab';
  const [annual, setAnnual] = useState(true);

  return (
    <div
      className={`rm-shell rm-pricing${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="mkt8-interactive-pricing-matrix-root"
    >
      <div className="rm-head">
        <strong>خطط التسعير</strong>
        <button
          type="button"
          className={`rm-pill${annual ? ' is-active' : ''}`}
          aria-pressed={annual}
          onClick={() => setAnnual((a) => !a)}
          data-testid="mkt8-billing-toggle"
        >
          {annual ? 'سنوي (وفّر 20%)' : 'شهري'}
        </button>
      </div>

      <div className="rm-price-grid">
        {PLANS.map((plan) => {
          const price = annual ? computeAnnualPrice(plan.monthly, 20) : plan.monthly;
          return (
            <div key={plan.id} className={`rm-price-card${plan.popular ? ' is-popular' : ''}`}>
              <div className="rm-price-head">
                <strong>{plan.name}</strong>
                {plan.popular && <span className="rm-lime-tag">الأكثر طلبًا</span>}
              </div>
              <div className="rm-price-num rm-tabular">
                <strong>{price}</strong>
                <small>ر.س / شهر</small>
              </div>
              <ul>
                {plan.features.map((f) => (
                  <li key={f}>
                    <Check size={12} aria-hidden="true" /> {f}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 8.3 Asymmetric Feature Bento Grid (inspired by tailark/blocks)             */
/* -------------------------------------------------------------------------- */
export function AsymmetricBentoGrid({ mode = 'card' }: RoadmapPreviewProps) {
  const isLab = mode === 'lab';
  return (
    <div
      className={`rm-shell rm-bento${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="mkt8-asymmetric-bento-grid-root"
    >
      <div className="rm-bento-grid">
        <div className="rm-bento-tile is-wide is-lime">
          <strong>تصميم عربي أصيل RTL</strong>
          <span>خطوط Tajawal وAlmarai مهيّأة للوضوح التام.</span>
        </div>
        <div className="rm-bento-tile is-ink">
          <strong className="rm-tabular">60fps</strong>
          <span>حركات سلسة</span>
        </div>
        <div className="rm-bento-tile">
          <strong>وضع داكن تلقائي</strong>
          <span>تباين مدروس WCAG AA</span>
        </div>
        <div className="rm-bento-tile is-wide">
          <strong>تخصيص فوري ونسخ كود</strong>
          <span>تعديل الخصائص ومعاينة النتيجة في الوقت الفعلي.</span>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 8.4 Infinite Marquee Testimonials Wall (inspired by preline)               */
/* -------------------------------------------------------------------------- */
const QUOTES = [
  { name: 'طارق العتيبي', role: 'مدير منتج', text: 'اختصر علينا أسابيع من تجهيز واجهات عربية متناسقة.' },
  { name: 'ريم القحطاني', role: 'مصممة واجهات', text: 'تناسق الألوان والخطوط في الوضع الداكن ممتاز جدًا.' },
  { name: 'بدر الحربي', role: 'مهندس واجهات', text: 'نسخ الكود المباشر وسهولة التعديل رفعت إنتاجية الفريق.' },
];

export function MarqueeTestimonialsWall({ mode = 'card' }: RoadmapPreviewProps) {
  const isLab = mode === 'lab';
  const rootRef = useRef<HTMLDivElement>(null);
  const { shouldAnimate } = useInViewPause(rootRef);
  const [hovered, setHovered] = useState(false);

  return (
    <div
      ref={rootRef}
      className={`rm-shell rm-marquee-shell${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="mkt8-marquee-testimonials-root"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="rm-head">
        <strong>آراء الفرق</strong>
        <span className="rm-rating rm-tabular">
          <Star size={12} fill="currentColor" aria-hidden="true" /> 4.9 / 5
        </span>
      </div>

      <div className="rm-marquee-viewport">
        <div className={`rm-marquee-track${shouldAnimate && !hovered ? ' is-running' : ''}`}>
          {[...QUOTES, ...QUOTES].map((q, idx) => (
            <article key={`${q.name}-${idx}`} className="rm-quote-card">
              <p>«{q.text}»</p>
              <div>
                <strong>{q.name}</strong>
                <span>{q.role}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 8.5 Searchable Split FAQ Accordion (inspired by cruip template)            */
/* -------------------------------------------------------------------------- */
const FAQS = [
  { id: 'q1', q: 'هل تدعم المكوّنات اتجاه RTL بالكامل؟', a: 'نعم، جميع المكوّنات مبنية بخصائص منطقية ومتوافقة مع العربية افتراضيًا.' },
  { id: 'q2', q: 'هل يمكن التبديل بين الوضع الفاتح والداكن؟', a: 'تستخدم جميع الأسطح متغيرات تصميم موحّدة تتبدّل تلقائيًا دون إعادة تحميل.' },
  { id: 'q3', q: 'هل يتطلّب العرض مكتبات رسوم ثقيلة؟', a: 'معظم المكوّنات مبنية بـ React وSVG النقي لضمان سرعة تحميل ممتازة.' },
];

export function SearchableFaqAccordion({ mode = 'card' }: RoadmapPreviewProps) {
  const isLab = mode === 'lab';
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState<string>('q1');

  const items = useMemo(
    () => FAQS.filter((f) => f.q.includes(query.trim()) || f.a.includes(query.trim())),
    [query],
  );

  return (
    <div
      className={`rm-shell rm-faq${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="mkt8-searchable-faq-accordion-root"
    >
      <div className="rm-cmdk-input">
        <Search size={13} aria-hidden="true" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="ابحث في الأسئلة الشائعة..."
        />
      </div>
      <div className="rm-faq-list">
        {items.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div key={item.id} className={`rm-faq-item${isOpen ? ' is-open' : ''}`}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? '' : item.id)}
              >
                <span>{item.q}</span>
                <ChevronDown size={14} aria-hidden="true" />
              </button>
              {isOpen && <p>{item.a}</p>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 8.6 Gradient CTA Banner & Multi-Column Footer (inspired by tailblocks)     */
/* -------------------------------------------------------------------------- */
export function GradientCtaFooter({ mode = 'card' }: RoadmapPreviewProps) {
  const isLab = mode === 'lab';
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  return (
    <div
      className={`rm-shell rm-cta-footer${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="mkt8-gradient-cta-footer-root"
    >
      <div className="rm-cta-banner">
        <strong>اشترك لتصلك المكوّنات الجديدة</strong>
        <form
          className="rm-cta-form"
          onSubmit={(e) => {
            e.preventDefault();
            if (email.includes('@')) setDone(true);
          }}
        >
          <input
            type="email"
            required
            placeholder="name@company.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setDone(false);
            }}
            dir="ltr"
          />
          <button type="submit" className="rm-btn-ink">
            <Send size={13} aria-hidden="true" /> اشتراك
          </button>
        </form>
        {done && <small className="rm-cta-ok">تم تسجيل بريدك بنجاح.</small>}
      </div>
      <div className="rm-footer-mini">
        <span>Kayan Soft · {formatMoneySAR(0)} خطة المطورين</span>
        <span className="rm-live-dot">جميع الخدمات تعمل</span>
      </div>
    </div>
  );
}
