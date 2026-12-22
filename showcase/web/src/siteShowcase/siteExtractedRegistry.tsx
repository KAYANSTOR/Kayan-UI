import React from 'react';
import type { GallerySectionId, ResolvedWebEntry } from '../registry/webRegistry';
import { normalizeSearchText } from '../registry/webRegistry';
import type { GalleryMotionProfile, PreviewDemoState } from '../components/galleryMotionModel';
import {
  KAYAN_ALHANOT_EXTRACTED_IDS,
  KayanAndAlhanotPreview,
} from './previews/KayanAndAlhanotPreviews';
import {
  RVIOS_EXTRACTED_IDS,
  RviosStoreAndMainPreview,
} from './previews/RviosStoreAndMainPreviews';

export type ExtractedSourceSite =
  | 'kayan-soft.online'
  | 'alhanot.com'
  | 'store.rvios.com'
  | 'www.rvios.com/ar';

interface SiteExtractedBlueprint {
  id: string;
  sourceSite: ExtractedSourceSite;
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

const F_KAYAN_ALH = 'showcase/web/src/siteShowcase/previews/KayanAndAlhanotPreviews.tsx';
const F_RVIOS_EXT = 'showcase/web/src/siteShowcase/previews/RviosStoreAndMainPreviews.tsx';

export const SITE_EXTRACTED_BLUEPRINTS: SiteExtractedBlueprint[] = [
  // Kayan Soft (5)
  {
    id: 'ks-3d-pedestal-stage',
    sourceSite: 'kayan-soft.online',
    nameEn: 'Kayan3DPedestalStage',
    titleAr: 'منصة العرض الدوارة ثلاثية الأبعاد',
    descriptionAr:
      'منصة دائرية بإضاءة كهرمانية وثلاث شاشات هواتف متراكبة تتبدّل عبر شريط مشاهد (01/03).',
    section: 'sections-templates',
    kind: 'pattern',
    category: 'patterns',
    intervalMs: 2800,
    steps: 3,
    file: F_KAYAN_ALH,
  },
  {
    id: 'ks-sliding-pill-header',
    sourceSite: 'kayan-soft.online',
    nameEn: 'KayanSlidingPillHeader',
    titleAr: 'شريط تنقّل زجاجي بكبسولة منزلقة',
    descriptionAr:
      'شريط رأس عائم بكبسولة تنقّل متوهّجة وزر بحث سريع وزر دعوة للإجراء.',
    section: 'components',
    kind: 'component',
    category: 'navigation',
    intervalMs: 2200,
    steps: 4,
    file: F_KAYAN_ALH,
  },
  {
    id: 'ks-service-panel-explorer',
    sourceSite: 'kayan-soft.online',
    nameEn: 'KayanServicePanelExplorer',
    titleAr: 'منتقي الخدمات المقترن بلوحة الخطوات',
    descriptionAr:
      'قائمة خدمات مرقّمة تتزامن لحظيًا مع لوحة تفاصيل وخطوات التنفيذ المرحلية.',
    section: 'tabs-cards',
    kind: 'pattern',
    category: 'patterns',
    intervalMs: 2500,
    steps: 3,
    file: F_KAYAN_ALH,
  },
  {
    id: 'ks-project-collection-viewer',
    sourceSite: 'kayan-soft.online',
    nameEn: 'KayanProjectCollectionViewer',
    titleAr: 'عارض المشاريع المبوّب بأداة التكبير',
    descriptionAr:
      'تبويبات تصنيف الأنظمة مع شاشة معاينة مصغّرة وزر تكبير وفحص الإطارات.',
    section: 'tabs-cards',
    kind: 'component',
    category: 'data-display',
    intervalMs: 2600,
    steps: 3,
    file: F_KAYAN_ALH,
  },
  {
    id: 'ks-quiet-ai-beacon',
    sourceSite: 'kayan-soft.online',
    nameEn: 'KayanQuietAiBeacon',
    titleAr: 'مساعد الذكاء العائم بإرشاد هادئ',
    descriptionAr:
      'زر مساعد ذكي عائم مع بطاقة إرشاد قابلة للطي وأزرار استفسار فورية.',
    section: 'agents',
    kind: 'pattern',
    category: 'ai-ui',
    intervalMs: 2700,
    steps: 2,
    file: F_KAYAN_ALH,
  },

  // Alhanot (4)
  {
    id: 'alh-live-order-sync',
    sourceSite: 'alhanot.com',
    nameEn: 'AlhanotLiveOrderSync',
    titleAr: 'محاكاة المزامنة اللحظية للطلب',
    descriptionAr:
      'تأكيد طلب من هاتف المتجر يُطلق إشعار طلب جديد حي داخل لوحة تحكم التاجر.',
    section: 'sections-templates',
    kind: 'pattern',
    category: 'commerce',
    intervalMs: 2400,
    steps: 3,
    file: F_KAYAN_ALH,
  },
  {
    id: 'alh-ai-product-autofill',
    sourceSite: 'alhanot.com',
    nameEn: 'AlhanotAiProductComposer',
    titleAr: 'منشئ بيانات المنتج بالذكاء الاصطناعي',
    descriptionAr:
      'نموذج يلتقط صورة المنتج ويملأ الاسم والسعر والقسم تلقائيًا بخطوة واحدة.',
    section: 'agents',
    kind: 'pattern',
    category: 'ai-ui',
    intervalMs: 2500,
    steps: 3,
    file: F_KAYAN_ALH,
  },
  {
    id: 'alh-triple-feature-marquee',
    sourceSite: 'alhanot.com',
    nameEn: 'AlhanotTripleMarquee',
    titleAr: 'مصفوفة المزايا الثلاثية المتحركة',
    descriptionAr:
      'ثلاثة مسارات أفقية متعاكسة الاتجاه مع تلاشي الأطراف وزر إيقاف مؤقت متوافق مع تقليل الحركة.',
    section: 'motion',
    kind: 'effect',
    category: 'motion',
    intervalMs: 2800,
    steps: 2,
    file: F_KAYAN_ALH,
  },
  {
    id: 'alh-market-growth-chart',
    sourceSite: 'alhanot.com',
    nameEn: 'AlhanotMarketGrowthChart',
    titleAr: 'مخطط النمو التفاعلي ومبدّل الباقة',
    descriptionAr:
      'رسم بياني عمودي يفرّق بين الأرقام الفعلية والتوقعات مع تبديل دورة الفوترة الشهري والسنوي.',
    section: 'tabs-cards',
    kind: 'component',
    category: 'data-display',
    intervalMs: 2200,
    steps: 6,
    file: F_KAYAN_ALH,
  },

  // RVIOS Store (4)
  {
    id: 'rvs-organic-marble-canvas',
    sourceSite: 'store.rvios.com',
    nameEn: 'RviosOrganicMarbleCanvas',
    titleAr: 'خلفية Canvas الرخامية وملمس الحبيبات',
    descriptionAr:
      'موجات لونية عضوية مرسومة بـ Canvas الحي مع طبقة حبيبات وتبديل الأطياف اللونية.',
    section: 'shapes-effects',
    kind: 'effect',
    category: 'effects',
    intervalMs: 2900,
    steps: 3,
    file: F_RVIOS_EXT,
  },
  {
    id: 'rvs-floating-proof-hero',
    sourceSite: 'store.rvios.com',
    nameEn: 'RviosFloatingProofHero',
    titleAr: 'مشهد الأجهزة بالشارات العائمة المستقلة',
    descriptionAr:
      'إطار متجر بمنظور مائل تحيط به ثلاث شارات ثقة عائمة تتبدّل بالتركيز التفاعلي.',
    section: 'sections-templates',
    kind: 'pattern',
    category: 'patterns',
    intervalMs: 2400,
    steps: 3,
    file: F_RVIOS_EXT,
  },
  {
    id: 'rvs-live-stores-marquee',
    sourceSite: 'store.rvios.com',
    nameEn: 'RviosLiveStoresMarquee',
    titleAr: 'عارض شاشات التطبيق وشريط المتاجر',
    descriptionAr:
      'أربعة تبويبات تقلب شاشات تطبيق المتجر داخل هاتف مركزي فوق شريط متاجر نشطة.',
    section: 'tabs-cards',
    kind: 'component',
    category: 'commerce',
    intervalMs: 2200,
    steps: 4,
    file: F_RVIOS_EXT,
  },
  {
    id: 'rvs-template-shelf-grid',
    sourceSite: 'store.rvios.com',
    nameEn: 'RviosTemplateShelfGrid',
    titleAr: 'شبكة قوالب المتاجر متعددة الهويات',
    descriptionAr:
      'بطاقات قوالب قطاعية متباينة الهوية اللونية مع تسعير واضح وانتقاء تفاعلي.',
    section: 'sections-templates',
    kind: 'pattern',
    category: 'commerce',
    intervalMs: 2300,
    steps: 4,
    file: F_RVIOS_EXT,
  },

  // RVIOS AR (3)
  {
    id: 'rvx-spatial-cube-hero',
    sourceSite: 'www.rvios.com/ar',
    nameEn: 'RviosSpatialCubeHero',
    titleAr: 'مشهد الحاسوب الداكن ودوّار المسارات',
    descriptionAr:
      'مسرح داكن متوهّج يضم حاسوبًا ثلاثي الأبعاد وشعارًا متجهيًا يبدّل المسارات (01/03).',
    section: 'sections-templates',
    kind: 'pattern',
    category: 'patterns',
    intervalMs: 2600,
    steps: 3,
    file: F_RVIOS_EXT,
  },
  {
    id: 'rvx-word-scroll-reveal',
    sourceSite: 'www.rvios.com/ar',
    nameEn: 'RviosWordScrollReveal',
    titleAr: 'ظهور النص التحريري كلمة بكلمة',
    descriptionAr:
      'فقرة تفاعلية تتوهّج كلماتها بالتتابع مع زر التبديل بين السمة الورقية الفاتحة والداكنة.',
    section: 'motion',
    kind: 'effect',
    category: 'text',
    intervalMs: 2200,
    steps: 5,
    file: F_RVIOS_EXT,
  },
  {
    id: 'rvx-services-uptime-accordion',
    sourceSite: 'www.rvios.com/ar',
    nameEn: 'RviosServicesUptimeAccordion',
    titleAr: 'أكورديون الخدمات بمراقبة التوفر الحية',
    descriptionAr:
      'قائمة خدمات منسدلة مقترنة بلوحة مراقبة تعرض التوفر (99.98%) وزمن الاستجابة.',
    section: 'components',
    kind: 'component',
    category: 'data-display',
    intervalMs: 2600,
    steps: 3,
    file: F_RVIOS_EXT,
  },
];

export const SITE_EXTRACTED_ENTRIES: ResolvedWebEntry[] = SITE_EXTRACTED_BLUEPRINTS.map((bp) => {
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
      source_id: `site-extract:${bp.sourceSite}`,
      license: 'Kayan original React + SVG + Canvas implementation',
      attribution_required: false,
    },
  };

  return {
    record,
    section: bp.section,
    meta: {
      exportName: bp.nameEn,
      titleAr: bp.titleAr,
      descriptionAr: `${bp.descriptionAr} (مستخرج من ${bp.sourceSite}).`,
      props: [
        {
          name: 'demo',
          type: 'PreviewDemoState',
          descriptionAr: 'يتحكم بالتشغيل التلقائي المتدرّج مع التوقف الفوري عند تقليل الحركة.',
        },
        {
          name: 'mode',
          type: "'card' | 'lab'",
          defaultValue: "'card'",
          descriptionAr: 'يعرض نسخة مضغوطة في البطاقات أو نسخة موسّعة داخل صفحة المختبر.',
        },
      ],
      codeExample: () =>
        `// Kayan-UI Studio Component (${bp.sourceSite})\nimport { SiteExtractedPreview } from './siteShowcase/siteExtractedRegistry';\n\nexport function Example() {\n  return <SiteExtractedPreview id="${bp.id}" mode="lab" />;\n}`,
    },
    previewStatus: 'live',
    componentKey: bp.nameEn,
    canonicalId: null,
    canCopyCode: true,
    dependencies: ['react', '@kayan-ui/tokens (kayan.css)'],
    synonymsAr: [bp.titleAr, bp.nameEn, bp.sourceSite],
    sourceRecord: null,
    githubSourceUrl: `https://github.com/KAYANSTOR/Kayan-UI/blob/main/${bp.file}`,
    normalizedSearchText: normalizeSearchText(
      `${bp.id} ${bp.nameEn} ${bp.titleAr} ${bp.descriptionAr} ${bp.sourceSite}`,
    ),
    isTrial: false,
  };
});

export const SITE_EXTRACTED_BY_ID = new Map<string, ResolvedWebEntry>(
  SITE_EXTRACTED_ENTRIES.map((e) => [e.record.id, e]),
);

export const SITE_EXTRACTED_BY_SECTION = new Map<GallerySectionId, ResolvedWebEntry[]>();
for (const entry of SITE_EXTRACTED_ENTRIES) {
  const list = SITE_EXTRACTED_BY_SECTION.get(entry.section) ?? [];
  list.push(entry);
  SITE_EXTRACTED_BY_SECTION.set(entry.section, list);
}

export const SITE_EXTRACTED_MOTION_PROFILES: Record<string, GalleryMotionProfile> =
  Object.fromEntries(
    SITE_EXTRACTED_BLUEPRINTS.map((bp) => [
      bp.id,
      {
        kind: 'state-cycle',
        intervalMs: bp.intervalMs,
        steps: bp.steps,
      },
    ]),
  );

export const SITE_EXTRACTED_PREVIEW_IDS = new Set<string>([
  ...KAYAN_ALHANOT_EXTRACTED_IDS,
  ...RVIOS_EXTRACTED_IDS,
]);

export function hasSiteExtractedPreview(id: string): boolean {
  return SITE_EXTRACTED_PREVIEW_IDS.has(id);
}

export function SiteExtractedPreview({
  id,
  mode = 'card',
  demo,
}: {
  id: string;
  mode?: 'card' | 'lab';
  demo?: PreviewDemoState;
}) {
  if (KAYAN_ALHANOT_EXTRACTED_IDS.has(id)) {
    return <KayanAndAlhanotPreview id={id} mode={mode} demo={demo} />;
  }
  if (RVIOS_EXTRACTED_IDS.has(id)) {
    return <RviosStoreAndMainPreview id={id} mode={mode} demo={demo} />;
  }
  return null;
}
