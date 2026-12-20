import React, { useMemo, useState } from 'react';
import {
  KayanButton,
  KayanCard,
  KayanField,
  KayanIcon,
  KayanMetricCard,
  KayanStatePanel,
} from '../../../../packages/web/src';
import { ComponentPreview } from '../previews/PreviewRegistry';
import { buildItemHash, buildStudioHash } from '../routing/router';
import {
  ARTIFACT_TAXONOMY,
  DEMO_COMMERCE_PRODUCTS,
  DEMO_DASHBOARD_ROWS,
  REUSABLE_SECTIONS,
  RVIOS_CANONICAL_RECORDS,
  STOREFRONT_PATTERNS,
  TEMPLATE_FAMILIES,
  TEMPLATE_IDENTITY_PRESETS,
  resolveTemplateIdentityStyle,
  type StorefrontPatternRecord,
  type TemplateFamilyId,
} from './templatesModel';

async function copyTextSafe(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

export function TemplatesWorkbench() {
  const [activeFamily, setActiveFamily] = useState<TemplateFamilyId>('marketing');
  const [activeSubPage, setActiveSubPage] = useState<Record<TemplateFamilyId, string>>({
    marketing: 'landing',
    dashboard: 'overview',
    commerce: 'listing',
  });
  const [identityId, setIdentityId] = useState<string>(TEMPLATE_IDENTITY_PRESETS[0].id);
  const [previewMode, setPreviewMode] = useState<'light' | 'dark'>('light');
  const [viewportMode, setViewportMode] = useState<'desktop' | 'mobile'>('desktop');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Marketing template state (preserved when switching identity!)
  const [annualBilling, setAnnualBilling] = useState(true);
  const [selectedPlan, setSelectedPlan] = useState<'starter' | 'team' | 'enterprise'>('team');
  const [authTab, setAuthTab] = useState<'login' | 'signup' | 'onboarding'>('login');
  const [authEmail, setAuthEmail] = useState('designer@kayan.demo');
  const [onboardingGoal, setOnboardingGoal] = useState('بناء متجر إلكتروني');
  const [marketingFeedback, setMarketingFeedback] = useState<string | null>(null);

  // Dashboard template state (preserved when switching identity!)
  const [dashPeriod, setDashPeriod] = useState<'7d' | '30d' | '90d'>('30d');
  const [dashSearch, setDashSearch] = useState('');
  const [dashStatus, setDashStatus] = useState<'all' | 'completed' | 'processing' | 'pending'>('all');
  const [dashSortAsc, setDashSortAsc] = useState(false);
  const [dashStatePreview, setDashStatePreview] = useState<'empty' | 'loading' | 'error'>('empty');

  // Commerce template state (preserved when switching identity!)
  const [commerceCategory, setCommerceCategory] = useState<string>('الكل');
  const [commerceQuery, setCommerceQuery] = useState('');
  const [selectedProductId, setSelectedProductId] = useState<string>(DEMO_COMMERCE_PRODUCTS[0].id);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [cart, setCart] = useState<Record<string, number>>({
    [DEMO_COMMERCE_PRODUCTS[0].id]: 1,
    [DEMO_COMMERCE_PRODUCTS[1].id]: 1,
  });
  const [promoCode, setPromoCode] = useState('');
  const [checkoutName, setCheckoutName] = useState('سارة المنصور');
  const [checkoutCity, setCheckoutCity] = useState('الرياض');
  const [checkoutDone, setCheckoutDone] = useState(false);
  const [trackingStep, setTrackingStep] = useState(2);

  // Storefront patterns interactive states (8 distinct behaviors)
  const [sfCollectionIdx, setSfCollectionIdx] = useState(0);
  const [sfSwatchIdx, setSfSwatchIdx] = useState(0);
  const [sfSize, setSfSize] = useState<'S' | 'M' | 'L' | 'XL'>('M');
  const [sfMiniCartQty, setSfMiniCartQty] = useState(2);
  const [sfBundleIds, setSfBundleIds] = useState<string[]>(['b1', 'b2']);
  const [sfFacetInStock, setSfFacetInStock] = useState(true);
  const [sfFacetMaxPrice, setSfFacetMaxPrice] = useState(300);
  const [sfShimmerPulse, setSfShimmerPulse] = useState(0);
  const [sfPatternStep, setSfPatternStep] = useState(2);

  const [activeRviosId, setActiveRviosId] = useState<string>(RVIOS_CANONICAL_RECORDS[0].id);

  const identityStyle = useMemo(
    () => resolveTemplateIdentityStyle(identityId, previewMode) as unknown as React.CSSProperties,
    [identityId, previewMode],
  );

  const activeIdentity =
    TEMPLATE_IDENTITY_PRESETS.find((item) => item.id === identityId) ??
    TEMPLATE_IDENTITY_PRESETS[0];

  const activeFamilyMeta =
    TEMPLATE_FAMILIES.find((item) => item.id === activeFamily) ?? TEMPLATE_FAMILIES[0];
  const currentSubPageId = activeSubPage[activeFamily];

  const handleCopySnippet = async (id: string, code: string) => {
    const ok = await copyTextSafe(code);
    if (ok) {
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((curr) => (curr === id ? null : curr));
      }, 1800);
    }
  };

  // Dashboard filtered rows
  const filteredDashRows = useMemo(() => {
    const q = dashSearch.trim().toLowerCase();
    const list = DEMO_DASHBOARD_ROWS.filter((row) => {
      if (dashStatus !== 'all' && row.status !== dashStatus) return false;
      if (!q) return true;
      return (
        row.id.toLowerCase().includes(q) ||
        row.customerAr.toLowerCase().includes(q) ||
        row.channelAr.toLowerCase().includes(q)
      );
    });
    return [...list].sort((a, b) =>
      dashSortAsc ? a.amountSar - b.amountSar : b.amountSar - a.amountSar,
    );
  }, [dashSearch, dashStatus, dashSortAsc]);

  // Commerce filtered products & cart totals
  const filteredProducts = useMemo(() => {
    const q = commerceQuery.trim().toLowerCase();
    return DEMO_COMMERCE_PRODUCTS.filter((p) => {
      if (commerceCategory !== 'الكل' && p.categoryAr !== commerceCategory) return false;
      if (!q) return true;
      return p.nameAr.toLowerCase().includes(q) || p.descriptionAr.toLowerCase().includes(q);
    });
  }, [commerceCategory, commerceQuery]);

  const activeProduct =
    DEMO_COMMERCE_PRODUCTS.find((p) => p.id === selectedProductId) ?? DEMO_COMMERCE_PRODUCTS[0];

  const cartEntries = useMemo(
    () =>
      Object.entries(cart)
        .filter(([, qty]) => qty > 0)
        .map(([id, qty]) => ({
          product: DEMO_COMMERCE_PRODUCTS.find((p) => p.id === id)!,
          qty,
        }))
        .filter((item) => Boolean(item.product)),
    [cart],
  );

  const cartCount = cartEntries.reduce((sum, item) => sum + item.qty, 0);
  const cartSubtotal = cartEntries.reduce((sum, item) => sum + item.product.priceSar * item.qty, 0);
  const promoApplied = promoCode.trim().toUpperCase() === 'KAYAN10';
  const cartDiscount = promoApplied ? Math.round(cartSubtotal * 0.1) : 0;
  const cartTotal = Math.max(0, cartSubtotal - cartDiscount);

  const updateCartQty = (productId: string, delta: number) => {
    setCheckoutDone(false);
    setCart((prev) => {
      const nextQty = Math.max(0, (prev[productId] ?? 0) + delta);
      if (nextQty === 0) {
        const next = { ...prev };
        delete next[productId];
        return next;
      }
      return { ...prev, [productId]: nextQty };
    });
  };

  const renderStorefrontPatternDemo = (pattern: StorefrontPatternRecord) => {
    switch (pattern.demoKind) {
      case 'editorial-hero': {
        const collections = [
          { name: 'جديد الموسم', headline: 'تصاميم مكتبية هادئة للعمل اليومي', count: '18 قطعة' },
          { name: 'الأكثر طلبًا', headline: 'أدوات تنظيم مختارة بعناية وجودة عالية', count: '12 قطعة' },
          { name: 'إصدار محدود', headline: 'خامات خزفية وجلدية بألوان طبيعية', count: '6 قطع' },
        ];
        const cur = collections[sfCollectionIdx];
        return (
          <div className="p7-sf-demo">
            <div className="p7-sf-tabs" role="tablist" aria-label="تبديل المجموعة">
              {collections.map((c, idx) => (
                <button
                  key={c.name}
                  type="button"
                  role="tab"
                  aria-selected={sfCollectionIdx === idx}
                  className={`p7-chip-btn${sfCollectionIdx === idx ? ' is-active' : ''}`}
                  onClick={() => setSfCollectionIdx(idx)}
                >
                  {c.name}
                </button>
              ))}
            </div>
            <div className="p7-sf-banner">
              <span className="p7-meta-inline">{cur.count}</span>
              <strong>{cur.headline}</strong>
              <KayanButton size="sm" onClick={() => setSfCollectionIdx((i) => (i + 1) % 3)}>
                استكشاف المجموعة التالية
              </KayanButton>
            </div>
          </div>
        );
      }
      case 'swatch-grid': {
        const swatches = [
          { name: 'فحمي عميق', hex: '#0F172A', stock: 'متوفر — يشحن اليوم' },
          { name: 'زمردي هادئ', hex: '#0F766E', stock: 'متوفر — 4 قطع متبقية' },
          { name: 'كهرماني دافئ', hex: '#B45309', stock: 'إصدار خاص — يشحن غدًا' },
        ];
        const cur = swatches[sfSwatchIdx];
        return (
          <div className="p7-sf-demo">
            <div className="p7-swatch-stage" style={{ background: cur.hex }}>
              <span>{cur.name}</span>
            </div>
            <div className="p7-swatch-row">
              {swatches.map((sw, idx) => (
                <button
                  key={sw.name}
                  type="button"
                  aria-label={`اختيار لون ${sw.name}`}
                  aria-pressed={sfSwatchIdx === idx}
                  className={`p7-swatch-btn${sfSwatchIdx === idx ? ' is-active' : ''}`}
                  style={{ background: sw.hex }}
                  onClick={() => setSfSwatchIdx(idx)}
                />
              ))}
              <small className="p7-meta-inline">{cur.stock}</small>
            </div>
          </div>
        );
      }
      case 'sticky-pdp': {
        const sizes: Array<{ id: 'S' | 'M' | 'L' | 'XL'; price: number; available: boolean }> = [
          { id: 'S', price: 240, available: true },
          { id: 'M', price: 260, available: true },
          { id: 'L', price: 280, available: true },
          { id: 'XL', price: 295, available: false },
        ];
        const cur = sizes.find((s) => s.id === sfSize) ?? sizes[1];
        return (
          <div className="p7-sf-demo">
            <div className="p7-sf-tabs">
              {sizes.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  disabled={!s.available}
                  className={`p7-chip-btn${sfSize === s.id ? ' is-active' : ''}`}
                  onClick={() => setSfSize(s.id)}
                >
                  {s.id} {!s.available ? '(نافد)' : ''}
                </button>
              ))}
            </div>
            <div className="p7-sf-inline-summary">
              <strong className="emb-tabular">{cur.price} ر.س</strong>
              <span>التوصيل المتوقع: غدًا خلال 24 ساعة</span>
            </div>
          </div>
        );
      }
      case 'cart-progress': {
        const unitPrice = 120;
        const threshold = 300;
        const sub = sfMiniCartQty * unitPrice;
        const pct = Math.min(100, Math.round((sub / threshold) * 100));
        const remaining = Math.max(0, threshold - sub);
        return (
          <div className="p7-sf-demo">
            <div className="p7-sf-inline-summary">
              <span>
                {remaining === 0
                  ? 'تهانينا — تأهّلت للشحن المجاني'
                  : `متبقي ${remaining} ر.س للشحن المجاني`}
              </span>
              <strong className="emb-tabular">{sub} ر.س</strong>
            </div>
            <div className="p7-progress-track" aria-hidden="true">
              <span style={{ width: `${pct}%` }} />
            </div>
            <div className="p7-qty-row">
              <KayanButton
                size="sm"
                variant="outline"
                onClick={() => setSfMiniCartQty((q) => Math.max(1, q - 1))}
              >
                −
              </KayanButton>
              <span className="emb-tabular">{sfMiniCartQty} قطعة</span>
              <KayanButton
                size="sm"
                variant="outline"
                onClick={() => setSfMiniCartQty((q) => Math.min(6, q + 1))}
              >
                +
              </KayanButton>
            </div>
          </div>
        );
      }
      case 'bundle-tier': {
        const items = [
          { id: 'b1', name: 'حصيرة مكتب', price: 165 },
          { id: 'b2', name: 'كوب حراري', price: 120 },
          { id: 'b3', name: 'حافظة جلدية', price: 285 },
        ];
        const selected = items.filter((i) => sfBundleIds.includes(i.id));
        const rawTotal = selected.reduce((sum, i) => sum + i.price, 0);
        const pct = selected.length >= 3 ? 15 : selected.length === 2 ? 10 : 0;
        const net = Math.round(rawTotal * (1 - pct / 100));
        return (
          <div className="p7-sf-demo">
            <div className="p7-sf-tabs">
              {items.map((item) => {
                const on = sfBundleIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={on}
                    className={`p7-chip-btn${on ? ' is-active' : ''}`}
                    onClick={() =>
                      setSfBundleIds((prev) =>
                        prev.includes(item.id)
                          ? prev.filter((x) => x !== item.id)
                          : [...prev, item.id],
                      )
                    }
                  >
                    {item.name} ({item.price})
                  </button>
                );
              })}
            </div>
            <div className="p7-sf-inline-summary">
              <span>الخصم المتدرج: {pct}%</span>
              <strong className="emb-tabular">الصافي: {net} ر.س</strong>
            </div>
          </div>
        );
      }
      case 'facet-bar': {
        const matches = DEMO_COMMERCE_PRODUCTS.filter(
          (p) => (!sfFacetInStock || p.inStock) && p.priceSar <= sfFacetMaxPrice,
        );
        return (
          <div className="p7-sf-demo">
            <div className="p7-sf-facet-controls">
              <label className="p7-check-inline">
                <input
                  type="checkbox"
                  checked={sfFacetInStock}
                  onChange={(e) => setSfFacetInStock(e.target.checked)}
                />
                <span>المتوفر فقط</span>
              </label>
              <label className="p7-range-inline">
                <span>السعر حتى {sfFacetMaxPrice} ر.س</span>
                <input
                  type="range"
                  min={150}
                  max={450}
                  step={50}
                  value={sfFacetMaxPrice}
                  onChange={(e) => setSfFacetMaxPrice(Number(e.target.value))}
                />
              </label>
            </div>
            <div className="p7-sf-inline-summary">
              <span>المنتجات المطابقة</span>
              <strong className="emb-tabular">
                {matches.length} من {DEMO_COMMERCE_PRODUCTS.length}
              </strong>
            </div>
          </div>
        );
      }
      case 'shimmer-trust':
        return (
          <div className="p7-sf-demo">
            <div className="p7-trust-line">
              <span>استبدال خلال 14 يومًا</span>
              <span aria-hidden="true">·</span>
              <span>تغليف آمن</span>
              <span aria-hidden="true">·</span>
              <span>عرض تجريبي بلا دفع</span>
            </div>
            <button
              type="button"
              className="p7-shimmer-cta"
              data-pulse={sfShimmerPulse}
              onClick={() => setSfShimmerPulse((n) => n + 1)}
            >
              تأكيد الطلب السريع (V08 · نقرات: {sfShimmerPulse})
            </button>
          </div>
        );
      case 'milestone-tracker': {
        const steps = ['تم التأكيد', 'قيد التجهيز', 'في الطريق', 'تم التسليم'];
        return (
          <div className="p7-sf-demo">
            <ol className="p7-milestone-list">
              {steps.map((label, idx) => (
                <li key={label} className={idx <= sfPatternStep ? 'is-done' : ''}>
                  <button
                    type="button"
                    onClick={() => setSfPatternStep(idx)}
                    aria-current={idx === sfPatternStep ? 'step' : undefined}
                  >
                    <span className="emb-tabular">{idx + 1}</span>
                    <small>{label}</small>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        );
      }
    }
  };

  return (
    <section
      className="p7-workbench"
      data-testid="phase7-templates-lab"
      aria-labelledby="p7-workbench-title"
    >
      {/* Header & Taxonomy Distinction */}
      <header className="p7-header">
        <div>
          <p className="p7-kicker">المرحلة 07 · الأقسام والقوالب والصفحات والشاشات</p>
          <h2 id="p7-workbench-title">
            أمثلة تفاعلية مبنية من مكوّنات كيان المحلية دون تكرار
          </h2>
          <p className="p7-lead">
            كل مثال هنا يجمع مكوّنات <code>@kayan-ui/web</code> الفعلية. تبديل نظام التصميم يغيّر
            المظهر وحده مع الحفاظ على المحتوى وحالة السلة والحقول، ويمكن نسخ أي قسم منفردًا دون
            نسخ الصفحة كاملة.
          </p>
        </div>
        <div className="p7-header__actions">
          <a href={buildStudioHash()} className="p3-launch-btn">
            فتح مؤلّف الصفحات في الاستوديو ↗
          </a>
        </div>
      </header>

      {/* Taxonomy Strip: Section vs Screen vs Page vs Template */}
      <div className="p7-taxonomy-grid" role="list" aria-label="التمييز بين القسم والشاشة والصفحة والقالب">
        {ARTIFACT_TAXONOMY.map((item) => (
          <article key={item.id} className="p7-taxonomy-card" role="listitem">
            <div className="p7-taxonomy-card__head">
              <strong>{item.titleAr}</strong>
              <code dir="ltr">{item.enName}</code>
            </div>
            <p>{item.definitionAr}</p>
            <span className="p7-taxonomy-card__note">{item.copyScopeAr}</span>
          </article>
        ))}
      </div>

      {/* Interactive Template Families Stage */}
      <section className="p7-stage-shell" aria-labelledby="p7-templates-heading">
        <div className="p7-stage-toolbar">
          <div className="p7-toolbar-group">
            <h3 id="p7-templates-heading">١. القوالب التفاعلية الثلاثة</h3>
            <div className="p7-segmented" role="tablist" aria-label="عائلات القوالب">
              {TEMPLATE_FAMILIES.map((fam) => (
                <button
                  key={fam.id}
                  type="button"
                  role="tab"
                  aria-selected={activeFamily === fam.id}
                  data-testid={`p7-family-${fam.id}`}
                  className={`p7-seg-btn${activeFamily === fam.id ? ' is-active' : ''}`}
                  onClick={() => setActiveFamily(fam.id)}
                >
                  {fam.titleAr}
                </button>
              ))}
            </div>
          </div>

          <div className="p7-toolbar-controls">
            <label className="p7-inline-select">
              <span>نظام التصميم</span>
              <select
                aria-label="تبديل نظام التصميم للقالب"
                data-testid="p7-identity-select"
                value={identityId}
                onChange={(e) => setIdentityId(e.target.value)}
              >
                {TEMPLATE_IDENTITY_PRESETS.map((preset) => (
                  <option key={preset.id} value={preset.id}>
                    {preset.nameAr}
                  </option>
                ))}
              </select>
            </label>

            <div className="p7-mini-toggle" role="group" aria-label="وضع الإضاءة">
              <button
                type="button"
                aria-pressed={previewMode === 'light'}
                className={previewMode === 'light' ? 'is-active' : ''}
                onClick={() => setPreviewMode('light')}
              >
                فاتح
              </button>
              <button
                type="button"
                aria-pressed={previewMode === 'dark'}
                className={previewMode === 'dark' ? 'is-active' : ''}
                onClick={() => setPreviewMode('dark')}
              >
                داكن
              </button>
            </div>

            <div className="p7-mini-toggle" role="group" aria-label="عرض الشاشة">
              <button
                type="button"
                aria-pressed={viewportMode === 'desktop'}
                className={viewportMode === 'desktop' ? 'is-active' : ''}
                data-testid="p7-viewport-desktop"
                onClick={() => setViewportMode('desktop')}
              >
                سطح مكتب 1280
              </button>
              <button
                type="button"
                aria-pressed={viewportMode === 'mobile'}
                className={viewportMode === 'mobile' ? 'is-active' : ''}
                data-testid="p7-viewport-mobile"
                onClick={() => setViewportMode('mobile')}
              >
                جوال 390
              </button>
            </div>
          </div>
        </div>

        {/* Sub-page navigation inside the selected template */}
        <div className="p7-subnav">
          <div className="p7-subnav__pages" role="tablist" aria-label="صفحات وشاشات القالب">
            {activeFamilyMeta.pages.map((pg) => (
              <button
                key={pg.id}
                type="button"
                role="tab"
                aria-selected={currentSubPageId === pg.id}
                className={`p7-subnav-btn${currentSubPageId === pg.id ? ' is-active' : ''}`}
                onClick={() =>
                  setActiveSubPage((prev) => ({ ...prev, [activeFamily]: pg.id }))
                }
              >
                <span>{pg.labelAr}</span>
                <small>{pg.level === 'screen' ? 'شاشة' : 'صفحة'}</small>
              </button>
            ))}
          </div>
          <span className="p7-identity-note" data-testid="p7-active-identity-label">
            الهوية المطبّقة: <strong>{activeIdentity.nameAr}</strong> · بيانات تجريبية محلية فقط
          </span>
        </div>

        {/* Scoped Template Canvas (changing identity updates appearance ONLY, preserving state/content) */}
        <div className={`p7-viewport-frame${viewportMode === 'mobile' ? ' is-mobile' : ''}`}>
          <div
            className="p7-template-canvas"
            data-testid="p7-template-canvas"
            data-template-identity={activeIdentity.id}
            data-template-mode={previewMode}
            data-kayan-mode={previewMode}
            style={identityStyle}
          >
            {/* === FAMILY 1: MARKETING === */}
            {activeFamily === 'marketing' && (
              <div className="p7-tpl-marketing">
                <header className="p7-demo-header">
                  <strong>منصة كيان للأعمال</strong>
                  <nav aria-label="تنقل القالب التسويقي">
                    <button
                      type="button"
                      className={currentSubPageId === 'landing' ? 'is-active' : ''}
                      onClick={() =>
                        setActiveSubPage((p) => ({ ...p, marketing: 'landing' }))
                      }
                    >
                      الرئيسية
                    </button>
                    <button
                      type="button"
                      className={currentSubPageId === 'pricing' ? 'is-active' : ''}
                      onClick={() =>
                        setActiveSubPage((p) => ({ ...p, marketing: 'pricing' }))
                      }
                    >
                      التسعير
                    </button>
                    <button
                      type="button"
                      className={currentSubPageId === 'auth' ? 'is-active' : ''}
                      onClick={() => setActiveSubPage((p) => ({ ...p, marketing: 'auth' }))}
                    >
                      الدخول والترحيب
                    </button>
                  </nav>
                  <KayanButton
                    size="sm"
                    onClick={() => setActiveSubPage((p) => ({ ...p, marketing: 'auth' }))}
                  >
                    تجربة مجانية
                  </KayanButton>
                </header>

                {currentSubPageId === 'landing' && (
                  <div className="p7-demo-body">
                    <div className="p7-demo-hero">
                      <span className="p7-demo-eyebrow">قالب تسويقي تفاعلي · RTL أصيل</span>
                      <h4>أطلق منتجك الرقمي بهوية عربية واضحة ومكوّنات متّسقة</h4>
                      <p>
                        واجهة افتتاح ومزايا مبنية مباشرة على مكوّنات كيان؛ جرّب تبديل نظام التصميم
                        من الأعلى لتلاحظ تغيّر الهوية دون فقدان المحتوى.
                      </p>
                      <div className="p7-demo-actions">
                        <KayanButton
                          onClick={() =>
                            setActiveSubPage((p) => ({ ...p, marketing: 'pricing' }))
                          }
                        >
                          استعراض الباقات
                        </KayanButton>
                        <KayanButton
                          variant="outline"
                          onClick={() =>
                            setMarketingFeedback('تم فتح معاينة سريعة — رابط تجريبي محلي.')
                          }
                        >
                          مشاهدة مثال عملي
                        </KayanButton>
                      </div>
                      {marketingFeedback && (
                        <p className="p7-inline-feedback" role="status">
                          {marketingFeedback}
                        </p>
                      )}
                    </div>

                    <div className="p7-feature-grid">
                      <KayanCard padding="md">
                        <strong>اتساق الهوية</strong>
                        <p>رموز دلالية معزولة تتيح تعدد العلامات على نفس المكوّنات.</p>
                      </KayanCard>
                      <KayanCard padding="md">
                        <strong>وصولية كاملة</strong>
                        <p>تنقل لوحة المفاتيح وتباين واضح ودعم تقليل الحركة.</p>
                      </KayanCard>
                      <KayanCard padding="md">
                        <strong>سرعة الإطلاق</strong>
                        <p>نسخ قسم واحد أو تركيب صفحة كاملة دون إعادة بناء.</p>
                      </KayanCard>
                    </div>
                  </div>
                )}

                {currentSubPageId === 'pricing' && (
                  <div className="p7-demo-body">
                    <div className="p7-pricing-head">
                      <h4>باقات مرنة للفرق والمنتجات</h4>
                      <label className="p7-check-inline">
                        <input
                          type="checkbox"
                          checked={annualBilling}
                          onChange={(e) => setAnnualBilling(e.target.checked)}
                        />
                        <span>فوترة سنوية (وفّر 20%)</span>
                      </label>
                    </div>
                    <div className="p7-pricing-grid">
                      {(
                        [
                          { id: 'starter', title: 'البداية', mo: 95, yr: 75, note: 'لمشروع واحد' },
                          { id: 'team', title: 'الفرق', mo: 240, yr: 190, note: 'حتى 10 أعضاء' },
                          { id: 'enterprise', title: 'المؤسسات', mo: 580, yr: 460, note: 'هويات متعددة' },
                        ] as const
                      ).map((plan) => (
                        <KayanCard
                          key={plan.id}
                          padding="md"
                          className={`p7-plan-card${selectedPlan === plan.id ? ' is-selected' : ''}`}
                        >
                          <strong>{plan.title}</strong>
                          <p className="p7-plan-price emb-tabular">
                            {annualBilling ? plan.yr : plan.mo} ر.س / شهر
                          </p>
                          <small>{plan.note}</small>
                          <KayanButton
                            size="sm"
                            variant={selectedPlan === plan.id ? 'primary' : 'outline'}
                            onClick={() => setSelectedPlan(plan.id)}
                          >
                            {selectedPlan === plan.id ? 'الباقة المختارة ✓' : 'اختيار الباقة'}
                          </KayanButton>
                        </KayanCard>
                      ))}
                    </div>
                  </div>
                )}

                {currentSubPageId === 'auth' && (
                  <div className="p7-demo-body p7-auth-wrap">
                    <div className="p7-sf-tabs" role="tablist" aria-label="شاشة الدخول والترحيب">
                      <button
                        type="button"
                        role="tab"
                        aria-selected={authTab === 'login'}
                        className={`p7-chip-btn${authTab === 'login' ? ' is-active' : ''}`}
                        onClick={() => setAuthTab('login')}
                      >
                        تسجيل الدخول
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={authTab === 'signup'}
                        className={`p7-chip-btn${authTab === 'signup' ? ' is-active' : ''}`}
                        onClick={() => setAuthTab('signup')}
                      >
                        إنشاء حساب
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={authTab === 'onboarding'}
                        className={`p7-chip-btn${authTab === 'onboarding' ? ' is-active' : ''}`}
                        onClick={() => setAuthTab('onboarding')}
                      >
                        خطوة الترحيب
                      </button>
                    </div>

                    <KayanCard padding="md" className="p7-auth-card">
                      {authTab === 'onboarding' ? (
                        <div className="p7-stack-sm">
                          <strong>ما هدفك الأساسي من مساحة العمل؟</strong>
                          <div className="p7-sf-tabs">
                            {['بناء متجر إلكتروني', 'لوحة متابعة عمليات', 'توحيد هوية فريق'].map(
                              (goal) => (
                                <button
                                  key={goal}
                                  type="button"
                                  className={`p7-chip-btn${onboardingGoal === goal ? ' is-active' : ''}`}
                                  onClick={() => setOnboardingGoal(goal)}
                                >
                                  {goal}
                                </button>
                              ),
                            )}
                          </div>
                          <p className="p7-inline-feedback">
                            الاختيار المحفوظ محليًا: <strong>{onboardingGoal}</strong>
                          </p>
                        </div>
                      ) : (
                        <form
                          className="p7-stack-sm"
                          onSubmit={(e) => {
                            e.preventDefault();
                            setMarketingFeedback(
                              `تمت محاكاة ${authTab === 'login' ? 'الدخول' : 'التسجيل'} محليًا للبريد ${authEmail} (بلا مصادقة خلفية).`,
                            );
                          }}
                        >
                          <strong>
                            {authTab === 'login'
                              ? 'تسجيل الدخول (عرض تجريبي)'
                              : 'إنشاء حساب جديد (عرض تجريبي)'}
                          </strong>
                          <KayanField
                            label="البريد الإلكتروني"
                            type="email"
                            value={authEmail}
                            onChange={(e) => setAuthEmail(e.target.value)}
                          />
                          <KayanField
                            label="كلمة المرور التجريبية"
                            type="password"
                            defaultValue="demo-password"
                          />
                          <KayanButton type="submit" size="sm">
                            {authTab === 'login' ? 'دخول تجريبي' : 'إنشاء حساب تجريبي'}
                          </KayanButton>
                          {marketingFeedback && (
                            <p className="p7-inline-feedback" role="status">
                              {marketingFeedback}
                            </p>
                          )}
                        </form>
                      )}
                    </KayanCard>
                  </div>
                )}

                <footer className="p7-demo-footer">
                  <span>© 2026 قالب كيان التسويقي — عرض تجريبي محلي</span>
                  <span>الباقة المحددة: {selectedPlan}</span>
                </footer>
              </div>
            )}

            {/* === FAMILY 2: DASHBOARD === */}
            {activeFamily === 'dashboard' && (
              <div className="p7-tpl-dashboard">
                <header className="p7-demo-header">
                  <strong>لوحة العمليات اليومية</strong>
                  <div className="p7-sf-tabs" role="group" aria-label="الفترة الزمنية">
                    {(
                      [
                        { id: '7d', label: '7 أيام' },
                        { id: '30d', label: '30 يومًا' },
                        { id: '90d', label: '90 يومًا' },
                      ] as const
                    ).map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        className={`p7-chip-btn${dashPeriod === p.id ? ' is-active' : ''}`}
                        onClick={() => setDashPeriod(p.id)}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </header>

                {currentSubPageId === 'overview' && (
                  <div className="p7-demo-body">
                    <div className="p7-metrics-grid">
                      <KayanMetricCard
                        label="إجمالي الإيرادات"
                        value={
                          dashPeriod === '7d'
                            ? '48,200 ر.س'
                            : dashPeriod === '30d'
                              ? '186,400 ر.س'
                              : '542,900 ر.س'
                        }
                        change="+14.2%"
                        trend="positive"
                      />
                      <KayanMetricCard
                        label="الطلبات المنجزة"
                        value={dashPeriod === '7d' ? '312' : dashPeriod === '30d' ? '1,284' : '3,890'}
                        change="+8.6%"
                        trend="positive"
                      />
                      <KayanMetricCard
                        label="متوسط زمن التجهيز"
                        value={dashPeriod === '7d' ? '16 دقيقة' : '18 دقيقة'}
                        change="-5.1%"
                        trend="negative"
                      />
                    </div>
                    <KayanCard padding="md">
                      <div className="p7-sf-inline-summary">
                        <strong>أحدث النشاط التشغيلي</strong>
                        <KayanButton
                          size="sm"
                          variant="outline"
                          onClick={() =>
                            setActiveSubPage((p) => ({ ...p, dashboard: 'table' }))
                          }
                        >
                          فتح جدول الطلبات الكامل
                        </KayanButton>
                      </div>
                      <ul className="p7-activity-list">
                        {DEMO_DASHBOARD_ROWS.slice(0, 3).map((row) => (
                          <li key={row.id}>
                            <span>
                              <strong>{row.customerAr}</strong> · {row.channelAr}
                            </span>
                            <span className="emb-tabular">{row.amountSar} ر.س</span>
                          </li>
                        ))}
                      </ul>
                    </KayanCard>
                  </div>
                )}

                {currentSubPageId === 'table' && (
                  <div className="p7-demo-body">
                    <div className="p7-table-toolbar">
                      <KayanField
                        label="بحث في الطلبات"
                        placeholder="ابحث بالعميل أو رقم الطلب…"
                        value={dashSearch}
                        onChange={(e) => setDashSearch(e.target.value)}
                      />
                      <label className="p7-inline-select">
                        <span>الحالة</span>
                        <select
                          value={dashStatus}
                          onChange={(e) =>
                            setDashStatus(
                              e.target.value as 'all' | 'completed' | 'processing' | 'pending',
                            )
                          }
                        >
                          <option value="all">الكل</option>
                          <option value="completed">مكتمل</option>
                          <option value="processing">قيد التنفيذ</option>
                          <option value="pending">معلّق</option>
                        </select>
                      </label>
                      <KayanButton
                        size="sm"
                        variant="outline"
                        onClick={() => setDashSortAsc((v) => !v)}
                      >
                        فرز القيمة: {dashSortAsc ? 'تصاعدي ↑' : 'تنازلي ↓'}
                      </KayanButton>
                    </div>

                    <div className="p7-table-wrap">
                      <table className="p7-data-table">
                        <thead>
                          <tr>
                            <th>الطلب</th>
                            <th>العميل</th>
                            <th>القناة</th>
                            <th>الحالة</th>
                            <th>القيمة</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredDashRows.map((row) => (
                            <tr key={row.id}>
                              <td>
                                <code dir="ltr">{row.id}</code>
                              </td>
                              <td>{row.customerAr}</td>
                              <td>{row.channelAr}</td>
                              <td>
                                {row.status === 'completed'
                                  ? 'مكتمل'
                                  : row.status === 'processing'
                                    ? 'قيد التنفيذ'
                                    : 'معلّق'}
                              </td>
                              <td className="emb-tabular">{row.amountSar} ر.س</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {currentSubPageId === 'states' && (
                  <div className="p7-demo-body">
                    <div className="p7-sf-tabs">
                      {(['empty', 'loading', 'error'] as const).map((st) => (
                        <button
                          key={st}
                          type="button"
                          className={`p7-chip-btn${dashStatePreview === st ? ' is-active' : ''}`}
                          onClick={() => setDashStatePreview(st)}
                        >
                          {st === 'empty'
                            ? 'حالة فراغ'
                            : st === 'loading'
                              ? 'حالة تحميل'
                              : 'حالة خطأ'}
                        </button>
                      ))}
                    </div>
                    <KayanStatePanel
                      state={dashStatePreview}
                      title={
                        dashStatePreview === 'empty'
                          ? 'لا توجد سجلات في هذه الفترة'
                          : dashStatePreview === 'loading'
                            ? 'جارٍ تحديث بيانات اللوحة…'
                            : 'تعذّر تحميل التقرير التجريبي'
                      }
                      description="معاينة شاشة حالة مبنية مباشرة على KayanStatePanel."
                      action={
                        <KayanButton
                          size="sm"
                          variant="outline"
                          onClick={() => setDashStatePreview('empty')}
                        >
                          إعادة الضبط
                        </KayanButton>
                      }
                    />
                  </div>
                )}
              </div>
            )}

            {/* === FAMILY 3: COMMERCE === */}
            {activeFamily === 'commerce' && (
              <div className="p7-tpl-commerce">
                <header className="p7-demo-header">
                  <strong>متجر كيان التجريبي</strong>
                  <nav aria-label="تنقل قالب المتجر">
                    <button
                      type="button"
                      className={currentSubPageId === 'listing' ? 'is-active' : ''}
                      onClick={() =>
                        setActiveSubPage((p) => ({ ...p, commerce: 'listing' }))
                      }
                    >
                      المنتجات
                    </button>
                    <button
                      type="button"
                      className={currentSubPageId === 'detail' ? 'is-active' : ''}
                      onClick={() =>
                        setActiveSubPage((p) => ({ ...p, commerce: 'detail' }))
                      }
                    >
                      التفاصيل
                    </button>
                    <button
                      type="button"
                      className={currentSubPageId === 'tracking' ? 'is-active' : ''}
                      onClick={() =>
                        setActiveSubPage((p) => ({ ...p, commerce: 'tracking' }))
                      }
                    >
                      تتبع الطلب
                    </button>
                  </nav>
                  <KayanButton
                    size="sm"
                    data-testid="p7-commerce-cart-btn"
                    onClick={() =>
                      setActiveSubPage((p) => ({ ...p, commerce: 'checkout' }))
                    }
                  >
                    السلة ({cartCount})
                  </KayanButton>
                </header>

                {currentSubPageId === 'listing' && (
                  <div className="p7-demo-body">
                    <div className="p7-table-toolbar">
                      <KayanField
                        label="بحث المنتجات"
                        placeholder="ابحث عن منتج…"
                        value={commerceQuery}
                        onChange={(e) => setCommerceQuery(e.target.value)}
                      />
                      <div className="p7-sf-tabs">
                        {['الكل', 'مكتبيات', 'الضيافة', 'الحقائب'].map((cat) => (
                          <button
                            key={cat}
                            type="button"
                            className={`p7-chip-btn${commerceCategory === cat ? ' is-active' : ''}`}
                            onClick={() => setCommerceCategory(cat)}
                          >
                            {cat}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="p7-product-grid">
                      {filteredProducts.map((prod) => (
                        <KayanCard key={prod.id} padding="md" className="p7-product-card">
                          <div
                            className="p7-product-thumb"
                            style={{ background: prod.swatchHex }}
                            aria-hidden="true"
                          >
                            <span>{prod.categoryAr}</span>
                          </div>
                          <strong>{prod.nameAr}</strong>
                          <p>{prod.descriptionAr}</p>
                          <div className="p7-sf-inline-summary">
                            <strong className="emb-tabular">{prod.priceSar} ر.س</strong>
                            <small className="emb-tabular">★ {prod.rating}</small>
                          </div>
                          <div className="p7-demo-actions">
                            <KayanButton
                              size="sm"
                              disabled={!prod.inStock}
                              onClick={() => updateCartQty(prod.id, 1)}
                            >
                              {prod.inStock ? 'أضف للسلة' : 'غير متوفر'}
                            </KayanButton>
                            <KayanButton
                              size="sm"
                              variant="outline"
                              onClick={() => {
                                setSelectedProductId(prod.id);
                                setSelectedVariantIdx(0);
                                setActiveSubPage((p) => ({ ...p, commerce: 'detail' }));
                              }}
                            >
                              التفاصيل
                            </KayanButton>
                          </div>
                        </KayanCard>
                      ))}
                    </div>
                  </div>
                )}

                {currentSubPageId === 'detail' && (
                  <div className="p7-demo-body p7-pdp-layout">
                    <div
                      className="p7-pdp-visual"
                      style={{ background: activeProduct.swatchHex }}
                      aria-hidden="true"
                    >
                      <span>{activeProduct.categoryAr}</span>
                      <strong>{activeProduct.nameAr}</strong>
                    </div>
                    <div className="p7-stack-sm">
                      <h4>{activeProduct.nameAr}</h4>
                      <p>{activeProduct.descriptionAr}</p>
                      <strong className="p7-plan-price emb-tabular">
                        {activeProduct.priceSar} ر.س
                      </strong>
                      <div className="p7-sf-tabs" role="radiogroup" aria-label="اختر النسخة">
                        {activeProduct.variants.map((v, idx) => (
                          <button
                            key={v}
                            type="button"
                            role="radio"
                            aria-checked={selectedVariantIdx === idx}
                            className={`p7-chip-btn${selectedVariantIdx === idx ? ' is-active' : ''}`}
                            onClick={() => setSelectedVariantIdx(idx)}
                          >
                            {v}
                          </button>
                        ))}
                      </div>
                      <div className="p7-demo-actions">
                        <KayanButton
                          disabled={!activeProduct.inStock}
                          onClick={() => updateCartQty(activeProduct.id, 1)}
                        >
                          إضافة إلى السلة ({cart[activeProduct.id] ?? 0})
                        </KayanButton>
                        <KayanButton
                          variant="outline"
                          onClick={() =>
                            setActiveSubPage((p) => ({ ...p, commerce: 'checkout' }))
                          }
                        >
                          الانتقال للسلة
                        </KayanButton>
                      </div>
                    </div>
                  </div>
                )}

                {currentSubPageId === 'checkout' && (
                  <div className="p7-demo-body p7-checkout-grid">
                    <KayanCard padding="md" className="p7-stack-sm">
                      <h4>عناصر السلة ({cartCount})</h4>
                      {cartEntries.length === 0 ? (
                        <p>السلة فارغة حاليًا — أضف منتجات من القائمة.</p>
                      ) : (
                        <ul className="p7-cart-list">
                          {cartEntries.map(({ product, qty }) => (
                            <li key={product.id}>
                              <div>
                                <strong>{product.nameAr}</strong>
                                <small className="emb-tabular">
                                  {product.priceSar} ر.س × {qty}
                                </small>
                              </div>
                              <div className="p7-qty-row">
                                <KayanButton
                                  size="sm"
                                  variant="outline"
                                  onClick={() => updateCartQty(product.id, -1)}
                                >
                                  −
                                </KayanButton>
                                <span className="emb-tabular">{qty}</span>
                                <KayanButton
                                  size="sm"
                                  variant="outline"
                                  onClick={() => updateCartQty(product.id, 1)}
                                >
                                  +
                                </KayanButton>
                              </div>
                            </li>
                          ))}
                        </ul>
                      )}
                      <KayanField
                        label="رمز خصم تجريبي (جرّب KAYAN10)"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                      />
                      <div className="p7-sf-inline-summary">
                        <span>الإجمالي الصافي {promoApplied ? '(خصم 10% مطبّق)' : ''}</span>
                        <strong className="emb-tabular">{cartTotal} ر.س</strong>
                      </div>
                    </KayanCard>

                    <KayanCard padding="md">
                      <form
                        className="p7-stack-sm"
                        onSubmit={(e) => {
                          e.preventDefault();
                          setCheckoutDone(true);
                        }}
                      >
                        <h4>بيانات التوصيل (تجريبي — بلا دفع فعلي)</h4>
                        <KayanField
                          label="اسم المستلم"
                          value={checkoutName}
                          onChange={(e) => setCheckoutName(e.target.value)}
                        />
                        <KayanField
                          label="المدينة"
                          value={checkoutCity}
                          onChange={(e) => setCheckoutCity(e.target.value)}
                        />
                        <KayanButton type="submit" disabled={cartEntries.length === 0}>
                          إتمام الطلب التجريبي
                        </KayanButton>
                        {checkoutDone && (
                          <div className="p7-inline-feedback" role="status">
                            تم تسجيل طلب تجريبي محلي باسم {checkoutName} ({checkoutCity}).{' '}
                            <button
                              type="button"
                              className="p7-link-inline"
                              onClick={() =>
                                setActiveSubPage((p) => ({ ...p, commerce: 'tracking' }))
                              }
                            >
                              الانتقال لشاشة التتبع ↗
                            </button>
                          </div>
                        )}
                      </form>
                    </KayanCard>
                  </div>
                )}

                {currentSubPageId === 'tracking' && (
                  <div className="p7-demo-body">
                    <KayanCard padding="md" className="p7-stack-sm">
                      <div className="p7-sf-inline-summary">
                        <h4>تتبع الطلب التجريبي #KY-7402</h4>
                        <span className="emb-tabular">المستلم: {checkoutName}</span>
                      </div>
                      <ol className="p7-milestone-list">
                        {['تأكيد الطلب', 'تجهيز الشحنة', 'خارج للتوصيل', 'تم التسليم'].map(
                          (st, idx) => (
                            <li key={st} className={idx <= trackingStep ? 'is-done' : ''}>
                              <button
                                type="button"
                                onClick={() => setTrackingStep(idx)}
                                aria-current={idx === trackingStep ? 'step' : undefined}
                              >
                                <span className="emb-tabular">{idx + 1}</span>
                                <small>{st}</small>
                              </button>
                            </li>
                          ),
                        )}
                      </ol>
                    </KayanCard>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 2. Standalone Copyable Reusable Sections */}
      <section className="p7-block" aria-labelledby="p7-reusable-sections-heading">
        <div className="p7-block__head">
          <div>
            <h3 id="p7-reusable-sections-heading">
              ٢. الأقسام القابلة لإعادة الاستخدام (نسخ القسم وحده)
            </h3>
            <p>
              كل زر نسخ هنا يوفّر شيفرة القسم المحدد وحده دون فرض نسخ الصفحة الكاملة أو القالب.
            </p>
          </div>
        </div>

        <div className="p7-reusable-grid">
          {REUSABLE_SECTIONS.map((sec) => (
            <article key={sec.id} className="p7-reusable-card" data-testid={`p7-section-${sec.id}`}>
              <div className="p7-reusable-card__top">
                <span className="p7-meta-inline">
                  {sec.level === 'screen' ? 'شاشة' : 'قسم'} · {sec.componentsUsed.join(' + ')}
                </span>
                <KayanButton
                  size="sm"
                  variant="outline"
                  data-testid={`p7-copy-${sec.id}`}
                  onClick={() => handleCopySnippet(sec.id, sec.sectionCodeTsx)}
                >
                  {copiedId === sec.id ? (
                    <>
                      <KayanIcon name="check" size={14} />
                      <span>تم نسخ القسم</span>
                    </>
                  ) : (
                    <span>نسخ القسم وحده</span>
                  )}
                </KayanButton>
              </div>
              <h4>{sec.titleAr}</h4>
              <p>{sec.summaryAr}</p>
              <pre className="p7-code-snippet" dir="ltr">
                <code>{sec.sectionCodeTsx}</code>
              </pre>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Eight Existing RVIOS Records Under Their Canonical IDs */}
      <section className="p7-block" aria-labelledby="p7-rvios-heading">
        <div className="p7-block__head">
          <div>
            <h3 id="p7-rvios-heading">
              ٣. سجلات RVIOS الثمانية بمعرّفاتها الأصلية المعتمدة
            </h3>
            <p>
              تفعيل مباشر لسجلات RVIOS الثمانية الموجودة مسبقًا في الكتالوج المركزي دون تكرار
              التنفيذ أو تغيير المعرّفات.
            </p>
          </div>
          <a href={buildItemHash(activeRviosId)} className="p3-launch-btn">
            فتح السجل في المعرض ({activeRviosId}) ↗
          </a>
        </div>

        <div className="p7-rvios-tabs" role="tablist" aria-label="سجلات RVIOS الثمانية">
          {RVIOS_CANONICAL_RECORDS.map((rec) => (
            <button
              key={rec.id}
              type="button"
              role="tab"
              aria-selected={activeRviosId === rec.id}
              data-testid={`p7-rvios-tab-${rec.id}`}
              className={`p7-chip-btn${activeRviosId === rec.id ? ' is-active' : ''}`}
              onClick={() => setActiveRviosId(rec.id)}
            >
              <span>{rec.titleAr}</span>
              <code dir="ltr">{rec.id}</code>
            </button>
          ))}
        </div>

        {(() => {
          const cur =
            RVIOS_CANONICAL_RECORDS.find((r) => r.id === activeRviosId) ??
            RVIOS_CANONICAL_RECORDS[0];
          return (
            <div className="p7-rvios-stage">
              <div className="p7-rvios-stage__meta">
                <div>
                  <code dir="ltr">{cur.id}</code>
                  <p>{cur.roleAr}</p>
                </div>
                <div className="p7-demo-actions">
                  <KayanButton
                    size="sm"
                    variant="outline"
                    onClick={() => handleCopySnippet(cur.id, cur.sectionCodeTsx)}
                  >
                    {copiedId === cur.id ? 'تم النسخ ✓' : 'نسخ شيفرة القسم'}
                  </KayanButton>
                  <a href={buildItemHash(cur.id)} className="route-btn-link route-btn-link--sm">
                    صفحة التوثيق ↗
                  </a>
                </div>
              </div>
              <div className="p7-rvios-stage__preview">
                <ComponentPreview id={cur.id} mode="card" />
              </div>
            </div>
          );
        })()}
      </section>

      {/* 4. Eight Distinct Storefront Patterns */}
      <section className="p7-block" aria-labelledby="p7-storefront-heading">
        <div className="p7-block__head">
          <div>
            <h3 id="p7-storefront-heading">
              ٤. ثمانية أنماط متاجر متمايزة (V09 / V10 / V11 / V08 / G11 / G12)
            </h3>
            <p>
              لكل نمط معرّف مستقل وسلوك تفاعلي مميّز؛ لا تُنسخ أي أصول متاجر مرخّصة أو وظائف
              دفع مغلقة (الأصول الخارجية غير المتاحة مؤجّلة صراحةً كـ DEFERRED).
            </p>
          </div>
        </div>

        <div className="p7-storefront-grid">
          {STOREFRONT_PATTERNS.map((pattern) => (
            <article
              key={pattern.id}
              className="p7-storefront-card"
              data-testid={`p7-sf-${pattern.id}`}
            >
              <div className="p7-reusable-card__top">
                <span className="p7-meta-inline">
                  <code dir="ltr">{pattern.id}</code> · {pattern.refTag}
                </span>
                <KayanButton
                  size="sm"
                  variant="ghost"
                  onClick={() => handleCopySnippet(pattern.id, pattern.sectionCodeTsx)}
                >
                  {copiedId === pattern.id ? 'نُسخ ✓' : 'نسخ'}
                </KayanButton>
              </div>
              <h4>{pattern.titleAr}</h4>
              <p className="p7-sf-desc">{pattern.distinguishingBehaviorAr}</p>
              {renderStorefrontPatternDemo(pattern)}
              <small className="p7-rights-note">{pattern.rightsNoteAr}</small>
            </article>
          ))}
        </div>

        <div className="p7-deferred-notice" role="note">
          <strong>مراجع متاجر غير متاحة (DEFERRED):</strong> أي أصول فوتوغرافية مملوكة لمتاجر
          خارجية أو بوابات دفع حقيقية في مراجع V09–V11/G11–G12 مسجّلة كمؤجّلة ولم تُخترع أو
          تُنسخ؛ التغطية هنا تفاعلية محلية بالكامل وبمكوّنات كيان الأصلية فقط.
        </div>
      </section>
    </section>
  );
}
