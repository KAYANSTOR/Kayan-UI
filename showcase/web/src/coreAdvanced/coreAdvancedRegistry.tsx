import React from 'react';
import type { CatalogRecord } from '../catalog/catalogUtils';
import type { LabValues } from '../catalog/componentMeta';
import type { GallerySectionId, ResolvedWebEntry } from '../registry/webRegistry';
import { normalizeSearchText } from '../registry/webRegistry';
import type { GalleryMotionProfile } from '../components/galleryMotionModel';
import { CommandPaletteCombobox } from './CommandPaletteCombobox';
import { MultiStepStepper } from './MultiStepStepper';
import { GlassPillTabs } from './GlassPillTabs';
import { MultiLevelCombobox } from './MultiLevelCombobox';
import { ContextMenuHoverCard } from './ContextMenuHoverCard';

interface CoreAdvancedBlueprint {
  id: string;
  nameEn: string;
  titleAr: string;
  descriptionAr: string;
  section: GallerySectionId;
  kind: 'component' | 'pattern';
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

export const CORE_ADVANCED_BLUEPRINTS: CoreAdvancedBlueprint[] = [
  {
    id: 'core2-command-palette',
    nameEn: 'CommandPaletteCombobox',
    titleAr: 'لوحة الأوامر والبحث المتعدّد (⌘K + Multi-Select)',
    descriptionAr:
      'لوحة أوامر فورية تفتح بـ Ctrl/Cmd + K مع تجميع النتائج وبحث عربي مطبّع، مقترنة بحقل اختيار متعدّد بالوسوم القابلة للإزالة — مستلهمة من shadcn/ui.',
    section: 'components',
    kind: 'component',
    category: 'overlays',
    inspirationRepo: 'https://github.com/shadcn-ui/ui',
    inspirationLabel: 'shadcn/ui (MIT Reference Inspiration)',
    file: 'showcase/web/src/coreAdvanced/CommandPaletteCombobox.tsx',
    motionProfile: { kind: 'static', intervalMs: 0, steps: 1 },
    defaultLab: {
      placeholder: 'ابحث عن أمر أو أضف وسوم التحديد...',
      maxTags: 5,
      enableShortcut: true,
    },
    controls: [
      {
        kind: 'range',
        key: 'maxTags',
        labelAr: 'الحد الأقصى للوسوم (maxTags)',
        min: 2,
        max: 6,
        step: 1,
      },
      {
        kind: 'boolean',
        key: 'enableShortcut',
        labelAr: 'تفعيل اختصار Ctrl/Cmd + K',
      },
    ],
    props: [
      {
        name: 'mode',
        type: "'card' | 'lab'",
        defaultValue: "'card'",
        descriptionAr: 'يضبط تفاعل المختبر الكامل واختصار لوحة المفاتيح.',
      },
      {
        name: 'lab.maxTags',
        type: 'number',
        defaultValue: '5',
        descriptionAr: 'أقصى عدد للوسوم القابلة للتحديد داخل حقل الاختيار المتعدّد.',
      },
      {
        name: 'lab.enableShortcut',
        type: 'boolean',
        defaultValue: 'true',
        descriptionAr: 'يُفعّل فتح لوحة الأوامر عبر Ctrl/Cmd + K مع العودة للزر عند Escape.',
      },
    ],
    synonymsAr: [
      'لوحة الاوامر',
      'بحث سريع',
      'اختيار متعدد',
      'combobox',
      'command palette',
      'shadcn',
      'ctrl k',
    ],
    codeExample: (lab) => `// Inspired by https://github.com/shadcn-ui/ui — Kayan-UI RTL Implementation
import { CommandPaletteCombobox } from '@kayan-ui/showcase/coreAdvanced/CommandPaletteCombobox';

export function KayanCommandDemo() {
  return (
    <div dir="rtl" className="w-full max-w-xl">
      <CommandPaletteCombobox
        mode="lab"
        lab={{
          placeholder: ${JSON.stringify(String(lab.placeholder ?? 'ابحث عن أمر أو أضف وسوم التحديد...'))},
          maxTags: ${Number(lab.maxTags ?? 5)},
          enableShortcut: ${lab.enableShortcut !== false},
        }}
      />
    </div>
  );
}`,
  },
  {
    id: 'core2-multi-step-stepper',
    nameEn: 'MultiStepStepper',
    titleAr: 'متتبّع الخطوات التفاعلي بالتحقّق الفوري',
    descriptionAr:
      'شريط خطوات ذكي يدير حالات الاكتمال والنشاط والخطأ مع منع التقدّم قبل استيفاء الحقول المطلوبة وانتقالات سلسة متجاوبة — مستلهم من Mantine.',
    section: 'components',
    kind: 'pattern',
    category: 'forms',
    inspirationRepo: 'https://github.com/mantinedev/mantine',
    inspirationLabel: 'mantinedev/mantine (MIT Reference Inspiration)',
    file: 'showcase/web/src/coreAdvanced/MultiStepStepper.tsx',
    motionProfile: { kind: 'static', intervalMs: 0, steps: 1 },
    defaultLab: {
      orientation: 'horizontal',
      simulateError: false,
    },
    controls: [
      {
        kind: 'select',
        key: 'orientation',
        labelAr: 'تخطيط الخطوات (orientation)',
        options: [
          { value: 'horizontal', labelAr: 'أفقي متدرّج (horizontal)' },
          { value: 'vertical', labelAr: 'عمودي تفصيلي (vertical)' },
        ],
      },
      {
        kind: 'boolean',
        key: 'simulateError',
        labelAr: 'إبراز حالة خطأ مبدئي',
      },
    ],
    props: [
      {
        name: 'lab.orientation',
        type: "'horizontal' | 'vertical'",
        defaultValue: "'horizontal'",
        descriptionAr: 'توجيه مسار الخطوات في الشاشات الواسعة مع استجابة كاملة للجوال.',
      },
      {
        name: 'validateStepperStep',
        type: '(step, form) => StepValidationResult',
        descriptionAr: 'دالة تحقّق نقية تمنع الانتقال قبل سلامة الحقول المطلوبة.',
      },
    ],
    synonymsAr: ['خطوات', 'stepper', 'mantine', 'تحقق فوري', 'معالج اعداد', 'wizard'],
    codeExample: (lab) => `// Inspired by https://github.com/mantinedev/mantine — Kayan-UI RTL Stepper
import { MultiStepStepper } from '@kayan-ui/showcase/coreAdvanced/MultiStepStepper';

export function KayanOnboardingStepper() {
  return (
    <div dir="rtl" className="w-full max-w-2xl">
      <MultiStepStepper
        mode="lab"
        lab={{
          orientation: ${JSON.stringify(String(lab.orientation ?? 'horizontal'))},
          simulateError: ${Boolean(lab.simulateError)},
        }}
      />
    </div>
  );
}`,
  },
  {
    id: 'core2-glass-pill-tabs',
    nameEn: 'GlassPillTabs',
    titleAr: 'تبويبات كبسولية زجاجية بمؤشّر منزلق حيّ',
    descriptionAr:
      'تبويبات بتأثير زجاجي ضبابي مع كبسولة مؤشّر منزلقة بتناغم RTL وعدادات حيّة تتحدّث مباشرة مع لوحة العرض — مستلهمة من HeroUI.',
    section: 'tabs-cards',
    kind: 'component',
    category: 'navigation',
    inspirationRepo: 'https://github.com/heroui-inc/heroui',
    inspirationLabel: 'heroui-inc/heroui (MIT Reference Inspiration)',
    file: 'showcase/web/src/coreAdvanced/GlassPillTabs.tsx',
    motionProfile: { kind: 'static', intervalMs: 0, steps: 1 },
    defaultLab: {
      variant: 'glass',
      showCounts: true,
    },
    controls: [
      {
        kind: 'select',
        key: 'variant',
        labelAr: 'نمط السطح (variant)',
        options: [
          { value: 'glass', labelAr: 'زجاجي ضبابي (glass)' },
          { value: 'bordered', labelAr: 'محدّد بحدود (bordered)' },
          { value: 'underlined', labelAr: 'خط سفلي منزلق (underlined)' },
        ],
      },
      {
        kind: 'boolean',
        key: 'showCounts',
        labelAr: 'إظهار العدادات الحية',
      },
    ],
    props: [
      {
        name: 'lab.variant',
        type: "'glass' | 'bordered' | 'underlined'",
        defaultValue: "'glass'",
        descriptionAr: 'يمزج بين التعتيم الزجاجي أو الحدود أو المؤشّر السفلي المتحرك.',
      },
      {
        name: 'lab.showCounts',
        type: 'boolean',
        defaultValue: 'true',
        descriptionAr: 'يعرض شارات الأرقام المجدولة (tabular-nums) لكل تبويب.',
      },
    ],
    synonymsAr: ['تبويبات زجاجية', 'كبسولات', 'tabs', 'heroui', 'glass tabs', 'عداد حي'],
    codeExample: (lab) => `// Inspired by https://github.com/heroui-inc/heroui — Kayan-UI Glass Tabs
import { GlassPillTabs } from '@kayan-ui/showcase/coreAdvanced/GlassPillTabs';

export function KayanGlassTabsExample() {
  return (
    <div dir="rtl" className="w-full max-w-xl">
      <GlassPillTabs
        mode="lab"
        lab={{
          variant: ${JSON.stringify(String(lab.variant ?? 'glass'))},
          showCounts: ${lab.showCounts !== false},
        }}
      />
    </div>
  );
}`,
  },
  {
    id: 'core2-multi-level-combobox',
    nameEn: 'MultiLevelCombobox',
    titleAr: 'قائمة اختيار شجرية متوافقة بالوصولية (Multi-Level Combobox)',
    descriptionAr:
      'قائمة متعددة المستويات قابلة للبحث والتوسيع عبر لوحة المفاتيح (الأسهم وEnter وEscape) مع مسار تنقّل علوي واضح ومعايير ARIA كاملة — مستلهمة من Headless UI.',
    section: 'components',
    kind: 'component',
    category: 'forms',
    inspirationRepo: 'https://github.com/tailwindlabs/headlessui',
    inspirationLabel: 'tailwindlabs/headlessui (MIT Reference Inspiration)',
    file: 'showcase/web/src/coreAdvanced/MultiLevelCombobox.tsx',
    motionProfile: { kind: 'static', intervalMs: 0, steps: 1 },
    defaultLab: {
      placeholder: 'ابحث داخل الشجرة (مثال: لوحة، ألوان، WCAG)…',
      allowParentSelect: false,
    },
    controls: [
      {
        kind: 'boolean',
        key: 'allowParentSelect',
        labelAr: 'السماح باختيار الفئة الأم أيضًا',
      },
    ],
    props: [
      {
        name: 'lab.allowParentSelect',
        type: 'boolean',
        defaultValue: 'false',
        descriptionAr: 'يمكّن تحديد العقد الأب أو الاكتفاء بتوسيع فروعها.',
      },
      {
        name: 'flattenVisibleTreeNodes',
        type: 'Helper',
        descriptionAr: 'يبني قائمة الخيارات المسطّحة ويكشف الفروع المطابقة أثناء البحث.',
      },
    ],
    synonymsAr: ['شجرة', 'combobox', 'headlessui', 'اختيار متفرع', 'aria', 'وصولية'],
    codeExample: (lab) => `// Inspired by https://github.com/tailwindlabs/headlessui — Kayan-UI Tree Combobox
import { MultiLevelCombobox } from '@kayan-ui/showcase/coreAdvanced/MultiLevelCombobox';

export function KayanTreeSelector() {
  return (
    <div dir="rtl" className="w-full max-w-lg">
      <MultiLevelCombobox
        mode="lab"
        lab={{
          placeholder: ${JSON.stringify(String(lab.placeholder ?? 'ابحث داخل الشجرة…'))},
          allowParentSelect: ${Boolean(lab.allowParentSelect)},
        }}
      />
    </div>
  );
}`,
  },
  {
    id: 'core2-context-hover-card',
    nameEn: 'ContextMenuHoverCard',
    titleAr: 'قائمة السياق المتداخلة وبطاقة التحويم الذكية',
    descriptionAr:
      'قائمة نَقْر أيمن متداخلة (Submenu) مع اختصارات وبديل لمسي، مقترنة ببطاقة تحويم تراعي حدود الشاشة وتنقلب تلقائيًا دون قصّ — مستلهمة من Radix UI Primitives.',
    section: 'components',
    kind: 'component',
    category: 'overlays',
    inspirationRepo: 'https://github.com/radix-ui/primitives',
    inspirationLabel: 'radix-ui/primitives (MIT Reference Inspiration)',
    file: 'showcase/web/src/coreAdvanced/ContextMenuHoverCard.tsx',
    motionProfile: { kind: 'static', intervalMs: 0, steps: 1 },
    defaultLab: {
      hoverSide: 'bottom',
      openDelayMs: 180,
    },
    controls: [
      {
        kind: 'select',
        key: 'hoverSide',
        labelAr: 'الاتجاه المفضّل لبطاقة التحويم',
        options: [
          { value: 'bottom', labelAr: 'أسفل الشارة (مع قلب تلقائي)' },
          { value: 'top', labelAr: 'أعلى الشارة (مع قلب تلقائي)' },
        ],
      },
      {
        kind: 'range',
        key: 'openDelayMs',
        labelAr: 'مهلة فتح التحويم (ms)',
        min: 0,
        max: 500,
        step: 30,
        unit: 'ms',
      },
    ],
    props: [
      {
        name: 'lab.hoverSide',
        type: "'top' | 'bottom'",
        defaultValue: "'bottom'",
        descriptionAr: 'الاتجاه المفضّل مع انعكاس تلقائي عند الاصطدام بحواف الحاوية.',
      },
      {
        name: 'lab.openDelayMs',
        type: 'number',
        defaultValue: '180',
        descriptionAr: 'تأخير فتح بطاقة التحويم بالملّي ثانية لتفادي الفتح العارض.',
      },
    ],
    synonymsAr: ['قائمة السياق', 'كليك يمين', 'hover card', 'radix', 'submenu', 'بطاقة تحويم'],
    codeExample: (lab) => `// Inspired by https://github.com/radix-ui/primitives — Kayan-UI Context & Hover
import { ContextMenuHoverCard } from '@kayan-ui/showcase/coreAdvanced/ContextMenuHoverCard';

export function KayanOverlayPrimitives() {
  return (
    <div dir="rtl" className="w-full max-w-xl">
      <ContextMenuHoverCard
        mode="lab"
        lab={{
          hoverSide: ${JSON.stringify(String(lab.hoverSide ?? 'bottom'))},
          openDelayMs: ${Number(lab.openDelayMs ?? 180)},
        }}
      />
    </div>
  );
}`,
  },
];

export const CORE_ADVANCED_ENTRIES: ResolvedWebEntry[] = CORE_ADVANCED_BLUEPRINTS.map((bp) => {
  const record: CatalogRecord = {
    id: bp.id,
    name: bp.nameEn,
    kind: bp.kind,
    category: bp.category,
    platforms: ['web'],
    status: 'review',
    states: ['default', 'focus', 'open', 'error', 'reduced-motion'],
    variants: ['kayan-core-2'],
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
      source_id: `phase2:${bp.id}`,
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

export const CORE_ADVANCED_BY_ID = new Map<string, ResolvedWebEntry>(
  CORE_ADVANCED_ENTRIES.map((e) => [e.record.id, e]),
);

export const CORE_ADVANCED_IDS = new Set<string>(CORE_ADVANCED_BLUEPRINTS.map((b) => b.id));

export function hasCoreAdvancedPreview(id: string): boolean {
  return CORE_ADVANCED_IDS.has(id);
}

export function CoreAdvancedPreview({
  id,
  mode = 'card',
  lab,
}: {
  id: string;
  mode?: 'card' | 'lab';
  lab?: LabValues;
}) {
  switch (id) {
    case 'core2-command-palette':
      return <CommandPaletteCombobox mode={mode} lab={lab} />;
    case 'core2-multi-step-stepper':
      return <MultiStepStepper mode={mode} lab={lab} />;
    case 'core2-glass-pill-tabs':
      return <GlassPillTabs mode={mode} lab={lab} />;
    case 'core2-multi-level-combobox':
      return <MultiLevelCombobox mode={mode} lab={lab} />;
    case 'core2-context-hover-card':
      return <ContextMenuHoverCard mode={mode} lab={lab} />;
    default:
      return null;
  }
}
