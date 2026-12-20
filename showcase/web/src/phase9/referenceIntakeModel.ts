import type { GallerySectionId } from '../registry/webRegistry';
import { buildWebRegistry, filterWebEntries, WEB_REGISTRY } from '../registry/webRegistry';
import type { WebShowcaseExtension } from '../registry/extensionHook';
import { REEL_BACKLOG_126, type ReelBacklogEntry } from '../phase5/motionCatalog';

export type IntakeSourceType = 'local' | 'github' | 'video' | 'site';
export type IntakeReviewStatus = 'candidate' | 'reviewed' | 'approved';
export type IntakeOutcome =
  | 'implemented'
  | 'queued-for-review'
  | 'deferred'
  | 'blocked';

export interface ReferenceIntakeRecord {
  id: string;
  group: 'G' | 'V' | 'REEL' | 'CUSTOM';
  referenceKey: string;
  titleAr: string;
  sourceUrl: string;
  sourceType: IntakeSourceType;
  revision: string;
  codeRights: string;
  assetRights: string;
  properties: string[];
  states: string[];
  hasLivePreview: boolean;
  status: IntakeReviewStatus;
  outcome: IntakeOutcome;
  stableId?: string;
  targetRoute?: string;
  outcomeReasonAr: string;
}

export const G_REFERENCES_LEDGER: ReferenceIntakeRecord[] = [
  {
    id: 'ref-g01',
    group: 'G',
    referenceKey: 'G01',
    titleAr: 'حزمة الويب المحلية المعتمدة (@kayan-ui/web)',
    sourceUrl: 'https://github.com/KAYANSTOR/Kayan-UI/tree/main/packages/web',
    sourceType: 'local',
    revision: 'workspace-main',
    codeRights: 'Kayan proprietary (local approved)',
    assetRights: 'أصول SVG محلية مملوكة لكيان',
    properties: ['variant', 'size', 'disabled', 'dir'],
    states: ['default', 'hover', 'focus', 'disabled', 'loading'],
    hasLivePreview: true,
    status: 'approved',
    outcome: 'implemented',
    stableId: 'button',
    targetRoute: '#/gallery',
    outcomeReasonAr: 'منفّذ ومعتمد في السجل المركزي (60 سجل ويب).',
  },
  {
    id: 'ref-g02',
    group: 'G',
    referenceKey: 'G02',
    titleAr: 'سحب حافة سائل (React LiquidSwipe)',
    sourceUrl: 'https://github.com/KAYANSTOR/Kayan-UI',
    sourceType: 'github',
    revision: 'phase5-original-rtl',
    codeRights: 'تنفيذ أصيل للسلوك الملاحظ (لا نسخ لكود غير مرخّص)',
    assetRights: 'مسارات SVG هندسية أصلية',
    properties: ['durationMs', 'reducedMotion', 'actions'],
    states: ['idle', 'dragging', 'open', 'reduced-motion'],
    hasLivePreview: true,
    status: 'reviewed',
    outcome: 'implemented',
    stableId: 'g02-g03-liquid-edge',
    targetRoute: '#/gallery?section=motion',
    outcomeReasonAr: 'منفّذ في مختبر الحركة المرحلة 05 بدعم السحب واللمس ولوحة المفاتيح.',
  },
  {
    id: 'ref-g03',
    group: 'G',
    referenceKey: 'G03',
    titleAr: 'موصل إجراءات سائل (Liquid Connector)',
    sourceUrl: 'https://github.com/KAYANSTOR/Kayan-UI',
    sourceType: 'github',
    revision: 'phase5-original-rtl',
    codeRights: 'تنفيذ أصيل للسلوك الملاحظ',
    assetRights: 'مسارات SVG أصلية',
    properties: ['durationMs', 'intensity', 'onSelect'],
    states: ['idle', 'open', 'selected'],
    hasLivePreview: true,
    status: 'reviewed',
    outcome: 'implemented',
    stableId: 'g02-g03-liquid-edge',
    targetRoute: '#/gallery?section=motion',
    outcomeReasonAr: 'مدمج مع إجراءات الحافة السائلة في المرحلة 05 ومفصول عن انتقال الدخول V01.',
  },
  {
    id: 'ref-g04',
    group: 'G',
    referenceKey: 'G04',
    titleAr: 'مكوّنات البطاقات والتبويبات والأشكال والمؤثرات',
    sourceUrl: 'https://github.com/KAYANSTOR/Kayan-UI',
    sourceType: 'local',
    revision: 'phase4-verified',
    codeRights: 'تنفيذ أصيل ضمن showcase/web/src/phase4',
    assetRights: 'أقنعة وفواصل SVG أصلية',
    properties: ['variant', 'radius', 'shadow', 'effect'],
    states: ['default', 'hover', 'focus', 'disabled'],
    hasLivePreview: true,
    status: 'approved',
    outcome: 'implemented',
    stableId: 'phase4-workbench',
    targetRoute: '#/gallery?section=tabs-cards',
    outcomeReasonAr: 'منفّذ في المرحلة 04 مع 5 بطاقات و4 أشكال و7 مؤثرات وتبويبات لوحة مفاتيح موحّدة.',
  },
  {
    id: 'ref-g05',
    group: 'G',
    referenceKey: 'G05',
    titleAr: 'مكتبة Embla Carousel (23 مكوّنًا وإضافة)',
    sourceUrl: 'https://github.com/davidjerleke/embla-carousel',
    sourceType: 'github',
    revision: 'embla-carousel-react@8.6.0',
    codeRights: 'MIT License (إشعار الترخيص مضمّن)',
    assetRights: 'بطاقات SVG هندسية أصلية بلا صور خارجية',
    properties: ['direction', 'loop', 'dragFree', 'plugins'],
    states: ['idle', 'dragging', 'snapped', 'autoplay'],
    hasLivePreview: true,
    status: 'approved',
    outcome: 'implemented',
    stableId: 'embla-suite',
    targetRoute: '#/embla',
    outcomeReasonAr: 'مكتمل بجميع المكوّنات والإضافات الرسمية مع دعم RTL.',
  },
  {
    id: 'ref-g06',
    group: 'G',
    referenceKey: 'G06',
    titleAr: 'منظومة أيقونات كيان المحلية (24 أيقونة + 8 تصنيفات)',
    sourceUrl: 'https://github.com/KAYANSTOR/Kayan-UI/tree/main/packages/web',
    sourceType: 'local',
    revision: 'phase3-verified',
    codeRights: 'Kayan proprietary (local)',
    assetRights: 'مسارات SVG محلية فقط (لا اختراع لأوزان solid غير موجودة)',
    properties: ['name', 'size', 'directionalMirror'],
    states: ['default', 'rtl-mirrored'],
    hasLivePreview: true,
    status: 'approved',
    outcome: 'implemented',
    stableId: 'icons-workbench',
    targetRoute: '#/gallery?section=icons',
    outcomeReasonAr: 'منفّذ بالكامل في المرحلة 03 مع نسخ SVG وReact.',
  },
  {
    id: 'ref-g07',
    group: 'G',
    referenceKey: 'G07',
    titleAr: 'حالات الواجهة الـ 15 ومحاكاة الإلغاء وإعادة المحاولة',
    sourceUrl: 'https://github.com/KAYANSTOR/Kayan-UI',
    sourceType: 'local',
    revision: 'phase3-verified',
    codeRights: 'Kayan proprietary (local)',
    assetRights: 'مكوّنات ورموز محلية',
    properties: ['state', 'title', 'description', 'action'],
    states: ['empty', 'loading', 'error', 'offline', 'cancelled', 'retry'],
    hasLivePreview: true,
    status: 'approved',
    outcome: 'implemented',
    stableId: 'ui-states-lab',
    targetRoute: '#/gallery?section=states-loading',
    outcomeReasonAr: 'منفّذ في المرحلة 03 مع إشارات غير لونية وتجاهل النتائج المتأخرة.',
  },
  {
    id: 'ref-g08',
    group: 'G',
    referenceKey: 'G08',
    titleAr: 'حزمة أيقونات وعلامة Codava التجارية',
    sourceUrl: 'https://github.com/KAYANSTOR/Kayan-UI',
    sourceType: 'github',
    revision: 'unverified-trademark',
    codeRights: 'يتطلب التحقق من ترخيص التوزيع',
    assetRights: 'محجوب — يتطلب تفويض علامة تجارية صريح قبل التضمين أو التوزيع',
    properties: [],
    states: ['isolated'],
    hasLivePreview: false,
    status: 'candidate',
    outcome: 'blocked',
    outcomeReasonAr: 'BLOCKED — محجوب لحقوق العلامة التجارية؛ معزول بالكامل عن أيقونات النظام.',
  },
  {
    id: 'ref-g09',
    group: 'G',
    referenceKey: 'G09',
    titleAr: 'مكوّنات الوكلاء والمكتب المشترك الواحد',
    sourceUrl: 'https://github.com/KAYANSTOR/Kayan-UI',
    sourceType: 'local',
    revision: 'phase6-verified',
    codeRights: 'تنفيذ أصيل محلي ضمن phase6',
    assetRights: 'شخصيات ومشاهد SVG أصلية مصممة محليًا',
    properties: ['agentState', 'dockCorner', 'sharedOffice'],
    states: ['idle', 'listening', 'working', 'complete', 'error'],
    hasLivePreview: true,
    status: 'approved',
    outcome: 'implemented',
    stableId: 'agents-workbench',
    targetRoute: '#/gallery?section=agents',
    outcomeReasonAr: 'منفّذ في المرحلة 06 مع 5 حالات واضحة ومكتب مشترك واحد لجميع الوكلاء.',
  },
  {
    id: 'ref-g10',
    group: 'G',
    referenceKey: 'G10',
    titleAr: 'محرّك Three.js للمشاهد ثلاثية الأبعاد (تحميل كسول)',
    sourceUrl: 'https://github.com/mrdoob/three.js',
    sourceType: 'github',
    revision: 'three@0.17x (lazy import)',
    codeRights: 'MIT License (مفصول عن حقوق المجسمات)',
    assetRights: 'مجسمات إجرائية أصلية (Procedural Geometry) بلا نماذج GLTF مقلّدة',
    properties: ['scene', 'orbitAngle', 'reducedMotion'],
    states: ['webgl-active', 'static-fallback', 'reduced-motion'],
    hasLivePreview: true,
    status: 'approved',
    outcome: 'implemented',
    stableId: 'three-d-workbench',
    targetRoute: '#/gallery?section=three-d',
    outcomeReasonAr: 'يُحمّل عند الطلب فقط على مسار 3D مع صفر طلبات 3D على المسارات الأخرى.',
  },
  {
    id: 'ref-g11',
    group: 'G',
    referenceKey: 'G11',
    titleAr: 'أنماط السلة السريعة وشريط ضمان الشراء للمتاجر',
    sourceUrl: 'https://github.com/KAYANSTOR/Kayan-UI',
    sourceType: 'site',
    revision: 'phase7-original',
    codeRights: 'تنفيذ أصيل من مكوّنات كيان',
    assetRights: 'أسطح هندسية أصلية — لا أصول متاجر مرخّصة',
    properties: ['thresholdSar', 'subtotalSar', 'shimmerEnabled'],
    states: ['empty', 'progress', 'free-shipping'],
    hasLivePreview: true,
    status: 'reviewed',
    outcome: 'implemented',
    stableId: 'sf-slide-cart-drawer',
    targetRoute: '#/gallery?section=sections-templates',
    outcomeReasonAr: 'منفّذ في المرحلة 07 ضمن أنماط المتاجر الثمانية ببيانات محلية فقط.',
  },
  {
    id: 'ref-g12',
    group: 'G',
    referenceKey: 'G12',
    titleAr: 'شريط التصفية متعدد السمات للمتاجر',
    sourceUrl: 'https://github.com/KAYANSTOR/Kayan-UI',
    sourceType: 'site',
    revision: 'phase7-original',
    codeRights: 'تنفيذ أصيل من مكوّنات كيان',
    assetRights: 'مكوّنات محلية أصلية',
    properties: ['maxPrice', 'inStockOnly', 'minRating'],
    states: ['default', 'filtered'],
    hasLivePreview: true,
    status: 'reviewed',
    outcome: 'implemented',
    stableId: 'sf-filter-facet-bar',
    targetRoute: '#/gallery?section=sections-templates',
    outcomeReasonAr: 'منفّذ في المرحلة 07 بتحديث عدّاد فوري.',
  },
  {
    id: 'ref-g13',
    group: 'G',
    referenceKey: 'G13',
    titleAr: 'قوالب Atheros الإضافية المؤجّلة بقرار المالك',
    sourceUrl: 'https://builder.atheros.ai',
    sourceType: 'site',
    revision: 'paused-by-owner',
    codeRights: 'مجمّد — لا يُسمح باستيراد قوالب إضافية دون إذن جديد',
    assetRights: 'لم تُنسخ أصول خارجية جديدة',
    properties: [],
    states: ['deferred'],
    hasLivePreview: false,
    status: 'candidate',
    outcome: 'deferred',
    outcomeReasonAr: 'DEFERRED — موقوف بناءً على توجيه المالك الصريح للمراحل 07–09.',
  },
  {
    id: 'ref-g14',
    group: 'G',
    referenceKey: 'G14',
    titleAr: 'خطوط Tajawal وIBM Plex Mono + خط FoundingDay',
    sourceUrl: 'https://fonts.google.com/specimen/Tajawal',
    sourceType: 'site',
    revision: 'phase3-verified',
    codeRights: 'SIL OFL 1.1 (Tajawal & IBM Plex Mono)',
    assetRights: 'FoundingDay: محجوب (BLOCKED) لعدم إثبات حق التضمين على الويب',
    properties: ['fontFamily', 'weight', 'lineHeight'],
    states: ['loaded', 'fallback', 'blocked-font'],
    hasLivePreview: true,
    status: 'reviewed',
    outcome: 'blocked',
    stableId: 'typography-lab',
    targetRoute: '#/gallery?section=fonts',
    outcomeReasonAr: 'Tajawal وIBM Plex Mono منفّذان؛ FoundingDay محجوب (BLOCKED) حتى توثيق ترخيص الويب.',
  },
];

export const V_REFERENCES_LEDGER: ReferenceIntakeRecord[] = [
  {
    id: 'ref-v01',
    group: 'V',
    referenceKey: 'V01',
    titleAr: 'انتقال الدخول/التسجيل بإطار ثابت وقناعي SVG',
    sourceUrl: '#/gallery?section=motion',
    sourceType: 'video',
    revision: 'phase5-v01',
    codeRights: 'تنفيذ أصيل للسلوك الملاحظ',
    assetRights: 'قناعا SVG أصليان',
    properties: ['mode', 'durationMs', 'reducedMotion'],
    states: ['login', 'signup', 'transitioning'],
    hasLivePreview: true,
    status: 'approved',
    outcome: 'implemented',
    stableId: 'v01-fixed-frame-auth',
    targetRoute: '#/gallery?section=motion',
    outcomeReasonAr: 'منفّذ بتوقيت تقديري مبدئي وإطار ثابت الأبعاد.',
  },
  {
    id: 'ref-v02',
    group: 'V',
    referenceKey: 'V02',
    titleAr: 'زر يتمدّد إلى بطاقة تتبّع طلب حية',
    sourceUrl: '#/gallery?section=motion',
    sourceType: 'video',
    revision: 'phase5-v02',
    codeRights: 'تنفيذ أصيل للسلوك الملاحظ',
    assetRights: 'مكوّن React أصيل',
    properties: ['expanded', 'orderId', 'durationMs'],
    states: ['collapsed', 'expanded'],
    hasLivePreview: true,
    status: 'approved',
    outcome: 'implemented',
    stableId: 'v02-button-to-tracker',
    targetRoute: '#/gallery?section=motion',
    outcomeReasonAr: 'منفّذ بدعم العكس السلس ومفتاح Escape.',
  },
  {
    id: 'ref-v03',
    group: 'V',
    referenceKey: 'V03',
    titleAr: 'فقاعات الإجراءات الزجاجية السريعة',
    sourceUrl: '#/gallery?section=motion',
    sourceType: 'video',
    revision: 'phase5-v03',
    codeRights: 'تنفيذ أصيل',
    assetRights: 'رموز كيان الأصلية',
    properties: ['open', 'items'],
    states: ['closed', 'open', 'focused'],
    hasLivePreview: true,
    status: 'approved',
    outcome: 'implemented',
    stableId: 'v03-glass-action-bubbles',
    targetRoute: '#/gallery?section=motion',
    outcomeReasonAr: 'منفّذ مع تتابع نابضي وتركيز لوحة المفاتيح.',
  },
  {
    id: 'ref-v04',
    group: 'V',
    referenceKey: 'V04',
    titleAr: 'تفاعلات بطاقة الوكيل والوكيل العائم',
    sourceUrl: '#/gallery?section=agents',
    sourceType: 'video',
    revision: 'phase6-v04',
    codeRights: 'تنفيذ أصيل ضمن phase6',
    assetRights: 'رسوم متجهية أصلية',
    properties: ['state', 'position', 'pinned'],
    states: ['idle', 'listening', 'working', 'complete', 'error'],
    hasLivePreview: true,
    status: 'approved',
    outcome: 'implemented',
    stableId: 'agents-workbench',
    targetRoute: '#/gallery?section=agents',
    outcomeReasonAr: 'منفّذ في مختبر الوكلاء المرحلة 06 مع حماية الشريط العلوي ولوحة مفاتيح الجوال.',
  },
  {
    id: 'ref-v05',
    group: 'V',
    referenceKey: 'V05',
    titleAr: 'مؤثرات عمق التمرير والضغط التفاعلي المنتقاة',
    sourceUrl: '#/gallery?section=motion',
    sourceType: 'video',
    revision: 'phase5-v05',
    codeRights: 'تنفيذ أصيل',
    assetRights: 'CSS وReact أصليان',
    properties: ['scrollProgress', 'intensity', 'reducedMotion'],
    states: ['idle', 'scrolling', 'pressed'],
    hasLivePreview: true,
    status: 'reviewed',
    outcome: 'implemented',
    stableId: 'v05-v06-selected-effects',
    targetRoute: '#/gallery?section=motion',
    outcomeReasonAr: 'منفّذ للأجزاء ذات الأدلة البصرية الواضحة.',
  },
  {
    id: 'ref-v06',
    group: 'V',
    referenceKey: 'V06',
    titleAr: 'تموّجات Shader/Fluid-Mesh غير الموثّقة بالكامل',
    sourceUrl: '#/gallery?section=motion',
    sourceType: 'video',
    revision: 'evidence-missing',
    codeRights: 'لم يُنفّذ لغياب الدليل المرئي الكامل',
    assetRights: 'لا أصول',
    properties: [],
    states: ['blocked'],
    hasLivePreview: false,
    status: 'candidate',
    outcome: 'blocked',
    outcomeReasonAr: 'BLOCKED — أدلة الإطارات غير كافية؛ لم يتم تخمينها أو تلفيقها.',
  },
  {
    id: 'ref-v07',
    group: 'V',
    referenceKey: 'V07',
    titleAr: 'كشف دائري فاتح/داكن من نقطة النقر مع انقلاب الشمس والقمر',
    sourceUrl: '#/gallery?section=motion',
    sourceType: 'video',
    revision: 'phase5-v07',
    codeRights: 'تنفيذ أصيل',
    assetRights: 'أيقونتا الشمس والقمر الأصليتان',
    properties: ['originX', 'originY', 'reducedMotion'],
    states: ['light', 'dark', 'revealing'],
    hasLivePreview: true,
    status: 'approved',
    outcome: 'implemented',
    stableId: 'v07-radial-theme-reveal',
    targetRoute: '#/gallery?section=motion',
    outcomeReasonAr: 'منفّذ محليًا وفي زر تبديل الوضع بالشريط العلوي.',
  },
  {
    id: 'ref-v08',
    group: 'V',
    referenceKey: 'V08',
    titleAr: 'ومضة انعكاس ضوئي عابر على الأزرار (Shimmer Sweep)',
    sourceUrl: '#/gallery?section=motion',
    sourceType: 'video',
    revision: 'phase5-v08',
    codeRights: 'تنفيذ أصيل بخصائص GPU-only',
    assetRights: 'تدرّج CSS أصيل',
    properties: ['reducedMotion', 'trigger'],
    states: ['idle', 'hover', 'sweeping'],
    hasLivePreview: true,
    status: 'approved',
    outcome: 'implemented',
    stableId: 'v08-button-shimmer-sweep',
    targetRoute: '#/gallery?section=motion',
    outcomeReasonAr: 'منفّذ في مختبر الحركة وفي شريط ضمان الشراء بالمرحلة 07.',
  },
  {
    id: 'ref-v09',
    group: 'V',
    referenceKey: 'V09',
    titleAr: 'افتتاح المتجر المقسّم وملخص السلة التفاعلي',
    sourceUrl: '#/gallery?section=sections-templates',
    sourceType: 'video',
    revision: 'phase7-v09',
    codeRights: 'تنفيذ أصيل من مكوّنات كيان',
    assetRights: 'أسطح هندسية أصلية — لا صور متاجر خارجية',
    properties: ['collections', 'thresholdSar'],
    states: ['active-collection', 'free-shipping'],
    hasLivePreview: true,
    status: 'reviewed',
    outcome: 'implemented',
    stableId: 'sf-editorial-split-hero',
    targetRoute: '#/gallery?section=sections-templates',
    outcomeReasonAr: 'منفّذ في المرحلة 07 ضمن أنماط المتاجر الثمانية.',
  },
  {
    id: 'ref-v10',
    group: 'V',
    referenceKey: 'V10',
    titleAr: 'تبديل ألوان المنتج الفوري ومنشئ الباقة المتدرّج',
    sourceUrl: '#/gallery?section=sections-templates',
    sourceType: 'video',
    revision: 'phase7-v10',
    codeRights: 'تنفيذ أصيل من مكوّنات كيان',
    assetRights: 'عينات ألوان محلية أصلية',
    properties: ['swatches', 'tiers'],
    states: ['swatch-selected', 'tier-unlocked'],
    hasLivePreview: true,
    status: 'reviewed',
    outcome: 'implemented',
    stableId: 'sf-quick-swatch-grid',
    targetRoute: '#/gallery?section=sections-templates',
    outcomeReasonAr: 'منفّذ في المرحلة 07 مع حساب فوري للخصم المتدرّج.',
  },
  {
    id: 'ref-v11',
    group: 'V',
    referenceKey: 'V11',
    titleAr: 'شريط خيارات تفاصيل المنتج ومتتبع مراحل الشحنة',
    sourceUrl: '#/gallery?section=sections-templates',
    sourceType: 'video',
    revision: 'phase7-v11',
    codeRights: 'تنفيذ أصيل من مكوّنات كيان',
    assetRights: 'مكوّنات محلية أصلية',
    properties: ['sizes', 'outOfStock', 'activeStep'],
    states: ['available', 'out-of-stock', 'tracking-step'],
    hasLivePreview: true,
    status: 'reviewed',
    outcome: 'implemented',
    stableId: 'sf-sticky-variant-pdp',
    targetRoute: '#/gallery?section=sections-templates',
    outcomeReasonAr: 'منفّذ في المرحلة 07 دون ربط ببوابة دفع أو شحن حقيقية.',
  },
  {
    id: 'ref-v12',
    group: 'V',
    referenceKey: 'V12',
    titleAr: 'عارض المنتج الدوّار ومشهد المكتب ثلاثي الأبعاد',
    sourceUrl: '#/gallery?section=three-d',
    sourceType: 'video',
    revision: 'phase6-v12',
    codeRights: 'Three.js MIT + React أصيل',
    assetRights: 'مجسمات إجرائية أصلية مع بديل SVG ثابت',
    properties: ['scene', 'orbitAngle', 'webglFallback'],
    states: ['3d-interactive', 'static-fallback'],
    hasLivePreview: true,
    status: 'approved',
    outcome: 'implemented',
    stableId: 'three-d-workbench',
    targetRoute: '#/gallery?section=three-d',
    outcomeReasonAr: 'منفّذ بالتحميل الكسول ودعم لوحة المفاتيح وتقليل الحركة.',
  },
  {
    id: 'ref-v13',
    group: 'V',
    referenceKey: 'V13',
    titleAr: 'صور متاجر تجارية وتدفقات دفع مغلقة خارجية',
    sourceUrl: 'unavailable://external-commercial-store',
    sourceType: 'site',
    revision: 'out-of-scope',
    codeRights: 'مغلق المصدر — غير مصرح بتقليده',
    assetRights: 'صور مرخّصة لطرف ثالث — ممنوع نسخها',
    properties: [],
    states: ['deferred'],
    hasLivePreview: false,
    status: 'candidate',
    outcome: 'deferred',
    outcomeReasonAr: 'DEFERRED — لا تُنسخ الأصول التجارية المرخّصة ولا تُخترع وظائف دفع مغلقة.',
  },
  {
    id: 'ref-v14',
    group: 'V',
    referenceKey: 'V14',
    titleAr: 'مرجع ملحق الجرد العربي المرافق (Kayan-UI-Studio-Execution-AR.md)',
    sourceUrl: 'missing://Kayan-UI-Studio-Execution-AR.md',
    sourceType: 'site',
    revision: 'not-attached-in-workspace',
    codeRights: 'غير مرفق في مساحة العمل الحالية',
    assetRights: 'غير متاح للتحقق المباشر',
    properties: [],
    states: ['blocked'],
    hasLivePreview: false,
    status: 'candidate',
    outcome: 'blocked',
    outcomeReasonAr:
      'BLOCKED — ملف المرجع المرافق غير مرفق داخل مساحة العمل؛ سُجّل بشفافية بدل تلفيق محتواه.',
  },
];

export function mapReelEntryToIntakeRecord(entry: ReelBacklogEntry): ReferenceIntakeRecord {
  const isImplemented =
    Boolean(entry.targetRoute) &&
    (entry.classification === 'already-implemented' ||
      entry.classification === 'permitted-code' ||
      entry.classification === 'visual-reference');

  const outcome: IntakeOutcome = isImplemented
    ? 'implemented'
    : entry.classification === 'visual-reference'
      ? 'queued-for-review'
      : 'blocked';

  return {
    id: `ref-reel-${entry.id.toLowerCase()}`,
    group: 'REEL',
    referenceKey: entry.id,
    titleAr: entry.titleAr,
    sourceUrl: entry.targetRoute ?? 'appendix://reels-126',
    sourceType: entry.classification === 'already-implemented' ? 'local' : 'video',
    revision: entry.refTag,
    codeRights:
      entry.classification === 'already-implemented'
        ? 'Kayan local approved'
        : entry.classification === 'permitted-code'
          ? 'Permitted OSS / original RTL'
          : 'لم يُتحقّق من الكود بعد',
    assetRights:
      outcome === 'implemented'
        ? 'أصول محلية أو متجهية أصلية'
        : 'بانتظار فحص الأصول والحقوق قبل البناء',
    properties: outcome === 'implemented' ? ['durationMs', 'reducedMotion'] : [],
    states: outcome === 'implemented' ? ['idle', 'playing', 'reduced-motion'] : [outcome],
    hasLivePreview: outcome === 'implemented',
    status: outcome === 'implemented' ? 'reviewed' : 'candidate',
    outcome,
    stableId: outcome === 'implemented' ? entry.id.toLowerCase() : undefined,
    targetRoute: entry.targetRoute,
    outcomeReasonAr: entry.noteAr,
  };
}

export const REEL_126_INTAKE_LEDGER: ReferenceIntakeRecord[] = REEL_BACKLOG_126.map(
  mapReelEntryToIntakeRecord,
);

export const COMPLETE_REFERENCE_LEDGER: ReferenceIntakeRecord[] = [
  ...G_REFERENCES_LEDGER,
  ...V_REFERENCES_LEDGER,
  ...REEL_126_INTAKE_LEDGER,
];

export function summarizeReferenceLedger(records: ReferenceIntakeRecord[] = COMPLETE_REFERENCE_LEDGER) {
  const byOutcome: Record<IntakeOutcome, number> = {
    implemented: 0,
    'queued-for-review': 0,
    deferred: 0,
    blocked: 0,
  };
  for (const r of records) {
    byOutcome[r.outcome] += 1;
  }
  return {
    total: records.length,
    gCount: records.filter((r) => r.group === 'G').length,
    vCount: records.filter((r) => r.group === 'V').length,
    reelCount: records.filter((r) => r.group === 'REEL').length,
    ...byOutcome,
  };
}

export interface CandidateRegistrationDraft {
  id: string;
  titleAr: string;
  nameEn: string;
  section: GallerySectionId;
  sourceUrl: string;
  sourceType: IntakeSourceType;
  referenceKey: string;
  revision: string;
  codeRights: string;
  assetRights: string;
  properties: string[];
  states: string[];
  hasLivePreview: boolean;
}

/**
 * Registers a candidate intake record via the SINGLE authoritative extension hook
 * (`buildWebRegistry`) without mutating catalog/components.json and strictly keeping
 * `status: 'candidate'` (importing/registering NEVER auto-approves or distributes it).
 */
export function registerCandidateThroughSingleHook(draft: CandidateRegistrationDraft): {
  intakeRecord: ReferenceIntakeRecord;
  registryTotalCount: number;
  baseTotalCount: number;
  discoveredBySearch: boolean;
  foundEntryId: string | null;
} {
  const safeId = draft.id
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, '-');

  const intakeRecord: ReferenceIntakeRecord = {
    id: `intake-${safeId}`,
    group: 'CUSTOM',
    referenceKey: draft.referenceKey.trim() || 'CANDIDATE',
    titleAr: draft.titleAr.trim(),
    sourceUrl: draft.sourceUrl.trim(),
    sourceType: draft.sourceType,
    revision: draft.revision.trim() || 'unpinned',
    codeRights: draft.codeRights.trim(),
    assetRights: draft.assetRights.trim(),
    properties: draft.properties,
    states: draft.states,
    hasLivePreview: draft.hasLivePreview,
    status: 'candidate', // NEVER auto-approved on intake
    outcome: draft.hasLivePreview ? 'queued-for-review' : 'deferred',
    stableId: safeId,
    outcomeReasonAr:
      'تم التسجيل كمرشّح (candidate) عبر وصلة التسجيل الموحّدة — الاستيراد لا يعني الاعتماد أو التوزيع.',
  };

  const extension: WebShowcaseExtension = {
    record: {
      id: safeId,
      name: draft.nameEn.trim() || safeId,
      kind: 'component',
      category: draft.section,
      status: 'experimental',
      platforms: ['web'],
      implementations: {
        web: `candidate://${safeId}@${intakeRecord.revision}`,
      },
      states: draft.states.length > 0 ? draft.states : ['default'],
      variants: ['candidate'],
      supports: {
        rtl: true,
        light: true,
        dark: true,
        reduced_motion: true,
        keyboard: true,
      },
      provenance: {
        type: draft.sourceType === 'local' ? 'original' : 'rebuilt',
        source_id: `intake:${intakeRecord.referenceKey}:${intakeRecord.revision}`,
        license: `${draft.codeRights} | Assets: ${draft.assetRights}`,
        attribution_required: true,
      },
    },
    section: draft.section,
    meta: {
      titleAr: draft.titleAr.trim(),
      descriptionAr: `مرشّح قيد المراجعة (${intakeRecord.referenceKey}) — ${draft.codeRights}`,
      props: draft.properties.map((p) => ({
        name: p,
        type: 'string',
        descriptionAr: 'خاصية مصرّح بها في سجل الاستقبال',
      })),
      codeExample: () => `// Candidate only (not approved for distribution)\n// ID: ${safeId}`,
    },
    preview: draft.hasLivePreview
      ? {
          componentKey: `Candidate_${safeId}`,
          render: () => null,
        }
      : undefined,
    isTrial: true,
  };

  const extendedRegistry = buildWebRegistry([extension]);
  const searchHits = filterWebEntries(extendedRegistry.entries, {
    query: draft.titleAr.trim(),
    section: 'all',
    kind: 'all',
    status: 'all',
    readiness: 'all',
  });

  const found = extendedRegistry.byId.get(safeId);

  return {
    intakeRecord,
    registryTotalCount: extendedRegistry.entries.length,
    baseTotalCount: WEB_REGISTRY.entries.length,
    discoveredBySearch: searchHits.some((e) => e.record.id === safeId),
    foundEntryId: found?.record.id ?? null,
  };
}

export interface HandoffDocSection {
  id: string;
  titleAr: string;
  pointsAr: string[];
}

export const HANDOFF_DOCS_SECTIONS: HandoffDocSection[] = [
  {
    id: 'intake',
    titleAr: '١. آلية استقبال المكوّنات (Single Registry Hook)',
    pointsAr: [
      'يعتمد المعرض والاستوديو على سجل واحد فقط: WEB_REGISTRY المبني من catalog/components.json مع وصلة التسجيل الموحّدة buildWebRegistry / extensionHook.ts.',
      'تسجيل عنصر جديد مع معاينة متاحة يُظهره تلقائيًا في البحث وعدّادات الأقسام دون تعديل قوائم المعرض يدويًا.',
      'حالة العنصر المستورد تبدأ دائمًا بـ candidate (مرشّح) ولا يُعتمد أو يُوزّع تلقائيًا إلا بعد مراجعة بشرية صريحة.',
    ],
  },
  {
    id: 'verification',
    titleAr: '٢. التحقق من المصدر وتثبيت الإصدار',
    pointsAr: [
      'أولوية التنفيذ: التنفيذ المحلي في packages/web أولًا، ثم كود مفتوح المصدر مرخّص ومثبّت على إصدار معروف (مثل Embla وThree.js)، ثم تنفيذ أصيل للسلوك الملاحظ.',
      'كل سجل استقبال يوثّق sourceUrl وsourceType وreferenceKey وrevision والخصائص والحالات المدعومة فعليًا.',
    ],
  },
  {
    id: 'licensing',
    titleAr: '٣. فصل فحص حقوق الكود والخطوط والأيقونات و3D',
    pointsAr: [
      'تُفحص حقوق الكود (codeRights) بشكل منفصل تمامًا عن حقوق الأصول المرئية والخطوط والأيقونات والنماذج ثلاثية الأبعاد (assetRights).',
      'الحالات المحجوبة صراحةً: أيقونات/علامة Codava (G08) وخط FoundingDay (G14) ومقاطع V06/V14 غير الموثّقة بصريًا.',
      'يُحظر تجاوز الدفع أو تسجيل الدخول أو نسخ أصول المتاجر المرخّصة أو بيانات العملاء الحقيقية.',
    ],
  },
  {
    id: 'scope-backlog',
    titleAr: '٤. نطاق التسليم والأعمال المؤجّلة والمتبقية',
    pointsAr: [
      'جميع التغييرات محصورة داخل showcase/web/ فقط؛ ملفات Flutter وDart وpackages/ وtokens/ وcatalog/components.json لم تُمسّ إطلاقًا.',
      'الأعمال المؤجّلة/المحجوبة موثّقة في جدول G01–G14 وV01–V14 وسجل الـ 126 مقطعًا بأسباب واضحة بدل تلفيق أدلة ناقصة.',
    ],
  },
];
