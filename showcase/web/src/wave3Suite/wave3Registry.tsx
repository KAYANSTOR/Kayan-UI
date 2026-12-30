import React, { Suspense } from 'react';
import type { CatalogRecord } from '../catalog/catalogUtils';
import type { LabValues } from '../catalog/componentMeta';
import type { GallerySectionId, ResolvedWebEntry } from '../registry/webRegistry';
import { normalizeSearchText } from '../registry/webRegistry';

const LazyWave3Batch1 = React.lazy(async () => {
  const m = await import('./Wave3Batch1');
  return {
    default: ({ id, mode, lab }: { id: string; mode: 'card' | 'lab'; lab?: LabValues }) => {
      switch (id) {
        case 'wave3-tremor-kpi-ring':
          return <m.TremorKpiRingGaugeCard mode={mode} lab={lab} />;
        case 'wave3-magicui-terminal-log':
          return <m.MagicBentoTerminalCard mode={mode} lab={lab} />;
        case 'wave3-resizable-split-pane':
          return <m.ReactResplitComparisonPanel mode={mode} lab={lab} />;
        case 'wave3-vaul-bottom-sheet':
          return <m.VaulBottomActionSheet mode={mode} lab={lab} />;
        case 'wave3-sonner-toast-deck':
          return <m.SonnerStackedToastDeck mode={mode} lab={lab} />;
        case 'wave3-cult-ambient-banner':
          return <m.CultShaderGradientBanner mode={mode} lab={lab} />;
        default:
          return null;
      }
    },
  };
});

interface Wave3Blueprint {
  id: string;
  batch: 1;
  nameEn: string;
  titleAr: string;
  descriptionAr: string;
  section: GallerySectionId;
  kind: 'component' | 'effect' | 'pattern';
  category: string;
  repo: string;
  synonymsAr: string[];
}

const WAVE3_BLUEPRINTS: Wave3Blueprint[] = [
  {
    id: 'wave3-tremor-kpi-ring',
    batch: 1,
    nameEn: 'TremorKpiRingGaugeCard',
    titleAr: 'بطاقة مؤشر الإنجاز الحلقي KPI',
    descriptionAr:
      'حلقة إنجاز SVG حيّة مع حساب المتبقي وتعديل الهدف والتحصيل لحظيًا — مستلهمة من Tremor.',
    section: 'tabs-cards',
    kind: 'component',
    category: 'charts',
    repo: 'https://github.com/tremorlabs/tremor',
    synonymsAr: ['tremor', 'kpi', 'حلقة', 'مؤشر انجاز', 'هدف تحصيل', 'ring gauge'],
  },
  {
    id: 'wave3-magicui-terminal-log',
    batch: 1,
    nameEn: 'MagicBentoTerminalCard',
    titleAr: 'بطاقة طرفية المزامنة التلقائية',
    descriptionAr:
      'محاكاة حيّة لتسلسل أوامر المزامنة ومطابقة الضريبة مع إعادة تشغيل ونسخ السجل — مستلهمة من Magic UI.',
    section: 'agents',
    kind: 'pattern',
    category: 'ai',
    repo: 'https://github.com/magicuidesign/magicui',
    synonymsAr: ['magic ui', 'terminal', 'طرفية', 'مزامنة', 'سجل اوامر'],
  },
  {
    id: 'wave3-resizable-split-pane',
    batch: 1,
    nameEn: 'ReactResplitComparisonPanel',
    titleAr: 'مقارنة الإيراد والمصروف بلوحة قابلة للسحب',
    descriptionAr:
      'فاصل قابل للسحب ولوحة المفاتيح لمقارنة الإيرادات والمصروفات وحساب الصافي — مستلهم من react-resizable-panels.',
    section: 'components',
    kind: 'component',
    category: 'layout',
    repo: 'https://github.com/bvaughn/react-resizable-panels',
    synonymsAr: ['resizable', 'split pane', 'لوحة منقسمة', 'مقارنة', 'ايراد ومصروف'],
  },
  {
    id: 'wave3-vaul-bottom-sheet',
    batch: 1,
    nameEn: 'VaulBottomActionSheet',
    titleAr: 'ورقة الإجراءات السفلية بنقاط تثبيت',
    descriptionAr:
      'درج سفلي بثلاث حالات (مغلق/نصف/مفتوح) ومقبض سحب وإجراءات مالية سريعة — مستلهم من Vaul.',
    section: 'components',
    kind: 'component',
    category: 'overlays',
    repo: 'https://github.com/emilkowalski/vaul',
    synonymsAr: ['vaul', 'bottom sheet', 'ورقة سفلية', 'درج', 'drawer'],
  },
  {
    id: 'wave3-sonner-toast-deck',
    batch: 1,
    nameEn: 'SonnerStackedToastDeck',
    titleAr: 'مكدّس إشعارات Sonner التفاعلي',
    descriptionAr:
      'إشعارات متراكبة بعمق بصري وتوسيع فوري وإخفاء واستعادة الأحداث المالية — مستلهمة من Sonner.',
    section: 'components',
    kind: 'component',
    category: 'feedback',
    repo: 'https://github.com/emilkowalski/sonner',
    synonymsAr: ['sonner', 'toast', 'اشعارات', 'تنبيهات', 'تكديس'],
  },
  {
    id: 'wave3-cult-ambient-banner',
    batch: 1,
    nameEn: 'CultShaderGradientBanner',
    titleAr: 'بطاقة الخلفية المتدرجة الحيّة Mesh',
    descriptionAr:
      'تدرج عضوي متوازن بثلاث لوحات لونية وتحكم بكثافة الإضاءة وبطاقة زجاجية داخلية — مستلهمة من Cult UI.',
    section: 'shapes-effects',
    kind: 'effect',
    category: 'effects',
    repo: 'https://www.cult-ui.com',
    synonymsAr: ['cult ui', 'mesh gradient', 'خلفية متدرجة', 'مؤثر', 'تدرج'],
  },
];

export const WAVE3_BATCH_COUNTS = {
  batch1: WAVE3_BLUEPRINTS.filter((b) => b.batch === 1).length,
};

export const WAVE3_ENTRIES: ResolvedWebEntry[] = WAVE3_BLUEPRINTS.map((bp) => {
  const relPath = 'showcase/web/src/wave3Suite/Wave3Batch1.tsx';

  const record: CatalogRecord = {
    id: bp.id,
    name: bp.nameEn,
    kind: bp.kind,
    category: bp.category,
    platforms: ['web'],
    status: 'review',
    states: ['default', 'hover', 'focus', 'active'],
    variants: ['kayan-wave3-batch1'],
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
      source_id: `wave3-batch1:${bp.id}`,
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
      codeExample: () => `// Inspired by ${bp.repo} — Kayan-UI Wave 3 (Batch 1)
import { ${bp.nameEn} } from '@kayan-ui/showcase/wave3Suite/Wave3Batch1';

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
      notes: 'Wave 3 Batch 1 reference inspiration',
    },
    githubSourceUrl: `https://github.com/KAYANSTOR/Kayan-UI/blob/main/${relPath}`,
    normalizedSearchText: normalizeSearchText(
      `${bp.id} ${bp.nameEn} ${bp.titleAr} ${bp.descriptionAr} ${bp.synonymsAr.join(' ')} ${bp.repo}`,
    ),
    isTrial: false,
  };
});

export const WAVE3_BY_ID = new Map<string, ResolvedWebEntry>(
  WAVE3_ENTRIES.map((e) => [e.record.id, e]),
);

export function hasWave3Preview(id: string): boolean {
  return WAVE3_BY_ID.has(id);
}

export function Wave3Preview({
  id,
  mode = 'card',
  lab,
}: {
  id: string;
  mode?: 'card' | 'lab';
  lab?: LabValues;
}) {
  if (!WAVE3_BY_ID.has(id)) return null;

  return (
    <Suspense
      fallback={
        <div className="rm-skeleton" aria-busy="true" aria-label="جاري تحميل المعاينة">
          <div className="rm-skel-bar is-wide" />
          <div className="rm-skel-box" />
        </div>
      }
    >
      <LazyWave3Batch1 id={id} mode={mode} lab={lab} />
    </Suspense>
  );
}
