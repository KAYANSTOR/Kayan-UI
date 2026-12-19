export type IconCategoryId =
  | 'navigation'
  | 'actions'
  | 'files'
  | 'commerce'
  | 'media'
  | 'accounts'
  | 'status'
  | 'shapes';

export type IconVariant = 'outline' | 'solid';

export type IconSourceKind = 'packages-web' | 'showcase-original';

export interface IconCategoryMeta {
  id: IconCategoryId;
  labelAr: string;
  descriptionAr: string;
}

export interface Phase3IconEntry {
  id: string;
  nameAr: string;
  category: IconCategoryId;
  source: IconSourceKind;
  /** Exact `KayanIconName` when source === 'packages-web'. */
  kayanIconName?: string;
  /** Outline SVG stroke paths (viewBox 0 0 24 24). */
  outlineD?: string;
  /** Solid filled SVG path (only populated when a real solid variant exists). */
  solidD?: string;
  /** True ONLY for directional icons that should mirror in RTL (arrows, chevrons, reply, send, undo). */
  directional: boolean;
  keywordsAr: string[];
  license: string;
}

export interface TrademarkReferenceEntry {
  refId: string;
  nameAr: string;
  nameEn: string;
  status: 'reference-only';
  rightsNoteAr: string;
  liveUsageAllowed: false;
}

export const ICON_CATEGORIES: IconCategoryMeta[] = [
  { id: 'navigation', labelAr: 'التنقل', descriptionAr: 'الأسهم الاتجاهية، القوائم، التخطيط، والبوصلة.' },
  { id: 'actions', labelAr: 'الإجراءات', descriptionAr: 'البحث، النسخ، التعديل، التحميل، الإغلاق، والإرسال.' },
  { id: 'files', labelAr: 'الملفات', descriptionAr: 'المستندات، المجلدات، المرفقات، والأرشيف.' },
  { id: 'commerce', labelAr: 'التجارة والمدفوعات', descriptionAr: 'المتجر، السلة، البطاقات، الفواتير، والوسوم.' },
  { id: 'media', labelAr: 'الوسائط', descriptionAr: 'الصور، الصوت، الفيديو، وتشغيل الوسائط.' },
  { id: 'accounts', labelAr: 'الحسابات', descriptionAr: 'المستخدمون، الفريق، الحماية، والإعدادات.' },
  { id: 'status', labelAr: 'الحالة', descriptionAr: 'النجاح، التنبيه، الخطأ، الإشعار، والاتصال.' },
  { id: 'shapes', labelAr: 'الأشكال والرسوم', descriptionAr: 'رموز هندسية وبصرية مساعدة خفيفة.' },
];

/**
 * Separated third-party trademark references.
 * Strictly isolated from generic UI icons; no proprietary logo geometry is bundled.
 */
export const THIRD_PARTY_TRADEMARK_REFS: TrademarkReferenceEntry[] = [
  {
    refId: 'G08',
    nameAr: 'Codava — مرجع شعارات وأصول علامات تجارية',
    nameEn: 'Codava Logo Reference',
    status: 'reference-only',
    rightsNoteAr:
      'مرجع بصري محجوز فقط حتى توثيق ترخيص كل شعار على حدة. لا تُضاف أي شعارات طرف ثالث إلى مكتبة الأيقونات العامة أو موقع KayanStor الحي.',
    liveUsageAllowed: false,
  },
];

/**
 * Unified web icon catalog:
 * 1) Reuses all 24 real outline icons from packages/web/src/icons/index.tsx first (zero invented solid variants).
 * 2) Adds original showcase-scoped icons only where category/variant gaps exist (clearly labeled showcase-original).
 */
export const PHASE3_ICONS: Phase3IconEntry[] = [
  // ---- Navigation (reusing packages/web + directional originals) ----
  {
    id: 'arrow-up-right',
    nameAr: 'سهم خارجي (أعلى يمين)',
    category: 'navigation',
    source: 'packages-web',
    kayanIconName: 'arrow-up-right',
    outlineD: 'M6 18 18 6M9 6h9v9',
    directional: true,
    keywordsAr: ['سهم', 'فتح', 'رابط خارجي', 'انتقال', 'arrow', 'external'],
    license: 'Kayan proprietary',
  },
  {
    id: 'menu',
    nameAr: 'قائمة التنقل',
    category: 'navigation',
    source: 'packages-web',
    kayanIconName: 'menu',
    outlineD: 'M4 7h16M4 12h16M4 17h16',
    directional: false,
    keywordsAr: ['قائمة', 'هامبرجر', 'تنقل', 'menu'],
    license: 'Kayan proprietary',
  },
  {
    id: 'compass',
    nameAr: 'بوصلة الاستكشاف',
    category: 'navigation',
    source: 'packages-web',
    kayanIconName: 'compass',
    outlineD: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm3.8-12.8-2.2 5.4-5.4 2.2 2.2-5.4 5.4-2.2Z',
    directional: false,
    keywordsAr: ['بوصلة', 'استكشاف', 'اتجاه', 'compass'],
    license: 'Kayan proprietary',
  },
  {
    id: 'layout',
    nameAr: 'تخطيط الواجهة',
    category: 'navigation',
    source: 'packages-web',
    kayanIconName: 'layout',
    outlineD: 'M4 5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5Zm0 5h16M10 10v10',
    directional: true,
    keywordsAr: ['تخطيط', 'شريط جانبي', 'هيكل', 'layout'],
    license: 'Kayan proprietary',
  },
  {
    id: 'grid',
    nameAr: 'شبكة العرض',
    category: 'navigation',
    source: 'packages-web',
    kayanIconName: 'grid',
    outlineD: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
    directional: false,
    keywordsAr: ['شبكة', 'مربعات', 'عرض', 'grid'],
    license: 'Kayan proprietary',
  },
  {
    id: 'layers',
    nameAr: 'طبقات',
    category: 'navigation',
    source: 'packages-web',
    kayanIconName: 'layers',
    outlineD: 'm12 3 8 4-8 4-8-4 8-4Zm-8 8 8 4 8-4m-16 5 8 4 8-4',
    directional: false,
    keywordsAr: ['طبقات', 'مستويات', 'layers'],
    license: 'Kayan proprietary',
  },
  {
    id: 'arrow-forward',
    nameAr: 'سهم التقدّم',
    category: 'navigation',
    source: 'showcase-original',
    outlineD: 'M5 12h14m-6-6 6 6-6 6',
    directional: true,
    keywordsAr: ['سهم', 'التالي', 'تقدم', 'يمين', 'يسار', 'forward', 'next'],
    license: 'Kayan-UI web showcase original',
  },
  {
    id: 'arrow-back',
    nameAr: 'سهم الرجوع',
    category: 'navigation',
    source: 'showcase-original',
    outlineD: 'M19 12H5m6 6-6-6 6-6',
    directional: true,
    keywordsAr: ['سهم', 'رجوع', 'السابق', 'عودة', 'back', 'prev'],
    license: 'Kayan-UI web showcase original',
  },
  {
    id: 'chevron-end',
    nameAr: 'زاوية الانتقال',
    category: 'navigation',
    source: 'showcase-original',
    outlineD: 'm9 6 6 6-6 6',
    directional: true,
    keywordsAr: ['زاوية', 'التالي', 'تفاصيل', 'chevron'],
    license: 'Kayan-UI web showcase original',
  },
  {
    id: 'home',
    nameAr: 'الرئيسية',
    category: 'navigation',
    source: 'showcase-original',
    outlineD: 'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5Z',
    solidD: 'M12 2.4 2.4 10.4a1 1 0 0 0 .64 1.77H4v8.03A1.8 1.8 0 0 0 5.8 22H10v-6h4v6h4.2a1.8 1.8 0 0 0 1.8-1.8v-8.03h.96a1 1 0 0 0 .64-1.77L12 2.4Z',
    directional: false,
    keywordsAr: ['رئيسية', 'منزل', 'البداية', 'home'],
    license: 'Kayan-UI web showcase original',
  },

  // ---- Actions ----
  {
    id: 'search',
    nameAr: 'بحث',
    category: 'actions',
    source: 'packages-web',
    kayanIconName: 'search',
    outlineD: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm10 2-4.3-4.3',
    directional: false,
    keywordsAr: ['بحث', 'تصفية', 'عدسة', 'search'],
    license: 'Kayan proprietary',
  },
  {
    id: 'close',
    nameAr: 'إغلاق',
    category: 'actions',
    source: 'packages-web',
    kayanIconName: 'close',
    outlineD: 'M6 6l12 12M18 6 6 18',
    directional: false,
    keywordsAr: ['إغلاق', 'حذف', 'إلغاء', 'close'],
    license: 'Kayan proprietary',
  },
  {
    id: 'copy',
    nameAr: 'نسخ',
    category: 'actions',
    source: 'packages-web',
    kayanIconName: 'copy',
    outlineD: 'M9 9h10v10H9zM5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1',
    directional: false,
    keywordsAr: ['نسخ', 'حافظة', 'مكرر', 'copy'],
    license: 'Kayan proprietary',
  },
  {
    id: 'sliders',
    nameAr: 'ضبط الخصائص',
    category: 'actions',
    source: 'packages-web',
    kayanIconName: 'sliders',
    outlineD: 'M4 21v-7m0-4V3m8 18v-9m0-4V3m8 18v-5m0-4V3M2 14h4m4-6h4m4 8h4',
    directional: false,
    keywordsAr: ['إعدادات', 'فلاتر', 'تحكم', 'sliders'],
    license: 'Kayan proprietary',
  },
  {
    id: 'code',
    nameAr: 'شيفرة برمجية',
    category: 'actions',
    source: 'packages-web',
    kayanIconName: 'code',
    outlineD: 'm8 8-4 4 4 4m8-8 4 4-4 4m-5 2 2-12',
    directional: false,
    keywordsAr: ['كود', 'شيفرة', 'برمجة', 'code'],
    license: 'Kayan proprietary',
  },
  {
    id: 'terminal',
    nameAr: 'سطر الأوامر',
    category: 'actions',
    source: 'packages-web',
    kayanIconName: 'terminal',
    outlineD: 'm5 8 4 4-4 4m7 0h7',
    directional: false,
    keywordsAr: ['طرفية', 'أوامر', 'terminal'],
    license: 'Kayan proprietary',
  },
  {
    id: 'wand',
    nameAr: 'تخصيص سريع',
    category: 'actions',
    source: 'packages-web',
    kayanIconName: 'wand',
    outlineD: 'M15 4V2m0 14v-2M8 9h2m10 0h2m-4.2-3.8 1.4-1.4M17.8 12.8l1.4 1.4M3 21l9-9m-2.2-5.8L11.2 4.8',
    directional: false,
    keywordsAr: ['عصا', 'تخصيص', 'تحسين', 'wand'],
    license: 'Kayan proprietary',
  },
  {
    id: 'palette',
    nameAr: 'لوحة الألوان',
    category: 'actions',
    source: 'packages-web',
    kayanIconName: 'palette',
    outlineD: 'M12 3a9 9 0 0 0 0 18h1.5a2.5 2.5 0 0 0 0-5H13a2 2 0 0 1 0-4h4.5A3.5 3.5 0 0 0 21 8.5 9 9 0 0 0 12 3ZM7.5 10.5h.01M10.5 7.5h.01M14.5 7.5h.01',
    directional: false,
    keywordsAr: ['ألوان', 'سمة', 'هوية', 'palette'],
    license: 'Kayan proprietary',
  },
  {
    id: 'send',
    nameAr: 'إرسال',
    category: 'actions',
    source: 'showcase-original',
    outlineD: 'M21 3 3 10.5l7.5 3L13.5 21 21 3Zm-10.5 10.5L21 3',
    solidD: 'M21.8 2.2a1 1 0 0 0-1.08-.2L2.4 9.7a1 1 0 0 0 .03 1.85l7.04 2.82 2.82 7.04a1 1 0 0 0 1.85.03l7.7-18.32a1 1 0 0 0-.04-.92Z',
    directional: true,
    keywordsAr: ['إرسال', 'رسالة', 'طائرة', 'send'],
    license: 'Kayan-UI web showcase original',
  },
  {
    id: 'undo',
    nameAr: 'تراجع',
    category: 'actions',
    source: 'showcase-original',
    outlineD: 'M9 14 4 9l5-5M4 9h10a6 6 0 1 1 0 12h-2',
    directional: true,
    keywordsAr: ['تراجع', 'إرجاع', 'undo'],
    license: 'Kayan-UI web showcase original',
  },
  {
    id: 'download',
    nameAr: 'تنزيل',
    category: 'actions',
    source: 'showcase-original',
    outlineD: 'M12 4v11m0 0-4-4m4 4 4-4M4 19h16',
    directional: false,
    keywordsAr: ['تنزيل', 'حفظ', 'تصدير', 'download'],
    license: 'Kayan-UI web showcase original',
  },

  // ---- Files ----
  {
    id: 'file-text',
    nameAr: 'مستند نصي',
    category: 'files',
    source: 'showcase-original',
    outlineD: 'M6 3h8l4 4v14a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm8 0v4h4M9 12h6M9 16h4',
    solidD: 'M6 2.5h8l5 5V21a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 21V4a1.5 1.5 0 0 1 1-1.5Zm7.5 1.5V8H17.5L13.5 4ZM8.5 12v1.6h7V12h-7Zm0 4v1.6h4.5V16H8.5Z',
    directional: false,
    keywordsAr: ['ملف', 'مستند', 'تقرير', 'وثيقة', 'file', 'document'],
    license: 'Kayan-UI web showcase original',
  },
  {
    id: 'folder',
    nameAr: 'مجلد',
    category: 'files',
    source: 'showcase-original',
    outlineD: 'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z',
    solidD: 'M2.5 7A2.5 2.5 0 0 1 5 4.5h4.2l2 2H19A2.5 2.5 0 0 1 21.5 9v8A2.5 2.5 0 0 1 19 19.5H5A2.5 2.5 0 0 1 2.5 17V7Z',
    directional: false,
    keywordsAr: ['مجلد', 'حافظة', 'ملفات', 'folder'],
    license: 'Kayan-UI web showcase original',
  },
  {
    id: 'archive',
    nameAr: 'أرشيف',
    category: 'files',
    source: 'showcase-original',
    outlineD: 'M3 4h18v4H3V4Zm2 4h14v11a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V8Zm5 4h4',
    directional: false,
    keywordsAr: ['أرشيف', 'صندوق', 'ضغط', 'archive'],
    license: 'Kayan-UI web showcase original',
  },

  // ---- Commerce & Payments ----
  {
    id: 'store',
    nameAr: 'متجر',
    category: 'commerce',
    source: 'packages-web',
    kayanIconName: 'store',
    outlineD: 'M4 10h16v10H4zM3 10l2-6h14l2 6M9 14h6',
    directional: false,
    keywordsAr: ['متجر', 'سوق', 'بيع', 'تجارة', 'store'],
    license: 'Kayan proprietary',
  },
  {
    id: 'chart',
    nameAr: 'مؤشرات المبيعات',
    category: 'commerce',
    source: 'packages-web',
    kayanIconName: 'chart',
    outlineD: 'M5 19V10m7 9V5m7 14v-6',
    directional: false,
    keywordsAr: ['مبيعات', 'تحليلات', 'رسم بياني', 'chart'],
    license: 'Kayan proprietary',
  },
  {
    id: 'cart',
    nameAr: 'سلة التسوق',
    category: 'commerce',
    source: 'showcase-original',
    outlineD: 'M3 4h2l2.2 10.2a1 1 0 0 0 1 .8h9.6a1 1 0 0 0 1-.8L20.5 7H6M9 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm8 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z',
    directional: false,
    keywordsAr: ['سلة', 'شراء', 'تسوق', 'طلب', 'cart'],
    license: 'Kayan-UI web showcase original',
  },
  {
    id: 'credit-card',
    nameAr: 'بطاقة دفع',
    category: 'commerce',
    source: 'showcase-original',
    outlineD: 'M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Zm0 3h18M7 15h4',
    solidD: 'M5 4.5h14A2.5 2.5 0 0 1 21.5 7v2H2.5V7A2.5 2.5 0 0 1 5 4.5Zm-2.5 6.5h19v6a2.5 2.5 0 0 1-2.5 2.5H5A2.5 2.5 0 0 1 2.5 17v-6Zm4 3.5v1.6h4.5v-1.6H6.5Z',
    directional: false,
    keywordsAr: ['دفع', 'بطاقة', 'سداد', 'فوترة', 'card', 'payment'],
    license: 'Kayan-UI web showcase original',
  },
  {
    id: 'receipt',
    nameAr: 'فاتورة',
    category: 'commerce',
    source: 'showcase-original',
    outlineD: 'M5 3h14v18l-2.5-1.6L14 21l-2-1.6L10 21l-2.5-1.6L5 21V3Zm4 5h6M9 12h6M9 16h3',
    directional: false,
    keywordsAr: ['فاتورة', 'إيصال', 'حساب', 'receipt'],
    license: 'Kayan-UI web showcase original',
  },

  // ---- Media ----
  {
    id: 'image',
    nameAr: 'صورة',
    category: 'media',
    source: 'showcase-original',
    outlineD: 'M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm4.5 5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM21 15l-5-5-8 8',
    directional: false,
    keywordsAr: ['صورة', 'معرض', 'وسائط', 'image'],
    license: 'Kayan-UI web showcase original',
  },
  {
    id: 'play',
    nameAr: 'تشغيل وسائط',
    category: 'media',
    source: 'showcase-original',
    outlineD: 'M8 5.5v13l10-6.5-10-6.5Z',
    solidD: 'M7 5.2a1 1 0 0 1 1.52-.85l11 6.8a1 1 0 0 1 0 1.7l-11 6.8A1 1 0 0 1 7 18.8V5.2Z',
    directional: false,
    keywordsAr: ['تشغيل', 'فيديو', 'صوت', 'play'],
    license: 'Kayan-UI web showcase original',
  },
  {
    id: 'volume',
    nameAr: 'الصوت',
    category: 'media',
    source: 'showcase-original',
    outlineD: 'M11 5 6 9H3v6h3l5 4V5Zm4.5 3.5a5 5 0 0 1 0 7m2.8-9.8a9 9 0 0 1 0 12.6',
    directional: false,
    keywordsAr: ['صوت', 'سماعة', 'مكبر', 'volume', 'audio'],
    license: 'Kayan-UI web showcase original',
  },

  // ---- Accounts ----
  {
    id: 'shield',
    nameAr: 'حماية وأمان',
    category: 'accounts',
    source: 'packages-web',
    kayanIconName: 'shield',
    outlineD: 'M12 3 5 6v5.5c0 4.6 3 8.1 7 9.5 4-1.4 7-4.9 7-9.5V6l-7-3Zm-2.5 9.2 1.8 1.8 3.7-3.8',
    directional: false,
    keywordsAr: ['أمان', 'حماية', 'درع', 'صلاحيات', 'shield'],
    license: 'Kayan proprietary',
  },
  {
    id: 'globe',
    nameAr: 'اللغة والمنطقة',
    category: 'accounts',
    source: 'packages-web',
    kayanIconName: 'globe',
    outlineD: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18',
    directional: false,
    keywordsAr: ['عالم', 'لغة', 'منطقة', 'globe'],
    license: 'Kayan proprietary',
  },
  {
    id: 'user',
    nameAr: 'حساب المستخدم',
    category: 'accounts',
    source: 'showcase-original',
    outlineD: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0',
    solidD: 'M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9Zm-8 8.2a8 8 0 0 1 16 0 .8.8 0 0 1-.8.8H4.8a.8.8 0 0 1-.8-.8Z',
    directional: false,
    keywordsAr: ['مستخدم', 'حساب', 'ملف شخصي', 'user', 'account'],
    license: 'Kayan-UI web showcase original',
  },
  {
    id: 'lock',
    nameAr: 'قفل الوصول',
    category: 'accounts',
    source: 'showcase-original',
    outlineD: 'M6 11h12a1 1 0 0 1 1 1v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7a1 1 0 0 1 1-1Zm2 0V8a4 4 0 0 1 8 0v3',
    solidD: 'M7 10.5V8a5 5 0 0 1 10 0v2.5h.5A2 2 0 0 1 19.5 12.5v7A2.5 2.5 0 0 1 17 22H7a2.5 2.5 0 0 1-2.5-2.5v-7A2 2 0 0 1 6.5 10.5H7Zm2.2 0h5.6V8a2.8 2.8 0 1 0-5.6 0v2.5Z',
    directional: false,
    keywordsAr: ['قفل', 'كلمة مرور', 'خصوصية', 'lock'],
    license: 'Kayan-UI web showcase original',
  },

  // ---- Status ----
  {
    id: 'check',
    nameAr: 'اكتمال / نجاح',
    category: 'status',
    source: 'packages-web',
    kayanIconName: 'check',
    outlineD: 'm5 12.5 4.2 4.2L19 7',
    directional: false,
    keywordsAr: ['صح', 'نجاح', 'مكتمل', 'تم', 'check', 'success'],
    license: 'Kayan proprietary',
  },
  {
    id: 'bell',
    nameAr: 'إشعارات',
    category: 'status',
    source: 'packages-web',
    kayanIconName: 'bell',
    outlineD: 'M18 15H6c1.2-1.2 2-3.2 2-5.5a4 4 0 1 1 8 0c0 2.3.8 4.3 2 5.5Zm-8 4a2 2 0 0 0 4 0',
    directional: false,
    keywordsAr: ['جرس', 'تنبيه', 'إشعار', 'bell'],
    license: 'Kayan proprietary',
  },
  {
    id: 'bolt',
    nameAr: 'أداء فوري',
    category: 'status',
    source: 'packages-web',
    kayanIconName: 'bolt',
    outlineD: 'M13 2 4.5 13h6.5L10 22l9.5-11H13l0-9Z',
    directional: false,
    keywordsAr: ['برق', 'سريع', 'طاقة', 'bolt'],
    license: 'Kayan proprietary',
  },
  {
    id: 'alert-triangle',
    nameAr: 'تحذير / خطأ',
    category: 'status',
    source: 'showcase-original',
    outlineD: 'M12 3 21 19H3L12 3Zm0 6.5v4m0 3h.01',
    solidD: 'M10.4 3.4a1.85 1.85 0 0 1 3.2 0l8 14.3A1.85 1.85 0 0 1 20 20.5H4a1.85 1.85 0 0 1-1.6-2.8l8-14.3ZM11.1 9v5.2h1.8V9h-1.8Zm0 6.9v1.8h1.8v-1.8h-1.8Z',
    directional: false,
    keywordsAr: ['تحذير', 'خطأ', 'مثلث', 'تنبيه', 'warning', 'error'],
    license: 'Kayan-UI web showcase original',
  },
  {
    id: 'wifi-off',
    nameAr: 'دون اتصال',
    category: 'status',
    source: 'showcase-original',
    outlineD: 'M2 8.82a15 15 0 0 1 20 0M5 12.86a10 10 0 0 1 14 0M8.5 16.43a5 5 0 0 1 7 0M4 4l16 16',
    directional: false,
    keywordsAr: ['انقطاع', 'شبكة', 'أوفلاين', 'offline'],
    license: 'Kayan-UI web showcase original',
  },
  {
    id: 'clock',
    nameAr: 'انتظار / مهلة',
    category: 'status',
    source: 'showcase-original',
    outlineD: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-13v4l2.8 2.2',
    directional: false,
    keywordsAr: ['وقت', 'ساعة', 'مهلة', 'timeout', 'clock'],
    license: 'Kayan-UI web showcase original',
  },

  // ---- Shapes & Illustrations ----
  {
    id: 'spark',
    nameAr: 'بريق / تميّز',
    category: 'shapes',
    source: 'packages-web',
    kayanIconName: 'spark',
    outlineD: 'm12 3 1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8Z',
    directional: false,
    keywordsAr: ['نجمة', 'بريق', 'لمعة', 'spark'],
    license: 'Kayan proprietary',
  },
  {
    id: 'sun',
    nameAr: 'الوضع الفاتح (شمس)',
    category: 'shapes',
    source: 'packages-web',
    kayanIconName: 'sun',
    outlineD: 'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm0-13v2m0 14v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M3 12h2m14 0h2M4.9 19.1l1.4-1.4m11.4-11.4 1.4-1.4',
    directional: false,
    keywordsAr: ['شمس', 'فاتح', 'نهار', 'sun'],
    license: 'Kayan proprietary',
  },
  {
    id: 'moon',
    nameAr: 'الوضع الداكن (قمر)',
    category: 'shapes',
    source: 'packages-web',
    kayanIconName: 'moon',
    outlineD: 'M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z',
    directional: false,
    keywordsAr: ['قمر', 'داكن', 'ليل', 'moon'],
    license: 'Kayan proprietary',
  },
  {
    id: 'diamond',
    nameAr: 'معيّن هندسي',
    category: 'shapes',
    source: 'showcase-original',
    outlineD: 'm12 3 9 9-9 9-9-9 9-9Z',
    solidD: 'M12 2.2 21.8 12 12 21.8 2.2 12 12 2.2Z',
    directional: false,
    keywordsAr: ['معين', 'شكل هندسي', 'diamond'],
    license: 'Kayan-UI web showcase original',
  },
  {
    id: 'hexagon',
    nameAr: 'سداسي هندسي',
    category: 'shapes',
    source: 'showcase-original',
    outlineD: 'm12 3 7.8 4.5v9L12 21l-7.8-4.5v-9L12 3Z',
    solidD: 'M12 2.2 20.6 7.2v9.6L12 21.8l-8.6-5V7.2L12 2.2Z',
    directional: false,
    keywordsAr: ['سداسي', 'خلية', 'شكل', 'hexagon'],
    license: 'Kayan-UI web showcase original',
  },
];

export function getAvailableVariants(icon: Phase3IconEntry): IconVariant[] {
  const variants: IconVariant[] = [];
  if (icon.outlineD) variants.push('outline');
  if (icon.solidD) variants.push('solid');
  return variants;
}

export function buildIconSvgMarkup(
  icon: Phase3IconEntry,
  options: {
    variant: IconVariant;
    size: number;
    color: string;
    strokeWidth: number;
    mirrorRtl: boolean;
  },
): string {
  const resolvedVariant: IconVariant =
    options.variant === 'solid' && icon.solidD ? 'solid' : 'outline';
  const d = resolvedVariant === 'solid' ? (icon.solidD ?? icon.outlineD ?? '') : (icon.outlineD ?? icon.solidD ?? '');
  const shouldMirror = options.mirrorRtl && icon.directional;
  const styleAttr = shouldMirror ? ' style="transform:scaleX(-1)"' : '';

  if (resolvedVariant === 'solid') {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${options.size}" height="${options.size}" viewBox="0 0 24 24" fill="${options.color}" aria-hidden="true"${styleAttr}><path d="${d}" fill-rule="evenodd" clip-rule="evenodd" /></svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${options.size}" height="${options.size}" viewBox="0 0 24 24" fill="none" stroke="${options.color}" stroke-width="${options.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${styleAttr}><path d="${d}" /></svg>`;
}

export function buildIconReactSnippet(
  icon: Phase3IconEntry,
  options: {
    variant: IconVariant;
    size: number;
    color: string;
    strokeWidth: number;
    mirrorRtl: boolean;
  },
): string {
  const resolvedVariant: IconVariant =
    options.variant === 'solid' && icon.solidD ? 'solid' : 'outline';
  const shouldMirror = options.mirrorRtl && icon.directional;

  if (icon.source === 'packages-web' && icon.kayanIconName && resolvedVariant === 'outline') {
    const classPart = shouldMirror ? ' className="kayan-icon--rtl-flip"' : '';
    return `import { KayanIcon } from '@kayan-ui/web';

<span style={{ color: '${options.color}', display: 'inline-flex' }}>
  <KayanIcon name="${icon.kayanIconName}" size={${options.size}} strokeWidth={${options.strokeWidth}}${classPart} />
</span>`;
  }

  const d = resolvedVariant === 'solid' ? (icon.solidD ?? '') : (icon.outlineD ?? '');
  const transformProp = shouldMirror ? ` style={{ transform: 'scaleX(-1)' }}` : '';
  if (resolvedVariant === 'solid') {
    return `<svg width={${options.size}} height={${options.size}} viewBox="0 0 24 24" fill="${options.color}" aria-hidden="true"${transformProp}>
  <path d="${d}" fillRule="evenodd" clipRule="evenodd" />
</svg>`;
  }

  return `<svg width={${options.size}} height={${options.size}} viewBox="0 0 24 24" fill="none" stroke="${options.color}" strokeWidth={${options.strokeWidth}} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"${transformProp}>
  <path d="${d}" />
</svg>`;
}
