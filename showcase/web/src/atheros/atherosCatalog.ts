export type AtherosCategoryId = 'controls' | 'layout' | 'ai-workflow' | 'commerce';

export interface AtherosTemplateEntry {
  id: string;
  slug: string;
  nameEn: string;
  titleAr: string;
  category: AtherosCategoryId;
  summaryAr: string;
  featuresAr: string[];
  codeTsx: string;
}

export const ATHEROS_CATEGORIES: Array<{
  id: AtherosCategoryId | 'all';
  labelAr: string;
}> = [
  { id: 'all', labelAr: 'الكل (8)' },
  { id: 'controls', labelAr: 'المفاتيح والصوت والبطاقات (4)' },
  { id: 'layout', labelAr: 'القوائم وشبكات Bento (2)' },
  { id: 'ai-workflow', labelAr: 'سياق الوكلاء (1)' },
  { id: 'commerce', labelAr: 'تتبع الطلبات (1)' },
];

export const ATHEROS_CATALOG: AtherosTemplateEntry[] = [
  {
    id: 'ath-audio-wave',
    slug: 'audio-wave',
    nameEn: 'Audio Wave Visualizer',
    titleAr: 'محلل الموجة الصوتية الطيفي (Audio Wave)',
    category: 'controls',
    summaryAr:
      'جهاز طيف صوتي مستوحى من منصات الصوت الاحترافية بنافذة LED غائرة بـ 32 نطاقًا مع قمم ذروة عائمة، زر تشغيل مضيء، ومضاعفات السرعة (0.5x / 1x / 1.5x / 2x).',
    featuresAr: [
      '32 شريط طيف حي بحركة توافقية وقمم ذروة Peak-Hold',
      'سرعات تشغيل 0.5x و1x و1.5x و2x مع شريط تمرير زمني',
      'دعم Space للتشغيل وprefers-reduced-motion وaria-live',
    ],
    codeTsx: `import { AudioWaveVisualizer } from './atheros';

export function Demo() {
  return <AudioWaveVisualizer />;
}`,
  },
  {
    id: 'ath-privacy-selector',
    slug: 'privacy-selector-toggle',
    nameEn: 'Privacy Selector Toggle',
    titleAr: 'منتقي الخصوصية المتحرّك (Privacy Selector Toggle)',
    category: 'controls',
    summaryAr:
      'أداة تحكم بالخصوصية تجمع بين مفتاح تبديل فوري (خاص / عام) وقائمة منسدلة نابضية بمؤشر نشط منزلق، دعم كامل للوحة المفاتيح، ونسخ رابط المشاركة.',
    featuresAr: [
      'تبديل سلس بين خاص وفريق العمل وعام للجميع',
      'مؤشر خلفية منزلق وتنقل ArrowUp/ArrowDown/Escape',
      'حالة نسخ الرابط والتحكم بصلاحية التعليق',
    ],
    codeTsx: `import { PrivacySelectorToggle } from './atheros';

export function Demo() {
  return <PrivacySelectorToggle />;
}`,
  },
  {
    id: 'ath-sidebar-astra',
    slug: 'sidebar-astra',
    nameEn: 'Sidebar Astra',
    titleAr: 'الشريط الجانبي Astra القابل للطي (Sidebar Astra)',
    category: 'layout',
    summaryAr:
      'شريط إدارة جانبي داكن بعلامة Astra، زر طي متمركز على الحافة، بحث فوري باختصار ⌘K، مؤشر صف نشط منزلق بانسيابية، وتلميحات عائمة في وضع الأيقونات.',
    featuresAr: [
      'زر طي وتوسيع متمركز على الحافة (Straddling Collapse)',
      'بحث حي باختصار ⌘K ومؤشر نشط منزلق (Gliding Active Row)',
      'تلميحات Tooltips تلقائية عند الطي ومساحة عمل مرافقة حية',
    ],
    codeTsx: `import { SidebarAstra } from './atheros';

export function Demo() {
  return <SidebarAstra />;
}`,
  },
  {
    id: 'ath-bento-grid',
    slug: 'bento-grid',
    nameEn: 'Bento Grid',
    titleAr: 'شبكة Bento غير المتماثلة (Bento Grid)',
    category: 'layout',
    summaryAr:
      'تخطيط Bento متجاوب بـ 12 عمودًا وخلايا غير متماثلة تفاعلية، يتضمن مبدّل وضع الهيكل (Skeleton)، ومبدّل السمة المحلي، وإضاءة تتبع المؤشر، ومخططات تفاعلية.',
    featuresAr: [
      '6 خلايا غير متماثلة بتخطيط 12 عمودًا متجاوبًا',
      'تبديل حي بين المحتوى الكامل ووضع الهيكل Skeleton',
      'توهج سطحي يتتبع المؤشر ومقياس إنجاز تفاعلي',
    ],
    codeTsx: `import { BentoGridShowcase } from './atheros';

export function Demo() {
  return <BentoGridShowcase />;
}`,
  },
  {
    id: 'ath-flip-card',
    slug: 'flip-card',
    nameEn: '3D Flip Card',
    titleAr: 'بطاقة الانقلاب ثلاثية الأبعاد (Flip Card)',
    category: 'controls',
    summaryAr:
      'بطاقات ثلاثية الأبعاد بعمق perspective 1200px وتبديل حي بين محور الانقلاب الأفقي (rotateY) والعمودي (rotateX) ووضع النقر أو التمرير ولمعان معدني.',
    featuresAr: [
      'محور انقلاب أفقي Y أو عمودي X بزاوية 180 درجة',
      'دعم التفاعل بالنقر أو بالتمرير ولوحة المفاتيح Enter/Space',
      'طبقة لمعان عاكسة ونسخ فوري لرمز البطاقة من الوجه الخلفي',
    ],
    codeTsx: `import { FlipCard3D } from './atheros';

export function Demo() {
  return <FlipCard3D />;
}`,
  },
  {
    id: 'ath-liquid-toggle',
    slug: 'liquid-toggle-animation',
    nameEn: 'Liquid Toggle Animation',
    titleAr: 'مفتاح التبديل السائل الفيزيائي (Liquid Toggle)',
    category: 'controls',
    summaryAr:
      'مفتاح تبديل بفيزياء السوائل وفلتر SVG Gooey (feGaussianBlur + feColorMatrix) يولّد قطرات مترابطة وتمدّدًا مرنًا مع مختبر للتحكم باللزوجة والسرعة والحركة البطيئة.',
    featuresAr: [
      'مرشّح SVG Metaball Gooey حقيقي لاندماج القطرات السائلة',
      'تمدد مرن للقطرة وقطرتان تابعتان أثناء الانتقال',
      'وضع الحركة البطيئة 0.3x وضبط حي للّزوجة واللون',
    ],
    codeTsx: `import { LiquidToggleAnimation } from './atheros';

export function Demo() {
  return <LiquidToggleAnimation />;
}`,
  },
  {
    id: 'ath-attach-context',
    slug: 'attach-ai-agent-context',
    nameEn: 'Attach AI Agent Context',
    titleAr: 'محرّر إرفاق سياق الوكيل الذكي (Attach AI Agent Context)',
    category: 'ai-workflow',
    summaryAr:
      'واجهة إدخال احترافية لإرفاق ملفات المشروع والمستندات والمكوّنات عبر الزر أو كتابة @، مع عدّاد ميزانية الرموز (Tokens) وتصنيف فوري وإدارة المرفقات.',
    featuresAr: [
      'قائمة سياق قابلة للبحث تُفتح بالزر أو عند كتابة @',
      'حساب حي لميزانية الرموز (Token Budget) لكل مرفق',
      'إضافة وإزالة شرائح السياق مع معاينة الحزمة المرسلة',
    ],
    codeTsx: `import { AttachAiAgentContext } from './atheros';

export function Demo() {
  return <AttachAiAgentContext />;
}`,
  },
  {
    id: 'ath-order-tracker',
    slug: 'order-tracker',
    nameEn: 'Order Tracker',
    titleAr: 'متتبّع الطلبات والشحن التفاعلي (Order Tracker)',
    category: 'commerce',
    summaryAr:
      'لوحة تتبع شحنات متكاملة بخمس مراحل متحركة، خريطة مسار متجهة يتحرك عليها مؤشر المندوب حسب المرحلة، محاكي تقدّم تلقائي، وسجل تحديثات زمني دقيق.',
    featuresAr: [
      'مسار 5 مراحل تفاعلي قابل للنقر والتقديم التلقائي',
      'خريطة مسار SVG متجهة مع حركة المندوب على المسار',
      'نسخ رقم التتبع وسجل الأحداث الزمني بترقيم tabular-nums',
    ],
    codeTsx: `import { OrderTrackerTimeline } from './atheros';

export function Demo() {
  return <OrderTrackerTimeline />;
}`,
  },
];
