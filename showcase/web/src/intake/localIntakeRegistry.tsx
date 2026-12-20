import React from 'react';
import type { GallerySectionId, ResolvedWebEntry } from '../registry/webRegistry';
import { normalizeSearchText } from '../registry/webRegistry';
import type { GalleryMotionProfile, PreviewDemoState } from '../components/galleryMotionModel';
import {
  CONTROLS_INTAKE_IDS,
  ControlsIntakePreview,
} from './previews/ControlsIntakePreviews';
import {
  CARDS_MOTION_EFFECTS_INTAKE_IDS,
  CardsMotionEffectsIntakePreview,
} from './previews/CardsMotionEffectsPreviews';
import {
  TEMPLATES_INTAKE_IDS,
  TemplatesIntakePreview,
} from './previews/TemplatesIntakePreviews';

interface LocalIntakeBlueprint {
  id: string;
  reelIndices: number[];
  nameEn: string;
  titleAr: string;
  descriptionAr: string;
  section: GallerySectionId;
  kind: 'component' | 'effect' | 'pattern';
  category: string;
  intervalMs: number;
  steps: number;
  file: string;
}

const F_CONTROLS = 'showcase/web/src/intake/previews/ControlsIntakePreviews.tsx';
const F_CARDS_FX = 'showcase/web/src/intake/previews/CardsMotionEffectsPreviews.tsx';
const F_TEMPLATES = 'showcase/web/src/intake/previews/TemplatesIntakePreviews.tsx';

export const LOCAL_INTAKE_BLUEPRINTS: LocalIntakeBlueprint[] = [
  // Components (13)
  {
    id: 'xr-dotmatrix-theme-switch',
    reelIndices: [1],
    nameEn: 'DotMatrixThemeSwitch',
    titleAr: 'مفتاح شمس وقمر بنقاط LED',
    descriptionAr: 'مفتاح تبديل غائر يحوّل مصفوفة نقاط LED بين الشمس الدافئة والقمر الليلي.',
    section: 'components',
    kind: 'component',
    category: 'primitives',
    intervalMs: 2400,
    steps: 2,
    file: F_CONTROLS,
  },
  {
    id: 'xr-pixel-otp-verify',
    reelIndices: [7],
    nameEn: 'PixelOtpVerify',
    titleAr: 'تحقق OTP بنمط 8-بت بكسل',
    descriptionAr: 'خانات رمز تحقق بمصفوفة نقطية تتحوّل عند الاكتمال إلى علامة صح بكسلية مضيئة.',
    section: 'components',
    kind: 'component',
    category: 'forms',
    intervalMs: 1700,
    steps: 5,
    file: F_CONTROLS,
  },
  {
    id: 'xr-payment-checkout-morph',
    reelIndices: [9],
    nameEn: 'PaymentCheckoutMorph',
    titleAr: 'دفع متحوّل إلى إيصال تأكيد',
    descriptionAr: 'بطاقة خطة دفع مدمجة تنتقل من المراجعة والمعالجة إلى إيصال تأكيد مفصّل.',
    section: 'components',
    kind: 'component',
    category: 'commerce',
    intervalMs: 2600,
    steps: 3,
    file: F_CONTROLS,
  },
  {
    id: 'xr-file-drop-upload',
    reelIndices: [12],
    nameEn: 'FileDropUpload',
    titleAr: 'زر رفع بإسقاط ملف وامتلاء سائل',
    descriptionAr: 'كبسولة رفع ملفات تفاعلية تُسقِط مستندًا وتملأ الزر تدريجيًا حتى الاكتمال.',
    section: 'components',
    kind: 'component',
    category: 'forms',
    intervalMs: 2300,
    steps: 3,
    file: F_CONTROLS,
  },
  {
    id: 'xr-curved-glass-sidebar',
    reelIndices: [17],
    nameEn: 'CurvedGlassSidebar',
    titleAr: 'شريط جانبي زجاجي منحني',
    descriptionAr: 'شريط تنقّل جانبي زجاجي قابل للطي يتمدّد بين كبسولة أيقونات وقائمة كاملة.',
    section: 'components',
    kind: 'component',
    category: 'navigation',
    intervalMs: 2500,
    steps: 4,
    file: F_CONTROLS,
  },
  {
    id: 'xr-glass-nav-radial-dial',
    reelIndices: [24],
    nameEn: 'GlassNavRadialDial',
    titleAr: 'تنقّل زجاجي بمروحة إجراءات دائرية',
    descriptionAr: 'شريط تبويبات زجاجي علوي مع زر محوري يفتح مروحة إجراءات مقوّسة.',
    section: 'components',
    kind: 'component',
    category: 'navigation',
    intervalMs: 2400,
    steps: 4,
    file: F_CONTROLS,
  },
  {
    id: 'xr-glass-otp-portal',
    reelIndices: [28, 32],
    nameEn: 'GlassOtpPortal',
    titleAr: 'بوابة OTP زجاجية مع تحقّق ماسي',
    descriptionAr: 'شعار زجاجي يتوسّع لإدخال 4 خانات OTP ثم يدوّرها في تشكيل ماسي أخضر عند النجاح (#028 + تحديث #032).',
    section: 'components',
    kind: 'component',
    category: 'forms',
    intervalMs: 2500,
    steps: 3,
    file: F_CONTROLS,
  },
  {
    id: 'xr-glass-navbar-pill',
    reelIndices: [35],
    nameEn: 'GlassNavbarPill',
    titleAr: 'شريط علوي زجاجي عائم',
    descriptionAr: 'شريط تنقّل علوي شفاف بمؤشّر كبسولي منزلق وزر دعوة للإجراء.',
    section: 'components',
    kind: 'component',
    category: 'navigation',
    intervalMs: 2100,
    steps: 4,
    file: F_CONTROLS,
  },
  {
    id: 'xr-glass-editorial-menu',
    reelIndices: [38],
    nameEn: 'GlassEditorialMenu',
    titleAr: 'قائمة زجاجية تحريرية متدرّجة التركيز',
    descriptionAr: 'قائمة تنقّل زجاجية عمودية تُبرز العنصر النشط بنقطة مضيئة وتخفت بقية العناصر.',
    section: 'components',
    kind: 'component',
    category: 'navigation',
    intervalMs: 2200,
    steps: 4,
    file: F_CONTROLS,
  },
  {
    id: 'xr-glass-card-checkout',
    reelIndices: [60],
    nameEn: 'GlassCardCheckout',
    titleAr: 'دفع زجاجي ببطاقة افتراضية حيّة',
    descriptionAr: 'واجهة إتمام دفع تجريبية تجمع بطاقة ائتمان زجاجية متفاعلة مع حقول الإدخال.',
    section: 'components',
    kind: 'component',
    category: 'commerce',
    intervalMs: 2500,
    steps: 3,
    file: F_CONTROLS,
  },
  {
    id: 'xr-organic-fluid-buttons',
    reelIndices: [72],
    nameEn: 'OrganicFluidButtons',
    titleAr: 'أزرار عضوية بحواف سائلة متمدّدة',
    descriptionAr: 'مجموعة أزرار كبسولية لامعة بتفاعل تمدّد سطحي عضوي وتوهّج لمسي.',
    section: 'components',
    kind: 'component',
    category: 'primitives',
    intervalMs: 2200,
    steps: 2,
    file: F_CONTROLS,
  },
  {
    id: 'xr-glass-login-portal',
    reelIndices: [79],
    nameEn: 'GlassLoginPortal',
    titleAr: 'بوابة تسجيل دخول زجاجية متحوّلة',
    descriptionAr: 'أيقونة زجاجية زرقاء تنفتح بسلاسة إلى بطاقة تسجيل دخول زجاجية متكاملة.',
    section: 'components',
    kind: 'component',
    category: 'forms',
    intervalMs: 2700,
    steps: 2,
    file: F_CONTROLS,
  },
  {
    id: 'xr-magnifying-floating-dock',
    reelIndices: [93],
    nameEn: 'MagnifyingFloatingDock',
    titleAr: 'رصيف أيقونات عائم بتكبير انسيابي',
    descriptionAr: 'رصيف تنقّل سفلي يرفع الأيقونة النشطة ويكبّر المجاورين بتدرّج نابضي.',
    section: 'components',
    kind: 'component',
    category: 'navigation',
    intervalMs: 2000,
    steps: 5,
    file: F_CONTROLS,
  },

  // Tabs & Cards (6)
  {
    id: 'xr-particle-card-carousel',
    reelIndices: [19],
    nameEn: 'ParticleCardCarousel',
    titleAr: 'كاروسل بطاقات بتبدّد جسيمي',
    descriptionAr: 'كاروسل بطاقات مؤشرات متدرّجة تنتقل بحواف نقطية متبدّدة.',
    section: 'tabs-cards',
    kind: 'component',
    category: 'data-display',
    intervalMs: 2500,
    steps: 3,
    file: F_CARDS_FX,
  },
  {
    id: 'xr-multi-dock-nav-tabs',
    reelIndices: [46],
    nameEn: 'MultiDockNavTabs',
    titleAr: 'تبويبات وأرصفة تنقّل ثلاثية الأنماط',
    descriptionAr: 'مقارنة تفاعلية لثلاثة أنماط تبويبات زجاجية وكبسولية متزامنة.',
    section: 'tabs-cards',
    kind: 'component',
    category: 'navigation',
    intervalMs: 2200,
    steps: 4,
    file: F_CARDS_FX,
  },
  {
    id: 'xr-wardrobe-rail-selector',
    reelIndices: [71],
    nameEn: 'WardrobeRailSelector',
    titleAr: 'علاّقة عرض أزياء أفقية تفاعلية',
    descriptionAr: 'خزانة ملابس رقمية تبرز القطعة المختارة على علاّقة أفقية بتصاميم هندسية أصلية.',
    section: 'tabs-cards',
    kind: 'pattern',
    category: 'commerce',
    intervalMs: 2300,
    steps: 4,
    file: F_CARDS_FX,
  },
  {
    id: 'xr-glass-coverflow-carousel',
    reelIndices: [92],
    nameEn: 'GlassCoverflowCarousel',
    titleAr: 'كاروسل كوفرفلو زجاجي ثلاثي الأبعاد',
    descriptionAr: 'عرض بطاقات زجاجية مائلة على الجانبين مع إبراز البطاقة الوسطى.',
    section: 'tabs-cards',
    kind: 'component',
    category: 'data-display',
    intervalMs: 2400,
    steps: 3,
    file: F_CARDS_FX,
  },
  {
    id: 'xr-interactive-pricing-cards',
    reelIndices: [113],
    nameEn: 'InteractivePricingCards',
    titleAr: 'بطاقات تسعير متوهّجة ومرتفعة',
    descriptionAr: 'بطاقات خطط تسعير تتوهّج حدود البطاقة المحدّدة منها وترتفع بسلاسة.',
    section: 'tabs-cards',
    kind: 'component',
    category: 'commerce',
    intervalMs: 2600,
    steps: 2,
    file: F_CARDS_FX,
  },
  {
    id: 'xr-fly-to-cart-card',
    reelIndices: [126],
    nameEn: 'FlyToCartCard',
    titleAr: 'بطاقة منتج بإضافة طائرة إلى السلة',
    descriptionAr: 'تفاعل إضافة منتج يرسل شارة إلى عدّاد السلة ويحوّل الزر إلى «تمت الإضافة ✓».',
    section: 'tabs-cards',
    kind: 'component',
    category: 'commerce',
    intervalMs: 2500,
    steps: 2,
    file: F_CARDS_FX,
  },

  // States & Loading (1)
  {
    id: 'xr-hoop-shot-upload',
    reelIndices: [97],
    nameEn: 'HoopShotUpload',
    titleAr: 'مؤشّر رفع ملفات برمية سلة',
    descriptionAr: 'تغذية بصرية مرحة تُسقِط الملف في قوس داخل شبكة سلة تهتز مع تحديث العدّاد.',
    section: 'states-loading',
    kind: 'component',
    category: 'feedback',
    intervalMs: 2300,
    steps: 2,
    file: F_CARDS_FX,
  },

  // Motion (2)
  {
    id: 'xr-thermal-receipt-printer',
    reelIndices: [95],
    nameEn: 'ThermalReceiptPrinter',
    titleAr: 'طباعة وقصّ إيصال حراري متحرك',
    descriptionAr: 'محاكاة بصرية صامتة لإخراج إيصال ورقي مسنّن من منفذ طابعة حرارية مع حركة القصّ.',
    section: 'motion',
    kind: 'effect',
    category: 'motion',
    intervalMs: 2400,
    steps: 3,
    file: F_CARDS_FX,
  },
  {
    id: 'xr-hanging-lanyard-badge',
    reelIndices: [112],
    nameEn: 'HangingLanyardBadge',
    titleAr: 'بطاقة تعريف معلّقة بفيزياء البندول',
    descriptionAr: 'بطاقة عضو/متحدّث معلّقة بشريط علوي تتأرجح بسلاسة مخمّدة مع لمعان سطحي.',
    section: 'motion',
    kind: 'effect',
    category: 'motion',
    intervalMs: 2100,
    steps: 3,
    file: F_CARDS_FX,
  },

  // Shapes & Effects (3)
  {
    id: 'xr-tactile-leather-panel',
    reelIndices: [13],
    nameEn: 'TactileLeatherPanel',
    titleAr: 'لوحة جلدية مطرّزة مجسّمة',
    descriptionAr: 'سطح تفاعلي يحاكي خامة الجلد المطرّز بغرز متقطّعة وورق محفور بظلال ناعمة.',
    section: 'shapes-effects',
    kind: 'effect',
    category: 'effects',
    intervalMs: 2600,
    steps: 3,
    file: F_CARDS_FX,
  },
  {
    id: 'xr-claymorphism-cards',
    reelIndices: [62],
    nameEn: 'ClaymorphismCards',
    titleAr: 'بطاقات صلصالية ثلاثية الأبعاد',
    descriptionAr: 'بطاقات منتفخة ناعمة بأسلوب Claymorphism مع إضاءة داخلية وظلال دافئة.',
    section: 'shapes-effects',
    kind: 'effect',
    category: 'effects',
    intervalMs: 2600,
    steps: 2,
    file: F_CARDS_FX,
  },
  {
    id: 'xr-particle-sphere-effect',
    reelIndices: [90],
    nameEn: 'ParticleSphereEffect',
    titleAr: 'كرة جسيمات مضيئة قابلة للتبدّد',
    descriptionAr: 'مؤثّر جسيمات متجهي خفيف يتبدّد إلى سحابة مضيئة ثم يتجمّع في كرة متناسقة.',
    section: 'shapes-effects',
    kind: 'effect',
    category: 'effects',
    intervalMs: 2500,
    steps: 2,
    file: F_CARDS_FX,
  },

  // Agents (2)
  {
    id: 'xr-ai-orb-dashboard',
    reelIndices: [11],
    nameEn: 'AiOrbDashboard',
    titleAr: 'كرة ذكاء اصطناعي تتوسّع للوحة تحليلات',
    descriptionAr: 'كرة مساعد ذكي نابضة تنفتح مباشرة إلى لوحة مؤشرات وأداء فوري.',
    section: 'agents',
    kind: 'pattern',
    category: 'ai-ui',
    intervalMs: 2800,
    steps: 2,
    file: F_CARDS_FX,
  },
  {
    id: 'xr-mascot-peek-login',
    reelIndices: [114],
    nameEn: 'MascotPeekLogin',
    titleAr: 'نموذج دخول بشخصيات تفاعلية',
    descriptionAr: 'ثلاث شخصيات هندسية أصلية تتابع حقل البريد وتُغمض أعينها عند التركيز على كلمة المرور.',
    section: 'agents',
    kind: 'pattern',
    category: 'characters',
    intervalMs: 2500,
    steps: 2,
    file: F_CARDS_FX,
  },

  // Sections & Templates (11)
  {
    id: 'xr-analytics-dashboard-shell',
    reelIndices: [2],
    nameEn: 'AnalyticsDashboardShell',
    titleAr: 'لوحة تحليلات متعددة العروض',
    descriptionAr: 'تخطيط لوحة قياس فاتحة تنتقل بسلاسة بين النظرة العامة والبيانات الفورية.',
    section: 'sections-templates',
    kind: 'pattern',
    category: 'patterns',
    intervalMs: 2600,
    steps: 2,
    file: F_TEMPLATES,
  },
  {
    id: 'xr-interactive-footer',
    reelIndices: [4],
    nameEn: 'InteractiveFooter',
    titleAr: 'تذييل تحريري متحرك بشعار بارز',
    descriptionAr: 'تذييل زجاجي أنيق بشعار عريض وأقراص روابط تتفاعل عند التمرير والتحديد.',
    section: 'sections-templates',
    kind: 'pattern',
    category: 'patterns',
    intervalMs: 2300,
    steps: 3,
    file: F_TEMPLATES,
  },
  {
    id: 'xr-glass-pipeline-dashboard',
    reelIndices: [5],
    nameEn: 'GlassPipelineDashboard',
    titleAr: 'لوحة زجاجية ومسار صفقات',
    descriptionAr: 'لوحة داكنة شفافة تبدّل بين مقياس الأداء وأعمدة مسار الصفقات (Pipeline).',
    section: 'sections-templates',
    kind: 'pattern',
    category: 'patterns',
    intervalMs: 2700,
    steps: 2,
    file: F_TEMPLATES,
  },
  {
    id: 'xr-spatial-shelf-commerce',
    reelIndices: [14],
    nameEn: 'SpatialShelfCommerce',
    titleAr: 'رفوف متجر مكانية ومعاينة منتج',
    descriptionAr: 'عرض رفوف متجر بمنظور عمق ينتقل إلى معاينة منتج مكبّرة وتفاصيل السلة.',
    section: 'sections-templates',
    kind: 'pattern',
    category: 'patterns',
    intervalMs: 2800,
    steps: 2,
    file: F_TEMPLATES,
  },
  {
    id: 'xr-finance-aperture-dashboard',
    reelIndices: [36],
    nameEn: 'FinanceApertureDashboard',
    titleAr: 'لوحة مالية بافتتاحية عدسة دائرية',
    descriptionAr: 'عدسة دائرية تنفتح لتكشف ملخّص الرصيد المتاح ومقياس حد الإنفاق الشهري.',
    section: 'sections-templates',
    kind: 'pattern',
    category: 'patterns',
    intervalMs: 2800,
    steps: 2,
    file: F_TEMPLATES,
  },
  {
    id: 'xr-lamp-pull-login',
    reelIndices: [44],
    nameEn: 'LampPullLogin',
    titleAr: 'تسجيل دخول بإضاءة مصباح يُسحب حبله',
    descriptionAr: 'مصباح أرضي يضيء مخروط ضوء دافئ يكشف بطاقة تسجيل الدخول الزجاجية بجواره.',
    section: 'sections-templates',
    kind: 'pattern',
    category: 'patterns',
    intervalMs: 2800,
    steps: 2,
    file: F_TEMPLATES,
  },
  {
    id: 'xr-liquid-glass-hero',
    reelIndices: [51],
    nameEn: 'LiquidGlassHero',
    titleAr: 'افتتاحية زجاج سائل وطبقات ضوئية',
    descriptionAr: 'قسم افتتاحي زجاجي عائم فوق شرائط ضوئية متموّجة مع شريط علوي وزر إجراء.',
    section: 'sections-templates',
    kind: 'pattern',
    category: 'patterns',
    intervalMs: 2700,
    steps: 2,
    file: F_TEMPLATES,
  },
  {
    id: 'xr-editorial-portfolio-switcher',
    reelIndices: [66],
    nameEn: 'EditorialPortfolioSwitcher',
    titleAr: 'معرض أعمال بتبديل أوضاع العرض',
    descriptionAr: 'تخطيط معرض تحريري بسيط يبدّل الشريط بين أوضاع العرض والقائمة والمنزلق.',
    section: 'sections-templates',
    kind: 'pattern',
    category: 'patterns',
    intervalMs: 2400,
    steps: 3,
    file: F_TEMPLATES,
  },
  {
    id: 'xr-split-auth-otp-flow',
    reelIndices: [84],
    nameEn: 'SplitAuthOtpFlow',
    titleAr: 'تدفّق دخول مقسّم يتّصل بتحقق OTP',
    descriptionAr: 'نموذج دخول مقسّم ببطاقة مؤشرات جانبية ينتقل بانسيابية إلى خطوة رمز التحقق.',
    section: 'sections-templates',
    kind: 'pattern',
    category: 'patterns',
    intervalMs: 2700,
    steps: 2,
    file: F_TEMPLATES,
  },
  {
    id: 'xr-glass-chat-workspace',
    reelIndices: [89],
    nameEn: 'GlassChatWorkspace',
    titleAr: 'مساحة محادثات زجاجية تفاعلية',
    descriptionAr: 'واجهة محادثات شفافة بقائمة جلسات وفقاعات رسائل ومؤشّر كتابة نابض.',
    section: 'sections-templates',
    kind: 'pattern',
    category: 'patterns',
    intervalMs: 2600,
    steps: 2,
    file: F_TEMPLATES,
  },
  {
    id: 'xr-culinary-glide-hero',
    reelIndices: [101],
    nameEn: 'CulinaryGlideHero',
    titleAr: 'افتتاحية مطعم متحركة بانزلاق الطبق',
    descriptionAr: 'قسم افتتاحي لمطعم ينزلق فيه طبق تقديم متجهي أصلي مع تبديل الوجبات.',
    section: 'sections-templates',
    kind: 'pattern',
    category: 'patterns',
    intervalMs: 2600,
    steps: 2,
    file: F_TEMPLATES,
  },
];

export const LOCAL_INTAKE_ENTRIES: ResolvedWebEntry[] = LOCAL_INTAKE_BLUEPRINTS.map((bp) => {
  const refLabel = bp.reelIndices.map((n) => `#${String(n).padStart(3, '0')}`).join(' + ');
  const record = {
    id: bp.id,
    name: bp.nameEn,
    kind: bp.kind,
    category: bp.category,
    platforms: ['web'],
    status: 'review',
    states: ['default', 'active', 'reduced-motion'],
    variants: ['standard'],
    supports: {
      rtl: true,
      dark: true,
      light: true,
      reduced_motion: true,
      keyboard: true,
    },
    implementations: {
      web: bp.file,
    },
    provenance: {
      type: 'kayan-original',
      source_id: `code-xr-intake:${refLabel}`,
      license: 'Kayan original React implementation (visual reference intake)',
      attribution_required: false,
    },
  };

  return {
    record,
    section: bp.section,
    meta: {
      exportName: bp.nameEn,
      titleAr: bp.titleAr,
      descriptionAr: `${bp.descriptionAr} (مرجع بصري ${refLabel}).`,
      props: [
        {
          name: 'demo',
          type: 'PreviewDemoState',
          descriptionAr: 'يتحكم بالتشغيل التلقائي الآمن المتدرّج مع التوقف عند تقليل الحركة.',
        },
      ],
      codeExample: () =>
        `// Kayan-UI Original Pattern (${refLabel})\nimport { LocalIntakePreview } from './intake/localIntakeRegistry';\n\nexport function Example() {\n  return <LocalIntakePreview id="${bp.id}" mode="lab" />;\n}`,
    },
    previewStatus: 'live',
    componentKey: bp.nameEn,
    canonicalId: null,
    canCopyCode: true,
    dependencies: ['react', '@kayan-ui/tokens (kayan.css)'],
    synonymsAr: [bp.titleAr, bp.nameEn, refLabel],
    sourceRecord: null,
    githubSourceUrl: `https://github.com/KAYANSTOR/Kayan-UI/blob/main/${bp.file}`,
    normalizedSearchText: normalizeSearchText(`${bp.id} ${bp.nameEn} ${bp.titleAr} ${bp.descriptionAr} ${refLabel}`),
    isTrial: false,
  };
});

export const LOCAL_INTAKE_BY_ID = new Map<string, ResolvedWebEntry>(
  LOCAL_INTAKE_ENTRIES.map((e) => [e.record.id, e]),
);

export const LOCAL_INTAKE_BY_SECTION = new Map<GallerySectionId, ResolvedWebEntry[]>();
for (const entry of LOCAL_INTAKE_ENTRIES) {
  const list = LOCAL_INTAKE_BY_SECTION.get(entry.section) ?? [];
  list.push(entry);
  LOCAL_INTAKE_BY_SECTION.set(entry.section, list);
}

export const LOCAL_INTAKE_MOTION_PROFILES: Record<string, GalleryMotionProfile> = Object.fromEntries(
  LOCAL_INTAKE_BLUEPRINTS.map((bp) => [
    bp.id,
    {
      kind: 'state-cycle',
      intervalMs: bp.intervalMs,
      steps: bp.steps,
    },
  ]),
);

export const LOCAL_INTAKE_PREVIEW_IDS = new Set<string>([
  ...CONTROLS_INTAKE_IDS,
  ...CARDS_MOTION_EFFECTS_INTAKE_IDS,
  ...TEMPLATES_INTAKE_IDS,
]);

export function hasLocalIntakePreview(id: string): boolean {
  return LOCAL_INTAKE_PREVIEW_IDS.has(id);
}

export function LocalIntakePreview({
  id,
  mode = 'card',
  demo,
}: {
  id: string;
  mode?: 'card' | 'lab';
  demo?: PreviewDemoState;
}) {
  if (CONTROLS_INTAKE_IDS.has(id)) {
    return <ControlsIntakePreview id={id} mode={mode} demo={demo} />;
  }
  if (CARDS_MOTION_EFFECTS_INTAKE_IDS.has(id)) {
    return <CardsMotionEffectsIntakePreview id={id} mode={mode} demo={demo} />;
  }
  if (TEMPLATES_INTAKE_IDS.has(id)) {
    return <TemplatesIntakePreview id={id} mode={mode} demo={demo} />;
  }
  return null;
}
