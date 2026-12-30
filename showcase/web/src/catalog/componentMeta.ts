import { SILEO_META } from '../sileo/sileoMeta';
import { GOEY_TOAST_META } from '../goey-toast/goeyToastMeta';
import type { CatalogRecord } from './catalogUtils';

export interface PropDoc {
  name: string;
  type: string;
  defaultValue?: string;
  descriptionAr: string;
}

export type LabControlDef =
  | {
      kind: 'select';
      key: string;
      labelAr: string;
      options: Array<{ value: string; labelAr: string }>;
    }
  | {
      kind: 'boolean';
      key: string;
      labelAr: string;
    }
  | {
      kind: 'range';
      key: string;
      labelAr: string;
      min: number;
      max: number;
      step?: number;
      unit?: string;
    };

export type LabValues = Record<string, string | number | boolean>;

export interface ComponentMetaEntry {
  titleAr: string;
  descriptionAr: string;
  exportName: string;
  packageName?: string;
  props: PropDoc[];
  controls?: LabControlDef[];
  defaultLab?: LabValues;
  supportsReplay?: boolean;
  codeExample: (lab: LabValues) => string;
}

const fmtProp = (name: string, val: unknown, def?: unknown): string => {
  if (val === undefined || val === def) return '';
  if (typeof val === 'boolean') return val ? ` ${name}` : ` ${name}={false}`;
  if (typeof val === 'number') return ` ${name}={${val}}`;
  return ` ${name}="${String(val)}"`;
};

const CORE_META: Record<string, ComponentMetaEntry> = {
  button: {
    titleAr: 'زر كيان',
    descriptionAr:
      'زر تفاعلي أساسي يدعم الأنماط الخمسة وأحجام اللمس القياسية وحالتي التحميل والتعطيل.',
    exportName: 'KayanButton',
    props: [
      { name: 'variant', type: "'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'", defaultValue: "'primary'", descriptionAr: 'النمط البصري للزر.' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", descriptionAr: 'حجم الزر وارتفاع منطقة اللمس.' },
      { name: 'loading', type: 'boolean', defaultValue: 'false', descriptionAr: 'يعرض مؤشر تحميل ويعطّل التفاعل مؤقتًا.' },
      { name: 'disabled', type: 'boolean', defaultValue: 'false', descriptionAr: 'يعطّل الزر ويمنع النقر.' },
      { name: 'fullWidth', type: 'boolean', defaultValue: 'false', descriptionAr: 'يمدّد الزر ليملأ عرض الحاوية.' },
    ],
    controls: [
      {
        kind: 'select',
        key: 'variant',
        labelAr: 'النمط (variant)',
        options: [
          { value: 'primary', labelAr: 'أساسي (primary)' },
          { value: 'secondary', labelAr: 'ثانوي (secondary)' },
          { value: 'outline', labelAr: 'محدد (outline)' },
          { value: 'ghost', labelAr: 'شفاف (ghost)' },
          { value: 'danger', labelAr: 'خطر (danger)' },
        ],
      },
      {
        kind: 'select',
        key: 'size',
        labelAr: 'الحجم (size)',
        options: [
          { value: 'sm', labelAr: 'صغير (sm)' },
          { value: 'md', labelAr: 'متوسط (md)' },
          { value: 'lg', labelAr: 'كبير (lg)' },
        ],
      },
      { kind: 'boolean', key: 'loading', labelAr: 'حالة التحميل (loading)' },
      { kind: 'boolean', key: 'disabled', labelAr: 'معطّل (disabled)' },
      { kind: 'boolean', key: 'fullWidth', labelAr: 'عرض كامل (fullWidth)' },
    ],
    defaultLab: { variant: 'primary', size: 'md', loading: false, disabled: false, fullWidth: false },
    codeExample: (lab) =>
      `import { KayanButton } from '@kayan-ui/web';\n\nexport function Example() {\n  return (\n    <KayanButton${fmtProp('variant', lab.variant, 'primary')}${fmtProp('size', lab.size, 'md')}${fmtProp('loading', lab.loading, false)}${fmtProp('disabled', lab.disabled, false)}${fmtProp('fullWidth', lab.fullWidth, false)}>\n      حفظ التغييرات\n    </KayanButton>\n  );\n}`,
  },
  card: {
    titleAr: 'بطاقة كيان',
    descriptionAr:
      'حاوية سطح مرنة لعرض المحتوى بأربعة أنماط ارتفاع وحدود وأربعة مستويات حشو داخلي.',
    exportName: 'KayanCard',
    props: [
      { name: 'variant', type: "'standard' | 'outlined' | 'elevated' | 'interactive'", defaultValue: "'standard'", descriptionAr: 'أسلوب السطح والحدود والتفاعل.' },
      { name: 'padding', type: "'none' | 'sm' | 'md' | 'lg'", defaultValue: "'md'", descriptionAr: 'مساحة الحشو الداخلي للبطاقة.' },
    ],
    controls: [
      {
        kind: 'select',
        key: 'variant',
        labelAr: 'النمط (variant)',
        options: [
          { value: 'standard', labelAr: 'قياسي (standard)' },
          { value: 'outlined', labelAr: 'بحدود (outlined)' },
          { value: 'elevated', labelAr: 'بارز (elevated)' },
          { value: 'interactive', labelAr: 'تفاعلي (interactive)' },
        ],
      },
      {
        kind: 'select',
        key: 'padding',
        labelAr: 'الحشو (padding)',
        options: [
          { value: 'none', labelAr: 'بدون (none)' },
          { value: 'sm', labelAr: 'صغير (sm)' },
          { value: 'md', labelAr: 'متوسط (md)' },
          { value: 'lg', labelAr: 'كبير (lg)' },
        ],
      },
    ],
    defaultLab: { variant: 'interactive', padding: 'md' },
    codeExample: (lab) =>
      `import { KayanCard } from '@kayan-ui/web';\n\nexport function Example() {\n  return (\n    <KayanCard${fmtProp('variant', lab.variant, 'standard')}${fmtProp('padding', lab.padding, 'md')}>\n      <strong>ملخص الطلب</strong>\n      <p>سطح متكامل مبني على توكنز كيان.</p>\n    </KayanCard>\n  );\n}`,
  },
  field: {
    titleAr: 'حقل الإدخال',
    descriptionAr:
      'حقل إدخال مرتبط تلقائيًا بالتسمية ورسائل الإرشاد والتحقق (خطأ أو نجاح) عبر ARIA.',
    exportName: 'KayanField',
    props: [
      { name: 'label', type: 'string', descriptionAr: 'تسمية الحقل المرتبطة بوسم label.' },
      { name: 'hint', type: 'string', descriptionAr: 'نص إرشادي أسفل الحقل.' },
      { name: 'error', type: 'string', descriptionAr: 'رسالة خطأ وتفعيل aria-invalid.' },
      { name: 'success', type: 'string', descriptionAr: 'رسالة تأكيد عند صحة الإدخال.' },
      { name: 'fieldSize', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", descriptionAr: 'حجم الحقل.' },
      { name: 'type', type: 'HTMLInputTypeAttribute', defaultValue: "'text'", descriptionAr: 'نوع الإدخال القياسي (text, password, search...).' },
      { name: 'disabled', type: 'boolean', defaultValue: 'false', descriptionAr: 'يعطّل الكتابة داخل الحقل.' },
    ],
    controls: [
      {
        kind: 'select',
        key: 'feedback',
        labelAr: 'الحالة (hint / error / success)',
        options: [
          { value: 'hint', labelAr: 'إرشادي (hint)' },
          { value: 'error', labelAr: 'خطأ (error)' },
          { value: 'success', labelAr: 'نجاح (success)' },
        ],
      },
      {
        kind: 'select',
        key: 'type',
        labelAr: 'النوع (type)',
        options: [
          { value: 'text', labelAr: 'نص (text)' },
          { value: 'email', labelAr: 'بريد (email)' },
          { value: 'password', labelAr: 'كلمة مرور (password)' },
          { value: 'search', labelAr: 'بحث (search)' },
        ],
      },
      {
        kind: 'select',
        key: 'fieldSize',
        labelAr: 'الحجم (fieldSize)',
        options: [
          { value: 'sm', labelAr: 'صغير (sm)' },
          { value: 'md', labelAr: 'متوسط (md)' },
          { value: 'lg', labelAr: 'كبير (lg)' },
        ],
      },
      { kind: 'boolean', key: 'disabled', labelAr: 'معطّل (disabled)' },
    ],
    defaultLab: { feedback: 'hint', type: 'email', fieldSize: 'md', disabled: false },
    codeExample: (lab) => {
      const msgProp =
        lab.feedback === 'error'
          ? ' error="يرجى إدخال بريد إلكتروني صحيح."'
          : lab.feedback === 'success'
            ? ' success="البريد الإلكتروني متاح ومطابق."'
            : ' hint="سنرسل إشعارات الحساب إلى هذا البريد."';
      return `import { KayanField } from '@kayan-ui/web';\n\nexport function Example() {\n  return (\n    <KayanField\n      label="البريد الإلكتروني"\n      placeholder="name@kayan.sa"${fmtProp('type', lab.type, 'text')}${fmtProp('fieldSize', lab.fieldSize, 'md')}${msgProp}${fmtProp('disabled', lab.disabled, false)}\n    />\n  );\n}`;
    },
  },
  'state-panel': {
    titleAr: 'لوحة الحالة',
    descriptionAr:
      'لوحة واضحة لحالات التحميل والفراغ والخطأ والنجاح وانقطاع الاتصال مع إعلان وصولي حي (aria-live).',
    exportName: 'KayanStatePanel',
    props: [
      { name: 'state', type: "'loading' | 'empty' | 'error' | 'success' | 'offline'", descriptionAr: 'الحالة الدلالية للوحة.' },
      { name: 'title', type: 'string', descriptionAr: 'عنوان مخصّص بدل العنوان الافتراضي.' },
      { name: 'description', type: 'string', descriptionAr: 'وصف تفصيلي يوضح الخطوة التالية.' },
      { name: 'action', type: 'ReactNode', descriptionAr: 'إجراء اختياري مثل زر إعادة المحاولة.' },
    ],
    controls: [
      {
        kind: 'select',
        key: 'state',
        labelAr: 'الحالة (state)',
        options: [
          { value: 'success', labelAr: 'نجاح (success)' },
          { value: 'loading', labelAr: 'تحميل (loading)' },
          { value: 'empty', labelAr: 'فارغ (empty)' },
          { value: 'error', labelAr: 'خطأ (error)' },
          { value: 'offline', labelAr: 'غير متصل (offline)' },
        ],
      },
    ],
    defaultLab: { state: 'success' },
    codeExample: (lab) =>
      `import { KayanStatePanel } from '@kayan-ui/web';\n\nexport function Example() {\n  return (\n    <KayanStatePanel\n      state="${String(lab.state ?? 'success')}"\n      title="تم تحديث البيانات"\n      description="جميع السجلات متزامنة الآن."\n    />\n  );\n}`,
  },
  skeleton: {
    titleAr: 'عنصر التمهيد (Skeleton)',
    descriptionAr:
      'عنصر نائب متحرك يعبّر عن المحتوى قيد التحميل ويتوقف تلقائيًا عند تفعيل تقليل الحركة.',
    exportName: 'KayanSkeleton',
    props: [
      { name: 'variant', type: "'text' | 'avatar' | 'card' | 'list'", defaultValue: "'text'", descriptionAr: 'الشكل الهندسي للهيكل النائب.' },
      { name: 'width', type: 'string | number', descriptionAr: 'عرض مخصّص اختياري.' },
      { name: 'height', type: 'string | number', descriptionAr: 'ارتفاع مخصّص اختياري.' },
    ],
    controls: [
      {
        kind: 'select',
        key: 'variant',
        labelAr: 'النمط (variant)',
        options: [
          { value: 'card', labelAr: 'بطاقة (card)' },
          { value: 'text', labelAr: 'نص (text)' },
          { value: 'avatar', labelAr: 'صورة شخصية (avatar)' },
          { value: 'list', labelAr: 'عنصر قائمة (list)' },
        ],
      },
    ],
    defaultLab: { variant: 'card' },
    codeExample: (lab) =>
      `import { KayanSkeleton } from '@kayan-ui/web';\n\nexport function Example() {\n  return <KayanSkeleton${fmtProp('variant', lab.variant, 'text')} />;\n}`,
  },
  'adaptive-navigation': {
    titleAr: 'التنقّل المتكيّف',
    descriptionAr:
      'شريط تنقّل متكيّف يدعم العرض التلقائي أو الشريط الجانبي أو السفلي مع وسم الصفحة الحالية (aria-current).',
    exportName: 'KayanAdaptiveNavigation',
    props: [
      { name: 'items', type: 'Array<{ id: string; label: string; icon?: ReactNode }>', descriptionAr: 'قائمة الوجهات القابلة للاختيار.' },
      { name: 'activeId', type: 'string', descriptionAr: 'معرّف العنصر النشط حاليًا.' },
      { name: 'onChange', type: '(id: string) => void', descriptionAr: 'دالة الاستجابة عند تغيير الوجهة.' },
      { name: 'mode', type: "'auto' | 'rail' | 'bottom'", defaultValue: "'auto'", descriptionAr: 'أسلوب عرض شريط التنقّل.' },
    ],
    controls: [
      {
        kind: 'select',
        key: 'mode',
        labelAr: 'وضع العرض (mode)',
        options: [
          { value: 'auto', labelAr: 'تلقائي (auto)' },
          { value: 'rail', labelAr: 'شريط (rail)' },
          { value: 'bottom', labelAr: 'سفلي (bottom)' },
        ],
      },
    ],
    defaultLab: { mode: 'auto' },
    codeExample: (lab) =>
      `import { useState } from 'react';\nimport { KayanAdaptiveNavigation, KayanIcon } from '@kayan-ui/web';\n\nexport function Example() {\n  const [activeId, setActiveId] = useState('overview');\n  return (\n    <KayanAdaptiveNavigation${fmtProp('mode', lab.mode, 'auto')}\n      activeId={activeId}\n      onChange={setActiveId}\n      items={[\n        { id: 'overview', label: 'نظرة عامة', icon: <KayanIcon name="layers" size={18} /> },\n        { id: 'orders', label: 'الطلبات', icon: <KayanIcon name="store" size={18} /> },\n        { id: 'stats', label: 'التقارير', icon: <KayanIcon name="chart" size={18} /> },\n      ]}\n    />\n  );\n}`,
  },
  sheet: {
    titleAr: 'اللوحة المنزلقة (Sheet)',
    descriptionAr:
      'نافذة جانبية أو سفلية بخصائص حوار وصولي (role="dialog" وaria-modal) تدعم الإغلاق بالخلفية والزر.',
    exportName: 'KayanSheet',
    props: [
      { name: 'open', type: 'boolean', descriptionAr: 'التحكم في إظهار أو إخفاء اللوحة.' },
      { name: 'title', type: 'string', descriptionAr: 'عنوان اللوحة في الرأس وتسمية aria-label.' },
      { name: 'onClose', type: '() => void', descriptionAr: 'دالة الإغلاق عند النقر على الخلفية أو زر الإغلاق.' },
      { name: 'side', type: "'start' | 'end' | 'bottom'", defaultValue: "'end'", descriptionAr: 'جهة ظهور اللوحة مع مراعاة RTL.' },
    ],
    controls: [
      {
        kind: 'select',
        key: 'side',
        labelAr: 'جهة الظهور (side)',
        options: [
          { value: 'end', labelAr: 'النهاية (end)' },
          { value: 'start', labelAr: 'البداية (start)' },
          { value: 'bottom', labelAr: 'الأسفل (bottom)' },
        ],
      },
    ],
    defaultLab: { side: 'end' },
    codeExample: (lab) =>
      `import { useState } from 'react';\nimport { KayanButton, KayanSheet } from '@kayan-ui/web';\n\nexport function Example() {\n  const [open, setOpen] = useState(false);\n  return (\n    <>\n      <KayanButton onClick={() => setOpen(true)}>فتح اللوحة</KayanButton>\n      <KayanSheet open={open} onClose={() => setOpen(false)} title="تفاصيل العنصر"${fmtProp('side', lab.side, 'end')}>\n        <p>محتوى اللوحة التفاعلي.</p>\n      </KayanSheet>\n    </>\n  );\n}`,
  },
  'metric-card': {
    titleAr: 'بطاقة المؤشر',
    descriptionAr:
      'بطاقة لعرض الأرقام والمؤشرات مع اتجاه التغيّر (إيجابي، سلبي، محايد) وأيقونة اختيارية.',
    exportName: 'KayanMetricCard',
    props: [
      { name: 'label', type: 'string', descriptionAr: 'اسم المؤشر.' },
      { name: 'value', type: 'ReactNode', descriptionAr: 'القيمة الرئيسية للمؤشر.' },
      { name: 'change', type: 'ReactNode', descriptionAr: 'نص التغيّر أو الإطار الزمني.' },
      { name: 'trend', type: "'positive' | 'negative' | 'neutral'", defaultValue: "'neutral'", descriptionAr: 'اتجاه المؤشر اللوني والدلالي.' },
      { name: 'icon', type: 'ReactNode', descriptionAr: 'أيقونة اختيارية في أعلى البطاقة.' },
    ],
    controls: [
      {
        kind: 'select',
        key: 'trend',
        labelAr: 'الاتجاه (trend)',
        options: [
          { value: 'positive', labelAr: 'إيجابي (positive)' },
          { value: 'neutral', labelAr: 'محايد (neutral)' },
          { value: 'negative', labelAr: 'سلبي (negative)' },
        ],
      },
    ],
    defaultLab: { trend: 'positive' },
    codeExample: (lab) =>
      `import { KayanMetricCard } from '@kayan-ui/web';\n\nexport function Example() {\n  return (\n    <KayanMetricCard\n      label="التوفر"\n      value="99.98%"\n      change="آخر ٣٠ يومًا"${fmtProp('trend', lab.trend, 'neutral')}\n    />\n  );\n}`,
  },
  'swipe-confirm': {
    titleAr: 'تأكيد بالسحب / الإجراء',
    descriptionAr:
      'عنصر تأكيد صريح للإجراءات الحساسة يتحول إلى حالة مؤكدة مع دعم التعطيل والوصول عبر لوحة المفاتيح.',
    exportName: 'KayanSwipeConfirm',
    props: [
      { name: 'label', type: 'string', defaultValue: "'Slide to confirm'", descriptionAr: 'النص قبل التأكيد.' },
      { name: 'confirmLabel', type: 'string', defaultValue: "'Confirmed'", descriptionAr: 'النص بعد إتمام التأكيد.' },
      { name: 'onConfirm', type: '() => void', descriptionAr: 'دالة تُستدعى عند التأكيد.' },
      { name: 'disabled', type: 'boolean', defaultValue: 'false', descriptionAr: 'يعطّل زر التأكيد.' },
    ],
    controls: [{ kind: 'boolean', key: 'disabled', labelAr: 'معطّل (disabled)' }],
    defaultLab: { disabled: false },
    supportsReplay: true,
    codeExample: (lab) =>
      `import { KayanSwipeConfirm } from '@kayan-ui/web';\n\nexport function Example() {\n  return (\n    <KayanSwipeConfirm\n      label="اضغط للتأكيد"\n      confirmLabel="تم التأكيد"${fmtProp('disabled', lab.disabled, false)}\n      onConfirm={() => console.log('confirmed')}\n    />\n  );\n}`,
  },
  'adaptive-grid': {
    titleAr: 'الشبكة المتكيّفة',
    descriptionAr:
      'شبكة CSS تلقائية تعيد توزيع الأعمدة استنادًا إلى الحد الأدنى لعرض العنصر وتباعد التوكنز.',
    exportName: 'KayanAdaptiveGrid',
    props: [
      { name: 'minItemWidth', type: 'string', defaultValue: "'220px'", descriptionAr: 'الحد الأدنى لعرض العمود الواحد.' },
      { name: 'gap', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", descriptionAr: 'المسافة بين العناصر.' },
    ],
    controls: [
      {
        kind: 'select',
        key: 'gap',
        labelAr: 'التباعد (gap)',
        options: [
          { value: 'sm', labelAr: 'صغير (sm)' },
          { value: 'md', labelAr: 'متوسط (md)' },
          { value: 'lg', labelAr: 'كبير (lg)' },
        ],
      },
      {
        kind: 'select',
        key: 'minItemWidth',
        labelAr: 'الحد الأدنى للعرض (minItemWidth)',
        options: [
          { value: '120px', labelAr: '120px' },
          { value: '160px', labelAr: '160px' },
          { value: '220px', labelAr: '220px' },
        ],
      },
    ],
    defaultLab: { gap: 'md', minItemWidth: '160px' },
    codeExample: (lab) =>
      `import { KayanAdaptiveGrid, KayanCard } from '@kayan-ui/web';\n\nexport function Example() {\n  return (\n    <KayanAdaptiveGrid${fmtProp('minItemWidth', lab.minItemWidth, '220px')}${fmtProp('gap', lab.gap, 'md')}>\n      <KayanCard variant="outlined">العنصر الأول</KayanCard>\n      <KayanCard variant="outlined">العنصر الثاني</KayanCard>\n      <KayanCard variant="outlined">العنصر الثالث</KayanCard>\n    </KayanAdaptiveGrid>\n  );\n}`,
  },
};

const MOTION_REVEAL_META: ComponentMetaEntry = {
  titleAr: 'ظهور تدريجي (Reveal)',
  descriptionAr:
    'غلاف حركة يُدخل العنصر بسلاسة مع تأخير اختياري ويتوقف تلقائيًا عند تفعيل تقليل الحركة.',
  exportName: 'KayanReveal',
  props: [
    { name: 'delay', type: 'number', defaultValue: '0', descriptionAr: 'تأخير بداية الحركة بالملي ثانية.' },
    { name: 'className', type: 'string', descriptionAr: 'أصناف CSS إضافية.' },
  ],
  controls: [
    { kind: 'range', key: 'delay', labelAr: 'التأخير (delay)', min: 0, max: 400, step: 40, unit: 'ms' },
  ],
  defaultLab: { delay: 0 },
  supportsReplay: true,
  codeExample: (lab) =>
    `import { KayanReveal, KayanCard } from '@kayan-ui/web';\n\nexport function Example() {\n  return (\n    <KayanReveal${fmtProp('delay', lab.delay, 0)}>\n      <KayanCard variant="outlined">محتوى يظهر بانسيابية</KayanCard>\n    </KayanReveal>\n  );\n}`,
};

const MOTION_PRESS_META: ComponentMetaEntry = {
  titleAr: 'تأثير الضغط (Press)',
  descriptionAr:
    'يضيف استجابة انكماش لطيفة عند التحويم والضغط مع إمكانية التعطيل واحترام تقليل الحركة.',
  exportName: 'KayanPress',
  props: [
    { name: 'disabled', type: 'boolean', defaultValue: 'false', descriptionAr: 'يعطّل تأثير الضغط والمؤشر.' },
    { name: 'className', type: 'string', descriptionAr: 'أصناف CSS إضافية.' },
  ],
  controls: [{ kind: 'boolean', key: 'disabled', labelAr: 'معطّل (disabled)' }],
  defaultLab: { disabled: false },
  codeExample: (lab) =>
    `import { KayanPress, KayanCard } from '@kayan-ui/web';\n\nexport function Example() {\n  return (\n    <KayanPress${fmtProp('disabled', lab.disabled, false)}>\n      <KayanCard variant="outlined">اضغط أو مرّر المؤشر</KayanCard>\n    </KayanPress>\n  );\n}`,
};

const MOTION_STAGGER_META: ComponentMetaEntry = {
  titleAr: 'تتابع العناصر (Stagger)',
  descriptionAr:
    'يعرض الأبناء بتسلسل زمني محسوب (70ms بين كل عنصر) لإبراز القوائم والبطاقات بهدوء.',
  exportName: 'KayanStagger',
  props: [
    { name: 'children', type: 'ReactNode', descriptionAr: 'قائمة العناصر التي ستظهر بالتتابع.' },
    { name: 'className', type: 'string', descriptionAr: 'أصناف CSS إضافية.' },
  ],
  supportsReplay: true,
  codeExample: () =>
    `import { KayanStagger, KayanCard } from '@kayan-ui/web';\n\nexport function Example() {\n  return (\n    <KayanStagger>\n      <KayanCard variant="outlined">الخطوة الأولى</KayanCard>\n      <KayanCard variant="outlined">الخطوة الثانية</KayanCard>\n      <KayanCard variant="outlined">الخطوة الثالثة</KayanCard>\n    </KayanStagger>\n  );\n}`,
};

const EFFECT_GLASS_META: ComponentMetaEntry = {
  titleAr: 'سطح زجاجي (Glass)',
  descriptionAr:
    'طبقة سطح نصف شفافة بتضبيب خلفي (backdrop-filter) وحدود متناسقة مع توكنز الوضعين الفاتح والداكن.',
  exportName: 'KayanGlass',
  props: [
    { name: 'children', type: 'ReactNode', descriptionAr: 'المحتوى داخل السطح الزجاجي.' },
    { name: 'className', type: 'string', descriptionAr: 'أصناف CSS إضافية.' },
  ],
  codeExample: () =>
    `import { KayanGlass } from '@kayan-ui/web';\n\nexport function Example() {\n  return (\n    <KayanGlass>\n      <div style={{ padding: '1rem' }}>سطح زجاجي متكامل</div>\n    </KayanGlass>\n  );\n}`,
};

const EFFECT_GLOW_META: ComponentMetaEntry = {
  titleAr: 'هالة توهّج (Glow)',
  descriptionAr:
    'يضيف هالة لونية خلفية ناعمة بدرجة التوكن المحددة (primary أو accent أو success).',
  exportName: 'KayanGlow',
  props: [
    { name: 'tone', type: "'primary' | 'accent' | 'success'", defaultValue: "'primary'", descriptionAr: 'نبرة لون التوهّج من توكنز كيان.' },
    { name: 'className', type: 'string', descriptionAr: 'أصناف CSS إضافية.' },
  ],
  controls: [
    {
      kind: 'select',
      key: 'tone',
      labelAr: 'النبرة اللونية (tone)',
      options: [
        { value: 'primary', labelAr: 'أساسي (primary)' },
        { value: 'accent', labelAr: 'مميز (accent)' },
        { value: 'success', labelAr: 'نجاح (success)' },
      ],
    },
  ],
  defaultLab: { tone: 'primary' },
  codeExample: (lab) =>
    `import { KayanGlow, KayanCard } from '@kayan-ui/web';\n\nexport function Example() {\n  return (\n    <KayanGlow${fmtProp('tone', lab.tone, 'primary')}>\n      <KayanCard variant="outlined">سطح محاط بهالة توهّج</KayanCard>\n    </KayanGlow>\n  );\n}`,
};

const EFFECT_GRADIENT_META: ComponentMetaEntry = {
  titleAr: 'تدرّج كيان (Gradient)',
  descriptionAr:
    'حاوية خلفية بتدرّج خطي يجمع الألوان الأساسية والبارزة لكيان مع تباين نص محسوب.',
  exportName: 'KayanGradient',
  props: [
    { name: 'children', type: 'ReactNode', descriptionAr: 'المحتوى فوق التدرّج.' },
    { name: 'className', type: 'string', descriptionAr: 'أصناف CSS إضافية.' },
  ],
  codeExample: () =>
    `import { KayanGradient } from '@kayan-ui/web';\n\nexport function Example() {\n  return (\n    <KayanGradient>\n      <div style={{ padding: '1.25rem' }}>سطح بتدرّج هوية كيان</div>\n    </KayanGradient>\n  );\n}`,
};

const EFFECT_MESH_META: ComponentMetaEntry = {
  titleAr: 'خلفية شبكية لونية (Mesh)',
  descriptionAr:
    'خلفية متعددة البؤر الشعاعية مبنية بـCSS وتوكنز كيان دون الحاجة إلى شيدر ثقيل.',
  exportName: 'KayanMesh',
  props: [
    { name: 'children', type: 'ReactNode', descriptionAr: 'المحتوى فوق الخلفية الشبكية.' },
    { name: 'className', type: 'string', descriptionAr: 'أصناف CSS إضافية.' },
  ],
  codeExample: () =>
    `import { KayanMesh } from '@kayan-ui/web';\n\nexport function Example() {\n  return (\n    <KayanMesh>\n      <div style={{ padding: '1.25rem' }}>خلفية شبكية هادئة</div>\n    </KayanMesh>\n  );\n}`,
};

const EFFECT_BORDER_META: ComponentMetaEntry = {
  titleAr: 'إطار متحرك (Animated Border)',
  descriptionAr:
    'إطار متدرّج ينساب حول البطاقة ببطء ويتوقف تلقائيًا عند تفعيل prefers-reduced-motion.',
  exportName: 'KayanAnimatedBorder',
  props: [
    { name: 'children', type: 'ReactNode', descriptionAr: 'المحتوى الداخلي للبطاقة.' },
    { name: 'className', type: 'string', descriptionAr: 'أصناف CSS إضافية.' },
  ],
  codeExample: () =>
    `import { KayanAnimatedBorder } from '@kayan-ui/web';\n\nexport function Example() {\n  return (\n    <KayanAnimatedBorder>\n      <div style={{ padding: '1rem' }}>بطاقة بإطار متدفق</div>\n    </KayanAnimatedBorder>\n  );\n}`,
};

const EFFECT_TILT_META: ComponentMetaEntry = {
  titleAr: 'ميلان تفاعلي (Tilt)',
  descriptionAr:
    'تأثير منظور ثلاثي الأبعاد خفيف يستجيب للتحويم ويلغي التحويل عند تقليل الحركة.',
  exportName: 'KayanTilt',
  props: [
    { name: 'children', type: 'ReactNode', descriptionAr: 'العنصر المراد منحه ميلانًا لطيفًا.' },
    { name: 'className', type: 'string', descriptionAr: 'أصناف CSS إضافية.' },
  ],
  codeExample: () =>
    `import { KayanTilt, KayanCard } from '@kayan-ui/web';\n\nexport function Example() {\n  return (\n    <KayanTilt>\n      <KayanCard variant="elevated">مرّر المؤشر لتجربة الميلان</KayanCard>\n    </KayanTilt>\n  );\n}`,
};

const ICONS_META: ComponentMetaEntry = {
  titleAr: 'أيقونات كيان (Icons)',
  descriptionAr:
    'مجموعة تضم ٢٤ أيقونة SVG خطّية نظيفة بسمك قابل للتخصيص وتسمية وصولية اختيارية للواجهات العربية.',
  exportName: 'KayanIcon',
  props: [
    { name: 'name', type: 'KayanIconName (24 icons)', descriptionAr: 'اسم الأيقونة من المجموعة المعتمدة.' },
    { name: 'size', type: 'number', defaultValue: '20', descriptionAr: 'أبعاد الأيقونة بالبكسل.' },
    { name: 'strokeWidth', type: 'number', defaultValue: '1.8', descriptionAr: 'سمك خط الرسم المتجه.' },
    { name: 'label', type: 'string', descriptionAr: 'تسمية وصولية تحول الأيقونة إلى role="img" عند الحاجة.' },
  ],
  controls: [
    {
      kind: 'select',
      key: 'name',
      labelAr: 'الأيقونة (name)',
      options: [
        { value: 'spark', labelAr: 'شرارة (spark)' },
        { value: 'layers', labelAr: 'طبقات (layers)' },
        { value: 'chart', labelAr: 'رسم بياني (chart)' },
        { value: 'store', labelAr: 'متجر (store)' },
        { value: 'palette', labelAr: 'ألوان (palette)' },
        { value: 'sliders', labelAr: 'تحكم (sliders)' },
        { value: 'code', labelAr: 'شيفرة (code)' },
        { value: 'shield', labelAr: 'حماية (shield)' },
        { value: 'bolt', labelAr: 'سرعة (bolt)' },
        { value: 'compass', labelAr: 'بوصلة (compass)' },
        { value: 'layout', labelAr: 'تخطيط (layout)' },
        { value: 'wand', labelAr: 'تصميم (wand)' },
        { value: 'check', labelAr: 'تحقق (check)' },
        { value: 'arrow-up-right', labelAr: 'سهم خارجي (arrow-up-right)' },
      ],
    },
    { kind: 'range', key: 'size', labelAr: 'الحجم (size)', min: 16, max: 48, step: 4, unit: 'px' },
  ],
  defaultLab: { name: 'spark', size: 28 },
  codeExample: (lab) =>
    `import { KayanIcon } from '@kayan-ui/web';\n\nexport function Example() {\n  return <KayanIcon name="${String(lab.name ?? 'spark')}"${fmtProp('size', lab.size, 20)} label="أيقونة كيان" />;\n}`,
};

const MOTION_EFFECTS_META: Record<string, ComponentMetaEntry> = {
  reveal: MOTION_REVEAL_META,
  press: MOTION_PRESS_META,
  stagger: MOTION_STAGGER_META,
  glass: EFFECT_GLASS_META,
  glow: EFFECT_GLOW_META,
  gradient: EFFECT_GRADIENT_META,
  mesh: EFFECT_MESH_META,
  'animated-border': EFFECT_BORDER_META,
  'interactive-tilt': EFFECT_TILT_META,
  'kayan-icons': ICONS_META,
};

const RVIOS_META: Record<string, ComponentMetaEntry> = {
  'rvios-hero': {
    titleAr: 'واجهة الافتتاح (RVIOS Hero)',
    descriptionAr:
      'قسم افتتاحي من عمودين يجمع العنوان الرئيسي والإجراءات ومؤشرًا بصريًا متكيفًا مع RTL.',
    exportName: 'RVIOSHero',
    props: [
      { name: 'eyebrow', type: 'string', defaultValue: "'RVIOS / DIGITAL STUDIO'", descriptionAr: 'السطر التمهيدي فوق العنوان.' },
      { name: 'title', type: 'string', descriptionAr: 'العنوان الرئيسي للقسم.' },
      { name: 'description', type: 'string', descriptionAr: 'الوصف المختصر للعرض.' },
      { name: 'primaryLabel', type: 'string', defaultValue: "'ابدأ مشروعك'", descriptionAr: 'نص الزر الأساسي.' },
      { name: 'secondaryLabel', type: 'string', defaultValue: "'شاهد الأعمال'", descriptionAr: 'نص الزر الثانوي.' },
      { name: 'onPrimary', type: '() => void', descriptionAr: 'إجراء الزر الأساسي.' },
      { name: 'onSecondary', type: '() => void', descriptionAr: 'إجراء الزر الثانوي.' },
    ],
    codeExample: () =>
      `import { RVIOSHero } from '@kayan-ui/web';\n\nexport function Example() {\n  return (\n    <RVIOSHero\n      title="نبني الأنظمة، نصمم المستقبل."\n      primaryLabel="ابدأ مشروعك"\n      secondaryLabel="شاهد الأعمال"\n    />\n  );\n}`,
  },
  'rvios-service-rail': {
    titleAr: 'مسار الخدمات (RVIOS Service Rail)',
    descriptionAr:
      'تبويب خدمات تفاعلي (role="tablist") يعرض تفاصيل كل خدمة عند اختيارها مع دعم لوحة المفاتيح.',
    exportName: 'RVIOSServiceRail',
    props: [
      { name: 'services', type: 'Array<[string, string, string]>', descriptionAr: 'مصفوفة الخدمات [رقم، عنوان، وصف].' },
      { name: 'active', type: 'number', defaultValue: '0', descriptionAr: 'فهرس الخدمة المختارة حاليًا.' },
      { name: 'onChange', type: '(index: number) => void', descriptionAr: 'دالة التبديل بين الخدمات.' },
    ],
    controls: [
      {
        kind: 'select',
        key: 'active',
        labelAr: 'الخدمة النشطة (active)',
        options: [
          { value: '0', labelAr: '01 — المواقع الإلكترونية' },
          { value: '1', labelAr: '02 — الأنظمة ولوحات التحكم' },
          { value: '2', labelAr: '03 — المتاجر الإلكترونية' },
        ],
      },
    ],
    defaultLab: { active: '0' },
    codeExample: (lab) =>
      `import { useState } from 'react';\nimport { RVIOSServiceRail } from '@kayan-ui/web';\n\nexport function Example() {\n  const [active, setActive] = useState(${Number(lab.active ?? 0)});\n  return <RVIOSServiceRail active={active} onChange={setActive} />;\n}`,
  },
  'rvios-trust-metrics': {
    titleAr: 'مؤشرات الثقة (RVIOS Trust Metrics)',
    descriptionAr:
      'شريط من أربع بطاقات KayanMetricCard يعرض التوفر وزمن الاستجابة والنسخ الاحتياطي.',
    exportName: 'RVIOSTrustMetrics',
    props: [],
    codeExample: () =>
      `import { RVIOSTrustMetrics } from '@kayan-ui/web';\n\nexport function Example() {\n  return <RVIOSTrustMetrics />;\n}`,
  },
  'rvios-service-list': {
    titleAr: 'قائمة الخدمات (RVIOS Service List)',
    descriptionAr:
      'صفوف تفاعلية مرقّمة مبنية بـKayanCard لعرض قائمة خدمات بوضوح وقابلية للنقر.',
    exportName: 'RVIOSServiceList',
    props: [
      { name: 'items', type: 'string[]', descriptionAr: 'مصفوفة عناوين الخدمات المعروضة.' },
    ],
    codeExample: () =>
      `import { RVIOSServiceList } from '@kayan-ui/web';\n\nexport function Example() {\n  return (\n    <RVIOSServiceList\n      items={[\n        'تصميم وتطوير المواقع الإلكترونية',\n        'بناء الأنظمة وتطبيقات الويب',\n        'تصميم وتطوير المتاجر الإلكترونية',\n      ]}\n    />\n  );\n}`,
  },
  'rvios-product-showcase': {
    titleAr: 'عرض المنتجات (RVIOS Product Showcase)',
    descriptionAr:
      'قسم يعرض منتجات رقمية مقترنة ببطاقات بارزة ومحددة وروابط واضحة للانتقال.',
    exportName: 'RVIOSProductShowcase',
    props: [],
    codeExample: () =>
      `import { RVIOSProductShowcase } from '@kayan-ui/web';\n\nexport function Example() {\n  return <RVIOSProductShowcase />;\n}`,
  },
  'rvios-process-timeline': {
    titleAr: 'خطوات العمل (RVIOS Process Timeline)',
    descriptionAr:
      'خط زمني من خمس مراحل متتالية يوضّح مسار تنفيذ المشاريع من الفهم حتى الصيانة.',
    exportName: 'RVIOSProcessTimeline',
    props: [],
    codeExample: () =>
      `import { RVIOSProcessTimeline } from '@kayan-ui/web';\n\nexport function Example() {\n  return <RVIOSProcessTimeline />;\n}`,
  },
  'rvios-testimonial': {
    titleAr: 'شهادة عميل (RVIOS Testimonial)',
    descriptionAr:
      'بطاقة اقتباس دلالية (figure/blockquote) تعرض رأي العميل وصفته ورابط المشروع.',
    exportName: 'RVIOSTestimonial',
    props: [
      { name: 'quote', type: 'string', descriptionAr: 'نص الشهادة.' },
      { name: 'name', type: 'string', descriptionAr: 'اسم صاحب الشهادة.' },
      { name: 'role', type: 'string', descriptionAr: 'المنصب أو الجهة.' },
      { name: 'projectLabel', type: 'string', defaultValue: "'شاهد المشروع'", descriptionAr: 'نص رابط المشروع.' },
    ],
    codeExample: () =>
      `import { RVIOSTestimonial } from '@kayan-ui/web';\n\nexport function Example() {\n  return (\n    <RVIOSTestimonial\n      quote="فهموا نطاق عملنا قبل أن يصمّموا، وكل قطعة تتكلم اللغة نفسها."\n      name="سعود القحطاني"\n      role="مدير شركة مدار وآفاق"\n    />\n  );\n}`,
  },
  'rvios-whatsapp-cta': {
    titleAr: 'دعوة تواصل واتساب (RVIOS WhatsApp CTA)',
    descriptionAr:
      'رابط دعوة تواصل مباشر بتصميم كبسولة واضحة التباين ومؤشر اتجاه.',
    exportName: 'RVIOSWhatsAppCta',
    props: [
      { name: 'href', type: 'string', defaultValue: "'#contact'", descriptionAr: 'رابط المحادثة أو جهة التواصل.' },
      { name: 'label', type: 'string', defaultValue: "'راسلنا على واتساب'", descriptionAr: 'النص الظاهر على الزر.' },
    ],
    codeExample: () =>
      `import { RVIOSWhatsAppCta } from '@kayan-ui/web';\n\nexport function Example() {\n  return <RVIOSWhatsAppCta href="#contact" label="راسلنا على واتساب" />;\n}`,
  },
};

const FLUID_META: Record<string, ComponentMetaEntry> = {
  'fluid-shape-morph': {
    titleAr: 'تحوّل الأشكال (Shape Morph)',
    descriptionAr: 'يحوّل مسار SVG بسلاسة نابضية عبر سلسلة أشكال هندسية متتالية.',
    exportName: 'ShapeMorph',
    props: [
      { name: 'logo', type: 'string', descriptionAr: 'مسار SVG النهائي للشعار أو الشكل.' },
      { name: 'route', type: 'string[]', descriptionAr: 'قائمة المسارات الوسيطة للتحوّل.' },
      { name: 'play', type: 'boolean', defaultValue: 'true', descriptionAr: 'تشغيل أو إيقاف دورة التحوّل.' },
      { name: 'label', type: 'string', descriptionAr: 'تسمية وصولية للشكل.' },
    ],
    controls: [{ kind: 'boolean', key: 'play', labelAr: 'تشغيل الحركة (play)' }],
    defaultLab: { play: true },
    codeExample: (lab) =>
      `import { ShapeMorph } from '@kayan-ui/web';\nimport { shapes } from '@kayan-ui/fluid-motion';\n\nexport function Example() {\n  return <ShapeMorph logo={shapes.circle}${fmtProp('play', lab.play, true)} label="تحوّل الشكل" />;\n}`,
  },
  'fluid-icon-morph': {
    titleAr: 'تحوّل الأيقونة (Icon Morph)',
    descriptionAr: 'زر أيقونة يتحول شكله بسلاسة بين حالتين مثل القائمة والإغلاق.',
    exportName: 'IconMorph',
    props: [
      { name: 'on', type: 'boolean', descriptionAr: 'الحالة الحالية للأيقونة.' },
      { name: 'off', type: 'string', descriptionAr: 'مسار أيقونة الحالة الابتدائية.' },
      { name: 'onIcon', type: 'string', descriptionAr: 'مسار أيقونة الحالة المفعّلة.' },
      { name: 'label', type: 'string', descriptionAr: 'تسمية وصولية للزر.' },
    ],
    controls: [{ kind: 'boolean', key: 'on', labelAr: 'الحالة المفعّلة (on)' }],
    defaultLab: { on: false },
    codeExample: (lab) =>
      `import { useState } from 'react';\nimport { IconMorph, icons } from '@kayan-ui/web';\n\nexport function Example() {\n  const [on, setOn] = useState(${Boolean(lab.on)});\n  return <IconMorph on={on} off={icons.menu} onIcon={icons.close} label="تبديل القائمة" onClick={() => setOn(!on)} />;\n}`,
  },
  'fluid-menu-morph': {
    titleAr: 'قائمة متحوّلة (Menu Morph)',
    descriptionAr: 'زر قائمة يتمدّد إلى درج تنقّل جانبي بحركة نابضية ويدعم جهة الفتح.',
    exportName: 'MenuMorph',
    props: [
      { name: 'open', type: 'boolean', descriptionAr: 'حالة فتح القائمة.' },
      { name: 'onOpenChange', type: '(open: boolean) => void', descriptionAr: 'استجابة تغيّر الفتح والإغلاق.' },
      { name: 'items', type: 'MenuItem[]', descriptionAr: 'عناصر القائمة.' },
      { name: 'side', type: "'left' | 'right'", defaultValue: "'right'", descriptionAr: 'جهة ظهور القائمة.' },
    ],
    controls: [
      {
        kind: 'select',
        key: 'side',
        labelAr: 'الجهة (side)',
        options: [
          { value: 'right', labelAr: 'يمين (right)' },
          { value: 'left', labelAr: 'يسار (left)' },
        ],
      },
    ],
    defaultLab: { side: 'right' },
    codeExample: (lab) =>
      `import { useState } from 'react';\nimport { MenuMorph } from '@kayan-ui/web';\n\nexport function Example() {\n  const [open, setOpen] = useState(false);\n  return (\n    <MenuMorph\n      open={open}\n      onOpenChange={setOpen}\n      title="Kayan"${fmtProp('side', lab.side, 'right')}\n      items={[{ label: 'الرئيسية', current: true }, { label: 'الطلبات' }, { label: 'الإعدادات' }]}\n    />\n  );\n}`,
  },
  'fluid-morph-dialog': {
    titleAr: 'حوار متحوّل (Morph Dialog)',
    descriptionAr: 'نافذة حوار تنبثق من موضع الزر المشغّل باستخدام حركة فيزيائية ناعمة.',
    exportName: 'MorphDialog',
    props: [
      { name: 'open', type: 'boolean', descriptionAr: 'التحكم في فتح الحوار.' },
      { name: 'onClose', type: '() => void', descriptionAr: 'دالة إغلاق الحوار.' },
      { name: 'from', type: 'HTMLElement | null', descriptionAr: 'العنصر المصدر الذي ينبثق منه الحوار.' },
      { name: 'contained', type: 'boolean', defaultValue: 'false', descriptionAr: 'حصر الحوار داخل الحاوية الأب.' },
    ],
    codeExample: () =>
      `import { useRef, useState } from 'react';\nimport { MorphDialog, KayanButton } from '@kayan-ui/web';\n\nexport function Example() {\n  const [open, setOpen] = useState(false);\n  const triggerRef = useRef<HTMLButtonElement>(null);\n  return (\n    <>\n      <KayanButton ref={triggerRef} onClick={() => setOpen(true)}>فتح الحوار</KayanButton>\n      <MorphDialog open={open} onClose={() => setOpen(false)} from={triggerRef.current}>\n        <h3>تأكيد الإجراء</h3>\n      </MorphDialog>\n    </>\n  );\n}`,
  },
  'fluid-morph-button': {
    titleAr: 'زر متحوّل الحالة (Morph Button)',
    descriptionAr: 'زر يتقلص أثناء التحميل إلى دائرة متحوّلة الأشكال ثم يتسع لعرض علامة الإتمام.',
    exportName: 'MorphButton',
    props: [
      { name: 'state', type: "'idle' | 'loading' | 'done'", descriptionAr: 'الحالة الحالية للزر.' },
      { name: 'labels', type: '{ idle: string; loading?: string; done: string }', descriptionAr: 'نصوص الحالات الثلاث.' },
    ],
    controls: [
      {
        kind: 'select',
        key: 'state',
        labelAr: 'الحالة (state)',
        options: [
          { value: 'idle', labelAr: 'جاهز (idle)' },
          { value: 'loading', labelAr: 'جارٍ التنفيذ (loading)' },
          { value: 'done', labelAr: 'مكتمل (done)' },
        ],
      },
    ],
    defaultLab: { state: 'idle' },
    codeExample: (lab) =>
      `import { MorphButton } from '@kayan-ui/web';\n\nexport function Example() {\n  return (\n    <MorphButton\n      state="${String(lab.state ?? 'idle')}"\n      labels={{ idle: 'إرسال الطلب', loading: 'جارٍ الإرسال', done: 'تم الإرسال' }}\n    />\n  );\n}`,
  },
  'fluid-copy-morph': {
    titleAr: 'زر نسخ متحوّل (Copy Morph)',
    descriptionAr: 'زر نسخ ينسخ النص إلى الحافظة ويحوّل الأيقونة والرسالة مؤقتًا لتأكيد النسخ.',
    exportName: 'CopyMorph',
    props: [
      { name: 'text', type: 'string', descriptionAr: 'النص الذي يُنسخ عند النقر.' },
      { name: 'label', type: 'string', defaultValue: "'Copy'", descriptionAr: 'النص قبل النسخ.' },
      { name: 'doneLabel', type: 'string', defaultValue: "'Copied'", descriptionAr: 'النص بعد إتمام النسخ.' },
      { name: 'done', type: 'boolean', descriptionAr: 'حالة تحكّم خارجية اختيارية.' },
    ],
    controls: [{ kind: 'boolean', key: 'done', labelAr: 'عرض حالة تم النسخ (done)' }],
    defaultLab: { done: false },
    codeExample: (lab) =>
      `import { CopyMorph } from '@kayan-ui/web';\n\nexport function Example() {\n  return <CopyMorph text="npm i @kayan-ui/web" label="نسخ الأمر" doneLabel="تم النسخ"${lab.done ? ' done' : ''} />;\n}`,
  },
  'fluid-morph-loader': {
    titleAr: 'مؤشر تحميل متحوّل (Morph Loader)',
    descriptionAr: 'مؤشر تحميل يبدّل بين أشكال هندسية متتالية ويتحوّل إلى علامة صح عند الاكتمال.',
    exportName: 'MorphLoader',
    props: [
      { name: 'done', type: 'boolean', descriptionAr: 'يوقف دورة الأشكال ويحوّلها إلى علامة إتمام.' },
      { name: 'label', type: 'string', defaultValue: "'Loading'", descriptionAr: 'نص قارئ الشاشة أثناء التحميل.' },
      { name: 'doneLabel', type: 'string', defaultValue: "'Done'", descriptionAr: 'نص قارئ الشاشة بعد الاكتمال.' },
    ],
    controls: [{ kind: 'boolean', key: 'done', labelAr: 'اكتمل التحميل (done)' }],
    defaultLab: { done: false },
    codeExample: (lab) =>
      `import { MorphLoader } from '@kayan-ui/web';\n\nexport function Example() {\n  return <MorphLoader done={${Boolean(lab.done)}} label="جارٍ التحميل" doneLabel="اكتمل التحميل" />;\n}`,
  },
  'fluid-pet': {
    titleAr: 'شخصية تفاعلية (Pet)',
    descriptionAr: 'شخصية هندسية حيّة تتفاعل بتعبيرات مزاجية متعددة وتتابع المؤشر عند التفعيل.',
    exportName: 'Pet',
    props: [
      { name: 'mood', type: "'idle' | 'happy' | 'surprised' | 'sleepy' | 'curious'", defaultValue: "'idle'", descriptionAr: 'التعبير المزاجي للشخصية.' },
      { name: 'follow', type: 'boolean', defaultValue: 'false', descriptionAr: 'متابعة حركة المؤشر بالعينين.' },
      { name: 'still', type: 'boolean', defaultValue: 'false', descriptionAr: 'تثبيت الحركة.' },
      { name: 'label', type: 'string', descriptionAr: 'وصف وصولي للشخصية.' },
    ],
    controls: [
      {
        kind: 'select',
        key: 'mood',
        labelAr: 'المزاج (mood)',
        options: [
          { value: 'curious', labelAr: 'فضولي (curious)' },
          { value: 'happy', labelAr: 'سعيد (happy)' },
          { value: 'idle', labelAr: 'هادئ (idle)' },
          { value: 'surprised', labelAr: 'متفاجئ (surprised)' },
          { value: 'sleepy', labelAr: 'نعسان (sleepy)' },
        ],
      },
      { kind: 'boolean', key: 'follow', labelAr: 'متابعة المؤشر (follow)' },
      { kind: 'boolean', key: 'still', labelAr: 'تثبيت الحركة (still)' },
    ],
    defaultLab: { mood: 'curious', follow: true, still: false },
    codeExample: (lab) =>
      `import { Pet } from '@kayan-ui/web';\n\nexport function Example() {\n  return <Pet${fmtProp('mood', lab.mood, 'idle')}${fmtProp('follow', lab.follow, false)}${fmtProp('still', lab.still, false)} label="مساعد كيان" />;\n}`,
  },
  'fluid-bot': {
    titleAr: 'محادثة المساعد (Bot)',
    descriptionAr: 'واجهة مساعد تفاعلية تجمع شخصية متحركة وسجل رسائل وحالات تفكير واستماع وتحدث.',
    exportName: 'Bot',
    props: [
      { name: 'state', type: "'idle' | 'listening' | 'thinking' | 'talking' | 'done'", descriptionAr: 'حالة المساعد الحالية.' },
      { name: 'messages', type: 'Message[]', descriptionAr: 'سجل الرسائل بين المستخدم والمساعد.' },
      { name: 'name', type: 'string', defaultValue: "'Assistant'", descriptionAr: 'اسم المساعد.' },
      { name: 'still', type: 'boolean', defaultValue: 'false', descriptionAr: 'تثبيت حركة الشخصية.' },
    ],
    controls: [
      {
        kind: 'select',
        key: 'state',
        labelAr: 'حالة المساعد (state)',
        options: [
          { value: 'talking', labelAr: 'يجيب (talking)' },
          { value: 'thinking', labelAr: 'يفكّر (thinking)' },
          { value: 'listening', labelAr: 'يستمع (listening)' },
          { value: 'done', labelAr: 'جاهز (done)' },
          { value: 'idle', labelAr: 'خامل (idle)' },
        ],
      },
      { kind: 'boolean', key: 'still', labelAr: 'تثبيت الحركة (still)' },
    ],
    defaultLab: { state: 'talking', still: false },
    codeExample: (lab) =>
      `import { Bot } from '@kayan-ui/web';\n\nexport function Example() {\n  return (\n    <Bot\n      state="${String(lab.state ?? 'talking')}"\n      name="مساعد Kayan"${fmtProp('still', lab.still, false)}\n      messages={[\n        { id: '1', from: 'bot', text: 'مرحبًا، كيف أساعدك اليوم؟' },\n        { id: '2', from: 'person', text: 'أرني آخر الطلبات' },\n      ]}\n    />\n  );\n}`,
  },
  'fluid-mascot': {
    titleAr: 'تميمة تفاعلية (Mascot)',
    descriptionAr: 'تميمة كائنات قابلة للتحوّل بين أشكال متعددة (كوب، نبتة، صاروخ، متجر...) مع تعبيرات مزاجية.',
    exportName: 'Mascot',
    props: [
      { name: 'object', type: 'string', descriptionAr: 'معرّف الشكل مثل mug أو plant أو rocket أو bag.' },
      { name: 'mood', type: "'idle' | 'happy' | 'surprised' | 'sleepy' | 'curious'", defaultValue: "'idle'", descriptionAr: 'التعبير المزاجي.' },
      { name: 'follow', type: 'boolean', defaultValue: 'false', descriptionAr: 'متابعة المؤشر.' },
      { name: 'still', type: 'boolean', defaultValue: 'false', descriptionAr: 'تثبيت الحركة.' },
    ],
    controls: [
      {
        kind: 'select',
        key: 'object',
        labelAr: 'الشكل (object)',
        options: [
          { value: 'plant', labelAr: 'نبتة (plant)' },
          { value: 'mug', labelAr: 'كوب (mug)' },
          { value: 'bag', labelAr: 'حقيبة متجر (bag)' },
          { value: 'rocket', labelAr: 'صاروخ (rocket)' },
          { value: 'laptop', labelAr: 'حاسوب (laptop)' },
        ],
      },
      {
        kind: 'select',
        key: 'mood',
        labelAr: 'المزاج (mood)',
        options: [
          { value: 'curious', labelAr: 'فضولي (curious)' },
          { value: 'happy', labelAr: 'سعيد (happy)' },
          { value: 'idle', labelAr: 'هادئ (idle)' },
          { value: 'surprised', labelAr: 'متفاجئ (surprised)' },
        ],
      },
      { kind: 'boolean', key: 'follow', labelAr: 'متابعة المؤشر (follow)' },
    ],
    defaultLab: { object: 'plant', mood: 'curious', follow: true },
    codeExample: (lab) =>
      `import { Mascot } from '@kayan-ui/web';\n\nexport function Example() {\n  return <Mascot object="${String(lab.object ?? 'plant')}"${fmtProp('mood', lab.mood, 'idle')}${fmtProp('follow', lab.follow, false)} label="تميمة Kayan" />;\n}`,
  },
  'fluid-segmented-picker': {
    titleAr: 'منتقي مجزّأ (Segmented Picker)',
    descriptionAr: 'مجموعة خيارات مترابطة بمؤشر نشط يتحرك بفيزياء النابض ويدعم الأسهم.',
    exportName: 'SegmentedPicker',
    props: [
      { name: 'label', type: 'string', descriptionAr: 'تسمية المجموعة الوصولية.' },
      { name: 'value', type: 'T', descriptionAr: 'القيمة المختارة حاليًا.' },
      { name: 'onChange', type: '(value: T) => void', descriptionAr: 'دالة التغيير.' },
      { name: 'options', type: 'Array<{ value: T; label: string }>', descriptionAr: 'قائمة الخيارات.' },
    ],
    codeExample: () =>
      `import { useState } from 'react';\nimport { SegmentedPicker } from '@kayan-ui/web';\n\nexport function Example() {\n  const [value, setValue] = useState('all');\n  return (\n    <SegmentedPicker\n      label="عرض"\n      value={value}\n      onChange={setValue}\n      options={[\n        { value: 'all', label: 'الكل' },\n        { value: 'active', label: 'نشط' },\n        { value: 'done', label: 'مكتمل' },\n      ]}\n    />\n  );\n}`,
  },
  'fluid-pill-tabs': {
    titleAr: 'تبويبات حركية (Pill Tabs)',
    descriptionAr: 'تبويبات أفقية بمؤشر انزلاقي ناعم وعداد اختياري لكل تبويب.',
    exportName: 'PillTabs',
    props: [
      { name: 'label', type: 'string', descriptionAr: 'تسمية شريط التبويبات.' },
      { name: 'tabs', type: 'Array<{ value: string; label: string; count?: number }>', descriptionAr: 'قائمة التبويبات.' },
      { name: 'value', type: 'string', descriptionAr: 'التبويب النشط.' },
      { name: 'onChange', type: '(value: string) => void', descriptionAr: 'استجابة التبديل.' },
    ],
    codeExample: () =>
      `import { useState } from 'react';\nimport { PillTabs } from '@kayan-ui/web';\n\nexport function Example() {\n  const [tab, setTab] = useState('new');\n  return (\n    <PillTabs\n      label="صندوق الوارد"\n      value={tab}\n      onChange={setTab}\n      tabs={[\n        { value: 'new', label: 'جديد', count: 3 },\n        { value: 'all', label: 'الكل' },\n      ]}\n    />\n  );\n}`,
  },
  'fluid-spring-switch': {
    titleAr: 'مفتاح تبديل نابضي (Spring Switch)',
    descriptionAr: 'مفتاح تبديل (role="switch") يستجيب بمرونة فيزيائية وتمدد لحظي مع الحركة.',
    exportName: 'SpringSwitch',
    props: [
      { name: 'checked', type: 'boolean', descriptionAr: 'حالة التشغيل.' },
      { name: 'onChange', type: '(checked: boolean) => void', descriptionAr: 'دالة التبديل.' },
      { name: 'label', type: 'string', descriptionAr: 'التسمية المرتبطة بالمفتاح.' },
    ],
    controls: [{ kind: 'boolean', key: 'checked', labelAr: 'مفعّل (checked)' }],
    defaultLab: { checked: true },
    codeExample: (lab) =>
      `import { useState } from 'react';\nimport { SpringSwitch } from '@kayan-ui/web';\n\nexport function Example() {\n  const [checked, setChecked] = useState(${Boolean(lab.checked)});\n  return <SpringSwitch label="الإشعارات" checked={checked} onChange={setChecked} />;\n}`,
  },
  'fluid-spring-button': {
    titleAr: 'زر نابضي (Spring Button)',
    descriptionAr: 'زر يستجيب للمؤشر ولوحة المفاتيح بحركة نابضية مرنة وبنمطين: مصمت وهادئ.',
    exportName: 'SpringButton',
    props: [
      { name: 'variant', type: "'solid' | 'quiet'", defaultValue: "'solid'", descriptionAr: 'نمط الزر البصري.' },
      { name: 'pressed', type: 'boolean', descriptionAr: 'التحكم الخارجي بحالة الضغط.' },
    ],
    controls: [
      {
        kind: 'select',
        key: 'variant',
        labelAr: 'النمط (variant)',
        options: [
          { value: 'solid', labelAr: 'مصمت (solid)' },
          { value: 'quiet', labelAr: 'هادئ (quiet)' },
        ],
      },
      { kind: 'boolean', key: 'disabled', labelAr: 'معطّل (disabled)' },
    ],
    defaultLab: { variant: 'solid', disabled: false },
    codeExample: (lab) =>
      `import { SpringButton } from '@kayan-ui/web';\n\nexport function Example() {\n  return <SpringButton${fmtProp('variant', lab.variant, 'solid')}${fmtProp('disabled', lab.disabled, false)}>تفاعل معي</SpringButton>;\n}`,
  },
  'fluid-morph-island': {
    titleAr: 'جزيرة متوسّعة (Morph Island)',
    descriptionAr: 'زر مدمج يتمدّد إلى لوحة محتوى بأبعاد قابلة للضبط ويُغلق بزر أو بمفتاح Escape.',
    exportName: 'MorphIsland',
    props: [
      { name: 'label', type: 'string', descriptionAr: 'نص زر الفتح.' },
      { name: 'closeLabel', type: 'string', defaultValue: "'Close'", descriptionAr: 'نص زر الإغلاق.' },
      { name: 'width', type: 'number', defaultValue: '300', descriptionAr: 'عرض الجزيرة عند الفتح.' },
      { name: 'height', type: 'number', defaultValue: '170', descriptionAr: 'ارتفاع الجزيرة عند الفتح.' },
    ],
    codeExample: () =>
      `import { MorphIsland } from '@kayan-ui/web';\n\nexport function Example() {\n  return (\n    <MorphIsland label="إضافة سريعة" closeLabel="إغلاق">\n      <p>محتوى يتوسّع بحركة نابضية.</p>\n    </MorphIsland>\n  );\n}`,
  },
  'fluid-stat-counter': {
    titleAr: 'عدّاد إحصائي (Stat Counter)',
    descriptionAr: 'عدّاد أرقام نابضي يعرض القيمة الحالية ومقارنتها بالقيمة السابقة.',
    exportName: 'StatCounter',
    props: [
      { name: 'label', type: 'string', descriptionAr: 'تسمية الرقم.' },
      { name: 'value', type: 'number', descriptionAr: 'القيمة الحالية.' },
      { name: 'previous', type: 'number', descriptionAr: 'القيمة السابقة لحساب الفارق.' },
    ],
    controls: [
      { kind: 'range', key: 'value', labelAr: 'القيمة (value)', min: 8000, max: 20000, step: 400 },
    ],
    defaultLab: { value: 12480 },
    codeExample: (lab) =>
      `import { StatCounter } from '@kayan-ui/web';\n\nexport function Example() {\n  return <StatCounter label="عملية مكتملة" value={${Number(lab.value ?? 12480)}} previous={11020} />;\n}`,
  },
  'fluid-spring-bars': {
    titleAr: 'أعمدة نابضية (Spring Bars)',
    descriptionAr: 'مخطط أعمدة تفاعلي يتحرك بفيزياء النابض عند تغيّر البيانات أو التركيز على الأعمدة.',
    exportName: 'SpringBars',
    props: [
      { name: 'label', type: 'string', descriptionAr: 'تسمية المخطط.' },
      { name: 'data', type: 'Array<{ label: string; value: number }>', descriptionAr: 'قيم الأعمدة وتسمياتها.' },
      { name: 'max', type: 'number', descriptionAr: 'الحد الأعلى للمحور.' },
    ],
    codeExample: () =>
      `import { SpringBars } from '@kayan-ui/web';\n\nexport function Example() {\n  return (\n    <SpringBars\n      label="الطلبات هذا الأسبوع"\n      max={100}\n      data={[\n        { label: 'السبت', value: 32 },\n        { label: 'الأحد', value: 48 },\n        { label: 'الإثنين', value: 72 },\n        { label: 'الثلاثاء', value: 56 },\n      ]}\n    />\n  );\n}`,
  },
  'fluid-area-morph': {
    titleAr: 'مساحة متحوّلة (Area Morph)',
    descriptionAr: 'مخطط مساحي تفاعلي يتحوّل بسلاسة بين سلاسل القيم المختلفة.',
    exportName: 'AreaMorph',
    props: [
      { name: 'label', type: 'string', descriptionAr: 'تسمية المخطط الوصولية.' },
      { name: 'values', type: 'number[]', descriptionAr: 'مصفوفة القيم العددية.' },
      { name: 'max', type: 'number', descriptionAr: 'الحد الأعلى اختياريًا.' },
      { name: 'labels', type: 'string[]', descriptionAr: 'تسميات المحور الأفقي.' },
    ],
    controls: [
      {
        kind: 'select',
        key: 'dataset',
        labelAr: 'سلسلة البيانات (values)',
        options: [
          { value: 'growth', labelAr: 'نمو متصاعد' },
          { value: 'steady', labelAr: 'أداء مستقر' },
        ],
      },
    ],
    defaultLab: { dataset: 'growth' },
    codeExample: (lab) => {
      const vals = lab.dataset === 'steady' ? '[44, 50, 48, 55, 52, 60]' : '[20, 34, 28, 52, 46, 70]';
      return `import { AreaMorph } from '@kayan-ui/web';\n\nexport function Example() {\n  return <AreaMorph label="الزيارات" values={${vals}} max={100} labels={['يناير', 'مارس', 'مايو']} />;\n}`;
    },
  },
  'fluid-spring-calendar': {
    titleAr: 'تقويم نابضي (Spring Calendar)',
    descriptionAr: 'منتقي تاريخ شهري بحركة نابضية ودعم اللغة العربية ولوحة المفاتيح.',
    exportName: 'SpringCalendar',
    props: [
      { name: 'value', type: 'Date | null', descriptionAr: 'التاريخ المحدد.' },
      { name: 'onChange', type: '(date: Date) => void', descriptionAr: 'استجابة اختيار اليوم.' },
      { name: 'locale', type: 'string', descriptionAr: 'رمز اللغة لتنسيق الأشهر والأيام (مثل ar).' },
      { name: 'previousLabel', type: 'string', descriptionAr: 'تسمية زر الشهر السابق.' },
      { name: 'nextLabel', type: 'string', descriptionAr: 'تسمية زر الشهر التالي.' },
    ],
    codeExample: () =>
      `import { useState } from 'react';\nimport { SpringCalendar } from '@kayan-ui/web';\n\nexport function Example() {\n  const [date, setDate] = useState<Date | null>(new Date());\n  return (\n    <SpringCalendar\n      value={date}\n      onChange={setDate}\n      locale="ar"\n      previousLabel="الشهر السابق"\n      nextLabel="الشهر التالي"\n    />\n  );\n}`,
  },
  'fluid-progress-ring': {
    titleAr: 'حلقة التقدم (Progress Ring)',
    descriptionAr: 'مؤشر تقدم دائري (role="progressbar") ينبض بسلاسة عند تغيّر النسبة أو الحجم.',
    exportName: 'ProgressRing',
    props: [
      { name: 'label', type: 'string', descriptionAr: 'تسمية الهدف.' },
      { name: 'value', type: 'number', descriptionAr: 'القيمة الحالية.' },
      { name: 'max', type: 'number', defaultValue: '100', descriptionAr: 'القيمة القصوى.' },
      { name: 'size', type: 'number', defaultValue: '168', descriptionAr: 'قطر الحلقة بالبكسل.' },
    ],
    controls: [
      { kind: 'range', key: 'value', labelAr: 'القيمة (value)', min: 0, max: 100, step: 5, unit: '%' },
      { kind: 'range', key: 'size', labelAr: 'الحجم (size)', min: 120, max: 200, step: 16, unit: 'px' },
    ],
    defaultLab: { value: 73, size: 152 },
    codeExample: (lab) =>
      `import { ProgressRing } from '@kayan-ui/web';\n\nexport function Example() {\n  return <ProgressRing label="الهدف الشهري" value={${Number(lab.value ?? 73)}}${fmtProp('size', lab.size, 168)} />;\n}`,
  },
  'fluid-rank-list': {
    titleAr: 'قائمة الترتيب (Rank List)',
    descriptionAr: 'قائمة ترتيب متحركة تعيد ترتيب الصفوف بسلاسة عند تبديل اتجاه الفرز.',
    exportName: 'RankList',
    props: [
      { name: 'label', type: 'string', descriptionAr: 'عنوان القائمة.' },
      { name: 'items', type: 'Array<{ id: string; label: string; value: number }>', descriptionAr: 'العناصر وقيمها.' },
      { name: 'order', type: "'desc' | 'asc'", defaultValue: "'desc'", descriptionAr: 'اتجاه الترتيب.' },
    ],
    controls: [
      {
        kind: 'select',
        key: 'order',
        labelAr: 'الترتيب (order)',
        options: [
          { value: 'desc', labelAr: 'تنازلي (desc)' },
          { value: 'asc', labelAr: 'تصاعدي (asc)' },
        ],
      },
    ],
    defaultLab: { order: 'desc' },
    codeExample: (lab) =>
      `import { RankList } from '@kayan-ui/web';\n\nexport function Example() {\n  return (\n    <RankList\n      label="المبيعات هذا الشهر"${fmtProp('order', lab.order, 'desc')}\n      items={[\n        { id: 'ana', label: 'آنا', value: 610 },\n        { id: 'bruno', label: 'برونو', value: 560 },\n        { id: 'lina', label: 'لينا', value: 490 },\n      ]}\n    />\n  );\n}`,
  },
  'fluid-dashboard': {
    titleAr: 'لوحة البيانات الحركية (Dashboard)',
    descriptionAr: 'لوحة متكاملة تربط العدّادات والمنحنى والأعمدة وحلقة الهدف وقائمة الترتيب بنطاق زمني واحد.',
    exportName: 'Dashboard',
    props: [
      { name: 'title', type: 'string', descriptionAr: 'عنوان اللوحة.' },
      { name: 'ranges', type: 'Range[]', descriptionAr: 'الفترات الزمنية وبيانات كل فترة.' },
      { name: 'value', type: 'string', descriptionAr: 'معرّف الفترة النشطة.' },
      { name: 'onChange', type: '(id: string) => void', descriptionAr: 'استجابة التبديل بين الفترات.' },
    ],
    codeExample: () =>
      `import { useState } from 'react';\nimport { Dashboard } from '@kayan-ui/web';\n\nexport function Example() {\n  const [range, setRange] = useState('week');\n  return (\n    <Dashboard\n      title="لوحة Kayan"\n      value={range}\n      onChange={setRange}\n      ranges={[\n        {\n          id: 'week',\n          label: 'أسبوع',\n          stats: [{ label: 'الطلبات', value: 184 }, { label: 'الإيراد', value: 24560 }],\n          trend: [20, 34, 28, 52, 46],\n          bars: [{ label: 'س', value: 32 }, { label: 'ح', value: 48 }, { label: 'ن', value: 72 }],\n          goal: { label: 'الهدف', value: 72, max: 100 },\n          leaders: [{ id: 'a', label: 'آنا', value: 610 }, { id: 'b', label: 'لينا', value: 490 }],\n        },\n      ]}\n    />\n  );\n}`,
  },
  'fluid-line-dots': {
    titleAr: 'خط بنقاط (Line Dots)',
    descriptionAr: 'مخطط خطّي تفاعلي بنقاط قابلة للتركيز والتحويم لعرض القيم الدقيقة.',
    exportName: 'LineDots',
    props: [
      { name: 'label', type: 'string', descriptionAr: 'تسمية المخطط.' },
      { name: 'values', type: 'number[]', descriptionAr: 'قيم النقاط.' },
      { name: 'labels', type: 'string[]', descriptionAr: 'تسميات الفترات.' },
      { name: 'max', type: 'number', descriptionAr: 'الحد الأعلى.' },
    ],
    codeExample: () =>
      `import { LineDots } from '@kayan-ui/web';\n\nexport function Example() {\n  return <LineDots label="التسجيلات" values={[24, 38, 31, 56]} labels={['يناير', 'فبراير', 'مارس', 'أبريل']} max={100} />;\n}`,
  },
  'fluid-donut-morph': {
    titleAr: 'حلقة نسب متحوّلة (Donut Morph)',
    descriptionAr: 'مخطط حلقي يعرض توزيع النسب مع جدول إيضاحي وتحديث سلس للقيم.',
    exportName: 'DonutMorph',
    props: [
      { name: 'label', type: 'string', descriptionAr: 'تسمية المخطط.' },
      { name: 'parts', type: 'Array<{ label: string; value: number }>', descriptionAr: 'شرائح البيانات.' },
    ],
    codeExample: () =>
      `import { DonutMorph } from '@kayan-ui/web';\n\nexport function Example() {\n  return (\n    <DonutMorph\n      label="الزيارات"\n      parts={[\n        { label: 'مباشر', value: 420 },\n        { label: 'بحث', value: 260 },\n        { label: 'إحالة', value: 180 },\n      ]}\n    />\n  );\n}`,
  },
  'fluid-dot-grid': {
    titleAr: 'شبكة نقاط النشاط (Dot Grid)',
    descriptionAr: 'خريطة حرارية نقطية تعرض كثافة النشاط عبر الفترات الزمنية.',
    exportName: 'DotGrid',
    props: [
      { name: 'label', type: 'string', descriptionAr: 'تسمية الشبكة.' },
      { name: 'values', type: 'number[]', descriptionAr: 'شدة النشاط لكل نقطة.' },
      { name: 'rows', type: 'number', defaultValue: '7', descriptionAr: 'عدد الصفوف.' },
      { name: 'summary', type: 'string', descriptionAr: 'ملخص وصفي لقارئ الشاشة.' },
    ],
    controls: [
      { kind: 'range', key: 'rows', labelAr: 'عدد الصفوف (rows)', min: 2, max: 6, step: 1 },
    ],
    defaultLab: { rows: 3 },
    codeExample: (lab) =>
      `import { DotGrid } from '@kayan-ui/web';\n\nexport function Example() {\n  return <DotGrid label="النشاط" rows={${Number(lab.rows ?? 3)}} values={[2, 4, 1, 5, 3, 4, 5, 2, 1, 4, 3, 5]} summary="نشاط آخر ١٢ يومًا" />;\n}`,
  },
  'fluid-word-cycle': {
    titleAr: 'تبديل الكلمات (Word Cycle)',
    descriptionAr: 'يعرض سلسلة كلمات تتبدل بإيقاع هادئ مع التحكم في التشغيل والتكرار.',
    exportName: 'WordCycle',
    props: [
      { name: 'words', type: 'string[]', descriptionAr: 'قائمة الكلمات المتعاقبة.' },
      { name: 'every', type: 'number', defaultValue: '1.6', descriptionAr: 'المدة بالثواني بين كل كلمة.' },
      { name: 'loop', type: 'boolean', defaultValue: 'true', descriptionAr: 'تكرار الدورة باستمرار.' },
      { name: 'play', type: 'boolean', defaultValue: 'true', descriptionAr: 'تشغيل أو إيقاف الحركة.' },
    ],
    controls: [
      { kind: 'boolean', key: 'play', labelAr: 'تشغيل (play)' },
      { kind: 'boolean', key: 'loop', labelAr: 'تكرار (loop)' },
    ],
    defaultLab: { play: true, loop: true },
    codeExample: (lab) =>
      `import { WordCycle } from '@kayan-ui/web';\n\nexport function Example() {\n  return <WordCycle words={['مرن.', 'سريع.', 'واضح.']}${fmtProp('play', lab.play, true)}${fmtProp('loop', lab.loop, true)} />;\n}`,
  },
  'fluid-text-reveal': {
    titleAr: 'إظهار النص (Text Reveal)',
    descriptionAr: 'يكشف النص بتتابع محسوب مع إبقاء النص الكامل مقروءًا لقارئات الشاشة.',
    exportName: 'TextReveal',
    props: [
      { name: 'text', type: 'string', descriptionAr: 'النص المراد إظهاره.' },
      { name: 'play', type: 'boolean', defaultValue: 'true', descriptionAr: 'تفعيل الحركة.' },
      { name: 'stagger', type: 'number', defaultValue: '28', descriptionAr: 'الفارق الزمني بالملي ثانية.' },
    ],
    controls: [
      { kind: 'range', key: 'stagger', labelAr: 'التتابع (stagger)', min: 12, max: 60, step: 4, unit: 'ms' },
    ],
    defaultLab: { stagger: 28 },
    supportsReplay: true,
    codeExample: (lab) =>
      `import { TextReveal } from '@kayan-ui/web';\n\nexport function Example() {\n  return <TextReveal text="حركة هادئة، أثر واضح"${fmtProp('stagger', lab.stagger, 28)} />;\n}`,
  },
  'fluid-logo-wipe': {
    titleAr: 'ستارة الشعار (Logo Wipe)',
    descriptionAr: 'انتقال بين الشاشات باستخدام ستارة تحمل مسار الشعار عند تغيّر قيمة view.',
    exportName: 'LogoWipe',
    props: [
      { name: 'logo', type: 'string', descriptionAr: 'مسار SVG للشعار.' },
      { name: 'view', type: 'string', descriptionAr: 'معرّف العرض الحالي الذي يطلق الانتقال عند تغيّره.' },
    ],
    codeExample: () =>
      `import { useState } from 'react';\nimport { LogoWipe, KayanButton } from '@kayan-ui/web';\nimport { shapes } from '@kayan-ui/fluid-motion';\n\nexport function Example() {\n  const [view, setView] = useState('home');\n  return (\n    <LogoWipe logo={shapes.circle} view={view}>\n      <KayanButton onClick={() => setView(view === 'home' ? 'orders' : 'home')}>{view}</KayanButton>\n    </LogoWipe>\n  );\n}`,
  },
  'fluid-island-toast': {
    titleAr: 'تنبيه الجزيرة (Island Toast)',
    descriptionAr: 'شريط تنبيه علوي يتمدد من نقطة مدمجة بحركة نابضية ويعلن الحالة عبر role="status".',
    exportName: 'IslandToast',
    props: [
      { name: 'message', type: 'string | null', descriptionAr: 'نص الإشعار أو null لإخفائه.' },
      { name: 'icon', type: 'ReactNode', descriptionAr: 'أيقونة اختيارية بجانب النص.' },
    ],
    controls: [{ kind: 'boolean', key: 'open', labelAr: 'إظهار التنبيه (message)' }],
    defaultLab: { open: true },
    codeExample: (lab) =>
      `import { IslandToast } from '@kayan-ui/web';\n\nexport function Example() {\n  return <IslandToast message={${lab.open ? "'تم الحفظ بنجاح'" : 'null'}} />;\n}`,
  },
  'fluid-splash-choice': {
    titleAr: 'شاشة اختيار البداية (Splash Choice)',
    descriptionAr: 'شاشة ترحيب تفاعلية تحوّل الشكل والعنوان حسب الخيار الذي يختاره المستخدم.',
    exportName: 'SplashChoice',
    props: [
      { name: 'logo', type: 'string', descriptionAr: 'مسار الشعار الافتراضي.' },
      { name: 'title', type: 'string', descriptionAr: 'بداية العنوان.' },
      { name: 'word', type: 'string', descriptionAr: 'الكلمة الافتراضية.' },
      { name: 'options', type: 'Option[]', descriptionAr: 'الخيارات المرتبطة بكلمة وشكل لكل خيار.' },
      { name: 'finished', type: 'boolean', defaultValue: 'false', descriptionAr: 'تجاوز المقدمة إلى الحالة النهائية.' },
    ],
    supportsReplay: true,
    codeExample: () =>
      `import { SplashChoice } from '@kayan-ui/web';\nimport { shapes } from '@kayan-ui/fluid-motion';\n\nexport function Example() {\n  return (\n    <SplashChoice\n      logo={shapes.circle}\n      title="مصمم لـ"\n      word="Kayan"\n      finished\n      options={[\n        { value: 'shops', label: 'المتاجر', word: 'المتاجر', shape: shapes.square },\n        { value: 'apps', label: 'التطبيقات', word: 'التطبيقات', shape: shapes.capsule },\n      ]}\n    />\n  );\n}`,
  },
  'fluid-splash-shapes': {
    titleAr: 'بداية الأشكال (Splash Shapes)',
    descriptionAr: 'مقدمة حركية تعاقب الأشكال الهندسية مع تبديل الكلمات وزر بدء العمل.',
    exportName: 'SplashShapes',
    props: [
      { name: 'logo', type: 'string', descriptionAr: 'مسار الشعار.' },
      { name: 'title', type: 'string', descriptionAr: 'العنوان الثابت.' },
      { name: 'words', type: 'string[]', descriptionAr: 'الكلمات المتتابعة.' },
      { name: 'action', type: 'string', descriptionAr: 'نص زر الإجراء.' },
      { name: 'finished', type: 'boolean', defaultValue: 'false', descriptionAr: 'عرض الحالة النهائية مباشرة.' },
    ],
    supportsReplay: true,
    codeExample: () =>
      `import { SplashShapes } from '@kayan-ui/web';\nimport { shapes } from '@kayan-ui/fluid-motion';\n\nexport function Example() {\n  return <SplashShapes logo={shapes.circle} title="Kayan" words={['يتحرك.', 'يتنفس.']} action="ابدأ الآن" finished />;\n}`,
  },
  'fluid-splash-dots': {
    titleAr: 'بداية النقاط (Splash Dots)',
    descriptionAr: 'تجمّع نقاط مبعثرة على محيط الشعار ثم تكتمل بظهور اسم العلامة.',
    exportName: 'SplashDots',
    props: [
      { name: 'logo', type: 'string', descriptionAr: 'مسار SVG الذي تتشكل عليه النقاط.' },
      { name: 'name', type: 'string', descriptionAr: 'اسم العلامة الظاهر أسفل الشعار.' },
      { name: 'finished', type: 'boolean', defaultValue: 'false', descriptionAr: 'إظهار النتيجة النهائية مباشرة.' },
    ],
    supportsReplay: true,
    codeExample: () =>
      `import { SplashDots } from '@kayan-ui/web';\nimport { shapes } from '@kayan-ui/fluid-motion';\n\nexport function Example() {\n  return <SplashDots logo={shapes.circle} name="Kayan UI" finished />;\n}`,
  },
};

export const COMPONENT_META: Record<string, ComponentMetaEntry> = {
  ...CORE_META,
  ...MOTION_EFFECTS_META,
  ...RVIOS_META,
  ...FLUID_META,
  'sileo-morphing-notifications': SILEO_META,
  'goey-toast-notifications': GOEY_TOAST_META,
};

export function getComponentMeta(item: CatalogRecord): ComponentMetaEntry {
  const existing = COMPONENT_META[item.id];
  if (existing) return existing;
  return {
    titleAr: item.name,
    descriptionAr:
      'سجل مضاف في الكتالوج المركزي ضمن نطاق الويب، ولا توجد له معاينة تفاعلية مربوطة حتى الآن.',
    exportName: item.name.replace(/\s+/g, ''),
    props: [],
    codeExample: () =>
      `// لا يوجد مثال تحقق مرتبط بعد للمكوّن (${item.id})\n// راجع مسار التنفيذ في الكتالوج: ${item.implementations?.web ?? 'غير محدد'}`,
  };
}

export function getExtraSearchText(id: string): string {
  const meta = COMPONENT_META[id];
  if (!meta) return '';
  return `${meta.titleAr} ${meta.descriptionAr} ${meta.exportName}`;
}
