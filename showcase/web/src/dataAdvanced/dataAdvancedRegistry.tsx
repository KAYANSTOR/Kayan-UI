import React from 'react';
import type { CatalogRecord } from '../catalog/catalogUtils';
import type { LabValues } from '../catalog/componentMeta';
import type { GallerySectionId, ResolvedWebEntry } from '../registry/webRegistry';
import { normalizeSearchText } from '../registry/webRegistry';
import type { GalleryMotionProfile, PreviewDemoState } from '../components/galleryMotionModel';
import { AnalyticsRadialGauge } from './AnalyticsRadialGauge';
import { EnterpriseDataTable } from './EnterpriseDataTable';
import { ComposedAreaBarChart } from './ComposedAreaBarChart';
import { HeatmapBrushSparklines } from './HeatmapBrushSparklines';
import { SankeyRadarChart } from './SankeyRadarChart';
import { KpiUptimeTracker } from './KpiUptimeTracker';

interface DataAdvancedBlueprint {
  id: string;
  nameEn: string;
  titleAr: string;
  descriptionAr: string;
  section: GallerySectionId;
  kind: 'component' | 'effect' | 'pattern';
  category: string;
  inspirationRepo: string;
  inspirationLabel: string;
  file: string;
  motionProfile: GalleryMotionProfile;
  controls: ResolvedWebEntry['meta']['controls'];
  defaultLab: LabValues;
  props: ResolvedWebEntry['meta']['props'];
  synonymsAr: string[];
  codeExample: ResolvedWebEntry['meta']['codeExample'];
}

export const DATA_ADVANCED_BLUEPRINTS: DataAdvancedBlueprint[] = [
  {
    id: 'data4-analytics-radial-gauge',
    nameEn: 'AnalyticsRadialGauge',
    titleAr: 'التحليلات المتعددة والمقياس الدائري',
    descriptionAr:
      'مخطط تحليلي متعدد السلاسل مع شريط تكبير وتحديد النطاق الزمني (DataZoom) ومقياس أداء دائري حي بتلميحات فورية عند التمرير — مستلهم من Apache ECharts.',
    section: 'tabs-cards',
    kind: 'component',
    category: 'data',
    inspirationRepo: 'https://github.com/apache/echarts',
    inspirationLabel: 'apache/echarts (Apache-2.0 Reference Inspiration)',
    file: 'showcase/web/src/dataAdvanced/AnalyticsRadialGauge.tsx',
    motionProfile: { kind: 'interactive-demo', intervalMs: 0, steps: 1 },
    defaultLab: {
      metricView: 'both',
      smoothing: 'smooth',
      gaugeTarget: 84,
    },
    controls: [
      {
        kind: 'select',
        key: 'metricView',
        labelAr: 'نمط العرض',
        options: [
          { value: 'both', labelAr: 'المخطط والمقياس معًا' },
          { value: 'analytics', labelAr: 'المخطط التحليلي فقط' },
          { value: 'gauge', labelAr: 'المقياس الدائري فقط' },
        ],
      },
      {
        kind: 'select',
        key: 'smoothing',
        labelAr: 'انحناء الخطوط',
        options: [
          { value: 'smooth', labelAr: 'منحنيات ناعمة (smooth)' },
          { value: 'linear', labelAr: 'خطوط مستقيمة (linear)' },
        ],
      },
      {
        kind: 'range',
        key: 'gaugeTarget',
        labelAr: 'نسبة المقياس الافتراضية (%)',
        min: 20,
        max: 99,
        step: 1,
        unit: '%',
      },
    ],
    props: [
      {
        name: 'lab.metricView',
        type: "'both' | 'analytics' | 'gauge'",
        defaultValue: "'both'",
        descriptionAr: 'التبديل بين عرض المخطط التحليلي والمقياس الدائري معًا أو منفردين.',
      },
      {
        name: 'lab.smoothing',
        type: "'smooth' | 'linear'",
        defaultValue: "'smooth'",
        descriptionAr: 'نمط رسم منحنيات الإيرادات والمصروفات.',
      },
      {
        name: 'lab.gaugeTarget',
        type: 'number',
        defaultValue: '84',
        descriptionAr: 'القيمة الابتدائية لمقياس الكفاءة الدائري.',
      },
    ],
    synonymsAr: ['رسوم بيانية', 'echarts', 'datazoom', 'radial gauge', 'مقياس دائري', 'تحليلات', 'بيانات'],
    codeExample: (lab) => `// Inspired by https://github.com/apache/echarts — Kayan-UI Analytics & Radial Gauge
import { AnalyticsRadialGauge } from '@kayan-ui/showcase/dataAdvanced/AnalyticsRadialGauge';

export function KayanAnalyticsPanel() {
  return (
    <div dir="rtl" className="w-full max-w-4xl">
      <AnalyticsRadialGauge
        mode="lab"
        lab={{
          metricView: ${JSON.stringify(String(lab.metricView ?? 'both'))},
          smoothing: ${JSON.stringify(String(lab.smoothing ?? 'smooth'))},
          gaugeTarget: ${Number(lab.gaugeTarget ?? 84)},
        }}
      />
    </div>
  );
}`,
  },
  {
    id: 'data4-enterprise-data-table',
    nameEn: 'EnterpriseDataTable',
    titleAr: 'جدول البيانات المتقدّم (Enterprise)',
    descriptionAr:
      'جدول بيانات احترافي يدعم الفرز المتعدد، البحث الفوري، الفلترة لكل عمود، إظهار وإخفاء الأعمدة، تثبيت الأعمدة، التحديد الجماعي، وترقيم الصفحات — مستلهم من TanStack Table.',
    section: 'components',
    kind: 'pattern',
    category: 'data',
    inspirationRepo: 'https://github.com/tanstack/table',
    inspirationLabel: 'TanStack/table (MIT Reference Inspiration)',
    file: 'showcase/web/src/dataAdvanced/EnterpriseDataTable.tsx',
    motionProfile: { kind: 'interactive-demo', intervalMs: 0, steps: 1 },
    defaultLab: {
      density: 'comfortable',
      enablePinning: true,
      pageSize: 5,
    },
    controls: [
      {
        kind: 'select',
        key: 'density',
        labelAr: 'كثافة الصفوف',
        options: [
          { value: 'comfortable', labelAr: 'مريحة (comfortable)' },
          { value: 'compact', labelAr: 'مضغوطة (compact)' },
        ],
      },
      {
        kind: 'select',
        key: 'pageSize',
        labelAr: 'عدد الصفوف في الصفحة',
        options: [
          { value: '4', labelAr: '4 صفوف' },
          { value: '5', labelAr: '5 صفوف' },
          { value: '8', labelAr: '8 صفوف' },
        ],
      },
      {
        kind: 'boolean',
        key: 'enablePinning',
        labelAr: 'تثبيت عمود الحساب والتحديد (Pinning)',
      },
    ],
    props: [
      {
        name: 'lab.density',
        type: "'comfortable' | 'compact'",
        defaultValue: "'comfortable'",
        descriptionAr: 'تتحكم بارتفاع الصفوف والمسافات الداخلية داخل الجدول.',
      },
      {
        name: 'lab.enablePinning',
        type: 'boolean',
        defaultValue: 'true',
        descriptionAr: 'يثبّت عمودي التحديد والحساب عند التمرير الأفقي.',
      },
      {
        name: 'lab.pageSize',
        type: 'number',
        defaultValue: '5',
        descriptionAr: 'عدد السجلات المعروضة في كل صفحة.',
      },
    ],
    synonymsAr: ['جدول بيانات', 'tanstack', 'data table', 'فرز', 'فلترة', 'تثبيت اعمدة', 'ترقيم صفحات'],
    codeExample: (lab) => `// Inspired by https://github.com/tanstack/table — Kayan-UI Enterprise Data Table
import { EnterpriseDataTable } from '@kayan-ui/showcase/dataAdvanced/EnterpriseDataTable';

export function KayanAccountsTable() {
  return (
    <div dir="rtl" className="w-full">
      <EnterpriseDataTable
        mode="lab"
        lab={{
          density: ${JSON.stringify(String(lab.density ?? 'comfortable'))},
          enablePinning: ${lab.enablePinning !== false},
          pageSize: ${Number(lab.pageSize ?? 5)},
        }}
      />
    </div>
  );
}`,
  },
  {
    id: 'data4-composed-area-bar',
    nameEn: 'ComposedAreaBarChart',
    titleAr: 'المخطط المركب بالمساحات والأعمدة',
    descriptionAr:
      'مخطط بياني يجمع المساحات المتدرجة والأعمدة وخط الصافي مع أزرار تبديل الفترات (أسبوع / شهر / سنة) ومفتاح تفاعلي لإظهار وإخفاء كل سلسلة — مستلهم من Recharts.',
    section: 'tabs-cards',
    kind: 'component',
    category: 'data',
    inspirationRepo: 'https://github.com/recharts/recharts',
    inspirationLabel: 'recharts/recharts (MIT Reference Inspiration)',
    file: 'showcase/web/src/dataAdvanced/ComposedAreaBarChart.tsx',
    motionProfile: { kind: 'interactive-demo', intervalMs: 0, steps: 1 },
    defaultLab: {
      timeframe: 'week',
      showTrendLine: true,
      barRadius: 6,
    },
    controls: [
      {
        kind: 'select',
        key: 'timeframe',
        labelAr: 'الفترة الزمنية',
        options: [
          { value: 'week', labelAr: 'أسبوع' },
          { value: 'month', labelAr: 'شهر' },
          { value: 'year', labelAr: 'سنة' },
        ],
      },
      {
        kind: 'range',
        key: 'barRadius',
        labelAr: 'استدارة الأعمدة (px)',
        min: 0,
        max: 12,
        step: 1,
        unit: 'px',
      },
      {
        kind: 'boolean',
        key: 'showTrendLine',
        labelAr: 'إظهار خط صافي التدفق',
      },
    ],
    props: [
      {
        name: 'lab.timeframe',
        type: "'week' | 'month' | 'year'",
        defaultValue: "'week'",
        descriptionAr: 'مجموعة البيانات الزمنية المعروضة داخل المخطط.',
      },
      {
        name: 'lab.showTrendLine',
        type: 'boolean',
        defaultValue: 'true',
        descriptionAr: 'إظهار أو إخفاء خط صافي التدفق المتقطع.',
      },
      {
        name: 'lab.barRadius',
        type: 'number',
        defaultValue: '6',
        descriptionAr: 'نصف قطر استدارة حواف الأعمدة بالبكسل.',
      },
    ],
    synonymsAr: ['مخطط مركب', 'recharts', 'area chart', 'bar chart', 'ايرادات', 'مصروفات'],
    codeExample: (lab) => `// Inspired by https://github.com/recharts/recharts — Kayan-UI Composed Chart
import { ComposedAreaBarChart } from '@kayan-ui/showcase/dataAdvanced/ComposedAreaBarChart';

export function KayanCashflowChart() {
  return (
    <div dir="rtl" className="w-full max-w-3xl">
      <ComposedAreaBarChart
        mode="lab"
        lab={{
          timeframe: ${JSON.stringify(String(lab.timeframe ?? 'week'))},
          showTrendLine: ${lab.showTrendLine !== false},
          barRadius: ${Number(lab.barRadius ?? 6)},
        }}
      />
    </div>
  );
}`,
  },
  {
    id: 'data4-heatmap-sparklines',
    nameEn: 'HeatmapBrushSparklines',
    titleAr: 'الخريطة الحرارية والمخطط المصغّر',
    descriptionAr:
      'خريطة حرارية تفاعلية لكثافة النشاط حسب الأيام والساعات مع تلميحات فورية ومخطط مصغّر (Sparkline) يدعم تحديد النطاق وحساب المتوسط ونسبة التغيّر — مستلهم من Airbnb visx.',
    section: 'tabs-cards',
    kind: 'effect',
    category: 'data',
    inspirationRepo: 'https://github.com/airbnb/visx',
    inspirationLabel: 'airbnb/visx (MIT Reference Inspiration)',
    file: 'showcase/web/src/dataAdvanced/HeatmapBrushSparklines.tsx',
    motionProfile: { kind: 'interactive-demo', intervalMs: 0, steps: 1 },
    defaultLab: {
      palette: 'lime',
      showGridValues: false,
    },
    controls: [
      {
        kind: 'select',
        key: 'palette',
        labelAr: 'لوحة الكثافة اللونية',
        options: [
          { value: 'lime', labelAr: 'ليموني كيان (Electric Lime)' },
          { value: 'mono', labelAr: 'رمادي أحادي (Charcoal)' },
          { value: 'emerald', labelAr: 'أخضر زمردي (Emerald)' },
        ],
      },
      {
        kind: 'boolean',
        key: 'showGridValues',
        labelAr: 'إظهار القيم الرقمية داخل الخلايا',
      },
    ],
    props: [
      {
        name: 'lab.palette',
        type: "'lime' | 'mono' | 'emerald'",
        defaultValue: "'lime'",
        descriptionAr: 'تدرّج شدة اللون لخلايا الكثافة في الوضعين الفاتح والداكن.',
      },
      {
        name: 'lab.showGridValues',
        type: 'boolean',
        defaultValue: 'false',
        descriptionAr: 'يعرض عدد العمليات مباشرة داخل كل خلية في وضع المختبر.',
      },
    ],
    synonymsAr: ['خريطة حرارية', 'visx', 'heatmap', 'sparkline', 'brush', 'كثافة النشاط'],
    codeExample: (lab) => `// Inspired by https://github.com/airbnb/visx — Kayan-UI Heatmap & Brush Sparklines
import { HeatmapBrushSparklines } from '@kayan-ui/showcase/dataAdvanced/HeatmapBrushSparklines';

export function KayanActivityHeatmap() {
  return (
    <div dir="rtl" className="w-full max-w-3xl">
      <HeatmapBrushSparklines
        mode="lab"
        lab={{
          palette: ${JSON.stringify(String(lab.palette ?? 'lime'))},
          showGridValues: ${Boolean(lab.showGridValues)},
        }}
      />
    </div>
  );
}`,
  },
  {
    id: 'data4-sankey-radar-chart',
    nameEn: 'SankeyRadarChart',
    titleAr: 'مخطط التدفق (Sankey) والرادار',
    descriptionAr:
      'مخطط تدفق سانكي تفاعلي يبرز مسارات التحويل ونسبها مع مخطط راداري متعدد الأبعاد لمقارنة الأداء الحالي بالهدف الفصلي — مستلهم من Nivo.',
    section: 'shapes-effects',
    kind: 'effect',
    category: 'data',
    inspirationRepo: 'https://github.com/plouc/nivo',
    inspirationLabel: 'plouc/nivo (MIT Reference Inspiration)',
    file: 'showcase/web/src/dataAdvanced/SankeyRadarChart.tsx',
    motionProfile: { kind: 'interactive-demo', intervalMs: 0, steps: 1 },
    defaultLab: {
      chartView: 'split',
      radarScale: 'filled',
    },
    controls: [
      {
        kind: 'select',
        key: 'chartView',
        labelAr: 'تخطيط المخططين',
        options: [
          { value: 'split', labelAr: 'تدفق + رادار معًا' },
          { value: 'sankey', labelAr: 'مخطط التدفق فقط' },
          { value: 'radar', labelAr: 'الرادار فقط' },
        ],
      },
      {
        kind: 'select',
        key: 'radarScale',
        labelAr: 'نمط تعبئة الرادار',
        options: [
          { value: 'filled', labelAr: 'مضلّع مظلّل (filled)' },
          { value: 'outlined', labelAr: 'محيط خطي (outlined)' },
        ],
      },
    ],
    props: [
      {
        name: 'lab.chartView',
        type: "'split' | 'sankey' | 'radar'",
        defaultValue: "'split'",
        descriptionAr: 'يعرض المخططين متجاورين أو أحدهما بشكل موسّع.',
      },
      {
        name: 'lab.radarScale',
        type: "'filled' | 'outlined'",
        defaultValue: "'filled'",
        descriptionAr: 'تعبئة شبه شفافة أو إطار خطي لمساحة الأداء الحالي.',
      },
    ],
    synonymsAr: ['سانكي', 'رادار', 'nivo', 'sankey', 'radar chart', 'تدفق التحويل'],
    codeExample: (lab) => `// Inspired by https://github.com/plouc/nivo — Kayan-UI Sankey & Radar
import { SankeyRadarChart } from '@kayan-ui/showcase/dataAdvanced/SankeyRadarChart';

export function KayanFlowAndRadar() {
  return (
    <div dir="rtl" className="w-full max-w-4xl">
      <SankeyRadarChart
        mode="lab"
        lab={{
          chartView: ${JSON.stringify(String(lab.chartView ?? 'split'))},
          radarScale: ${JSON.stringify(String(lab.radarScale ?? 'filled'))},
        }}
      />
    </div>
  );
}`,
  },
  {
    id: 'data4-kpi-uptime-tracker',
    nameEn: 'KpiUptimeTracker',
    titleAr: 'بطاقات المؤشرات وشريط الجاهزية',
    descriptionAr:
      'بطاقات مؤشرات أداء رئيسية (KPI) بأرقام جدولية دقيقة وشارات نمو ومخططات مصغرة مدمجة، مقترنة بشريط تتبع جاهزية الخدمة اليومي بتفاصيل كل يوم — مستلهم من Tremor.',
    section: 'tabs-cards',
    kind: 'pattern',
    category: 'data',
    inspirationRepo: 'https://github.com/tremorlabs/tremor',
    inspirationLabel: 'tremorlabs/tremor (Apache-2.0 Reference Inspiration)',
    file: 'showcase/web/src/dataAdvanced/KpiUptimeTracker.tsx',
    motionProfile: { kind: 'interactive-demo', intervalMs: 0, steps: 1 },
    defaultLab: {
      sparkStyle: 'area',
      uptimeDays: 30,
    },
    controls: [
      {
        kind: 'select',
        key: 'sparkStyle',
        labelAr: 'نمط المخطط المصغّر',
        options: [
          { value: 'area', labelAr: 'خط انسيابي (line)' },
          { value: 'bar', labelAr: 'أعمدة مصغّرة (bars)' },
        ],
      },
      {
        kind: 'select',
        key: 'uptimeDays',
        labelAr: 'عدد أيام الجاهزية',
        options: [
          { value: '14', labelAr: '14 يومًا' },
          { value: '30', labelAr: '30 يومًا' },
          { value: '45', labelAr: '45 يومًا' },
        ],
      },
    ],
    props: [
      {
        name: 'lab.sparkStyle',
        type: "'area' | 'bar'",
        defaultValue: "'area'",
        descriptionAr: 'تبديل الرسم المصغّر داخل بطاقات المؤشرات بين الخطوط والأعمدة.',
      },
      {
        name: 'lab.uptimeDays',
        type: 'number',
        defaultValue: '30',
        descriptionAr: 'عدد الأيام المعروضة في شريط جاهزية الخدمة.',
      },
    ],
    synonymsAr: ['مؤشرات اداء', 'kpi', 'tremor', 'uptime', 'tracker', 'جاهزية الخدمة'],
    codeExample: (lab) => `// Inspired by https://github.com/tremorlabs/tremor — Kayan-UI KPI & Uptime Tracker
import { KpiUptimeTracker } from '@kayan-ui/showcase/dataAdvanced/KpiUptimeTracker';

export function KayanStatusOverview() {
  return (
    <div dir="rtl" className="w-full max-w-4xl">
      <KpiUptimeTracker
        mode="lab"
        lab={{
          sparkStyle: ${JSON.stringify(String(lab.sparkStyle ?? 'area'))},
          uptimeDays: ${Number(lab.uptimeDays ?? 30)},
        }}
      />
    </div>
  );
}`,
  },
];

export const DATA_ADVANCED_ENTRIES: ResolvedWebEntry[] = DATA_ADVANCED_BLUEPRINTS.map((bp) => {
  const record: CatalogRecord = {
    id: bp.id,
    name: bp.nameEn,
    kind: bp.kind,
    category: bp.category,
    platforms: ['web'],
    status: 'review',
    states: ['default', 'hover', 'focus', 'active'],
    variants: ['kayan-data-4'],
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
      source_id: `phase4:${bp.id}`,
      license: `Kayan-UI original implementation (inspired by ${bp.inspirationLabel})`,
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
      controls: bp.controls,
      defaultLab: bp.defaultLab,
      props: bp.props,
      codeExample: bp.codeExample,
    },
    previewStatus: 'live',
    componentKey: bp.nameEn,
    canonicalId: null,
    canCopyCode: true,
    dependencies: ['react', 'lucide-react', '@kayan-ui/web'],
    synonymsAr: bp.synonymsAr,
    sourceRecord: {
      id: `ref-${bp.id}`,
      type: 'open-source-reference',
      repository: bp.inspirationRepo,
      license: bp.inspirationLabel.includes('Apache') ? 'Apache-2.0' : 'MIT',
      status: 'referenced',
      notes: bp.inspirationLabel,
    },
    githubSourceUrl: `https://github.com/KAYANSTOR/Kayan-UI/blob/main/${bp.file}`,
    normalizedSearchText: normalizeSearchText(
      `${bp.id} ${bp.nameEn} ${bp.titleAr} ${bp.descriptionAr} ${bp.synonymsAr.join(' ')} ${bp.inspirationRepo}`,
    ),
    isTrial: false,
  };
});

export const DATA_ADVANCED_BY_ID = new Map<string, ResolvedWebEntry>(
  DATA_ADVANCED_ENTRIES.map((e) => [e.record.id, e]),
);

export const DATA_ADVANCED_IDS = new Set<string>(DATA_ADVANCED_BLUEPRINTS.map((b) => b.id));

export function hasDataAdvancedPreview(id: string): boolean {
  return DATA_ADVANCED_IDS.has(id);
}

export function DataAdvancedPreview({
  id,
  mode = 'card',
  lab,
  demo,
}: {
  id: string;
  mode?: 'card' | 'lab';
  lab?: LabValues;
  demo?: PreviewDemoState;
}) {
  switch (id) {
    case 'data4-analytics-radial-gauge':
      return <AnalyticsRadialGauge mode={mode} lab={lab} demo={demo} />;
    case 'data4-enterprise-data-table':
      return <EnterpriseDataTable mode={mode} lab={lab} demo={demo} />;
    case 'data4-composed-area-bar':
      return <ComposedAreaBarChart mode={mode} lab={lab} demo={demo} />;
    case 'data4-heatmap-sparklines':
      return <HeatmapBrushSparklines mode={mode} lab={lab} demo={demo} />;
    case 'data4-sankey-radar-chart':
      return <SankeyRadarChart mode={mode} lab={lab} demo={demo} />;
    case 'data4-kpi-uptime-tracker':
      return <KpiUptimeTracker mode={mode} lab={lab} demo={demo} />;
    default:
      return null;
  }
}
