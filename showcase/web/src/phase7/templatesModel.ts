import {
  buildScopedCssVariables,
  createInitialStudioWorkspace,
  resolveBrandTokens,
  type BrandTheme,
  type ThemeMode,
} from '../studio/brandStudioModel';

export type Phase7ArtifactLevel = 'section' | 'screen' | 'page' | 'template';
export type TemplateFamilyId = 'marketing' | 'dashboard' | 'commerce';

export interface ArtifactTaxonomyItem {
  id: Phase7ArtifactLevel;
  titleAr: string;
  enName: string;
  definitionAr: string;
  copyScopeAr: string;
}

export const ARTIFACT_TAXONOMY: ArtifactTaxonomyItem[] = [
  {
    id: 'section',
    titleAr: 'قسم قابل لإعادة الاستخدام',
    enName: 'Section',
    definitionAr:
      'كتلة مستقلة (مثل الترويسة، الافتتاح، المزايا، الأسعار، أو ملخص السلة) يمكن نسخها وإدراجها منفردة دون نسخ الصفحة كاملة.',
    copyScopeAr: 'ينسخ شيفرة القسم وحده فقط',
  },
  {
    id: 'screen',
    titleAr: 'شاشة حالة محددة',
    enName: 'Screen',
    definitionAr:
      'حالة واجهة مخصصة داخل مسار المستخدم مثل تسجيل الدخول، التسجيل، الترحيب، حالة الفراغ، التحميل، أو تتبع الطلب.',
    copyScopeAr: 'يعرض حالة مركّزة قابلة للتجربة',
  },
  {
    id: 'page',
    titleAr: 'صفحة كاملة',
    enName: 'Page',
    definitionAr:
      'مسار مكتمل يركّب عدة أقسام وشاشات ضمن بنية تنقل واضحة (مثل صفحة هبوط أو صفحة تفاصيل منتج أو لوحة متابعة).',
    copyScopeAr: 'تركيب مسار كامل من أقسام حقيقية',
  },
  {
    id: 'template',
    titleAr: 'قالب متعدد الصفحات',
    enName: 'Template',
    definitionAr:
      'مجموعة صفحات مترابطة بهوية تصميم قابلة للتبديل؛ تغيير نظام التصميم يبدّل المظهر فقط دون المساس بالمحتوى أو التفاعلات.',
    copyScopeAr: 'تبديل الهوية يحفظ المحتوى والحالة',
  },
];

export interface TemplateIdentityPreset {
  id: string;
  nameAr: string;
  subtitleAr: string;
  radiusPx: number;
  cardShadow: string;
  theme: BrandTheme;
}

const BUILTIN_THEMES = createInitialStudioWorkspace().themes;

function buildDashboardTheme(base: BrandTheme): BrandTheme {
  const cloned: BrandTheme = JSON.parse(JSON.stringify(base));
  cloned.id = 'dashboard-obsidian-preset';
  cloned.slug = 'dashboard-obsidian';
  cloned.nameAr = 'هوية لوحات التشغيل (سماوي)';
  for (const tok of cloned.rawTokens) {
    if (tok.id.includes('accent') || tok.id.includes('primary')) {
      tok.hexByMode.light = '#0284C7';
      tok.hexByMode.dark = '#38BDF8';
    }
  }
  return cloned;
}

export const TEMPLATE_IDENTITY_PRESETS: TemplateIdentityPreset[] = [
  {
    id: 'kayan-base',
    nameAr: 'هوية كيان الأساسية',
    subtitleAr: 'الهوية المعتمدة للويب — تباين متوازن وحواف ناعمة',
    radiusPx: 14,
    cardShadow: '0 8px 24px -16px rgba(15, 23, 42, 0.2)',
    theme: BUILTIN_THEMES[0],
  },
  {
    id: 'commerce-emerald',
    nameAr: 'هوية التجارة المرجعية',
    subtitleAr: 'نبرة تجارية مميزة للشراء السريع والعروض',
    radiusPx: 18,
    cardShadow: '0 14px 32px -18px rgba(4, 120, 87, 0.28)',
    theme: BUILTIN_THEMES[1] ?? BUILTIN_THEMES[0],
  },
  {
    id: 'dashboard-obsidian',
    nameAr: 'هوية لوحات التشغيل (سماوي)',
    subtitleAr: 'حواف هندسية حادة وتركيز سماوي واضح للجداول والمؤشرات',
    radiusPx: 10,
    cardShadow: '0 6px 20px -14px rgba(14, 165, 233, 0.25)',
    theme: BUILTIN_THEMES[2] ?? buildDashboardTheme(BUILTIN_THEMES[0]),
  },
];

export function resolveTemplateIdentityStyle(
  identityId: string,
  mode: ThemeMode,
): Record<string, string> {
  const preset =
    TEMPLATE_IDENTITY_PRESETS.find((item) => item.id === identityId) ??
    TEMPLATE_IDENTITY_PRESETS[0];
  const resolved = resolveBrandTokens({ theme: preset.theme, mode });
  return {
    ...buildScopedCssVariables(resolved),
    '--p7-radius': `${preset.radiusPx}px`,
    '--p7-card-shadow': preset.cardShadow,
  };
}

export interface TemplateFamilyMeta {
  id: TemplateFamilyId;
  titleAr: string;
  subtitleAr: string;
  pages: Array<{ id: string; labelAr: string; level: Phase7ArtifactLevel }>;
}

export const TEMPLATE_FAMILIES: TemplateFamilyMeta[] = [
  {
    id: 'marketing',
    titleAr: 'قالب التسويق والانضمام',
    subtitleAr: 'ترويسة وتذييل، افتتاح ومزايا، تسعير ودعوة إجراء، وشاشات الدخول والترحيب التجريبية.',
    pages: [
      { id: 'landing', labelAr: 'صفحة الهبوط والأقسام', level: 'page' },
      { id: 'pricing', labelAr: 'صفحة التسعير والدعوة للإجراء', level: 'page' },
      { id: 'auth', labelAr: 'شاشة الدخول والترحيب', level: 'screen' },
    ],
  },
  {
    id: 'dashboard',
    titleAr: 'قالب لوحة التحكم والعمليات',
    subtitleAr: 'بطاقات مؤشرات، جدول عمليات قابل للبحث والفرز، وشاشات حالات الواجهة.',
    pages: [
      { id: 'overview', labelAr: 'ملخص المؤشرات', level: 'page' },
      { id: 'table', labelAr: 'جدول الطلبات والفلاتر', level: 'page' },
      { id: 'states', labelAr: 'شاشات الحالات (فراغ / خطأ)', level: 'screen' },
    ],
  },
  {
    id: 'commerce',
    titleAr: 'قالب التجارة والمتجر',
    subtitleAr: 'قائمة المنتجات، تفاصيل المنتج، السلة والدفع التجريبي، وشاشة تتبع الطلب.',
    pages: [
      { id: 'listing', labelAr: 'قائمة المنتجات', level: 'page' },
      { id: 'detail', labelAr: 'تفاصيل المنتج', level: 'page' },
      { id: 'checkout', labelAr: 'السلة وإتمام الطلب (تجريبي)', level: 'page' },
      { id: 'tracking', labelAr: 'شاشة تتبع الطلب', level: 'screen' },
    ],
  },
];

export interface ReusableSectionSpec {
  id: string;
  level: Phase7ArtifactLevel;
  family: TemplateFamilyId;
  titleAr: string;
  summaryAr: string;
  componentsUsed: string[];
  sectionCodeTsx: string;
}

export const REUSABLE_SECTIONS: ReusableSectionSpec[] = [
  {
    id: 'sec-header-footer',
    level: 'section',
    family: 'marketing',
    titleAr: 'الترويسة والتذييل الموحّدان (Header & Footer)',
    summaryAr: 'شريط تنقل عربي RTL مع رابط رئيسي ودعوة إجراء وتذييل منظم بروابط ثابتة.',
    componentsUsed: ['KayanButton', 'KayanIcon'],
    sectionCodeTsx: `import { KayanButton } from '@kayan-ui/web';

export function KayanHeaderSection() {
  return (
    <header dir="rtl" className="flex items-center justify-between gap-4 border-b py-3">
      <strong>كيان للواجهات</strong>
      <nav aria-label="روابط رئيسية" className="flex gap-4 text-sm">
        <a href="#features">المزايا</a>
        <a href="#pricing">الباقات</a>
      </nav>
      <KayanButton size="sm">ابدأ التجربة</KayanButton>
    </header>
  );
}`,
  },
  {
    id: 'sec-hero-cta',
    level: 'section',
    family: 'marketing',
    titleAr: 'قسم الافتتاح والدعوة للإجراء (Hero & CTA)',
    summaryAr: 'عنوان واضح ووصف موجز وزرّان أساسي وثانوي باستخدام KayanButton وKayanCard.',
    componentsUsed: ['KayanButton', 'KayanCard'],
    sectionCodeTsx: `import { KayanButton, KayanCard } from '@kayan-ui/web';

export function KayanHeroSection() {
  return (
    <KayanCard as="section" padding="lg">
      <h1>ابنِ واجهات عربية متّسقة في دقائق</h1>
      <p>مكوّنات حقيقية من مصدر واحد مع دعم RTL والوضع الداكن وتقليل الحركة.</p>
      <div className="flex gap-3">
        <KayanButton>ابدأ الآن</KayanButton>
        <KayanButton variant="outline">تصفح المعرض</KayanButton>
      </div>
    </KayanCard>
  );
}`,
  },
  {
    id: 'sec-features-pricing',
    level: 'section',
    family: 'marketing',
    titleAr: 'قسم المزايا وجدول التسعير (Features & Pricing)',
    summaryAr: 'شبكة مزايا وباقات شهرية/سنوية بأرقام مجدولة وتباين متوافق مع WCAG AA.',
    componentsUsed: ['KayanCard', 'KayanButton'],
    sectionCodeTsx: `import { KayanButton, KayanCard } from '@kayan-ui/web';

export function KayanPricingSection({ annual }: { annual: boolean }) {
  const price = annual ? '190 ر.س / شهر' : '240 ر.س / شهر';
  return (
    <KayanCard as="section" padding="md">
      <h2>باقة الفرق</h2>
      <p className="tabular-nums font-bold">{price}</p>
      <KayanButton variant="primary">اختيار الباقة</KayanButton>
    </KayanCard>
  );
}`,
  },
  {
    id: 'sec-auth-onboarding',
    level: 'screen',
    family: 'marketing',
    titleAr: 'شاشة الدخول والتسجيل والترحيب (Auth & Onboarding)',
    summaryAr: 'تبديل فوري بين تسجيل الدخول وإنشاء الحساب وخطوات الترحيب ببيانات تجريبية محلية فقط.',
    componentsUsed: ['KayanCard', 'KayanField', 'KayanButton'],
    sectionCodeTsx: `import { KayanButton, KayanCard, KayanField } from '@kayan-ui/web';

export function KayanDemoAuthScreen() {
  return (
    <KayanCard as="form" padding="lg" onSubmit={(e) => e.preventDefault()}>
      <h2>تسجيل الدخول التجريبي</h2>
      <KayanField label="البريد الإلكتروني" type="email" placeholder="name@example.sa" />
      <KayanField label="كلمة المرور" type="password" placeholder="••••••••" />
      <KayanButton type="submit">متابعة (عرض محلي)</KayanButton>
    </KayanCard>
  );
}`,
  },
  {
    id: 'sec-dashboard-metrics',
    level: 'section',
    family: 'dashboard',
    titleAr: 'شريط مؤشرات اللوحة وجدول العمليات (Metrics & Table)',
    summaryAr: 'بطاقات KayanMetricCard مقترنة بجدول عمليات قابل للبحث والفرز الفوري.',
    componentsUsed: ['KayanMetricCard', 'KayanField', 'KayanCard'],
    sectionCodeTsx: `import { KayanMetricCard } from '@kayan-ui/web';

export function KayanMetricsSection() {
  return (
    <section aria-label="المؤشرات الرئيسية" className="grid gap-3 md:grid-cols-3">
      <KayanMetricCard label="الطلبات المكتملة" value="1,284" change="+12%" trend="positive" />
      <KayanMetricCard label="متوسط زمن التنفيذ" value="18 دقيقة" change="-6%" trend="negative" />
      <KayanMetricCard label="معدل الرضا" value="98.4%" change="+1.2%" trend="positive" />
    </section>
  );
}`,
  },
  {
    id: 'sec-commerce-listing',
    level: 'section',
    family: 'commerce',
    titleAr: 'قسم قائمة المنتجات وتفاصيل المنتج (Listing & PDP)',
    summaryAr: 'بطاقات منتجات تفاعلية مع تصفية الفئة وتبديل المقاس والإضافة الفورية للسلة المحلية.',
    componentsUsed: ['KayanCard', 'KayanButton', 'KayanField'],
    sectionCodeTsx: `import { KayanButton, KayanCard } from '@kayan-ui/web';

export function KayanProductCardSection({ onAdd }: { onAdd: () => void }) {
  return (
    <KayanCard padding="md">
      <h3>حافظة جلدية عملية</h3>
      <p className="tabular-nums">285 ر.س</p>
      <KayanButton size="sm" onClick={onAdd}>أضف إلى السلة</KayanButton>
    </KayanCard>
  );
}`,
  },
  {
    id: 'sec-commerce-checkout',
    level: 'section',
    family: 'commerce',
    titleAr: 'قسم السلة وإتمام الطلب وتتبع الشحنة (Cart & Tracking)',
    summaryAr: 'تعديل الكميات وحساب الإجمالي ونموذج عنوان تجريبي مع مراحل تتبع الشحنة.',
    componentsUsed: ['KayanCard', 'KayanField', 'KayanButton', 'KayanSwipeConfirm'],
    sectionCodeTsx: `import { KayanButton, KayanCard, KayanField } from '@kayan-ui/web';

export function KayanCheckoutSummarySection({ totalSar }: { totalSar: number }) {
  return (
    <KayanCard as="section" padding="md">
      <h3>ملخص السلة التجريبية</h3>
      <KayanField label="رمز الخصم" placeholder="KAYAN10" />
      <p className="tabular-nums">الإجمالي: {totalSar} ر.س</p>
      <KayanButton type="button">تأكيد تجريبي (بلا دفع فعلي)</KayanButton>
    </KayanCard>
  );
}`,
  },
];

export interface RviosCanonicalRecordRef {
  id: string;
  titleAr: string;
  roleAr: string;
  sectionCodeTsx: string;
}

/**
 * The 8 canonical RVIOS records already present in catalog/components.json under their exact IDs.
 */
export const RVIOS_CANONICAL_RECORDS: RviosCanonicalRecordRef[] = [
  {
    id: 'rvios-hero',
    titleAr: 'واجهة الافتتاح (RVIOS Hero)',
    roleAr: 'قسم افتتاح تسويقي كامل مع عنوان وإحصاءات ودعوة إجراء.',
    sectionCodeTsx: `import { RVIOSHero } from '@kayan-ui/web';\n\n<RVIOSHero badge="كيان" title="حلول واجهات متكاملة" subtitle="تصميم عربي متقن." primaryAction={{ label: 'ابدأ الآن', onClick: () => {} }} />`,
  },
  {
    id: 'rvios-service-rail',
    titleAr: 'شريط الخدمات المتحرك (RVIOS Service Rail)',
    roleAr: 'عرض أفقي متكرر لفئات الخدمات والحلول.',
    sectionCodeTsx: `import { RVIOSServiceRail } from '@kayan-ui/web';\n\n<RVIOSServiceRail items={[{ id: '1', label: 'التصميم' }, { id: '2', label: 'التطوير' }]} />`,
  },
  {
    id: 'rvios-trust-metrics',
    titleAr: 'مؤشرات الثقة (RVIOS Trust Metrics)',
    roleAr: 'شريط أرقام موثوقية مجدولة لدعم قرار العميل.',
    sectionCodeTsx: `import { RVIOSTrustMetrics } from '@kayan-ui/web';\n\n<RVIOSTrustMetrics metrics={[{ label: 'متجر نشط', value: '+420' }, { label: 'جاهزية', value: '99.9%' }]} />`,
  },
  {
    id: 'rvios-service-list',
    titleAr: 'قائمة الخدمات (RVIOS Service List)',
    roleAr: 'قائمة خدمات منظمة مع وصف موجز ومسار تصفح واضح.',
    sectionCodeTsx: `import { RVIOSServiceList } from '@kayan-ui/web';\n\n<RVIOSServiceList items={[{ id: 's1', title: 'تصميم الهوية', description: 'نظام متكامل للويب.' }]} />`,
  },
  {
    id: 'rvios-product-showcase',
    titleAr: 'عرض المنتج التفاعلي (RVIOS Product Showcase)',
    roleAr: 'واجهة إبراز ميزة منتج مع بطاقة تفصيلية تفاعلية.',
    sectionCodeTsx: `import { RVIOSProductShowcase } from '@kayan-ui/web';\n\n<RVIOSProductShowcase title="منصة التجارة" description="تجربة شراء سريعة ومتجاوبة." />`,
  },
  {
    id: 'rvios-process-timeline',
    titleAr: 'الخط الزمني للخطوات (RVIOS Process Timeline)',
    roleAr: 'مراحل التنفيذ المتتابعة بترقيم واضح ودعم RTL.',
    sectionCodeTsx: `import { RVIOSProcessTimeline } from '@kayan-ui/web';\n\n<RVIOSProcessTimeline steps={[{ number: '01', title: 'التخطيط', description: 'تحديد النطاق.' }]} />`,
  },
  {
    id: 'rvios-testimonial',
    titleAr: 'شهادة العميل (RVIOS Testimonial)',
    roleAr: 'بطاقة اقتباس موثقة بالاسم والدور لتعزيز المصداقية.',
    sectionCodeTsx: `import { RVIOSTestimonial } from '@kayan-ui/web';\n\n<RVIOSTestimonial quote="سرّع النظام إطلاق واجهاتنا العربية." author="فريق المنتج" role="إدارة التصميم" />`,
  },
  {
    id: 'rvios-whatsapp-cta',
    titleAr: 'دعوة التواصل المباشر (RVIOS WhatsApp CTA)',
    roleAr: 'شريط دعوة إجراء مباشر للاستشارة والتواصل السريع.',
    sectionCodeTsx: `import { RVIOSWhatsAppCta } from '@kayan-ui/web';\n\n<RVIOSWhatsAppCta title="جاهز لبدء مشروعك؟" buttonLabel="تواصل تجريبي" href="#contact-demo" />`,
  },
];

export interface StorefrontPatternRecord {
  id: string;
  refTag: string;
  titleAr: string;
  distinguishingBehaviorAr: string;
  demoKind:
    | 'editorial-hero'
    | 'swatch-grid'
    | 'sticky-pdp'
    | 'cart-progress'
    | 'bundle-tier'
    | 'facet-bar'
    | 'shimmer-trust'
    | 'milestone-tracker';
  rightsNoteAr: string;
  sectionCodeTsx: string;
}

/**
 * 8 distinct storefront patterns — each with its own ID and distinguishing live behavior,
 * referencing V09/V10, V11, V08, G11/G12 without copying any unlicensed store assets.
 */
export const STOREFRONT_PATTERNS: StorefrontPatternRecord[] = [
  {
    id: 'sf-editorial-split-hero',
    refTag: 'V09 · Storefront',
    titleAr: '١. افتتاح تحريري مقسّم مع تبديل المجموعات',
    distinguishingBehaviorAr:
      'يبدّل المجموعة الموسمية داخل الافتتاح مع تحديث فوري للعنوان والوصف وزر الإجراء دون إعادة تحميل.',
    demoKind: 'editorial-hero',
    rightsNoteAr: 'تنفيذ أصيل بأسطح هندسية — بلا صور متاجر مرخّصة.',
    sectionCodeTsx: `<StorefrontEditorialHero collections={['جديد الموسم', 'الأكثر طلبًا', 'إصدار محدود']} />`,
  },
  {
    id: 'sf-quick-swatch-grid',
    refTag: 'V10 · Storefront',
    titleAr: '٢. بطاقة منتج بتبديل الألوان والخامات الفوري',
    distinguishingBehaviorAr:
      'تبديل لون المنتج يحدّث معاينة السطح وتوفّر المخزون وزر الإضافة السريعة في اللحظة نفسها.',
    demoKind: 'swatch-grid',
    rightsNoteAr: 'تنفيذ أصيل من KayanCard وKayanButton.',
    sectionCodeTsx: `<StorefrontQuickSwatchCard swatches={['#0F172A', '#0F766E', '#B45309']} />`,
  },
  {
    id: 'sf-sticky-variant-pdp',
    refTag: 'V11 · Storefront',
    titleAr: '٣. شريط خيارات المنتج والتوصيل المتوقع',
    distinguishingBehaviorAr:
      'اختيار المقاس يحدّث السعر وحالة المخزون وموعد التوصيل المتوقع مع تعطيل تلقائي للخيار النافد.',
    demoKind: 'sticky-pdp',
    rightsNoteAr: 'لا يتصل ببوابة دفع أو مخزون حقيقي — عرض تفاعلي محلي.',
    sectionCodeTsx: `<StorefrontVariantBar sizes={['S', 'M', 'L', 'XL']} outOfStock={['XL']} />`,
  },
  {
    id: 'sf-slide-cart-drawer',
    refTag: 'V09 / G11 · Cart',
    titleAr: '٤. ملخص سلة فوري بشريط الشحن المجاني',
    distinguishingBehaviorAr:
      'يحسب المبلغ المتبقي للشحن المجاني لحظيًا عند زيادة أو إنقاص الكمية مع تحديث شريط التقدم.',
    demoKind: 'cart-progress',
    rightsNoteAr: 'تنفيذ أصيل ببيانات سلة محلية.',
    sectionCodeTsx: `<StorefrontCartProgress thresholdSar={300} subtotalSar={subtotal} />`,
  },
  {
    id: 'sf-bundle-tier-builder',
    refTag: 'V10 · Merchandising',
    titleAr: '٥. منشئ الباقة المتدرّج (خصم حسب عدد القطع)',
    distinguishingBehaviorAr:
      'يفتح شرائح خصم متدرجة (10% لقطعتين، 15% لـ 3 قطع) مع حساب صافي التوفير مباشرة.',
    demoKind: 'bundle-tier',
    rightsNoteAr: 'حساب محلي فوري بأرقام tabular-nums.',
    sectionCodeTsx: `<StorefrontBundleBuilder tiers={[{ count: 2, discountPct: 10 }, { count: 3, discountPct: 15 }]} />`,
  },
  {
    id: 'sf-filter-facet-bar',
    refTag: 'G12 · Discovery',
    titleAr: '٦. شريط التصفية متعدد السمات (سعر / توفر / تقييم)',
    distinguishingBehaviorAr:
      'يجمع عدة مرشّحات متزامنة مع عدّاد نتائج فوري وزر مسح سريع للحالة النشطة.',
    demoKind: 'facet-bar',
    rightsNoteAr: 'مبني بنمط فلاتر كيان الموحدة.',
    sectionCodeTsx: `<StorefrontFacetBar maxPrice={400} inStockOnly={true} minRating={4} />`,
  },
  {
    id: 'sf-trust-guarantee-strip',
    refTag: 'V08 / G11 · Checkout',
    titleAr: '٧. شريط ضمان الشراء وزر اللمعان العابر (V08)',
    distinguishingBehaviorAr:
      'يجمع التزامات الاستبدال والتغليف مع زر CTA بلمعان V08 يحترم prefers-reduced-motion.',
    demoKind: 'shimmer-trust',
    rightsNoteAr: 'يعرض إخلاءً صريحًا بأن الإتمام تجريبي بلا معالجة دفع.',
    sectionCodeTsx: `<StorefrontTrustCtaStrip shimmerEnabled={!reducedMotion} />`,
  },
  {
    id: 'sf-milestone-order-tracker',
    refTag: 'V11 / V02 · Tracking',
    titleAr: '٨. متتبع مراحل الطلب والتوصيل التفاعلي',
    distinguishingBehaviorAr:
      'ينتقل بين 4 مراحل حقيقية للشحنة (مؤكد، تجهيز، في الطريق، تم التسليم) مع وقت متوقع محدث.',
    demoKind: 'milestone-tracker',
    rightsNoteAr: 'تتبع تجريبي محلي بلا ربط بشركة شحن خارجية.',
    sectionCodeTsx: `<StorefrontMilestoneTracker activeStep={2} orderCode="KY-7402" />`,
  },
];

export interface DemoProduct {
  id: string;
  nameAr: string;
  categoryAr: string;
  priceSar: number;
  rating: number;
  inStock: boolean;
  swatchHex: string;
  variants: string[];
  descriptionAr: string;
}

export const DEMO_COMMERCE_PRODUCTS: DemoProduct[] = [
  {
    id: 'prod-desk-mat',
    nameAr: 'حصيرة مكتب منسوجة دقيقة',
    categoryAr: 'مكتبيات',
    priceSar: 165,
    rating: 4.9,
    inStock: true,
    swatchHex: '#1E293B',
    variants: ['قياسي 80×40', 'واسع 90×45'],
    descriptionAr: 'سطح ناعم متين مقاوم للانسكاب وحواف مخيطة تمنع التآكل.',
  },
  {
    id: 'prod-ceramic-mug',
    nameAr: 'كوب خزفي حراري بطبقة مطفية',
    categoryAr: 'الضيافة',
    priceSar: 120,
    rating: 4.7,
    inStock: true,
    swatchHex: '#0F766E',
    variants: ['280 مل', '360 مل'],
    descriptionAr: 'يحافظ على حرارة القهوة مع قبضة مريحة وتصميم هادئ.',
  },
  {
    id: 'prod-folio-case',
    nameAr: 'حافظة مستندات وحاسوب محمول',
    categoryAr: 'الحقائب',
    priceSar: 285,
    rating: 4.8,
    inStock: true,
    swatchHex: '#92400E',
    variants: ['14 بوصة', '16 بوصة'],
    descriptionAr: 'بطانة حماية داخلية وجيوب منظمة للشاحن والملحقات اليومية.',
  },
  {
    id: 'prod-task-lamp',
    nameAr: 'مصباح عمل بإضاءة دافئة متدرجة',
    categoryAr: 'مكتبيات',
    priceSar: 390,
    rating: 4.6,
    inStock: false,
    swatchHex: '#334155',
    variants: ['رمادي صخري', 'أبيض دافئ'],
    descriptionAr: 'ذراع مفصلية معدنية مع 3 درجات سطوع مريحة للعين.',
  },
];

export interface DemoDashboardRow {
  id: string;
  customerAr: string;
  channelAr: string;
  amountSar: number;
  status: 'completed' | 'processing' | 'pending';
  dateAr: string;
}

export const DEMO_DASHBOARD_ROWS: DemoDashboardRow[] = [
  {
    id: 'ORD-8841',
    customerAr: 'شركة المدار التقنية',
    channelAr: 'المتجر الإلكتروني',
    amountSar: 4250,
    status: 'completed',
    dateAr: 'اليوم · 10:15',
  },
  {
    id: 'ORD-8842',
    customerAr: 'مؤسسة أفق للتصميم',
    channelAr: 'الطلبات المباشرة',
    amountSar: 1890,
    status: 'processing',
    dateAr: 'اليوم · 11:02',
  },
  {
    id: 'ORD-8843',
    customerAr: 'متجر نسج الحديث',
    channelAr: 'المتجر الإلكتروني',
    amountSar: 3120,
    status: 'completed',
    dateAr: 'أمس · 16:40',
  },
  {
    id: 'ORD-8844',
    customerAr: 'استوديو قمر الرقمي',
    channelAr: 'تطبيق الويب',
    amountSar: 960,
    status: 'pending',
    dateAr: 'أمس · 14:22',
  },
  {
    id: 'ORD-8845',
    customerAr: 'مجموعة رافد التجارية',
    channelAr: 'الطلبات المباشرة',
    amountSar: 6480,
    status: 'completed',
    dateAr: 'قبل يومين',
  },
];

export function getReusableSectionCode(sectionId: string): string | null {
  const sec = REUSABLE_SECTIONS.find((s) => s.id === sectionId);
  if (sec) return sec.sectionCodeTsx;
  const rvios = RVIOS_CANONICAL_RECORDS.find((r) => r.id === sectionId);
  if (rvios) return rvios.sectionCodeTsx;
  const sf = STOREFRONT_PATTERNS.find((p) => p.id === sectionId);
  if (sf) return sf.sectionCodeTsx;
  return null;
}
