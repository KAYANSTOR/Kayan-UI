import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  CreditCard,
  Minus,
  Pause,
  Play,
  Plus,
  ShoppingBag,
  ZoomIn,
} from 'lucide-react';
import type { RoadmapPreviewProps } from './Phase5Shaders3D';
import { computeCartSummary, formatMoneySAR } from './roadmapHelpers';
import { useInViewPause } from './useInViewPause';

const PRODUCTS = [
  { id: 'p1', name: 'ساعة كيان الذكية', price: 649, tag: 'الأكثر مبيعًا', tone: 'lime' },
  { id: 'p2', name: 'سماعة أفق اللاسلكية', price: 389, tag: 'خصم 15%', tone: 'ink' },
  { id: 'p3', name: 'محفظة جلد طبيعي', price: 215, tag: 'جديد', tone: 'slate' },
  { id: 'p4', name: 'حقيبة لابتوب مبطنة', price: 299, tag: 'متوفر', tone: 'soft' },
];

/* -------------------------------------------------------------------------- */
/* 9.1 3D Coverflow Product Carousel (inspired by nolimits4web/swiper)        */
/* -------------------------------------------------------------------------- */
export function CoverflowProductCarousel({ mode = 'card' }: RoadmapPreviewProps) {
  const isLab = mode === 'lab';
  const [active, setActive] = useState(1);

  const prev = () => setActive((i) => (i - 1 + PRODUCTS.length) % PRODUCTS.length);
  const next = () => setActive((i) => (i + 1) % PRODUCTS.length);

  return (
    <div
      className={`rm-shell rm-coverflow${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="eco9-coverflow-product-carousel-root"
    >
      <div className="rm-head">
        <strong>سلايدر Coverflow ثلاثي الأبعاد</strong>
        <div className="rm-pills">
          <button type="button" className="rm-icon-btn" onClick={prev} aria-label="السابق">
            <ChevronRight size={14} />
          </button>
          <button type="button" className="rm-icon-btn" onClick={next} aria-label="التالي">
            <ChevronLeft size={14} />
          </button>
        </div>
      </div>

      <div className="rm-cf-stage">
        {PRODUCTS.map((p, idx) => {
          const offset = idx - active;
          const abs = Math.abs(offset);
          if (abs > 2) return null;
          return (
            <button
              key={p.id}
              type="button"
              className={`rm-cf-card tone-${p.tone}${idx === active ? ' is-active' : ''}`}
              style={{
                transform: `translateX(${offset * -64}px) scale(${1 - abs * 0.16}) rotateY(${offset * 16}deg)`,
                zIndex: 10 - abs,
                opacity: 1 - abs * 0.25,
              }}
              onClick={() => setActive(idx)}
            >
              <span className="rm-cf-tag">{p.tag}</span>
              <strong>{p.name}</strong>
              <span className="rm-tabular">{formatMoneySAR(p.price)}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 9.2 Zoomable Product Gallery & Lightbox (inspired by dimsemenov/PhotoSwipe)*/
/* -------------------------------------------------------------------------- */
const GALLERY_VIEWS = [
  { id: 'v1', label: 'واجهة المنتج', color: 'lime' },
  { id: 'v2', label: 'تفاصيل الخامة', color: 'ink' },
  { id: 'v3', label: 'زاوية جانبية', color: 'slate' },
];

export function ZoomGalleryLightbox({ mode = 'card' }: RoadmapPreviewProps) {
  const isLab = mode === 'lab';
  const [selected, setSelected] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  return (
    <div
      className={`rm-shell rm-gallery${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="eco9-zoom-gallery-lightbox-root"
    >
      <button
        type="button"
        className={`rm-gallery-stage tone-${GALLERY_VIEWS[selected].color}${zoomed ? ' is-zoomed' : ''}`}
        onClick={() => setZoomed((z) => !z)}
        aria-label="تكبير أو تصغير صورة المنتج"
      >
        <div className="rm-gallery-mock">
          <ZoomIn size={16} aria-hidden="true" />
          <strong>{GALLERY_VIEWS[selected].label}</strong>
          <span>{zoomed ? 'تكبير 1.45× — اضغط للإلغاء' : 'اضغط للتكبير'}</span>
        </div>
      </button>

      <div className="rm-thumbs">
        {GALLERY_VIEWS.map((v, idx) => (
          <button
            key={v.id}
            type="button"
            className={`rm-thumb${idx === selected ? ' is-active' : ''}`}
            onClick={() => {
              setSelected(idx);
              setZoomed(false);
            }}
          >
            {v.label}
          </button>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 9.3 Interactive Product Card & Cart Drawer (inspired by vercel/commerce)   */
/* -------------------------------------------------------------------------- */
export function ProductCardCartDrawer({ mode = 'card' }: RoadmapPreviewProps) {
  const isLab = mode === 'lab';
  const [qty, setQty] = useState(1);
  const [size, setSize] = useState<'M' | 'L'>('M');
  const [promo, setPromo] = useState('KAYAN10');

  const summary = useMemo(
    () => computeCartSummary([{ id: 'p1', price: 320, qty }], promo),
    [qty, promo],
  );

  return (
    <div
      className={`rm-shell rm-commerce${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="eco9-product-card-cart-drawer-root"
    >
      <div className="rm-head">
        <span className="rm-title">
          <ShoppingBag size={14} aria-hidden="true" />
          <strong>حقيبة تسوق حيّة</strong>
        </span>
        <div className="rm-pills">
          {(['M', 'L'] as const).map((s) => (
            <button
              key={s}
              type="button"
              className={`rm-pill${size === s ? ' is-active' : ''}`}
              onClick={() => setSize(s)}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="rm-cart-row">
        <div>
          <strong>سترة كيان القطنية ({size})</strong>
          <div className="rm-muted rm-tabular">{formatMoneySAR(320)}</div>
        </div>
        <div className="rm-qty">
          <button type="button" className="rm-icon-btn" onClick={() => setQty((q) => Math.max(0, q - 1))} aria-label="إنقاص">
            <Minus size={12} />
          </button>
          <span className="rm-tabular">{qty}</span>
          <button type="button" className="rm-icon-btn" onClick={() => setQty((q) => q + 1)} aria-label="زيادة">
            <Plus size={12} />
          </button>
        </div>
      </div>

      <input
        type="text"
        value={promo}
        onChange={(e) => setPromo(e.target.value)}
        placeholder="كود الخصم (KAYAN10)"
        className="rm-input"
        aria-label="كود الخصم"
      />

      <div className="rm-cart-totals rm-tabular">
        <span>الضريبة 15%: {formatMoneySAR(summary.tax)}</span>
        <strong>الإجمالي: {formatMoneySAR(summary.total)}</strong>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 9.4 Fluid Parallax Deals Carousel (inspired by embla-carousel)             */
/* -------------------------------------------------------------------------- */
const DEALS = [
  { id: 'd1', title: 'عروض الأجهزة الذكية', off: 'حتى 30%' },
  { id: 'd2', title: 'باقة المكتب العصري', off: 'خصم 200 ر.س' },
  { id: 'd3', title: 'توصيل مجاني سريع', off: 'اليوم فقط' },
];

export function ParallaxDealsCarousel({ mode = 'card' }: RoadmapPreviewProps) {
  const isLab = mode === 'lab';
  const [idx, setIdx] = useState(0);

  return (
    <div
      className={`rm-shell rm-deals${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="eco9-parallax-deals-carousel-root"
    >
      <div className="rm-deals-viewport">
        <div
          className="rm-deals-track"
          style={{ transform: `translateX(${idx * 100}%)` }}
        >
          {DEALS.map((d) => (
            <div key={d.id} className="rm-deal-slide">
              <span className="rm-lime-tag">{d.off}</span>
              <strong>{d.title}</strong>
            </div>
          ))}
        </div>
      </div>
      <div className="rm-pills">
        {DEALS.map((d, i) => (
          <button
            key={d.id}
            type="button"
            className={`rm-pill${i === idx ? ' is-active' : ''}`}
            onClick={() => setIdx(i)}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 9.5 Synced Thumbnail & Progress Slider (inspired by Splidejs/splide)       */
/* -------------------------------------------------------------------------- */
export function SyncedThumbnailSlider({ mode = 'card' }: RoadmapPreviewProps) {
  const isLab = mode === 'lab';
  const rootRef = useRef<HTMLDivElement>(null);
  const { shouldAnimate } = useInViewPause(rootRef);
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!shouldAnimate || paused) return;
    const id = window.setInterval(() => setIdx((i) => (i + 1) % 3), 2600);
    return () => window.clearInterval(id);
  }, [shouldAnimate, paused]);

  const slides = ['مجموعة الصيف', 'تصميم محدود', 'خامات طبيعية'];

  return (
    <div
      ref={rootRef}
      className={`rm-shell rm-splide${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="eco9-synced-thumbnail-slider-root"
    >
      <div className="rm-splide-stage">
        <strong>{slides[idx]}</strong>
        <button type="button" className="rm-pill" onClick={() => setPaused((p) => !p)}>
          {paused ? <Play size={12} /> : <Pause size={12} />}
          <span>{paused ? 'تشغيل' : 'إيقاف'}</span>
        </button>
      </div>
      <div className="rm-progress-track">
        <div className="rm-progress-fill" style={{ width: `${((idx + 1) / 3) * 100}%` }} />
      </div>
      <div className="rm-thumbs">
        {slides.map((s, i) => (
          <button key={s} type="button" className={`rm-thumb${i === idx ? ' is-active' : ''}`} onClick={() => setIdx(i)}>
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 9.6 Express Checkout & Order Summary (inspired by medusajs)                */
/* -------------------------------------------------------------------------- */
export function ExpressCheckoutWidget({ mode = 'card' }: RoadmapPreviewProps) {
  const isLab = mode === 'lab';
  const [method, setMethod] = useState<'card' | 'wallet' | 'cod'>('card');
  const [paid, setPaid] = useState(false);

  return (
    <div
      className={`rm-shell rm-checkout${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="eco9-express-checkout-widget-root"
    >
      <div className="rm-head">
        <span className="rm-title">
          <CreditCard size={14} aria-hidden="true" />
          <strong>إتمام الطلب السريع</strong>
        </span>
        <strong className="rm-tabular">{formatMoneySAR(method === 'cod' ? 465 : 450)}</strong>
      </div>
      <div className="rm-pills">
        {([
          ['card', 'بطاقة'],
          ['wallet', 'محفظة'],
          ['cod', 'عند الاستلام (+15)'],
        ] as const).map(([id, label]) => (
          <button
            key={id}
            type="button"
            className={`rm-pill${method === id ? ' is-active' : ''}`}
            onClick={() => {
              setMethod(id);
              setPaid(false);
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <button type="button" className="rm-btn-ink" onClick={() => setPaid(true)}>
        {paid ? 'تم تأكيد الطلب بنجاح' : 'تأكيد الطلب الآن'}
      </button>
    </div>
  );
}
