import React from 'react';
import type { CatalogRecord } from '../catalog/catalogUtils';
import type { LabValues } from '../catalog/componentMeta';
import type { GallerySectionId, ResolvedWebEntry } from '../registry/webRegistry';
import { normalizeSearchText } from '../registry/webRegistry';
import type { GalleryMotionProfile, PreviewDemoState } from '../components/galleryMotionModel';
import { SpotlightTiltKinetic } from './SpotlightTiltKinetic';
import { AnimatedBorderBeam } from './AnimatedBorderBeam';
import { AutoAnimateGrid } from './AutoAnimateGrid';
import { ShiftFlutedCard } from './ShiftFlutedCard';
import { MagneticDockDialog } from './MagneticDockDialog';

interface MotionAdvancedBlueprint {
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

export const MOTION_ADVANCED_BLUEPRINTS: MotionAdvancedBlueprint[] = [
  {
    id: 'motion3-spotlight-tilt-kinetic',
    nameEn: 'SpotlightTiltKinetic',
    titleAr: 'بطاقة الميلان 3D والنص الحركي',
    descriptionAr:
      'بطاقة تميل بثلاثة أبعاد وتتبع مؤشر الفأرة بإضاءة شعاعية ناعمة بأداء 60fps، مقترنة بنص حركي متدرّج يحافظ على ترابط الحروف العربية واللاتينية — مستلهمة من React Bits.',
    section: 'motion',
    kind: 'effect',
    category: 'motion',
    inspirationRepo: 'https://github.com/DavidHDev/react-bits',
    inspirationLabel: 'DavidHDev/react-bits (MIT Reference Inspiration)',
    file: 'showcase/web/src/motionAdvanced/SpotlightTiltKinetic.tsx',
    motionProfile: { kind: 'interactive-demo', intervalMs: 2600, steps: 3 },
    defaultLab: {
      maxTilt: 12,
      spotlightSize: 210,
      kineticStyle: 'blur-rise',
    },
    controls: [
      {
        kind: 'select',
        key: 'kineticStyle',
        labelAr: 'نمط ظهور النص الحركي',
        options: [
          { value: 'blur-rise', labelAr: 'انجلاء ضبابي صاعد (blur-rise)' },
          { value: 'wave-lift', labelAr: 'موجة نابضية مرنة (wave-lift)' },
          { value: 'split-mask', labelAr: 'قناع انزلاق تحريري (split-mask)' },
        ],
      },
      {
        kind: 'range',
        key: 'maxTilt',
        labelAr: 'زاوية الميلان القصوى (°)',
        min: 4,
        max: 20,
        step: 1,
        unit: '°',
      },
      {
        kind: 'range',
        key: 'spotlightSize',
        labelAr: 'قطر بقعة الضوء (px)',
        min: 120,
        max: 320,
        step: 10,
        unit: 'px',
      },
    ],
    props: [
      {
        name: 'lab.maxTilt',
        type: 'number',
        defaultValue: '12',
        descriptionAr: 'أقصى درجة دوران ثلاثي الأبعاد حول محوري X و Y عند تحريك المؤشر.',
      },
      {
        name: 'lab.spotlightSize',
        type: 'number',
        defaultValue: '210',
        descriptionAr: 'قطر هالة الإضاءة المتتبّعة بالبكسل فوق سطح البطاقة.',
      },
      {
        name: 'lab.kineticStyle',
        type: "'blur-rise' | 'wave-lift' | 'split-mask'",
        defaultValue: "'blur-rise'",
        descriptionAr: 'إيقاع دخول الكلمات العربية واللاتينية مع الحفاظ على اتصال الحروف.',
      },
    ],
    synonymsAr: [
      'ميلان ثلاثي الابعاد',
      'بقعة ضوء',
      'نص حركي',
      'spotlight tilt',
      'kinetic text',
      'react bits',
      'حركات',
    ],
    codeExample: (lab) => `// Inspired by https://github.com/DavidHDev/react-bits — Kayan-UI RTL Motion
import { SpotlightTiltKinetic } from '@kayan-ui/showcase/motionAdvanced/SpotlightTiltKinetic';

export function KayanTiltShowcase() {
  return (
    <div dir="rtl" className="w-full max-w-xl">
      <SpotlightTiltKinetic
        mode="lab"
        lab={{
          maxTilt: ${Number(lab.maxTilt ?? 12)},
          spotlightSize: ${Number(lab.spotlightSize ?? 210)},
          kineticStyle: ${JSON.stringify(String(lab.kineticStyle ?? 'blur-rise'))},
        }}
      />
    </div>
  );
}`,
  },
  {
    id: 'motion3-animated-border-beam',
    nameEn: 'AnimatedBorderBeam',
    titleAr: 'الحزم الضوئية والإطار المضيء',
    descriptionAr:
      'مخطط تكامل يربط العقد بحزم ضوئية متحركة أحادية أو ثنائية الاتجاه داخل بطاقة محاطة بإطار ضوئي يدور حول الحواف بسلاسة واحترام كامل لتقليل الحركة — مستلهمة من Magic UI.',
    section: 'motion',
    kind: 'effect',
    category: 'motion',
    inspirationRepo: 'https://github.com/magicuidesign/magicui',
    inspirationLabel: 'magicuidesign/magicui (MIT Reference Inspiration)',
    file: 'showcase/web/src/motionAdvanced/AnimatedBorderBeam.tsx',
    motionProfile: { kind: 'continuous-native', intervalMs: 0, steps: 1 },
    defaultLab: {
      beamSpeed: 3.6,
      bidirectional: true,
      beamTone: 'accent',
    },
    controls: [
      {
        kind: 'select',
        key: 'beamTone',
        labelAr: 'لون الحزمة الضوئية',
        options: [
          { value: 'accent', labelAr: 'لون كيان البارز (accent)' },
          { value: 'emerald', labelAr: 'أخضر زمردي (emerald)' },
          { value: 'amber', labelAr: 'ذهبي دافئ (amber)' },
        ],
      },
      {
        kind: 'range',
        key: 'beamSpeed',
        labelAr: 'مدة الدورة (ثانية)',
        min: 2,
        max: 8,
        step: 0.4,
        unit: 's',
      },
      {
        kind: 'boolean',
        key: 'bidirectional',
        labelAr: 'تدفّق ثنائي الاتجاه (bidirectional)',
      },
    ],
    props: [
      {
        name: 'lab.beamSpeed',
        type: 'number',
        defaultValue: '3.6',
        descriptionAr: 'الزمن بالثواني لاكتمال دورة الحزمة الضوئية ومسارات العقد.',
      },
      {
        name: 'lab.bidirectional',
        type: 'boolean',
        defaultValue: 'true',
        descriptionAr: 'يعكس اتجاه المسارات الصادرة لمحاكاة التزامن ثنائي الاتجاه.',
      },
      {
        name: 'lab.beamTone',
        type: "'accent' | 'emerald' | 'amber'",
        defaultValue: "'accent'",
        descriptionAr: 'لوحة ألوان الحزمة المتوافقة مع الوضعين الفاتح والداكن.',
      },
    ],
    synonymsAr: [
      'حزم ضوئية',
      'اطار مضيء',
      'animated beam',
      'border beam',
      'magicui',
      'تكامل',
      'سير العمل',
    ],
    codeExample: (lab) => `// Inspired by https://github.com/magicuidesign/magicui — Kayan-UI Beam Card
import { AnimatedBorderBeam } from '@kayan-ui/showcase/motionAdvanced/AnimatedBorderBeam';

export function KayanWorkflowBeam() {
  return (
    <div dir="rtl" className="w-full max-w-2xl">
      <AnimatedBorderBeam
        mode="lab"
        lab={{
          beamSpeed: ${Number(lab.beamSpeed ?? 3.6)},
          bidirectional: ${lab.bidirectional !== false},
          beamTone: ${JSON.stringify(String(lab.beamTone ?? 'accent'))},
        }}
      />
    </div>
  );
}`,
  },
  {
    id: 'motion3-auto-animate-grid',
    nameEn: 'AutoAnimateGrid',
    titleAr: 'القائمة والشبكة المتحركة تلقائيًا',
    descriptionAr:
      'شبكة وقائمة بطاقات تعيد ترتيب العناصر بانسيابية تلقائية عند الإضافة أو الحذف أو الفرز أو الفلترة أو التبديل بين الشبكة والقائمة — مستلهمة من FormKit AutoAnimate.',
    section: 'motion',
    kind: 'pattern',
    category: 'motion',
    inspirationRepo: 'https://github.com/formkit/auto-animate',
    inspirationLabel: 'formkit/auto-animate (MIT Reference Inspiration)',
    file: 'showcase/web/src/motionAdvanced/AutoAnimateGrid.tsx',
    motionProfile: { kind: 'interactive-demo', intervalMs: 2400, steps: 3 },
    defaultLab: {
      layoutMode: 'grid',
      springSpeed: 'smooth',
    },
    controls: [
      {
        kind: 'select',
        key: 'layoutMode',
        labelAr: 'تخطيط العرض',
        options: [
          { value: 'grid', labelAr: 'شبكة بطاقات (grid)' },
          { value: 'list', labelAr: 'قائمة متراصة (list)' },
        ],
      },
      {
        kind: 'select',
        key: 'springSpeed',
        labelAr: 'استجابة حركة الترتيب',
        options: [
          { value: 'snappy', labelAr: 'سريعة حاسمة (snappy)' },
          { value: 'smooth', labelAr: 'متزنة سلسة (smooth)' },
          { value: 'gentle', labelAr: 'هادئة ناعمة (gentle)' },
        ],
      },
    ],
    props: [
      {
        name: 'lab.layoutMode',
        type: "'grid' | 'list'",
        defaultValue: "'grid'",
        descriptionAr: 'تبديل فوري بين الشبكة والقائمة مع انتقال تلقائي لمواقع العناصر.',
      },
      {
        name: 'lab.springSpeed',
        type: "'snappy' | 'smooth' | 'gentle'",
        defaultValue: "'smooth'",
        descriptionAr: 'ضبط معاملات النابض لحركات الدخول والخروج وإعادة الترتيب.',
      },
    ],
    synonymsAr: [
      'قائمة متحركة',
      'شبكة تلقائية',
      'auto animate',
      'formkit',
      'فلترة',
      'ترتيب',
      'flip layout',
    ],
    codeExample: (lab) => `// Inspired by https://github.com/formkit/auto-animate — Kayan-UI Auto Grid
import { AutoAnimateGrid } from '@kayan-ui/showcase/motionAdvanced/AutoAnimateGrid';

export function KayanFilterableGrid() {
  return (
    <div dir="rtl" className="w-full max-w-2xl">
      <AutoAnimateGrid
        mode="lab"
        lab={{
          layoutMode: ${JSON.stringify(String(lab.layoutMode ?? 'grid'))},
          springSpeed: ${JSON.stringify(String(lab.springSpeed ?? 'smooth'))},
        }}
      />
    </div>
  );
}`,
  },
  {
    id: 'motion3-shift-fluted-card',
    nameEn: 'ShiftFlutedCard',
    titleAr: 'البطاقة المتحوّلة والزجاج المضلّع',
    descriptionAr:
      'بطاقة تنزلق بسلاسة لكشف تفاصيل وإجراءات إضافية عند التمرير أو النقر، موضوعة فوق لوحة زجاج مضلّع معماري يتفاعل مع الإضاءة والوضعين الفاتح والداكن — مستلهمة من Cult UI.',
    section: 'motion',
    kind: 'component',
    category: 'motion',
    inspirationRepo: 'https://github.com/nolly-studio/cult-ui',
    inspirationLabel: 'nolly-studio/cult-ui (MIT Reference Inspiration)',
    file: 'showcase/web/src/motionAdvanced/ShiftFlutedCard.tsx',
    motionProfile: { kind: 'interactive-demo', intervalMs: 2800, steps: 2 },
    defaultLab: {
      fluteDensity: 'medium',
      glassFrost: 12,
      defaultExpanded: false,
    },
    controls: [
      {
        kind: 'select',
        key: 'fluteDensity',
        labelAr: 'كثافة تضليع الزجاج',
        options: [
          { value: 'fine', labelAr: 'دقيق ناعم (fine)' },
          { value: 'medium', labelAr: 'متوسط معماري (medium)' },
          { value: 'wide', labelAr: 'عريض بارز (wide)' },
        ],
      },
      {
        kind: 'range',
        key: 'glassFrost',
        labelAr: 'تعتيم الزجاج (blur px)',
        min: 4,
        max: 20,
        step: 2,
        unit: 'px',
      },
      {
        kind: 'boolean',
        key: 'defaultExpanded',
        labelAr: 'فتح تفاصيل البطاقة افتراضيًا',
      },
    ],
    props: [
      {
        name: 'lab.fluteDensity',
        type: "'fine' | 'medium' | 'wide'",
        defaultValue: "'medium'",
        descriptionAr: 'تتحكم بعرض الأخاديد العمودية للزجاج المضلّع.',
      },
      {
        name: 'lab.glassFrost',
        type: 'number',
        defaultValue: '12',
        descriptionAr: 'قوة التمويه الضبابي (backdrop-filter blur) بالبكسل.',
      },
      {
        name: 'lab.defaultExpanded',
        type: 'boolean',
        defaultValue: 'false',
        descriptionAr: 'تبدأ البطاقة في حالة مفتوحة لعرض الأزرار والمحتوى الثانوي مباشرة.',
      },
    ],
    synonymsAr: [
      'زجاج مضلع',
      'بطاقة متحولة',
      'shift card',
      'fluted glass',
      'cult ui',
      'كشف محتوى',
    ],
    codeExample: (lab) => `// Inspired by https://github.com/nolly-studio/cult-ui — Kayan-UI Fluted Shift Card
import { ShiftFlutedCard } from '@kayan-ui/showcase/motionAdvanced/ShiftFlutedCard';

export function KayanFlutedShowcase() {
  return (
    <div dir="rtl" className="w-full max-w-xl">
      <ShiftFlutedCard
        mode="lab"
        lab={{
          fluteDensity: ${JSON.stringify(String(lab.fluteDensity ?? 'medium'))},
          glassFrost: ${Number(lab.glassFrost ?? 12)},
          defaultExpanded: ${Boolean(lab.defaultExpanded)},
        }}
      />
    </div>
  );
}`,
  },
  {
    id: 'motion3-magnetic-dock-dialog',
    nameEn: 'MagneticDockDialog',
    titleAr: 'الشريط المغناطيسي والحوار المتحوّل',
    descriptionAr:
      'شريط أيقونات سفلي يتكبّر بفيزياء مغناطيسية ناعمة عند اقتراب المؤشر، مرتبط ببطاقة تتمدد بانتقال مشترك (layoutId) إلى نافذة تفصيلية مع Escape واستعادة التركيز — مستلهم من Motion Primitives.',
    section: 'motion',
    kind: 'component',
    category: 'motion',
    inspirationRepo: 'https://github.com/ibelick/motion-primitives',
    inspirationLabel: 'ibelick/motion-primitives (MIT License)',
    file: 'showcase/web/src/motionAdvanced/MagneticDockDialog.tsx',
    motionProfile: { kind: 'interactive-demo', intervalMs: 2600, steps: 5 },
    defaultLab: {
      magnification: 1.52,
      distancePx: 130,
      springPreset: 'responsive',
    },
    controls: [
      {
        kind: 'range',
        key: 'magnification',
        labelAr: 'معامل التكبير المغناطيسي',
        min: 1.2,
        max: 1.85,
        step: 0.05,
      },
      {
        kind: 'range',
        key: 'distancePx',
        labelAr: 'نطاق الجذب المغناطيسي (px)',
        min: 80,
        max: 200,
        step: 10,
        unit: 'px',
      },
      {
        kind: 'select',
        key: 'springPreset',
        labelAr: 'إحساس نابض الحوار',
        options: [
          { value: 'responsive', labelAr: 'سريع متزن (responsive)' },
          { value: 'bouncy', labelAr: 'نابضي حيوي (bouncy)' },
          { value: 'calm', labelAr: 'هادئ ناعم (calm)' },
        ],
      },
    ],
    props: [
      {
        name: 'lab.magnification',
        type: 'number',
        defaultValue: '1.52',
        descriptionAr: 'أقصى معامل تكبير لأيقونة الشريط عند تمرير المؤشر فوق مركزها.',
      },
      {
        name: 'lab.distancePx',
        type: 'number',
        defaultValue: '130',
        descriptionAr: 'المسافة الأفقية بالبكسل التي يبدأ عندها الجذب المغناطيسي.',
      },
      {
        name: 'lab.springPreset',
        type: "'responsive' | 'bouncy' | 'calm'",
        defaultValue: "'responsive'",
        descriptionAr: 'نمط فيزياء النابض للانتقال المشترك في نافذة MorphingDialog.',
      },
    ],
    synonymsAr: [
      'شريط مغناطيسي',
      'دوك',
      'حوار متحول',
      'magnetic dock',
      'morphing dialog',
      'motion primitives',
      'ibelick',
    ],
    codeExample: (lab) => `// Inspired by https://github.com/ibelick/motion-primitives (MIT) — Kayan-UI Dock & Dialog
import { MagneticDockDialog } from '@kayan-ui/showcase/motionAdvanced/MagneticDockDialog';

export function KayanDockDialogDemo() {
  return (
    <div dir="rtl" className="w-full max-w-xl">
      <MagneticDockDialog
        mode="lab"
        lab={{
          magnification: ${Number(lab.magnification ?? 1.52)},
          distancePx: ${Number(lab.distancePx ?? 130)},
          springPreset: ${JSON.stringify(String(lab.springPreset ?? 'responsive'))},
        }}
      />
    </div>
  );
}`,
  },
];

export const MOTION_ADVANCED_ENTRIES: ResolvedWebEntry[] = MOTION_ADVANCED_BLUEPRINTS.map((bp) => {
  const record: CatalogRecord = {
    id: bp.id,
    name: bp.nameEn,
    kind: bp.kind,
    category: bp.category,
    platforms: ['web'],
    status: 'review',
    states: ['default', 'hover', 'focus', 'open', 'reduced-motion'],
    variants: ['kayan-motion-3'],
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
      source_id: `phase3:${bp.id}`,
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
    dependencies: ['react', 'motion', 'lucide-react', '@kayan-ui/web'],
    synonymsAr: bp.synonymsAr,
    sourceRecord: {
      id: `ref-${bp.id}`,
      type: 'open-source-reference',
      repository: bp.inspirationRepo,
      license: 'MIT',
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

export const MOTION_ADVANCED_BY_ID = new Map<string, ResolvedWebEntry>(
  MOTION_ADVANCED_ENTRIES.map((e) => [e.record.id, e]),
);

export const MOTION_ADVANCED_IDS = new Set<string>(MOTION_ADVANCED_BLUEPRINTS.map((b) => b.id));

export function hasMotionAdvancedPreview(id: string): boolean {
  return MOTION_ADVANCED_IDS.has(id);
}

export function MotionAdvancedPreview({
  id,
  mode = 'card',
  lab,
  replayKey,
  demo,
}: {
  id: string;
  mode?: 'card' | 'lab';
  lab?: LabValues;
  replayKey?: number;
  demo?: PreviewDemoState;
}) {
  switch (id) {
    case 'motion3-spotlight-tilt-kinetic':
      return <SpotlightTiltKinetic mode={mode} lab={lab} replayKey={replayKey} demo={demo} />;
    case 'motion3-animated-border-beam':
      return <AnimatedBorderBeam mode={mode} lab={lab} demo={demo} />;
    case 'motion3-auto-animate-grid':
      return <AutoAnimateGrid mode={mode} lab={lab} demo={demo} />;
    case 'motion3-shift-fluted-card':
      return <ShiftFlutedCard mode={mode} lab={lab} demo={demo} />;
    case 'motion3-magnetic-dock-dialog':
      return <MagneticDockDialog mode={mode} lab={lab} demo={demo} />;
    default:
      return null;
  }
}
