export type ApprovedFontId =
  | 'tajawal'
  | 'ibm-plex-sans-arabic'
  | 'cairo'
  | 'changa'
  | 'el-messiri'
  | 'zain'
  | 'plus-jakarta-sans'
  | 'ibm-plex-mono'
  | 'jetbrains-mono'
  | 'inter-fallback'
  | 'system-ui';

export interface ApprovedFontRecord {
  id: ApprovedFontId;
  nameAr: string;
  familyLabel: string;
  cssFamily: string;
  sourceNoteAr: string;
  license: string;
  status: 'approved-loaded' | 'approved-fallback';
  /** Only weights actually available in the loaded stylesheet / native stack. */
  availableWeights: number[];
  defaultWeight: number;
  supportsArabicNative: boolean;
  refKey: string;
}

export interface BlockedFontRecord {
  id: string;
  name: string;
  status: 'blocked';
  reasonAr: string;
  refKey: string;
}

export interface SiteFontProjectRecord {
  siteId: 'kayan-soft' | 'alhanot' | 'rvios-store' | 'rvios-ar';
  projectNameAr: string;
  domain: string;
  displayFont: string;
  bodyFont: string;
  monoOrAccentFont: string;
  weightsNoteAr: string;
  tryFontId: ApprovedFontId;
}

export const SITE_FONT_INVENTORY: SiteFontProjectRecord[] = [
  {
    siteId: 'kayan-soft',
    projectNameAr: 'كيان سوفت (Kayan Soft)',
    domain: 'kayan-soft.online',
    displayFont: 'Cairo + Plus Jakarta Sans',
    bodyFont: 'IBM Plex Sans Arabic',
    monoOrAccentFont: 'IBM Plex Mono / JetBrains Mono / El Messiri',
    weightsNoteAr: 'المتن 300–700 · العناوين 600–800 · الأرقام 400–700',
    tryFontId: 'ibm-plex-sans-arabic',
  },
  {
    siteId: 'alhanot',
    projectNameAr: 'منصة الحانوت (Alhanot)',
    domain: 'alhanot.com',
    displayFont: 'Changa',
    bodyFont: 'Cairo',
    monoOrAccentFont: 'Tajawal + El Messiri',
    weightsNoteAr: 'متغير 400–800 للعناوين والمتن · بديل Tajawal السريع',
    tryFontId: 'changa',
  },
  {
    siteId: 'rvios-store',
    projectNameAr: 'متاجر ريفيوس (RVIOS Store)',
    domain: 'store.rvios.com',
    displayFont: 'Zain (متغير 100–900)',
    bodyFont: 'Thmanyah (مرجعي)',
    monoOrAccentFont: 'Yapari Bold (مرجعي للشارات)',
    weightsNoteAr: 'عناوين Zain الحرة مفعّلة في المختبر؛ وخطا Thmanyah/Yapari موثّقان للمرجعية فقط',
    tryFontId: 'zain',
  },
  {
    siteId: 'rvios-ar',
    projectNameAr: 'ريفيوس للتقنية (RVIOS AR)',
    domain: 'www.rvios.com/ar',
    displayFont: 'Zain Mobile Swashes',
    bodyFont: 'Thmanyah Serif Text (مرجعي)',
    monoOrAccentFont: 'Yapari Trial Bold (مرجعي)',
    weightsNoteAr: 'عناوين Zain الانسيابية مفعّلة في المختبر؛ خطوط Thmanyah/Yapari تنتظر توثيق الرخصة',
    tryFontId: 'zain',
  },
];

export const APPROVED_FONTS: ApprovedFontRecord[] = [
  {
    id: 'tajawal',
    nameAr: 'Tajawal — خط الواجهة الرئيسي المعتمد',
    familyLabel: 'Tajawal',
    cssFamily: "'Tajawal', system-ui, sans-serif",
    sourceNoteAr: 'محمّل فعليًا في showcase/web/index.html ومعتمد في tokens/generated/kayan.css والهانوت.',
    license: 'SIL Open Font License 1.1 (OFL)',
    status: 'approved-loaded',
    availableWeights: [400, 500, 700, 800],
    defaultWeight: 400,
    supportsArabicNative: true,
    refKey: 'local-tokens · alhanot.com',
  },
  {
    id: 'ibm-plex-sans-arabic',
    nameAr: 'IBM Plex Sans Arabic — خط المتن والتقنية في كيان سوفت',
    familyLabel: 'IBM Plex Sans Arabic',
    cssFamily: "'IBM Plex Sans Arabic', 'Tajawal', sans-serif",
    sourceNoteAr: 'مستخرج من kayan-soft.online؛ مثالي لنصوص الواجهات الاحترافية والتقنية عالية الوضوح.',
    license: 'SIL Open Font License 1.1 (OFL)',
    status: 'approved-loaded',
    availableWeights: [300, 400, 500, 600, 700],
    defaultWeight: 400,
    supportsArabicNative: true,
    refKey: 'kayan-soft.online',
  },
  {
    id: 'cairo',
    nameAr: 'Cairo — خط العناوين والواجهات في كيان سوفت والحانوت',
    familyLabel: 'Cairo',
    cssFamily: "'Cairo', 'Tajawal', sans-serif",
    sourceNoteAr: 'مستخرج من kayan-soft.online وalhanot.com؛ متوازن للعناوين القوية وفقرات القراءة.',
    license: 'SIL Open Font License 1.1 (OFL)',
    status: 'approved-loaded',
    availableWeights: [400, 600, 700, 800],
    defaultWeight: 700,
    supportsArabicNative: true,
    refKey: 'kayan-soft.online · alhanot.com',
  },
  {
    id: 'changa',
    nameAr: 'Changa — خط العناوين البارزة في الحانوت',
    familyLabel: 'Changa',
    cssFamily: "'Changa', 'Tajawal', sans-serif",
    sourceNoteAr: 'مستخرج من alhanot.com؛ هندسي عريض ملائم لعناوين الهبوط والمتاجر.',
    license: 'SIL Open Font License 1.1 (OFL)',
    status: 'approved-loaded',
    availableWeights: [400, 600, 700, 800],
    defaultWeight: 700,
    supportsArabicNative: true,
    refKey: 'alhanot.com',
  },
  {
    id: 'zain',
    nameAr: 'Zain — خط العناوين الضخمة في متجر وموقع ريفيوس',
    familyLabel: 'Zain',
    cssFamily: "'Zain', 'Tajawal', sans-serif",
    sourceNoteAr: 'مستخرج من store.rvios.com وwww.rvios.com/ar؛ طابع حديث مرن للعناوين الكبيرة.',
    license: 'SIL Open Font License 1.1 (OFL)',
    status: 'approved-loaded',
    availableWeights: [400, 700, 800],
    defaultWeight: 700,
    supportsArabicNative: true,
    refKey: 'store.rvios.com · rvios.com',
  },
  {
    id: 'el-messiri',
    nameAr: 'El Messiri — خط العرض الزخرفي في كيان سوفت والحانوت',
    familyLabel: 'El Messiri',
    cssFamily: "'El Messiri', 'Tajawal', serif",
    sourceNoteAr: 'مستخرج من kayan-soft.online وalhanot.com؛ لمسة تحريرية أنيقة للعناوين المختارة.',
    license: 'SIL Open Font License 1.1 (OFL)',
    status: 'approved-loaded',
    availableWeights: [400, 600, 700],
    defaultWeight: 600,
    supportsArabicNative: true,
    refKey: 'kayan-soft.online · alhanot.com',
  },
  {
    id: 'plus-jakarta-sans',
    nameAr: 'Plus Jakarta Sans — العناوين اللاتينية في كيان سوفت',
    familyLabel: 'Plus Jakarta Sans',
    cssFamily: "'Plus Jakarta Sans', 'Tajawal', sans-serif",
    sourceNoteAr: 'مستخرج من kayan-soft.online لأسماء المنتجات الإنجليزية والأرقام المرافقة.',
    license: 'SIL Open Font License 1.1 (OFL)',
    status: 'approved-loaded',
    availableWeights: [600, 700, 800],
    defaultWeight: 700,
    supportsArabicNative: false,
    refKey: 'kayan-soft.online',
  },
  {
    id: 'ibm-plex-mono',
    nameAr: 'IBM Plex Mono — خط المعرّفات والأرقام والشفرة',
    familyLabel: 'IBM Plex Mono',
    cssFamily: "'IBM Plex Mono', ui-monospace, monospace",
    sourceNoteAr: 'محمّل فعليًا في showcase/web/index.html وkayan-soft.online لعينات الشفرة والمعرّفات الثابتة العرض.',
    license: 'SIL Open Font License 1.1 (OFL)',
    status: 'approved-loaded',
    availableWeights: [400, 500],
    defaultWeight: 400,
    supportsArabicNative: false,
    refKey: 'local-tokens · kayan-soft.online',
  },
  {
    id: 'jetbrains-mono',
    nameAr: 'JetBrains Mono — خط البيانات البرمجية في كيان سوفت',
    familyLabel: 'JetBrains Mono',
    cssFamily: "'JetBrains Mono', ui-monospace, monospace",
    sourceNoteAr: 'مستخرج من kayan-soft.online؛ مثالي لأرقام المؤشرات (01 / 03) وكتل الشفرة.',
    license: 'SIL Open Font License 1.1 (OFL)',
    status: 'approved-loaded',
    availableWeights: [500, 600, 700],
    defaultWeight: 500,
    supportsArabicNative: false,
    refKey: 'kayan-soft.online',
  },
  {
    id: 'inter-fallback',
    nameAr: 'Inter — خط لاتيني احتياطي في التوكنز',
    familyLabel: 'Inter',
    cssFamily: "'Inter', 'Tajawal', system-ui, sans-serif",
    sourceNoteAr: 'مذكور كخط احتياطي بعد Tajawal في tokens/generated/kayan.css (لا يُحمّل ملف خارجي جديد هنا).',
    license: 'SIL Open Font License 1.1 (OFL)',
    status: 'approved-fallback',
    availableWeights: [400, 500, 600, 700],
    defaultWeight: 400,
    supportsArabicNative: false,
    refKey: 'G14 / tokens',
  },
  {
    id: 'system-ui',
    nameAr: 'خط النظام الافتراضي (system-ui)',
    familyLabel: 'system-ui',
    cssFamily: 'system-ui, -apple-system, sans-serif',
    sourceNoteAr: 'بديل فوري بلا تحميل خارجي أو التزامات ترخيص إضافية.',
    license: 'OS Native',
    status: 'approved-fallback',
    availableWeights: [400, 600, 700],
    defaultWeight: 400,
    supportsArabicNative: true,
    refKey: 'local-system',
  },
];

/**
 * Fonts explicitly withheld from installation/selection until web-use rights are verified.
 */
export const BLOCKED_FONT_REFERENCES: BlockedFontRecord[] = [
  {
    id: 'thmanyah-serif',
    name: 'Thmanyah Serif Text (thm / thmanyah)',
    status: 'blocked',
    reasonAr: 'مستخدم في store.rvios.com وrvios.com — خط خاص غير مفتوح المصدر؛ موثّق في سجل المشاريع دون نسخ ملفاته.',
    refKey: 'rvios.com',
  },
  {
    id: 'yapari-trial',
    name: 'Yapari Trial Bold (yapari)',
    status: 'blocked',
    reasonAr: 'مستخدم للوسوم اللاتينية في store.rvios.com وrvios.com — نسخة تجريبية مقيّدة الترخيص التجاري؛ لم يُثبّت.',
    refKey: 'rvios.com',
  },
  {
    id: 'founding-day',
    name: 'FoundingDay',
    status: 'blocked',
    reasonAr: 'محجوب حتى التحقق من ترخيص الاستخدام على الويب (Webfont license). لم يُثبّت ولم يُضمّن في المشروع.',
    refKey: 'G14',
  },
  {
    id: 'unidentified-ref-font',
    name: 'خط مرجعي غير محدّد الهوية',
    status: 'blocked',
    reasonAr: 'لا يُخمّن اسم الخط ولا يُستبدل ضمنيًا بخط غير موثّق حتى يُحدّد رسميًا في المراجع.',
    refKey: 'G14',
  },
];

export const ARABIC_SAMPLE_PRESETS: Array<{ id: string; labelAr: string; text: string }> = [
  {
    id: 'brand',
    labelAr: 'هوية ومنتج',
    text: 'نصمّم واجهات عربية متوازنة وسريعة الاستجابة، تحترم القراءة من اليمين إلى اليسار والتباين الواضح في كل حالة.',
  },
  {
    id: 'commerce',
    labelAr: 'تجارة وطلبات',
    text: 'تأكيد الطلب رقم #KY-2048 بقيمة 1,450 ر.س — شحن سريع خلال 24 ساعة مع إمكانية التتبع الفوري وإلغاء آمن.',
  },
  {
    id: 'micro',
    labelAr: 'عناوين وتسميات',
    text: 'نظام التصميم كيان: مكونات قابلة لإعادة الاستخدام · حالات تحميل مستقرة · اختبارات وصول مكتملة.',
  },
];

export const NUMERAL_SPECIMEN_ROWS = [
  { labelAr: 'أرقام قياسية (tabular)', sample: '0123456789 · 1,450.75 ر.س · 98.4%' },
  { labelAr: 'أرقام عربية-هندية', sample: '٠١٢٣٤٥٦٧٨٩ · ١٬٤٥٠٫٧٥ ر.س · ٩٨٫٤٪' },
  { labelAr: 'تواريخ ومعرّفات', sample: '2026-12-18 · #KY-0309 · v2.1.0' },
];

export interface TypographyControlsState {
  fontId: ApprovedFontId;
  weight: number;
  sizePx: number;
  lineHeight: number;
  letterSpacingEm: number;
  wordSpacingEm: number;
  direction: 'rtl' | 'ltr';
  tabularNums: boolean;
  sampleText: string;
}

export const DEFAULT_TYPOGRAPHY_STATE: TypographyControlsState = {
  fontId: 'tajawal',
  weight: 400,
  sizePx: 20,
  lineHeight: 1.65,
  letterSpacingEm: 0,
  wordSpacingEm: 0,
  direction: 'rtl',
  tabularNums: true,
  sampleText: ARABIC_SAMPLE_PRESETS[0].text,
};

export function clampWeightToFont(font: ApprovedFontRecord, requestedWeight: number): number {
  if (font.availableWeights.includes(requestedWeight)) return requestedWeight;
  return font.availableWeights.reduce((nearest, candidate) =>
    Math.abs(candidate - requestedWeight) < Math.abs(nearest - requestedWeight)
      ? candidate
      : nearest,
  );
}

export function buildTypographyCssSnippet(state: TypographyControlsState): string {
  const font = APPROVED_FONTS.find((f) => f.id === state.fontId) ?? APPROVED_FONTS[0];
  const safeWeight = clampWeightToFont(font, state.weight);
  return `/* نطاق المعاينة فقط — لا يعدّل tokens/generated/kayan.css أو أي مشروع آخر */
[data-typography-preview="${font.id}"] {
  font-family: ${font.cssFamily};
  font-weight: ${safeWeight};
  font-size: ${state.sizePx}px;
  line-height: ${state.lineHeight.toFixed(2)};
  letter-spacing: ${state.letterSpacingEm.toFixed(2)}em;
  word-spacing: ${state.wordSpacingEm.toFixed(2)}em;
  direction: ${state.direction};
  font-variant-numeric: ${state.tabularNums ? 'tabular-nums' : 'normal'};
}`;
}
