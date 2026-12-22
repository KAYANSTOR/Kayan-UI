import type React from 'react';
import {
  WEB_CATALOG_RECORDS,
  getCategoryLabelAr,
  getGitHubSourceUrl,
  getKindLabelAr,
  getProvenanceTypeLabelAr,
  getSourceRecord,
  getStatusLabelAr,
  type CatalogRecord,
  type SourceRecord,
} from '../catalog/catalogUtils';
import { getComponentMeta, type ComponentMetaEntry } from '../catalog/componentMeta';
import {
  REGISTERED_WEB_EXTENSIONS,
  type ExtensionPreviewProps,
  type GallerySectionId,
  type WebShowcaseExtension,
} from './extensionHook';

export type { GallerySectionId, WebShowcaseExtension };

export type PreviewStatus = 'live' | 'alias-reexport' | 'registered-no-preview';

export interface GallerySectionDefinition {
  id: GallerySectionId;
  titleAr: string;
  subtitleAr: string;
  order: number;
  emptyNoticeAr: string;
}

/**
 * The 11 Phase-01 Gallery Sections in exact canonical order.
 * Unimplemented sections remain visible and clearly labeled without fake content.
 */
export const GALLERY_SECTIONS: GallerySectionDefinition[] = [
  {
    id: 'components',
    titleAr: 'المكونات',
    subtitleAr: 'العناصر الأولية، الحقول، التنقّل، النوافذ، وعناصر التحكم التفاعلية للويب.',
    order: 1,
    emptyNoticeAr: 'لا توجد سجلات مكونات مطابقة للتصفية الحالية.',
  },
  {
    id: 'tabs-cards',
    titleAr: 'التبويبات والبطاقات',
    subtitleAr: 'البطاقات، التبويبات الحركية، بطاقات المؤشرات، وعناصر عرض البيانات.',
    order: 2,
    emptyNoticeAr: 'لا توجد بطاقات أو تبويبات مطابقة للتصفية الحالية.',
  },
  {
    id: 'states-loading',
    titleAr: 'الحالات والتحميل',
    subtitleAr: 'لوحات الحالة، مؤشرات التمهيد والتحميل، التنبيهات، وحلقات التقدّم.',
    order: 3,
    emptyNoticeAr: 'لا توجد عناصر حالات أو تحميل مطابقة للتصفية الحالية.',
  },
  {
    id: 'icons',
    titleAr: 'الأيقونات',
    subtitleAr: 'مجموعة أيقونات كيان للويب والأيقونات المتحوّلة تفاعليًا.',
    order: 4,
    emptyNoticeAr: 'لا توجد أيقونات مطابقة للتصفية الحالية.',
  },
  {
    id: 'fonts',
    titleAr: 'الخطوط',
    subtitleAr: 'قسم الخطوط العربية وأوزان الطباعة ومقاييس القراءة.',
    order: 5,
    emptyNoticeAr: 'قسم الخطوط غير منفّذ بعد في كتالوج الويب — لم تُسجّل عناصر خطوط مستقلة حتى الآن.',
  },
  {
    id: 'motion',
    titleAr: 'الحركات والتفاعلات',
    subtitleAr: 'حركات الظهور والضغط والتتابع وحركات النصوص والانتقالات المتوافقة مع تقليل الحركة.',
    order: 6,
    emptyNoticeAr: 'لا توجد حركات أو تفاعلات مطابقة للتصفية الحالية.',
  },
  {
    id: 'shapes-effects',
    titleAr: 'الأشكال والمؤثرات',
    subtitleAr: 'الأسطح الزجاجية، التوهّج، التدرّجات، الشبكات اللونية، الإطارات، وتحوّل الأشكال.',
    order: 7,
    emptyNoticeAr: 'لا توجد أشكال أو مؤثرات مطابقة للتصفية الحالية.',
  },
  {
    id: 'three-d',
    titleAr: 'ثلاثي الأبعاد',
    subtitleAr: 'مشاهد ومكوّنات الويب ثلاثية الأبعاد (WebGL / Shaders) بعد ترخيص أصولها.',
    order: 8,
    emptyNoticeAr: 'قسم ثلاثي الأبعاد غير منفّذ في المرحلة 01 — لا توجد سجلات ويب ثلاثية الأبعاد في الكتالوج حاليًا.',
  },
  {
    id: 'agents',
    titleAr: 'الوكلاء',
    subtitleAr: 'الشخصيات التفاعلية وواجهات المساعدين والوكلاء المتاحة للويب.',
    order: 9,
    emptyNoticeAr: 'لا توجد عناصر وكلاء مطابقة للتصفية الحالية.',
  },
  {
    id: 'sections-templates',
    titleAr: 'الأقسام والقوالب والصفحات والشاشات',
    subtitleAr: 'أقسام RVIOS المرجعية الثمانية، لوحات البيانات الكاملة، وشاشات البداية الترحيبية.',
    order: 10,
    emptyNoticeAr: 'لا توجد أقسام أو قوالب مطابقة للتصفية الحالية.',
  },
  {
    id: 'design-systems',
    titleAr: 'أنظمة التصميم',
    subtitleAr: 'حزم السمات الكاملة وتوثيق التوكنز المقارن وأنظمة العلامات التجارية.',
    order: 11,
    emptyNoticeAr: 'قسم أنظمة التصميم غير منفّذ في المرحلة 01 — لا توجد سجلات أنظمة تصميم مستقلة في كتالوج الويب حاليًا.',
  },
];

/** Separate showcase-only collection; it is not part of the canonical Kayan catalog. */
export const UI_MOMENTS_REFERENCE_SECTION: GallerySectionDefinition = {
  id: 'ui-moments',
  titleAr: 'UI Moments · مراجع خارجية',
  subtitleAr: '325 مثالًا أصليًا من UI Moments داخل بطاقات المعرض نفسها؛ لا تمثل تنفيذات أو توافقًا canonical من Kayan.',
  order: 12,
  emptyNoticeAr: 'لا توجد أمثلة UI Moments مطابقة للتصفية الحالية.',
};

export const ALL_GALLERY_SECTIONS: GallerySectionDefinition[] = [
  ...GALLERY_SECTIONS,
  UI_MOMENTS_REFERENCE_SECTION,
];

/**
 * Strictly 1:1 mapping from canonical catalog ID to its unique React component symbol.
 * Guarantees no live preview renderer is duplicated across two different IDs.
 */
export const LIVE_PREVIEW_COMPONENT_KEYS: Record<string, string> = {
  // Core UI (10)
  button: 'KayanButton',
  card: 'KayanCard',
  field: 'KayanField',
  'state-panel': 'KayanStatePanel',
  skeleton: 'KayanSkeleton',
  'adaptive-navigation': 'KayanAdaptiveNavigation',
  sheet: 'KayanSheet',
  'metric-card': 'KayanMetricCard',
  'swipe-confirm': 'KayanSwipeConfirm',
  'adaptive-grid': 'KayanAdaptiveGrid',
  // Canonical Motion (3)
  reveal: 'KayanReveal',
  press: 'KayanPress',
  stagger: 'KayanStagger',
  // Canonical Effects (6)
  glass: 'KayanGlass',
  glow: 'KayanGlow',
  gradient: 'KayanGradient',
  mesh: 'KayanMesh',
  'animated-border': 'KayanAnimatedBorder',
  'interactive-tilt': 'KayanTilt',
  // Canonical Icons (1)
  'kayan-icons': 'KayanIcon',
  // RVIOS Web Patterns (8 real components in packages/web/src/components/rvios/index.tsx)
  'rvios-hero': 'RVIOSHero',
  'rvios-service-rail': 'RVIOSServiceRail',
  'rvios-trust-metrics': 'RVIOSTrustMetrics',
  'rvios-service-list': 'RVIOSServiceList',
  'rvios-product-showcase': 'RVIOSProductShowcase',
  'rvios-process-timeline': 'RVIOSProcessTimeline',
  'rvios-testimonial': 'RVIOSTestimonial',
  'rvios-whatsapp-cta': 'RVIOSWhatsAppCta',
  // Fluid Motion Web Components (32)
  'fluid-shape-morph': 'ShapeMorph',
  'fluid-icon-morph': 'IconMorph',
  'fluid-menu-morph': 'MenuMorph',
  'fluid-morph-dialog': 'MorphDialog',
  'fluid-morph-button': 'MorphButton',
  'fluid-copy-morph': 'CopyMorph',
  'fluid-morph-loader': 'MorphLoader',
  'fluid-pet': 'Pet',
  'fluid-bot': 'Bot',
  'fluid-mascot': 'Mascot',
  'fluid-segmented-picker': 'SegmentedPicker',
  'fluid-pill-tabs': 'PillTabs',
  'fluid-spring-switch': 'SpringSwitch',
  'fluid-spring-button': 'SpringButton',
  'fluid-morph-island': 'MorphIsland',
  'fluid-stat-counter': 'StatCounter',
  'fluid-spring-bars': 'SpringBars',
  'fluid-area-morph': 'AreaMorph',
  'fluid-spring-calendar': 'SpringCalendar',
  'fluid-progress-ring': 'ProgressRing',
  'fluid-rank-list': 'RankList',
  'fluid-dashboard': 'Dashboard',
  'fluid-line-dots': 'LineDots',
  'fluid-donut-morph': 'DonutMorph',
  'fluid-dot-grid': 'DotGrid',
  'fluid-word-cycle': 'WordCycle',
  'fluid-text-reveal': 'TextReveal',
  'fluid-logo-wipe': 'LogoWipe',
  'fluid-island-toast': 'IslandToast',
  'fluid-splash-choice': 'SplashChoice',
  'fluid-splash-shapes': 'SplashShapes',
  'fluid-splash-dots': 'SplashDots',
};

/**
 * Optional map for barrel re-export records if any are ever registered in the future.
 * Kept empty after deduplicating web catalog records in catalog/components.json.
 */
export const ALIAS_CANONICAL_MAP: Record<string, string> = {};

const EXPLICIT_SECTION_MAP: Record<string, GallerySectionId> = {
  // 1. المكونات
  button: 'components',
  field: 'components',
  'adaptive-navigation': 'components',
  sheet: 'components',
  'adaptive-grid': 'components',
  'swipe-confirm': 'components',
  'fluid-spring-button': 'components',
  'fluid-spring-switch': 'components',
  'fluid-morph-button': 'components',
  'fluid-copy-morph': 'components',
  'fluid-menu-morph': 'components',
  'fluid-morph-dialog': 'components',
  'fluid-spring-calendar': 'components',

  // 2. التبويبات والبطاقات
  card: 'tabs-cards',
  'metric-card': 'tabs-cards',
  'fluid-pill-tabs': 'tabs-cards',
  'fluid-segmented-picker': 'tabs-cards',
  'fluid-morph-island': 'tabs-cards',
  'fluid-stat-counter': 'tabs-cards',
  'fluid-rank-list': 'tabs-cards',
  'fluid-area-morph': 'tabs-cards',
  'fluid-spring-bars': 'tabs-cards',
  'fluid-line-dots': 'tabs-cards',
  'fluid-donut-morph': 'tabs-cards',
  'fluid-dot-grid': 'tabs-cards',

  // 3. الحالات والتحميل
  'state-panel': 'states-loading',
  skeleton: 'states-loading',
  'fluid-morph-loader': 'states-loading',
  'fluid-island-toast': 'states-loading',
  'fluid-progress-ring': 'states-loading',

  // 4. الأيقونات
  'kayan-icons': 'icons',
  'fluid-icon-morph': 'icons',

  // 6. الحركات والتفاعلات
  reveal: 'motion',
  press: 'motion',
  stagger: 'motion',
  'fluid-word-cycle': 'motion',
  'fluid-text-reveal': 'motion',
  'fluid-logo-wipe': 'motion',

  // 7. الأشكال والمؤثرات
  glass: 'shapes-effects',
  glow: 'shapes-effects',
  gradient: 'shapes-effects',
  mesh: 'shapes-effects',
  'animated-border': 'shapes-effects',
  'interactive-tilt': 'shapes-effects',
  'fluid-shape-morph': 'shapes-effects',

  // 9. الوكلاء
  'fluid-bot': 'agents',
  'fluid-pet': 'agents',
  'fluid-mascot': 'agents',

  // 10. الأقسام والقوالب والصفحات والشاشات
  'rvios-hero': 'sections-templates',
  'rvios-service-rail': 'sections-templates',
  'rvios-trust-metrics': 'sections-templates',
  'rvios-service-list': 'sections-templates',
  'rvios-product-showcase': 'sections-templates',
  'rvios-process-timeline': 'sections-templates',
  'rvios-testimonial': 'sections-templates',
  'rvios-whatsapp-cta': 'sections-templates',
  'fluid-dashboard': 'sections-templates',
  'fluid-splash-choice': 'sections-templates',
  'fluid-splash-shapes': 'sections-templates',
  'fluid-splash-dots': 'sections-templates',
};

const ARABIC_SYNONYMS: Record<string, string[]> = {
  button: ['زر', 'ازرار', 'كبسة', 'ضغط', 'اجراء', 'cta'],
  card: ['بطاقة', 'بطاقات', 'كرت', 'كارد', 'حاوية', 'سطح'],
  field: ['حقل', 'ادخال', 'نموذج', 'فورم', 'مربع نص', 'انبوت', 'input'],
  'state-panel': ['حالة', 'فراغ', 'خطأ', 'نجاح', 'انقطاع', 'تنبيه', 'empty state'],
  skeleton: ['تمهيد', 'تحميل', 'انتظار', 'سكيليتون', 'لودينج', 'شيمر', 'shimmer'],
  'adaptive-navigation': ['تنقل', 'قائمة', 'شريط جانبي', 'شريط سفلي', 'تبويب', 'nav'],
  sheet: ['لوحة', 'درج', 'نافذة جانبية', 'منبثقة', 'شيت', 'drawer', 'modal'],
  'metric-card': ['مؤشر', 'رقم', 'احصائيات', 'بطاقة رقم', 'kpi', 'تحليلات'],
  'swipe-confirm': ['سحب', 'تأكيد', 'تأكيد حرج', 'حذف', 'انزلاق'],
  'adaptive-grid': ['شبكة', 'تخطيط', 'اعمدة', 'جريد', 'توزيع'],
  reveal: ['ظهور', 'كشف', 'دخول', 'حركة دخول', 'انيميشن'],
  press: ['ضغط', 'نقر', 'تفاعل لمس', 'انكماش'],
  stagger: ['تتابع', 'تسلسل', 'تأخير متدرج', 'قائمة متحركة'],
  glass: ['زجاج', 'زجاجي', 'تضبيب', 'شفافية', 'جلاس', 'blur'],
  glow: ['توهج', 'اضاءة', 'هالة', 'لمعان'],
  gradient: ['تدرج', 'الوان', 'خلفية متدرجة'],
  mesh: ['شبكة لونية', 'خلفية', 'ميش', 'شعاعي'],
  'animated-border': ['اطار', 'حدود متحركة', 'برواز', 'حواف'],
  'interactive-tilt': ['ميلان', 'منظور', 'ثلاثي', 'مؤشر', 'تلت'],
  'kayan-icons': ['ايقونات', 'ايقونة', 'رموز', 'ايكون', 'svg'],
  'rvios-hero': ['افتتاحية', 'هيرو', 'واجهة رئيسية', 'قسم اول', 'هبوط'],
  'rvios-service-rail': ['مسار خدمات', 'تبويب خدمات', 'قسم خدمات'],
  'rvios-trust-metrics': ['ثقة', 'ارقام', 'مؤشرات اداء', 'شريط ارقام'],
  'rvios-service-list': ['قائمة خدمات', 'صفوف خدمات', 'عروض'],
  'rvios-product-showcase': ['عرض منتجات', 'منتجات', 'متجر', 'تطبيق'],
  'rvios-process-timeline': ['مراحل العمل', 'خط زمني', 'خطوات', 'منهجية'],
  'rvios-testimonial': ['شهادة عميل', 'تقييم', 'اقتباس', 'رأي'],
  'rvios-whatsapp-cta': ['واتساب', 'تواصل', 'رسالة', 'دعوة للاجراء'],
  'fluid-shape-morph': ['شكل', 'تحول اشكال', 'دائرة', 'مربع', 'svg'],
  'fluid-icon-morph': ['ايقونة متحولة', 'قائمة واغلاق', 'هامبرجر', 'ايكون'],
  'fluid-menu-morph': ['قائمة منسدلة', 'درج تنقل', 'قائمة متحولة'],
  'fluid-morph-dialog': ['حوار', 'نافذة', 'دايالوج', 'منبثقة', 'modal'],
  'fluid-morph-button': ['زر متحول', 'زر تحميل', 'ارسال', 'نجاح'],
  'fluid-copy-morph': ['نسخ', 'حافظة', 'كود', 'كوبي'],
  'fluid-morph-loader': ['تحميل', 'انتظار', 'دائرة تحميل', 'لودر', 'spinner'],
  'fluid-pet': ['وكيل', 'شخصية', 'مرافق', 'وجه تفاعلي', 'عيون'],
  'fluid-bot': ['وكيل', 'بوت', 'مساعد ذكي', 'محادثة', 'شات', 'ذكاء اصطناعي'],
  'fluid-mascot': ['وكيل', 'تميمة', 'شخصية', 'نبتة', 'كوب'],
  'fluid-segmented-picker': ['تبديل', 'اختيار مقسم', 'تبويبات', 'سجمنت'],
  'fluid-pill-tabs': ['تبويبات', 'تاب', 'السنة', 'عداد'],
  'fluid-spring-switch': ['مفتاح', 'سويتش', 'تبديل', 'تشغيل وايقاف', 'toggle'],
  'fluid-spring-button': ['زر نابضي', 'زر مرن', 'فيزياء'],
  'fluid-morph-island': ['جزيرة', 'بطاقة متمددة', 'اضافة سريعة'],
  'fluid-stat-counter': ['عداد', 'رقم متحرك', 'مؤشر', 'احصائية'],
  'fluid-spring-bars': ['اعمدة بيانية', 'رسم بياني', 'مخطط اعمدة', 'تشارت'],
  'fluid-area-morph': ['مخطط مساحة', 'منحنى', 'رسم بياني', 'اتجاه'],
  'fluid-spring-calendar': ['تقويم', 'تاريخ', 'رزنامة', 'شهور', 'ايام'],
  'fluid-progress-ring': ['حلقة تقدم', 'نسبة مئوية', 'دائرة تقدم', 'اكتمال'],
  'fluid-rank-list': ['قائمة ترتيب', 'متصدرين', 'اعلى مبيعات', 'تصنيف'],
  'fluid-dashboard': ['لوحة تحكم', 'لوحة بيانات', 'داشبورد', 'تقرير'],
  'fluid-line-dots': ['مخطط خطي', 'نقاط', 'رسم بياني'],
  'fluid-donut-morph': ['مخطط دائري', 'حلقة نسب', 'دونات', 'توزيع'],
  'fluid-dot-grid': ['شبكة نقاط', 'خريطة حرارية', 'كثافة نشاط'],
  'fluid-word-cycle': ['تبديل كلمات', 'نص متحرك', 'عناوين'],
  'fluid-text-reveal': ['اظهار نص', 'كتابة متتابعة', 'حركة نص'],
  'fluid-logo-wipe': ['انتقال شاشة', 'ستارة شعار', 'ترانزيشن'],
  'fluid-island-toast': ['تنبيه', 'اشعار', 'توست', 'رسالة علوية'],
  'fluid-splash-choice': ['شاشة بداية', 'اختيار', 'ترحيب', 'سبلاش'],
  'fluid-splash-shapes': ['شاشة بداية', 'اشكال', 'مقدمة', 'سبلاش'],
  'fluid-splash-dots': ['شاشة بداية', 'نقاط', 'شعار', 'سبلاش'],
};

/**
 * Normalizes Arabic & Latin text for forgiving unified search:
 * - Removes Arabic diacritics (tashkeel) and tatweel
 * - Normalizes أ/إ/آ -> ا, ة -> ه, ى -> ي
 * - Lowercases Latin characters and collapses whitespace
 */
export function normalizeSearchText(input: string): string {
  return input
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/\s+/g, ' ')
    .trim();
}

export function resolveGallerySection(
  record: CatalogRecord,
  override?: GallerySectionId,
): GallerySectionId {
  if (override) return override;
  if (EXPLICIT_SECTION_MAP[record.id]) return EXPLICIT_SECTION_MAP[record.id];
  if (record.id.startsWith('rvios-')) return 'sections-templates';
  if (record.category === 'motion' || record.category === 'text' || record.category === 'transitions') {
    return 'motion';
  }
  if (record.category === 'effects' || record.category === 'metamorph') {
    return 'shapes-effects';
  }
  if (record.category === 'media-assets') return 'icons';
  if (record.category === 'characters' || record.category === 'ai-ui') return 'agents';
  if (record.category === 'feedback') return 'states-loading';
  if (record.category === 'data-display' || record.category === 'data') return 'tabs-cards';
  if (record.category === 'patterns' || record.category === 'splash') return 'sections-templates';
  return 'components';
}

export function deriveDependencies(
  record: CatalogRecord,
  override?: string[],
): string[] {
  if (override && override.length > 0) return override;
  const webImpl = record.implementations?.web ?? '';
  const deps = new Set<string>(['react', '@kayan-ui/tokens (kayan.css)']);
  if (webImpl.startsWith('packages/web/')) {
    deps.add('@kayan-ui/web');
  }
  if (record.id.startsWith('fluid-') || webImpl.includes('/fluid/')) {
    deps.add('@kayan-ui/fluid-motion');
  }
  return Array.from(deps);
}

export interface ResolvedWebEntry {
  record: CatalogRecord;
  section: GallerySectionId;
  meta: ComponentMetaEntry;
  previewStatus: PreviewStatus;
  /** Unique React component symbol when previewStatus === 'live'. */
  componentKey: string | null;
  /** Canonical ID when previewStatus === 'alias-reexport'. */
  canonicalId: string | null;
  /** True ONLY when a real verified live usage snippet can be copied safely. */
  canCopyCode: boolean;
  dependencies: string[];
  synonymsAr: string[];
  sourceRecord: SourceRecord | null;
  githubSourceUrl: string;
  normalizedSearchText: string;
  extensionRender?: (props: ExtensionPreviewProps) => React.ReactNode;
  isTrial: boolean;
  /** Present and true only for catalog entries that are external references. */
  referenceOnly?: boolean;
}

export interface WebRegistrySnapshot {
  entries: ResolvedWebEntry[];
  byId: Map<string, ResolvedWebEntry>;
  sections: Array<GallerySectionDefinition & { count: number; liveCount: number; implemented: boolean }>;
  stats: {
    totalWebRecords: number;
    livePreviewCount: number;
    aliasReexportCount: number;
    registeredNoPreviewCount: number;
    implementedSectionCount: number;
    unimplementedSectionCount: number;
  };
}

export function buildWebRegistry(
  extensions: WebShowcaseExtension[] = REGISTERED_WEB_EXTENSIONS,
): WebRegistrySnapshot {
  const entries: ResolvedWebEntry[] = [];
  const seenIds = new Set<string>();
  const usedComponentKeys = new Set<string>();

  const appendEntry = (
    record: CatalogRecord,
    ext?: WebShowcaseExtension,
  ) => {
    if (!record.platforms.includes('web')) return;
    if (seenIds.has(record.id)) return;
    seenIds.add(record.id);

    const baseMeta = getComponentMeta(record);
    const meta: ComponentMetaEntry = ext?.meta
      ? {
          ...baseMeta,
          ...ext.meta,
          props: ext.meta.props ?? baseMeta.props,
          controls: ext.meta.controls ?? baseMeta.controls,
          codeExample: ext.meta.codeExample ?? baseMeta.codeExample,
        }
      : baseMeta;

    let previewStatus: PreviewStatus = 'registered-no-preview';
    let componentKey: string | null = null;
    let canonicalId: string | null = null;
    let extensionRender: ((props: ExtensionPreviewProps) => React.ReactNode) | undefined;

    if (ext?.preview) {
      if (!usedComponentKeys.has(ext.preview.componentKey)) {
        previewStatus = 'live';
        componentKey = ext.preview.componentKey;
        extensionRender = ext.preview.render;
        usedComponentKeys.add(componentKey);
      }
    } else if (ALIAS_CANONICAL_MAP[record.id]) {
      previewStatus = 'alias-reexport';
      canonicalId = ALIAS_CANONICAL_MAP[record.id];
    } else if (LIVE_PREVIEW_COMPONENT_KEYS[record.id]) {
      const key = LIVE_PREVIEW_COMPONENT_KEYS[record.id];
      if (!usedComponentKeys.has(key)) {
        previewStatus = 'live';
        componentKey = key;
        usedComponentKeys.add(key);
      }
    }

    const section = resolveGallerySection(record, ext?.section);
    const sectionDef = ALL_GALLERY_SECTIONS.find((s) => s.id === section);
    const synonymsAr = Array.from(
      new Set([...(ARABIC_SYNONYMS[record.id] ?? []), ...(ext?.synonymsAr ?? [])]),
    );
    const dependencies = deriveDependencies(record, ext?.dependencies);
    const sourceRecord = getSourceRecord(record.provenance.source_id);
    const githubSourceUrl = getGitHubSourceUrl(record);
    const canCopyCode = previewStatus === 'live' && !ext?.referenceOnly;

    const rawSearch = [
      record.id,
      record.name,
      meta.titleAr,
      meta.descriptionAr,
      record.category,
      getCategoryLabelAr(record.category),
      record.kind,
      getKindLabelAr(record.kind),
      record.status,
      getStatusLabelAr(record.status),
      record.provenance.license,
      getProvenanceTypeLabelAr(record.provenance.type),
      record.provenance.source_id ?? '',
      sectionDef?.titleAr ?? '',
      componentKey ?? '',
      ...synonymsAr,
    ].join(' ');

    entries.push({
      record,
      section,
      meta,
      previewStatus,
      componentKey,
      canonicalId,
      canCopyCode,
      dependencies,
      synonymsAr,
      sourceRecord,
      githubSourceUrl,
      normalizedSearchText: normalizeSearchText(rawSearch),
      extensionRender,
      isTrial: Boolean(ext?.isTrial),
      referenceOnly: Boolean(ext?.referenceOnly),
    });
  };

  for (const record of WEB_CATALOG_RECORDS) {
    appendEntry(record);
  }
  for (const ext of extensions) {
    appendEntry(ext.record, ext);
  }

  const byId = new Map<string, ResolvedWebEntry>(entries.map((e) => [e.record.id, e]));

  const sections = ALL_GALLERY_SECTIONS.map((sec) => {
    const items = entries.filter((e) => e.section === sec.id);
    const liveCount = items.filter((e) => e.previewStatus === 'live').length;
    return {
      ...sec,
      count: items.length,
      liveCount,
      implemented: items.length > 0,
    };
  });

  const livePreviewCount = entries.filter((e) => e.previewStatus === 'live').length;
  const aliasReexportCount = entries.filter((e) => e.previewStatus === 'alias-reexport').length;
  const registeredNoPreviewCount = entries.filter(
    (e) => e.previewStatus === 'registered-no-preview',
  ).length;
  const implementedSectionCount = sections.filter((s) => s.implemented).length;

  return {
    entries,
    byId,
    sections,
    stats: {
      totalWebRecords: entries.length,
      livePreviewCount,
      aliasReexportCount,
      registeredNoPreviewCount,
      implementedSectionCount,
      unimplementedSectionCount: sections.length - implementedSectionCount,
    },
  };
}

export const WEB_REGISTRY: WebRegistrySnapshot = buildWebRegistry();

export interface GalleryFilterState {
  query: string;
  section: GallerySectionId | 'all';
  kind: string; // 'all' | 'component' | 'effect' | 'pattern'
  status: string; // 'all' | 'review' | ...
  readiness: 'all' | 'live' | 'no-preview';
}

export function filterWebEntries(
  entries: ResolvedWebEntry[],
  filters: GalleryFilterState,
): ResolvedWebEntry[] {
  const normalizedQuery = normalizeSearchText(filters.query);
  const queryTerms = normalizedQuery ? normalizedQuery.split(' ').filter(Boolean) : [];

  return entries.filter((entry) => {
    if (filters.section !== 'all' && entry.section !== filters.section) return false;
    if (filters.kind !== 'all' && entry.record.kind !== filters.kind) return false;
    if (filters.status !== 'all' && entry.record.status !== filters.status) return false;
    if (filters.readiness === 'live' && entry.previewStatus !== 'live') return false;
    if (filters.readiness === 'no-preview' && entry.previewStatus === 'live') return false;

    if (queryTerms.length > 0) {
      for (const term of queryTerms) {
        if (!entry.normalizedSearchText.includes(term)) {
          return false;
        }
      }
    }
    return true;
  });
}

export function groupEntriesByGallerySection(
  entries: ResolvedWebEntry[],
  includeUnimplemented: boolean,
): Array<{
  section: GallerySectionDefinition;
  items: ResolvedWebEntry[];
  implemented: boolean;
}> {
  const buckets = new Map<GallerySectionId, ResolvedWebEntry[]>();
  for (const entry of entries) {
    const list = buckets.get(entry.section) ?? [];
    list.push(entry);
    buckets.set(entry.section, list);
  }

  return ALL_GALLERY_SECTIONS.map((section) => {
    const items = buckets.get(section.id) ?? [];
    return {
      section,
      items,
      implemented: items.length > 0,
    };
  }).filter((group) => includeUnimplemented || group.items.length > 0);
}

export function getPreviewStatusLabelAr(status: PreviewStatus): string {
  if (status === 'live') return 'معاينة حية';
  if (status === 'alias-reexport') return 'مسجل بلا معاينة مستقلة';
  return 'مسجل بلا معاينة';
}
