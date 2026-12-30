import React, { Suspense } from 'react';
import type { CatalogRecord } from '../catalog/catalogUtils';
import type { LabValues } from '../catalog/componentMeta';
import type { GallerySectionId, ResolvedWebEntry } from '../registry/webRegistry';
import { normalizeSearchText } from '../registry/webRegistry';

const LazyWave2Batch1 = React.lazy(async () => {
  const m = await import('./Wave2Batch1');
  return {
    default: ({ id, mode, lab }: { id: string; mode: 'card' | 'lab'; lab?: LabValues }) => {
      switch (id) {
        case 'wave2-number-flow-ticker':
          return <m.NumberFlowBalanceTicker mode={mode} lab={lab} />;
        case 'wave2-financial-candlestick-chart':
          return <m.FinancialCandlestickChart mode={mode} lab={lab} />;
        case 'wave2-aceternity-spotlight-timeline':
          return <m.SpotlightScrollTimeline mode={mode} lab={lab} />;
        case 'wave2-ark-signature-qr-pad':
          return <m.SignatureAndQrInvoicePad mode={mode} lab={lab} />;
        case 'wave2-animated-lucide-icons':
          return <m.AnimatedMicroIconsGrid mode={mode} lab={lab} />;
        case 'wave2-agent-tool-ui-card':
          return <m.AgentToolOutputCard mode={mode} lab={lab} />;
        default:
          return null;
      }
    },
  };
});

const LazyWave2Batch2 = React.lazy(async () => {
  const m = await import('./Wave2Batch2');
  return {
    default: ({ id, mode, lab }: { id: string; mode: 'card' | 'lab'; lab?: LabValues }) => {
      switch (id) {
        case 'wave2-origin-smart-tag-currency':
          return <m.OriginSmartTagCurrencyInput mode={mode} lab={lab} />;
        case 'wave2-baseui-headless-accordion':
          return <m.BaseUiHeadlessAccordionMenu mode={mode} lab={lab} />;
        case 'wave2-react-aria-hijri-range':
          return <m.ReactAriaHijriCalendarRange mode={mode} lab={lab} />;
        case 'wave2-dice-color-contrast-picker':
          return <m.DiceColorPaletteAndSwatchPicker mode={mode} lab={lab} />;
        default:
          return null;
      }
    },
  };
});

const LazyWave2Batch3 = React.lazy(async () => {
  const m = await import('./Wave2Batch3');
  return {
    default: ({ id, mode, lab }: { id: string; mode: 'card' | 'lab'; lab?: LabValues }) => {
      switch (id) {
        case 'wave2-animate-ui-controls':
          return <m.AnimateUiMotionControls mode={mode} lab={lab} />;
        case 'wave2-kokonut-ai-prompt-card':
          return <m.KokonutAiPromptActionCard mode={mode} lab={lab} />;
        case 'wave2-reui-compound-filter':
          return <m.ReUiCompoundFilterBuilder mode={mode} lab={lab} />;
        case 'wave2-21st-spotlight-bento':
          return <m.TwentyFirstSpotlightBentoCard mode={mode} lab={lab} />;
        default:
          return null;
      }
    },
  };
});

interface Wave2Blueprint {
  id: string;
  batch: 1 | 2 | 3;
  nameEn: string;
  titleAr: string;
  descriptionAr: string;
  section: GallerySectionId;
  kind: 'component' | 'effect' | 'pattern';
  category: string;
  repo: string;
  synonymsAr: string[];
}

const WAVE2_BLUEPRINTS: Wave2Blueprint[] = [
  // Batch 3 (newest first in gallery "All" view)
  {
    id: 'wave2-21st-spotlight-bento',
    batch: 3,
    nameEn: 'TwentyFirstSpotlightBentoCard',
    titleAr: 'بطاقة Spotlight Bento التفاعلية',
    descriptionAr:
      'بطاقة بنتو غير متماثلة بإضاءة ليمونية تتبع المؤشر وأعمدة أداء تفاعلية مع نسخ سريع للكود — مستلهمة من 21st.dev.',
    section: 'sections-templates',
    kind: 'pattern',
    category: 'showcase',
    repo: 'https://21st.dev',
    synonymsAr: ['21st.dev', 'bento', 'spotlight', 'بنتو', 'عرض'],
  },
  {
    id: 'wave2-reui-compound-filter',
    batch: 3,
    nameEn: 'ReUiCompoundFilterBuilder',
    titleAr: 'مُنشئ الفلاتر المركّبة للمدفوعات',
    descriptionAr:
      'تصفية قيود دفتر الديون بشروط متعددة ومنطق و/أو (AND/OR) مع عدّاد نتائج حي وإعادة ضبط — مستلهم من ReUI.',
    section: 'tabs-cards',
    kind: 'component',
    category: 'data',
    repo: 'https://reui.io',
    synonymsAr: ['reui', 'فلاتر مركبة', 'filter builder', 'تصفية', 'جداول'],
  },
  {
    id: 'wave2-kokonut-ai-prompt-card',
    batch: 3,
    nameEn: 'KokonutAiPromptActionCard',
    titleAr: 'بطاقة أوامر وصياغة سريعة للوكيل',
    descriptionAr:
      'قوالب أوامر محاسبية سريعة مع تبديل الأسلوب (مختصر/رسمي) ومعاينة فورية ونسخ المخرج — مستلهمة من Kokonut UI.',
    section: 'agents',
    kind: 'pattern',
    category: 'ai',
    repo: 'https://github.com/kokonut-labs/kokonutui',
    synonymsAr: ['kokonutui', 'أوامر', 'وكيل', 'صياغة', 'prompt card'],
  },
  {
    id: 'wave2-animate-ui-controls',
    batch: 3,
    nameEn: 'AnimateUiMotionControls',
    titleAr: 'عناصر تحكم بحركات دقيقة نابضة',
    descriptionAr:
      'مفتاح تشغيل مرن، شريط تقدم سائل، عدّاد إعجاب نابض، ومبدّل ثلاثي منزلق — مستلهم من Animate UI.',
    section: 'motion',
    kind: 'effect',
    category: 'motion',
    repo: 'https://animate-ui.com',
    synonymsAr: ['animate ui', 'حركات دقيقة', 'switch', 'segmented', 'تقدم'],
  },
  // Batch 2
  {
    id: 'wave2-dice-color-contrast-picker',
    batch: 2,
    nameEn: 'DiceColorPaletteAndSwatchPicker',
    titleAr: 'منتقي الألوان وفاحص تباين WCAG',
    descriptionAr:
      'منزلقات HSL وإدخال HEX مباشر وعينات كيان الرسمية مع حساب فوري لنسبة التباين AA/AAA — مستلهم من Dice UI.',
    section: 'shapes-effects',
    kind: 'component',
    category: 'tokens',
    repo: 'https://diceui.com',
    synonymsAr: ['dice ui', 'منتقي الوان', 'تباين', 'wcag', 'color picker', 'hex'],
  },
  {
    id: 'wave2-react-aria-hijri-range',
    batch: 2,
    nameEn: 'ReactAriaHijriCalendarRange',
    titleAr: 'منتقي النطاق الهجري والميلادي',
    descriptionAr:
      'اختيار نطاق زمني مزدوج بالتقويم الهجري والميلادي مع اختصارات جاهزة وتنقّل سهل — مستلهم من React Aria.',
    section: 'components',
    kind: 'component',
    category: 'i18n',
    repo: 'https://github.com/adobe/react-spectrum',
    synonymsAr: ['react aria', 'تقويم هجري', 'نطاق زمني', 'hijri', 'date range'],
  },
  {
    id: 'wave2-baseui-headless-accordion',
    batch: 2,
    nameEn: 'BaseUiHeadlessAccordionMenu',
    titleAr: 'قائمة أكورديون وصولية مع مفاتيح إعداد',
    descriptionAr:
      'أكورديون بخصائص WAI-ARIA كاملة، يدعم الفتح المنفرد أو المتعدد، وحركة ارتفاع سلسة — مستلهم من Base UI.',
    section: 'components',
    kind: 'component',
    category: 'primitives',
    repo: 'https://github.com/mui/base-ui',
    synonymsAr: ['base ui', 'اكورديون', 'accordion', 'وصولية', 'a11y'],
  },
  {
    id: 'wave2-origin-smart-tag-currency',
    batch: 2,
    nameEn: 'OriginSmartTagCurrencyInput',
    titleAr: 'حقل مبلغ متعدد العملات مع وسوم ذكية',
    descriptionAr:
      'إدخال مبلغ مالي مع تحويل عرض العملة وإدارة وسوم متعددة باللوحة والمقترحات السريعة — مستلهم من Origin / Coss UI.',
    section: 'components',
    kind: 'component',
    category: 'forms',
    repo: 'https://coss.com/ui',
    synonymsAr: ['origin ui', 'coss', 'وسوم', 'عملات', 'tag input', 'currency'],
  },
  // Batch 1
  {
    id: 'wave2-number-flow-ticker',
    batch: 1,
    nameEn: 'NumberFlowBalanceTicker',
    titleAr: 'عدّاد الأرصدة والعملات الفيزيائي',
    descriptionAr:
      'تحريك فيزيائي سلس للأرقام والعملات والأرصدة مع تبديل فوري للعملة وحركات التحصيل والمصروف — مستلهم من NumberFlow.',
    section: 'tabs-cards',
    kind: 'component',
    category: 'fintech',
    repo: 'https://github.com/barvian/number-flow',
    synonymsAr: ['numberflow', 'عداد ارقام', 'رصيد', 'عملات', 'مالي', 'محاسبة'],
  },
  {
    id: 'wave2-financial-candlestick-chart',
    batch: 1,
    nameEn: 'FinancialCandlestickChart',
    titleAr: 'مخطط الشموع والتدفق المالي اللحظي',
    descriptionAr:
      'مخطط شموع OHLC مع أشرطة الحجم والمتوسط المتحرك وتبديل النطاق الزمني — مستلهم من TradingView Lightweight Charts.',
    section: 'tabs-cards',
    kind: 'component',
    category: 'charts',
    repo: 'https://github.com/tradingview/lightweight-charts',
    synonymsAr: ['tradingview', 'شموع', 'مخطط مالي', 'تدفق نقدي', 'candlestick'],
  },
  {
    id: 'wave2-aceternity-spotlight-timeline',
    batch: 1,
    nameEn: 'SpotlightScrollTimeline',
    titleAr: 'الخط الزمني التفاعلي بإضاءة Spotlight',
    descriptionAr:
      'خط زمني تفاعلي بمؤشر ضوئي ليموني متدرج وبطاقات تستجيب لموضع المؤشر — مستلهم من Aceternity UI.',
    section: 'motion',
    kind: 'effect',
    category: 'motion',
    repo: 'https://ui.aceternity.com',
    synonymsAr: ['aceternity', 'spotlight', 'خط زمني', 'timeline', 'مراحل'],
  },
  {
    id: 'wave2-ark-signature-qr-pad',
    batch: 1,
    nameEn: 'SignatureAndQrInvoicePad',
    titleAr: 'لوحة التوقيع الرقمي ورمز الدفع QR',
    descriptionAr:
      'توقيع إلكتروني مباشر بالسحب مع اختيار لون الحبر ومولّد رمز QR حيّ للفواتير — مستلهم من Ark UI وOrigin UI.',
    section: 'components',
    kind: 'component',
    category: 'forms',
    repo: 'https://github.com/chakra-ui/ark',
    synonymsAr: ['ark ui', 'origin ui', 'توقيع رقمي', 'signature', 'qr code', 'فاتورة'],
  },
  {
    id: 'wave2-animated-lucide-icons',
    batch: 1,
    nameEn: 'AnimatedMicroIconsGrid',
    titleAr: 'مكتبة أيقونات كيان التفاعلية المتحركة',
    descriptionAr:
      'أيقونات SVG بحركات دقيقة عند النقر والتحويم مع تحكم بسرعة الاستجابة — مستلهم من pqoqubbw/icons.',
    section: 'icons',
    kind: 'component',
    category: 'icons',
    repo: 'https://github.com/pqoqubbw/icons',
    synonymsAr: ['icons', 'ايقونات متحركة', 'lucide animated', 'micro animation'],
  },
  {
    id: 'wave2-agent-tool-ui-card',
    batch: 1,
    nameEn: 'AgentToolOutputCard',
    titleAr: 'بطاقة مخرجات أدوات الوكيل الذكي',
    descriptionAr:
      'تحويل مخرجات أدوات الوكيل إلى بطاقات اعتماد مالي وتحليل مصروفات وتذكيرات — مستلهم من assistant-ui/tool-ui وKokonut UI.',
    section: 'agents',
    kind: 'pattern',
    category: 'ai',
    repo: 'https://github.com/assistant-ui/tool-ui',
    synonymsAr: ['tool-ui', 'kokonutui', 'وكيل ذكي', 'مخرجات ادوات', 'ai card'],
  },
];

const BATCH_FILE: Record<1 | 2 | 3, string> = {
  1: 'Wave2Batch1',
  2: 'Wave2Batch2',
  3: 'Wave2Batch3',
};

export const WAVE2_BATCH_COUNTS = {
  batch1: WAVE2_BLUEPRINTS.filter((b) => b.batch === 1).length,
  batch2: WAVE2_BLUEPRINTS.filter((b) => b.batch === 2).length,
  batch3: WAVE2_BLUEPRINTS.filter((b) => b.batch === 3).length,
};

const BATCH_BY_ID = new Map<string, 1 | 2 | 3>(WAVE2_BLUEPRINTS.map((b) => [b.id, b.batch]));

export const WAVE2_ENTRIES: ResolvedWebEntry[] = WAVE2_BLUEPRINTS.map((bp) => {
  const fileBase = BATCH_FILE[bp.batch];
  const relPath = `showcase/web/src/wave2Suite/${fileBase}.tsx`;

  const record: CatalogRecord = {
    id: bp.id,
    name: bp.nameEn,
    kind: bp.kind,
    category: bp.category,
    platforms: ['web'],
    status: 'review',
    states: ['default', 'hover', 'focus', 'active'],
    variants: [`kayan-wave2-batch${bp.batch}`],
    supports: {
      rtl: true,
      dark: true,
      light: true,
      reduced_motion: true,
      keyboard: true,
    },
    implementations: { web: relPath },
    provenance: {
      type: 'kayan-original',
      source_id: `wave2-batch${bp.batch}:${bp.id}`,
      license: `Kayan-UI original implementation (inspired by ${bp.repo})`,
      attribution_required: true,
    },
  };

  return {
    record,
    section: bp.section,
    meta: {
      exportName: bp.nameEn,
      titleAr: bp.titleAr,
      descriptionAr: bp.descriptionAr,
      controls: [],
      defaultLab: {},
      props: [],
      codeExample: () => `// Inspired by ${bp.repo} — Kayan-UI Wave 2 (Batch ${bp.batch})
import { ${bp.nameEn} } from '@kayan-ui/showcase/wave2Suite/${fileBase}';

export function Example() {
  return (
    <div dir="rtl">
      <${bp.nameEn} mode="lab" />
    </div>
  );
}`,
    },
    previewStatus: 'live',
    componentKey: bp.nameEn,
    canonicalId: null,
    canCopyCode: true,
    dependencies: ['react', 'lucide-react'],
    synonymsAr: bp.synonymsAr,
    sourceRecord: {
      id: `ref-${bp.id}`,
      type: 'open-source-reference',
      repository: bp.repo,
      license: 'MIT',
      status: 'referenced',
      notes: `Wave 2 Batch ${bp.batch} reference inspiration`,
    },
    githubSourceUrl: `https://github.com/KAYANSTOR/Kayan-UI/blob/main/${relPath}`,
    normalizedSearchText: normalizeSearchText(
      `${bp.id} ${bp.nameEn} ${bp.titleAr} ${bp.descriptionAr} ${bp.synonymsAr.join(' ')} ${bp.repo}`,
    ),
    isTrial: false,
  };
});

export const WAVE2_BY_ID = new Map<string, ResolvedWebEntry>(
  WAVE2_ENTRIES.map((e) => [e.record.id, e]),
);

export function hasWave2Preview(id: string): boolean {
  return WAVE2_BY_ID.has(id);
}

export function Wave2Preview({
  id,
  mode = 'card',
  lab,
}: {
  id: string;
  mode?: 'card' | 'lab';
  lab?: LabValues;
}) {
  const batch = BATCH_BY_ID.get(id);
  if (!batch) return null;

  return (
    <Suspense
      fallback={
        <div className="rm-skeleton" aria-busy="true" aria-label="جاري تحميل المعاينة">
          <div className="rm-skel-bar is-wide" />
          <div className="rm-skel-box" />
        </div>
      }
    >
      {batch === 1 && <LazyWave2Batch1 id={id} mode={mode} lab={lab} />}
      {batch === 2 && <LazyWave2Batch2 id={id} mode={mode} lab={lab} />}
      {batch === 3 && <LazyWave2Batch3 id={id} mode={mode} lab={lab} />}
    </Suspense>
  );
}
