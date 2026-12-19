export type MotionEasingId = 'spring' | 'ease-out' | 'standard' | 'linear';
export type MotionTriggerId = 'click' | 'hover' | 'scroll' | 'drag' | 'keyboard';
export type ReelClassification =
  | 'already-implemented'
  | 'permitted-code'
  | 'visual-reference'
  | 'insufficient-evidence';

export interface MotionLabSettings {
  playing: boolean;
  durationMs: number;
  intensity: number;
  easing: MotionEasingId;
  reducedMotionSim: boolean;
  replayNonce: number;
}

export interface MotionEasingOption {
  id: MotionEasingId;
  labelAr: string;
  cssValue: string;
}

export const MOTION_EASINGS: MotionEasingOption[] = [
  {
    id: 'spring',
    labelAr: 'نابضي مرن (Spring)',
    cssValue: 'cubic-bezier(0.22, 1, 0.36, 1)',
  },
  {
    id: 'ease-out',
    labelAr: 'تباطؤ ناعم (Ease-Out)',
    cssValue: 'cubic-bezier(0.16, 1, 0.3, 1)',
  },
  {
    id: 'standard',
    labelAr: 'قياسي متوازن (Standard)',
    cssValue: 'cubic-bezier(0.4, 0, 0.2, 1)',
  },
  {
    id: 'linear',
    labelAr: 'خطي (Linear)',
    cssValue: 'linear',
  },
];

export const MOTION_TRIGGERS: Array<{ id: MotionTriggerId | 'all'; labelAr: string }> = [
  { id: 'all', labelAr: 'كل المشغّلات' },
  { id: 'click', labelAr: 'نقر (Click)' },
  { id: 'hover', labelAr: 'تمرير (Hover)' },
  { id: 'drag', labelAr: 'سحب ولمس (Drag)' },
  { id: 'scroll', labelAr: 'تمرير الصفحة (Scroll)' },
  { id: 'keyboard', labelAr: 'لوحة المفاتيح (Keyboard)' },
];

export function resolveEasingCss(id: MotionEasingId): string {
  return MOTION_EASINGS.find((e) => e.id === id)?.cssValue ?? MOTION_EASINGS[0].cssValue;
}

export function resolveEffectiveDuration(settings: MotionLabSettings, multiplier = 1): number {
  if (settings.reducedMotionSim) return 0;
  return Math.max(80, Math.round(settings.durationMs * multiplier));
}

export interface Phase5MotionItem {
  id: string;
  refId: string;
  order: number;
  titleAr: string;
  summaryAr: string;
  classification: ReelClassification;
  sourceLabel: string;
  sourceUrl: string;
  triggers: MotionTriggerId[];
  timingNoteAr: string;
  keyframesAr: string[];
  codeTsx: string;
  blockedNoteAr?: string;
}

export const PHASE5_MOTION_ITEMS: Phase5MotionItem[] = [
  {
    id: 'local-fluid-morphs',
    refId: 'LOCAL',
    order: 1,
    titleAr: 'التحقق المحلي: تحوّلات Fluid وستارة الشعار (Logo Wipe)',
    summaryAr:
      'تشغيل مباشر للمكوّنات المحلية المعتمدة من packages/web دون تكرار: ShapeMorph وIconMorph وMorphButton وLogoWipe مع التحكم في التشغيل وتقليل الحركة.',
    classification: 'already-implemented',
    sourceLabel: 'packages/web/src/components/fluid/*',
    sourceUrl: 'https://github.com/KAYANSTOR/Kayan-UI/tree/main/packages/web/src/components/fluid',
    triggers: ['click', 'keyboard'],
    timingNoteAr:
      'توقيتات فعلية من محرّك @kayan-ui/fluid-motion المحلي؛ إعادة التشغيل والإلغاء لا يغيّران حالة بيانات المشروع.',
    keyframesAr: [
      '0% — ShapeMorph وIconMorph في الحالة الأولية المستقرة',
      '50% — انتقال مسارات SVG النابضية وستارة LogoWipe عبر الشاشة الموضعية',
      '100% — استقرار الحالة النهائية مع فصل كامل عن حالة الأعمال الفعلية',
    ],
    codeTsx: `import { ShapeMorph, IconMorph, MorphButton, LogoWipe, icons } from '@kayan-ui/web';
import { shapes } from '@kayan-ui/fluid-motion';

export function VerifiedFluidMorphs() {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<'a' | 'b'>('a');
  return (
    <LogoWipe logo={shapes.circle} view={view}>
      <IconMorph on={open} off={icons.menu} onIcon={icons.close} label="تبديل القائمة" onClick={() => setOpen((v) => !v)} />
    </LogoWipe>
  );
}`,
  },
  {
    id: 'g02-g03-liquid-edge',
    refId: 'G02 / G03',
    order: 2,
    titleAr: 'إجراءات سريعة سائلة من حافة الشاشة (Liquid Edge Quick-Actions)',
    summaryAr:
      'تفاعل سحب ونقر من الحافة الجانبية مستلهم من React LiquidSwipe (G02) وLiquid Connector (G03) بمنحنى SVG بيزييه سائل مستقل تمامًا عن انتقال تسجيل الدخول.',
    classification: 'permitted-code',
    sourceLabel: 'مرجع G02 (React LiquidSwipe) + G03 (Liquid Connector) — تنفيذ أصيل متوافق مع RTL',
    sourceUrl: 'https://github.com/KAYANSTOR/Kayan-UI',
    triggers: ['drag', 'click', 'keyboard'],
    timingNoteAr:
      'تقدير مبدئي 460ms لمنحنى الارتداد السائل عند الإفلات؛ يدعم السحب باللمس والمؤشر والنقر ومفاتيح الأسهم وEscape.',
    keyframesAr: [
      '0% — لسان الحافة السائل متموضع عند بداية الحاوية (RTL inline-start)',
      '35% — تمدّد منحنى SVG Bezier باتجاه السحب مع تحريك عقدة المقبض',
      '100% — انفراج لوحة الإجراءات السريعة مع ربط سائل للعناصر (أو ارتداد فوري عند الإلغاء)',
    ],
    codeTsx: `<LiquidEdgeQuickActions
  durationMs={460}
  reducedMotion={prefersReducedMotion}
  actions={['مشاركة', 'حفظ', 'نسخ الرابط', 'تثبيت']}
  onSelect={(action) => console.log('action:', action)}
/>`,
  },
  {
    id: 'v07-radial-theme-reveal',
    refId: 'V07',
    order: 3,
    titleAr: 'كشف دائري من نقطة النقر مع انقلاب الشمس والقمر (V07)',
    summaryAr:
      'تحوّل موضعي بين الوضعين الفاتح والداكن بتوسّع دائري clip-path: circle() ينطلق من إحداثيات زر التشغيل بالضبط مع دوران وانقلاب أيقونة الشمس والقمر.',
    classification: 'visual-reference',
    sourceLabel: 'مرجع بصري V07 (معزول داخل معاينة محلية؛ لا يفرض شاشة تحميل شاملة)',
    sourceUrl: '#/gallery?section=motion',
    triggers: ['click', 'keyboard'],
    timingNoteAr:
      'توقيت تقديري مبدئي 560ms (ليس قياس إطارات موثّقًا)؛ يتحول فورًا إلى تبديل مباشر بلا حركة عند تفعيل تقليل الحركة.',
    keyframesAr: [
      '0% — قراءة إحداثيات النقر (cx, cy) وتحضير طبقة الكشف بنصف قطر 0px',
      '45% — توسّع الموجة الدائرية مع دوران وانقلاب رمز الشمس/القمر 180deg',
      '100% — اكتمال التغطية واستقرار سمة المعاينة دون وميض أو تداخل عند النقر السريع',
    ],
    codeTsx: `// Radial clip-path reveal anchored at pointer (cx, cy)
layer.style.clipPath = \`circle(\${maxRadius}px at \${cx}px \${cy}px)\`;
// Under prefers-reduced-motion: swap mode immediately with 0ms duration`,
  },
  {
    id: 'v01-fixed-frame-auth',
    refId: 'V01',
    order: 4,
    titleAr: 'انتقال تسجيل الدخول / إنشاء الحساب بإطار ثابت وقناعي SVG (V01)',
    summaryAr:
      'إطار ثابت الأبعاد ينتقل بين «تسجيل الدخول» و«إنشاء حساب» عبر قناعي SVG متموجين متزامنين مع تلاشي منفصل للنصوص والحقول (بيانات تجريبية فقط بلا مصادقة حقيقية).',
    classification: 'visual-reference',
    sourceLabel: 'مرجع بصري V01 — إطار ثابت الأبعاد مستقل عن إجراءات الحافة السائلة',
    sourceUrl: '#/gallery?section=motion',
    triggers: ['click', 'keyboard'],
    timingNoteAr:
      'تقدير مبدئي 640ms لمسار القناعين و220ms لتلاشي النصوص المنفصل (تقديرات بداية وليست قياس إطارات مقاسًا).',
    keyframesAr: [
      '0% — تلاشي نص الحالة الحالية خروجًا (0–180ms) مع ثبات أبعاد الإطار الخارجي',
      '20%–75% — عبور قناعي SVG المتموجين (الأساسي والظل الثانوي) عبر نصف الإطار',
      '75%–100% — دخول عنوان ونموذج الحالة الجديدة بتأخير متدرّج منفصل',
    ],
    codeTsx: `<FixedFrameAuthTransition
  mode={authMode} // 'login' | 'signup'
  durationMs={640}
  reducedMotion={reducedMotion}
  onToggleMode={() => setAuthMode((m) => (m === 'login' ? 'signup' : 'login'))}
/>`,
  },
  {
    id: 'v02-button-to-tracker',
    refId: 'V02',
    order: 5,
    titleAr: 'زر يتمدّد إلى بطاقة تتبّع طلب حية (V02)',
    summaryAr:
      'تحوّل متصل من زر تتبّع مضغوط إلى بطاقة تتبّع شحنة مكتملة المراحل والوقت المتوقع، مع إمكانية الطي والعكس السلس والإلغاء السريع.',
    classification: 'visual-reference',
    sourceLabel: 'مرجع بصري V02 — تحوّل حاوية متّصل من زر إلى بطاقة',
    sourceUrl: '#/gallery?section=motion',
    triggers: ['click', 'keyboard'],
    timingNoteAr:
      'تقدير مبدئي 480ms لتمدّد الحاوية وتكشّف خطوات التتبّع؛ يدعم Escape للعودة الفورية لوضع الزر.',
    keyframesAr: [
      '0% — حالة الزر المضغوط (تتبع الطلب #KY-502)',
      '40% — تمدّد هندسي سلس للحاوية مع تحوّل تخطيط العنوان والشريط الزمني',
      '100% — ظهور المراحل الأربع وزر الإغلاق العكسي بترقيم tabular-nums',
    ],
    codeTsx: `<ButtonToTrackerMorph
  expanded={expanded}
  orderId="KY-502"
  durationMs={480}
  onToggle={() => setExpanded((v) => !v)}
/>`,
  },
  {
    id: 'v03-glass-action-bubbles',
    refId: 'V03',
    order: 6,
    titleAr: 'فقاعات الإجراءات الزجاجية السريعة داخل اللوحة (V03)',
    summaryAr:
      'لوحة زجاجية يفتح فيها الزر المحوري مروحة من فقاعات الإجراءات الزجاجية المتتابعة بتأخير نابضي مع تمييز واضح للتركيز واستجابة فورية لكل فقاعة.',
    classification: 'visual-reference',
    sourceLabel: 'مرجع بصري V03 — فقاعات زجاجية مقوّسة داخل اللوحة',
    sourceUrl: '#/gallery?section=motion',
    triggers: ['click', 'hover', 'keyboard'],
    timingNoteAr:
      'تقدير مبدئي 360ms بتتابع 45ms بين كل فقاعة؛ في وضع تقليل الحركة تظهر الفقاعات فورًا دون قفز.',
    keyframesAr: [
      '0% — اللوحة في وضع الاستقرار مع زر محوري واحد',
      '45% — انبثاق 4 فقاعات زجاجية على قوس متوازن بتتابع متدرّج',
      '100% — تفاعل النقر أو التمرير على كل فقاعة يحدّث الحالة الفعلية فورًا',
    ],
    codeTsx: `<GlassActionBubblesPanel
  open={open}
  items={[
    { id: 'share', label: 'مشاركة' },
    { id: 'bookmark', label: 'حفظ' },
    { id: 'export', label: 'تصدير' },
    { id: 'pin', label: 'تثبيت' },
  ]}
/>`,
  },
  {
    id: 'v08-button-shimmer-sweep',
    refId: 'V08',
    order: 7,
    titleAr: 'ومضة انعكاس ضوئي عابر على الأزرار (V08)',
    summaryAr:
      'مسحة ضوئية مائلة (Shimmer Sweep) على الأزرار الأساسية والزجاجية بخصائص transform فقط على المعالج الرسومي، تُشغَّل بالتمرير أو النقر أو العرض الدوري وتتوقف عند تقليل الحركة.',
    classification: 'visual-reference',
    sourceLabel: 'مرجع بصري V08 — مسحة ضوئية GPU-composited',
    sourceUrl: '#/gallery?section=motion',
    triggers: ['hover', 'click', 'keyboard'],
    timingNoteAr:
      'تقدير مبدئي 720ms للعبور القطري؛ يتعطّل التكرار التلقائي بالكامل عند تفعيل تقليل الحركة.',
    keyframesAr: [
      '0% — حزمة اللمعان خارج الحافة (translateX(-140%) skewX(-22deg))',
      '55% — عبور ذروة الإضاءة عبر سطح الزر دون تغيير تباين النص',
      '100% — خروج كامل للحزمة واستقرار السطح',
    ],
    codeTsx: `.kayan-shimmer-btn::after {
  transform: translateX(-140%) skewX(-22deg);
  transition: transform 720ms cubic-bezier(0.22, 1, 0.36, 1);
}
.kayan-shimmer-btn:hover::after {
  transform: translateX(240%) skewX(-22deg);
}`,
  },
  {
    id: 'v05-v06-selected-effects',
    refId: 'V05 / V06',
    order: 8,
    titleAr: 'مؤثرات V05 المنتقاة + حالة V06 ذات الأدلة المحدودة (Scroll & Depth)',
    summaryAr:
      'تنفيذ منتقى لمؤثر التعمّق والتكشّف المرتبط بالتمرير والضغط المرن (V05) حيث تتوفر أدلة بصرية واضحة، مع وسم الحالات غير الموثّقة بصريًا من V06 بوضوح كـ BLOCKED دون تخمين.',
    classification: 'visual-reference',
    sourceLabel: 'مرجع بصري V05 (منفّذ) · V06-Shader/Fluid-Mesh (BLOCKED لأدلة غير كافية)',
    sourceUrl: '#/gallery?section=motion',
    triggers: ['scroll', 'hover', 'click'],
    timingNoteAr:
      'تقدير مبدئي 420ms لاستجابة عمق التمرير؛ الحالات غير الموثّقة في V06 معلّمة صراحةً BLOCKED.',
    keyframesAr: [
      '0% — بطاقة V05 تستجيب لموضع شريط التمرير الموضعي بعمق وإزاحة محسوبة',
      '50% — تفاعل الضغط المرن وتبديل التمرير الموضعي داخل الحاوية',
      'BLOCKED — مؤثرات V06 المعقّدة ذات الإطارات غير المتوفرة مؤجّلة لحين توفر مرجع كافٍ',
    ],
    blockedNoteAr:
      'V06 (الأجزاء غير الموثّقة بصريًا): BLOCKED — أدلة بصرية غير كافية في الملحق؛ لم يتم تخمينها أو تلفيقها.',
    codeTsx: `<ScrollDepthPreviewV05
  scrollProgress={progress} // 0..1
  intensity={1}
  reducedMotion={reducedMotion}
/>`,
  },
];

export interface ReelBacklogEntry {
  id: string; // R-001 .. R-126
  titleAr: string;
  refTag: string;
  classification: ReelClassification;
  priority: 'high' | 'medium' | 'deferred';
  targetRoute?: string;
  noteAr: string;
}

const CURATED_REEL_ENTRIES: Record<number, Omit<ReelBacklogEntry, 'id'>> = {
  1: {
    titleAr: 'انتقال تسجيل الدخول / التسجيل بقناعي SVG وتلاشي نص منفصل',
    refTag: 'V01',
    classification: 'visual-reference',
    priority: 'high',
    targetRoute: '#/gallery?section=motion',
    noteAr: 'منفّذ في مختبر الحركة المرحلة 05 بتوقيت تقديري مبدئي وإطار ثابت الأبعاد.',
  },
  2: {
    titleAr: 'زر يتمدّد إلى بطاقة تتبّع طلب حية',
    refTag: 'V02',
    classification: 'visual-reference',
    priority: 'high',
    targetRoute: '#/gallery?section=motion',
    noteAr: 'منفّذ في مختبر الحركة المرحلة 05 مع عكس سلس ودعم لوحة المفاتيح.',
  },
  3: {
    titleAr: 'فقاعات إجراءات زجاجية سريعة داخل اللوحة',
    refTag: 'V03',
    classification: 'visual-reference',
    priority: 'high',
    targetRoute: '#/gallery?section=motion',
    noteAr: 'منفّذ في مختبر الحركة المرحلة 05 بتتابع نابضي وحالات تركيز واضحة.',
  },
  4: {
    titleAr: 'إجراءات سريعة سائلة من حافة الشاشة (LiquidSwipe / Connector)',
    refTag: 'G02 / G03',
    classification: 'permitted-code',
    priority: 'high',
    targetRoute: '#/gallery?section=motion',
    noteAr: 'منفّذ في مختبر الحركة المرحلة 05 بالسحب واللمس والنقر ولوحة المفاتيح.',
  },
  5: {
    titleAr: 'كشف دائري فاتح/داكن من نقطة النقر مع انقلاب الشمس والقمر',
    refTag: 'V07',
    classification: 'visual-reference',
    priority: 'high',
    targetRoute: '#/gallery?section=motion',
    noteAr: 'منفّذ محليًا في V07 إضافة إلى انتقال الوضع الشامل في الشريط العلوي.',
  },
  6: {
    titleAr: 'ومضة انعكاس ضوئي عابر على الأزرار',
    refTag: 'V08',
    classification: 'visual-reference',
    priority: 'high',
    targetRoute: '#/gallery?section=motion',
    noteAr: 'منفّذ في مختبر الحركة المرحلة 05 بخصائص GPU-only وتعطيل عند تقليل الحركة.',
  },
  7: {
    titleAr: 'تحوّل الأشكال الهندسية والأيقونات وستارة الشعار',
    refTag: 'LOCAL · Fluid',
    classification: 'already-implemented',
    priority: 'high',
    targetRoute: '#/item/fluid-shape-morph',
    noteAr: 'موجود ومعتمد محليًا في packages/web/src/components/fluid.',
  },
  8: {
    titleAr: 'زر التحميل المتحوّل وزر النسخ المتحوّل',
    refTag: 'LOCAL · Fluid',
    classification: 'already-implemented',
    priority: 'high',
    targetRoute: '#/item/fluid-morph-button',
    noteAr: 'موجود محليًا ويعمل ضمن مختبر المرحلة 05 والمعرض.',
  },
  9: {
    titleAr: 'القائمة المتحوّلة وحوار التحوّل النابضي',
    refTag: 'LOCAL · Fluid',
    classification: 'already-implemented',
    priority: 'high',
    targetRoute: '#/item/fluid-menu-morph',
    noteAr: 'موجود محليًا في قسم المكوّنات.',
  },
  10: {
    titleAr: 'تأكيد الإجراء بالسحب (Swipe Confirm)',
    refTag: 'LOCAL · Core',
    classification: 'already-implemented',
    priority: 'high',
    targetRoute: '#/item/swipe-confirm',
    noteAr: 'مكوّن أصيل في packages/web يدعم اللمس ولوحة المفاتيح.',
  },
  11: {
    titleAr: 'مفتاح تبديل سائل بمرشّح SVG Metaball Gooey',
    refTag: 'Atheros',
    classification: 'already-implemented',
    priority: 'high',
    targetRoute: '#/atheros',
    noteAr: 'منفّذ في صفحة قوالب Atheros مع تحكم باللزوجة والحركة البطيئة.',
  },
  12: {
    titleAr: 'بطاقة انقلاب ثلاثية الأبعاد بعمق perspective 1200px',
    refTag: 'Atheros',
    classification: 'already-implemented',
    priority: 'high',
    targetRoute: '#/atheros',
    noteAr: 'منفّذ في صفحة قوالب Atheros بمحوري Y وX.',
  },
  13: {
    titleAr: 'فيزياء التمرير المتوازي وتكبير الشرائح (Embla Parallax & Scale)',
    refTag: 'Embla · MIT',
    classification: 'permitted-code',
    priority: 'high',
    targetRoute: '#/embla',
    noteAr: 'مرخّص MIT ومنفّذ ضمن مكتبة Embla المدمجة (23 مكوّنًا).',
  },
  14: {
    titleAr: 'عجلة اختيار ثلاثية الأبعاد بنمط iOS (Embla Wheel Picker)',
    refTag: 'Embla · MIT',
    classification: 'permitted-code',
    priority: 'medium',
    targetRoute: '#/embla',
    noteAr: 'مرخّص MIT ومنفّذ ضمن مكتبة Embla المدمجة.',
  },
  15: {
    titleAr: 'مؤثرات عمق التمرير والضغط التفاعلي المنتقاة',
    refTag: 'V05',
    classification: 'visual-reference',
    priority: 'medium',
    targetRoute: '#/gallery?section=motion',
    noteAr: 'منفّذ في البطاقة 08 من مختبر الحركة.',
  },
  16: {
    titleAr: 'تفاعلات الإطارات المزدوجة والتموّجات الزجاجية غير الموثّقة بالكامل',
    refTag: 'V06',
    classification: 'insufficient-evidence',
    priority: 'deferred',
    noteAr: 'BLOCKED — أدلة الإطارات غير كافية؛ مؤجّل لحين توفير مرجع مرئي واضح.',
  },
  17: {
    titleAr: 'تبديل الكلمات وإظهار النص المتتابع',
    refTag: 'LOCAL · Fluid',
    classification: 'already-implemented',
    priority: 'medium',
    targetRoute: '#/item/fluid-word-cycle',
    noteAr: 'موجود محليًا في قسم الحركات والتفاعلات.',
  },
  18: {
    titleAr: 'حركات الظهور والضغط والتتابع المعيارية (Reveal / Press / Stagger)',
    refTag: 'LOCAL · Core',
    classification: 'already-implemented',
    priority: 'medium',
    targetRoute: '#/item/reveal',
    noteAr: 'موجودة محليًا وتدعم تقليل الحركة تلقائيًا.',
  },
  19: {
    titleAr: 'الجزيرة المتوسّعة وتنبيهات الجزيرة (Morph Island / Island Toast)',
    refTag: 'LOCAL · Fluid',
    classification: 'already-implemented',
    priority: 'medium',
    targetRoute: '#/item/fluid-morph-island',
    noteAr: 'موجودة محليًا في المعرض.',
  },
  20: {
    titleAr: 'الميلان التفاعلي ثلاثي الأبعاد للبطاقات (Interactive Tilt)',
    refTag: 'LOCAL · Effects',
    classification: 'already-implemented',
    priority: 'medium',
    targetRoute: '#/item/interactive-tilt',
    noteAr: 'موجود محليًا في قسم الأشكال والمؤثرات.',
  },
};

const BACKLOG_THEMES = [
  'انتقال بطاقات وتخطيطات',
  'تفاعل قوائم وأزرار دقيقة',
  'حركة تمرير ومؤثرات عمق',
  'تغذية راجعة وحالات تحميل',
  'مؤثر بصري لملحق المقاطع',
];

export const REEL_BACKLOG_126: ReelBacklogEntry[] = Array.from({ length: 126 }, (_, idx) => {
  const num = idx + 1;
  const id = `R-${String(num).padStart(3, '0')}`;
  const curated = CURATED_REEL_ENTRIES[num];
  if (curated) {
    return { id, ...curated };
  }

  // Classify remaining staged entries transparently without claiming they were viewed or rebuilt
  if (num <= 28) {
    return {
      id,
      titleAr: `مرشّح حركة مرحلي ${num}: ${BACKLOG_THEMES[num % BACKLOG_THEMES.length]}`,
      refTag: 'Appendix · المرشّحات الأولى',
      classification: 'visual-reference',
      priority: 'medium',
      noteAr: 'مصنّف كمرجع بصري مرشّح للمراجعة المرحلية لاحقًا (لم يُبنَ بعد).',
    };
  }

  return {
    id,
    titleAr: `مقطع ملحق ${id} — ${BACKLOG_THEMES[num % BACKLOG_THEMES.length]}`,
    refTag: 'BLOCKED · Appendix',
    classification: 'insufficient-evidence',
    priority: 'deferred',
    noteAr:
      'BLOCKED — لم تُشاهد جميع مقاطع الملحق الـ 126؛ بانتظار دليل مرئي أو مصدر مرخّص قبل البناء.',
  };
});

export function summarizeReelBacklog(entries: ReelBacklogEntry[] = REEL_BACKLOG_126) {
  const counts: Record<ReelClassification, number> = {
    'already-implemented': 0,
    'permitted-code': 0,
    'visual-reference': 0,
    'insufficient-evidence': 0,
  };
  for (const item of entries) {
    counts[item.classification] += 1;
  }
  return {
    total: entries.length,
    ...counts,
  };
}

export function getClassificationLabelAr(c: ReelClassification): string {
  switch (c) {
    case 'already-implemented':
      return 'منفّذ محليًا';
    case 'permitted-code':
      return 'كود مرخّص (G02/G03/MIT)';
    case 'visual-reference':
      return 'مرجع بصري (V-Ref)';
    case 'insufficient-evidence':
      return 'BLOCKED — أدلة غير كافية';
  }
}
