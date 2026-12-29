import type { ComponentMetaEntry, LabControlDef, LabValues } from '../catalog/componentMeta';
import type { ResolvedWebEntry } from '../registry/webRegistry';

export const STUDIO_SCHEMA_VERSION = 1 as const;

export type StudioTabId = 'content' | 'design' | 'states' | 'motion' | 'code';
export type StudioViewport = 'mobile' | 'tablet' | 'desktop';
export type StudioThemeMode = 'light' | 'dark';
export type StudioShadowPreset = 'none' | 'sm' | 'md' | 'lg';
export type StudioExportFormat = 'tsx' | 'html-css' | 'html-css-js';
export type StudioLicensePolicy = 'kayan-proprietary' | 'external-upstream' | 'restricted-no-export';

export type StudioFieldKind =
  | 'text'
  | 'textarea'
  | 'url'
  | 'number'
  | 'range'
  | 'select'
  | 'color'
  | 'boolean';

export interface StudioFieldOption {
  value: string;
  labelAr: string;
}

export interface StudioFieldDef {
  key: string;
  tab: Exclude<StudioTabId, 'code'>;
  kind: StudioFieldKind;
  labelAr: string;
  descriptionAr?: string;
  defaultValue: string | number | boolean;
  options?: StudioFieldOption[];
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  maxLength?: number;
  placeholder?: string;
  /** True when the field represents a real interactive prop or token override that belongs in export. */
  exportable?: boolean;
  /** Optional prop target hint for metadata clarity. */
  target?: 'prop' | 'style' | 'state' | 'motion' | 'content';
}

export interface StudioDesignOverrides {
  primaryColor?: string;
  accentColor?: string;
  surfaceColor?: string;
  textColor?: string;
  borderColor?: string;
  radiusPx?: number;
  borderWidthPx?: number;
  paddingScale?: 'compact' | 'normal' | 'spacious';
  shadow?: StudioShadowPreset;
  fontFamily?: 'kayan-ui' | 'system' | 'mono';
}

export interface StudioMotionConfig {
  durationMs?: number;
  delayMs?: number;
  easing?: 'ease-standard' | 'ease-enter' | 'ease-move' | 'linear';
  intensity?: number;
  direction?: 'up' | 'down' | 'scale';
  stepMs?: number;
  maxTilt?: number;
  magnetic?: boolean;
  reducedMotion?: boolean;
}

/**
 * Transient runtime flags used only to inspect states inside the Studio stage.
 * These are NEVER written into saved presets or exported component code.
 */
export interface StudioTransientState {
  hoverPreview: boolean;
  motionPaused: boolean;
  replayKey: number;
  viewport: StudioViewport;
  previewMode: StudioThemeMode;
  fullscreen: boolean;
}

export interface StudioItemConfig {
  schemaVersion: typeof STUDIO_SCHEMA_VERSION;
  itemId: string;
  presetId: string;
  values: LabValues;
  design: StudioDesignOverrides;
  motion: StudioMotionConfig;
}

export interface StudioBrandPreset {
  id: string;
  nameAr: string;
  sourceRef: string;
  descriptionAr: string;
  palette: Record<
    StudioThemeMode,
    {
      background: string;
      surface: string;
      surfaceRaised: string;
      text: string;
      textMuted: string;
      primary: string;
      primaryStrong: string;
      secondary: string;
      accent: string;
      border: string;
      focus: string;
      danger: string;
      success: string;
      warning: string;
    }
  >;
  radiusMdPx: number;
  shadow: StudioShadowPreset;
  fontFamily: 'kayan-ui' | 'system' | 'mono';
}

/**
 * Built exclusively from real registered token sets in this repository:
 * - tokens/source/tokens.json ("kayan-default", "web-reference")
 * - showcase/web/src/phase8/designSystemsModel.ts ("ds-kayan-base", "ds-commerce", "ds-dashboard")
 * No external or unregistered brand (e.g. Mandab) is invented here.
 */
export const STUDIO_BRAND_PRESETS: StudioBrandPreset[] = [
  {
    id: 'kayan-default',
    nameAr: 'كيان الافتراضي',
    sourceRef: 'tokens/source/tokens.json → brands.kayan-default',
    descriptionAr: 'الهوية الرسمية لكيان (الأخضر العميق واللمسة الصفراء).',
    palette: {
      light: {
        background: '#F7FAF5',
        surface: '#FFFFFF',
        surfaceRaised: '#FFFFFF',
        text: '#172019',
        textMuted: '#5F6B61',
        primary: '#1F3B22',
        primaryStrong: '#315D36',
        secondary: '#D8E2D0',
        accent: '#F2D600',
        border: '#D8E2D0',
        focus: '#F2D600',
        danger: '#C9372C',
        success: '#18794E',
        warning: '#9A6700',
      },
      dark: {
        background: '#101811',
        surface: '#18231A',
        surfaceRaised: '#213022',
        text: '#F2F7F1',
        textMuted: '#B7C5B8',
        primary: '#A8D5A8',
        primaryStrong: '#C7E8C7',
        secondary: '#334A36',
        accent: '#F2D600',
        border: '#3A503D',
        focus: '#F2D600',
        danger: '#FF8A80',
        success: '#63D49B',
        warning: '#F0B429',
      },
    },
    radiusMdPx: 14,
    shadow: 'sm',
    fontFamily: 'kayan-ui',
  },
  {
    id: 'web-reference',
    nameAr: 'المرجع البنفسجي (web-reference)',
    sourceRef: 'tokens/source/tokens.json → brands.web-reference',
    descriptionAr: 'مجموعة التوكنز المرجعية الثانية المسجّلة في tokens.json.',
    palette: {
      light: {
        background: '#F7F8FC',
        surface: '#FFFFFF',
        surfaceRaised: '#FFFFFF',
        text: '#171A2B',
        textMuted: '#626B85',
        primary: '#6347E8',
        primaryStrong: '#7C5CFF',
        secondary: '#E9E5FF',
        accent: '#A78BFA',
        border: '#DDE1F0',
        focus: '#7C5CFF',
        danger: '#D6455D',
        success: '#159570',
        warning: '#B7791F',
      },
      dark: {
        background: '#0B1020',
        surface: '#121A2F',
        surfaceRaised: '#18233D',
        text: '#F5F7FF',
        textMuted: '#AAB5CF',
        primary: '#7C5CFF',
        primaryStrong: '#A78BFA',
        secondary: '#27224D',
        accent: '#A78BFA',
        border: '#2C3858',
        focus: '#A78BFA',
        danger: '#FB7185',
        success: '#34D399',
        warning: '#FBBF24',
      },
    },
    radiusMdPx: 14,
    shadow: 'md',
    fontFamily: 'kayan-ui',
  },
  {
    id: 'ds-kayan-base',
    nameAr: 'كيان الأساسي',
    sourceRef: 'showcase/web/src/phase8/designSystemsModel.ts → ds-kayan-base',
    descriptionAr: 'النظام العام للواجهات العربية بتوازن بين الوضوح والحواف المرنة.',
    palette: {
      light: {
        background: '#F8FAFC',
        surface: '#FFFFFF',
        surfaceRaised: '#FFFFFF',
        text: '#0F172A',
        textMuted: '#475569',
        primary: '#0F172A',
        primaryStrong: '#1E293B',
        secondary: '#E2E8F0',
        accent: '#0284C7',
        border: '#CBD5E1',
        focus: '#0284C7',
        danger: '#C9372C',
        success: '#18794E',
        warning: '#9A6700',
      },
      dark: {
        background: '#0B1120',
        surface: '#111827',
        surfaceRaised: '#1F2937',
        text: '#F8FAFC',
        textMuted: '#94A3B8',
        primary: '#E2E8F0',
        primaryStrong: '#F8FAFC',
        secondary: '#1E293B',
        accent: '#38BDF8',
        border: '#334155',
        focus: '#38BDF8',
        danger: '#FF8A80',
        success: '#63D49B',
        warning: '#F0B429',
      },
    },
    radiusMdPx: 14,
    shadow: 'sm',
    fontFamily: 'kayan-ui',
  },
  {
    id: 'ds-commerce',
    nameAr: 'نظام التجارة',
    sourceRef: 'showcase/web/src/phase8/designSystemsModel.ts → ds-commerce',
    descriptionAr: 'تباين دافئ وزمردي بزوايا أوسع للمتاجر وصفحات الشراء.',
    palette: {
      light: {
        background: '#FAFAF9',
        surface: '#FFFFFF',
        surfaceRaised: '#FFFFFF',
        text: '#1C1917',
        textMuted: '#57534E',
        primary: '#065F46',
        primaryStrong: '#047857',
        secondary: '#E7E5E4',
        accent: '#047857',
        border: '#D6D3D1',
        focus: '#047857',
        danger: '#C9372C',
        success: '#065F46',
        warning: '#9A6700',
      },
      dark: {
        background: '#0C1412',
        surface: '#13201C',
        surfaceRaised: '#1B2E28',
        text: '#F5F5F4',
        textMuted: '#A8A29E',
        primary: '#10B981',
        primaryStrong: '#34D399',
        secondary: '#1F332C',
        accent: '#34D399',
        border: '#2A4038',
        focus: '#34D399',
        danger: '#FF8A80',
        success: '#34D399',
        warning: '#F0B429',
      },
    },
    radiusMdPx: 20,
    shadow: 'md',
    fontFamily: 'kayan-ui',
  },
  {
    id: 'ds-dashboard',
    nameAr: 'نظام لوحات البيانات',
    sourceRef: 'showcase/web/src/phase8/designSystemsModel.ts → ds-dashboard',
    descriptionAr: 'كثافة معلوماتية دقيقة وحواف هندسية للعمليات والجداول.',
    palette: {
      light: {
        background: '#F1F5F9',
        surface: '#FFFFFF',
        surfaceRaised: '#FFFFFF',
        text: '#0F172A',
        textMuted: '#475569',
        primary: '#1D4ED8',
        primaryStrong: '#1E40AF',
        secondary: '#DBEAFE',
        accent: '#4F46E5',
        border: '#CBD5E1',
        focus: '#4F46E5',
        danger: '#C9372C',
        success: '#18794E',
        warning: '#9A6700',
      },
      dark: {
        background: '#090D1A',
        surface: '#11182C',
        surfaceRaised: '#1B2542',
        text: '#F1F5F9',
        textMuted: '#94A3B8',
        primary: '#60A5FA',
        primaryStrong: '#93C5FD',
        secondary: '#1E2942',
        accent: '#818CF8',
        border: '#273452',
        focus: '#818CF8',
        danger: '#FF8A80',
        success: '#63D49B',
        warning: '#F0B429',
      },
    },
    radiusMdPx: 8,
    shadow: 'sm',
    fontFamily: 'kayan-ui',
  },
];

export const STUDIO_EASINGS = {
  'ease-standard': 'cubic-bezier(0.2, 0.8, 0.2, 1)',
  'ease-enter': 'cubic-bezier(0.23, 1, 0.32, 1)',
  'ease-move': 'cubic-bezier(0.645, 0.045, 0.355, 1)',
  linear: 'linear',
} as const;

export const STUDIO_SHADOWS: Record<StudioShadowPreset, string> = {
  none: 'none',
  sm: '0 1px 2px rgb(0 0 0 / 0.08)',
  md: '0 8px 24px rgb(0 0 0 / 0.14)',
  lg: '0 20px 60px rgb(0 0 0 / 0.22)',
};

export const STUDIO_FONTS = {
  'kayan-ui': 'Tajawal, Inter, system-ui, sans-serif',
  system: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  mono: 'ui-monospace, SFMono-Regular, Menlo, monospace',
} as const;

export const STANDALONE_HTML_IDS = new Set([
  'button',
  'card',
  'field',
  'state-panel',
  'skeleton',
  'metric-card',
  'reveal',
  'press',
  'stagger',
  'glass',
  'glow',
  'gradient',
  'mesh',
  'animated-border',
  'interactive-tilt',
  'kayan-icons',
]);

export const HOVER_CAPABLE_IDS = new Set([
  'button',
  'card',
  'field',
  'metric-card',
  'adaptive-navigation',
  'press',
  'glass',
  'glow',
  'interactive-tilt',
  'mp-spotlight',
  'core2-context-hover-card',
  'motion3-spotlight-tilt-kinetic',
  'motion3-shift-fluted-card',
  'motion3-magnetic-dock-dialog',
]);

export const MOTION_CAPABLE_IDS = new Set([
  'reveal',
  'press',
  'stagger',
  'glow',
  'gradient',
  'mesh',
  'animated-border',
  'interactive-tilt',
  'swipe-confirm',
  'skeleton',
  'mp-morphing-dialog',
  'mp-text-morph',
  'mp-spotlight',
  'core2-multi-step-stepper',
  'core2-glass-pill-tabs',
  'motion3-spotlight-tilt-kinetic',
  'motion3-animated-border-beam',
  'motion3-auto-animate-grid',
  'motion3-shift-fluted-card',
  'motion3-magnetic-dock-dialog',
]);

export const PAUSE_CAPABLE_IDS = new Set([
  'skeleton',
  'gradient',
  'mesh',
  'animated-border',
  'motion3-animated-border-beam',
]);

export interface StudioItemSchema {
  itemId: string;
  fields: StudioFieldDef[];
  supportsDesign: boolean;
  supportsHoverPreview: boolean;
  supportsMotion: boolean;
  supportsReplay: boolean;
  supportsPause: boolean;
  supportedExportFormats: StudioExportFormat[];
  licensePolicy: StudioLicensePolicy;
  exportNoteAr: string;
  availableTabs: StudioTabId[];
}

/* -------------------------------------------------------------------------- */
/*  Sanitization & Validation Helpers                                         */
/* -------------------------------------------------------------------------- */

const HEX_COLOR_RE = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

export function normalizeHexColor(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim();
  if (!HEX_COLOR_RE.test(trimmed)) return undefined;
  if (trimmed.length === 4) {
    const [, r, g, b] = trimmed;
    return `#${r}${r}${g}${g}${b}${b}`.toUpperCase();
  }
  return trimmed.toUpperCase();
}

/**
 * Only allows http/https URLs (or safe same-origin root-relative paths starting with single '/').
 * Rejects javascript:, data:, vbscript:, protocol-relative //, etc.
 */
export function sanitizeSafeUrl(value: unknown): string {
  if (typeof value !== 'string') return '';
  const trimmed = value.trim();
  if (!trimmed) return '';
  if (/[\u0000-\u001F\u007F]/.test(trimmed)) return '';
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.href;
    }
    return '';
  } catch {
    return '';
  }
}

export function clampNumber(value: unknown, min: number, max: number, fallback: number): number {
  const n = typeof value === 'number' ? value : Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

export function getBrandPreset(presetId?: string): StudioBrandPreset {
  return STUDIO_BRAND_PRESETS.find((p) => p.id === presetId) ?? STUDIO_BRAND_PRESETS[0];
}

export function classifyLicensePolicy(entry: ResolvedWebEntry): StudioLicensePolicy {
  if (!entry.canCopyCode || entry.previewStatus !== 'live') {
    return 'restricted-no-export';
  }
  const provType = entry.record.provenance.type;
  const license = (entry.record.provenance.license || '').toLowerCase();
  if (
    provType === 'kayan-original' ||
    provType === 'internal-reference' ||
    license.includes('proprietary') ||
    license.includes('kayan')
  ) {
    return 'kayan-proprietary';
  }
  return 'external-upstream';
}

/* -------------------------------------------------------------------------- */
/*  Reusable Field Builders                                                   */
/* -------------------------------------------------------------------------- */

const ICON_OPTIONS: StudioFieldOption[] = [
  { value: 'none', labelAr: 'بدون أيقونة' },
  { value: 'check', labelAr: 'تأكيد (check)' },
  { value: 'spark', labelAr: 'بريق (spark)' },
  { value: 'arrow-up-right', labelAr: 'سهم خارجي (arrow-up-right)' },
  { value: 'bolt', labelAr: 'سريع (bolt)' },
  { value: 'shield', labelAr: 'حماية (shield)' },
  { value: 'copy', labelAr: 'نسخ (copy)' },
  { value: 'layers', labelAr: 'طبقات (layers)' },
  { value: 'chart', labelAr: 'مؤشرات (chart)' },
  { value: 'store', labelAr: 'متجر (store)' },
  { value: 'search', labelAr: 'بحث (search)' },
  { value: 'palette', labelAr: 'ألوان (palette)' },
  { value: 'code', labelAr: 'كود (code)' },
  { value: 'globe', labelAr: 'عالمي (globe)' },
  { value: 'wand', labelAr: 'تحسين (wand)' },
  { value: 'bell', labelAr: 'إشعار (bell)' },
];

function mapLegacyControlToField(ctrl: LabControlDef, defaults: LabValues): StudioFieldDef {
  const isStateKey = ['loading', 'disabled', 'state', 'feedback', 'error', 'success'].includes(
    ctrl.key,
  );
  const isMotionKey = ['delay', 'stepMs', 'maxTilt', 'durationMs', 'magnetic'].includes(ctrl.key);
  const tab: Exclude<StudioTabId, 'code'> = isStateKey
    ? 'states'
    : isMotionKey
      ? 'motion'
      : 'design';

  if (ctrl.kind === 'select') {
    const defVal =
      defaults[ctrl.key] !== undefined ? String(defaults[ctrl.key]) : (ctrl.options[0]?.value ?? '');
    return {
      key: ctrl.key,
      tab,
      kind: 'select',
      labelAr: ctrl.labelAr,
      defaultValue: defVal,
      options: ctrl.options,
      target: isStateKey ? 'state' : isMotionKey ? 'motion' : 'prop',
    };
  }
  if (ctrl.kind === 'boolean') {
    return {
      key: ctrl.key,
      tab,
      kind: 'boolean',
      labelAr: ctrl.labelAr,
      defaultValue: Boolean(defaults[ctrl.key]),
      target: isStateKey ? 'state' : isMotionKey ? 'motion' : 'prop',
    };
  }
  return {
    key: ctrl.key,
    tab,
    kind: 'range',
    labelAr: ctrl.labelAr,
    defaultValue:
      typeof defaults[ctrl.key] === 'number' ? Number(defaults[ctrl.key]) : ctrl.min,
    min: ctrl.min,
    max: ctrl.max,
    step: ctrl.step ?? 1,
    unit: ctrl.unit,
    target: isMotionKey ? 'motion' : 'prop',
  };
}

/**
 * Rich, schema-driven customization definitions grounded in the real props of
 * @kayan-ui/web components (packages/web/src/components.tsx, motion, effects, icons).
 */
const RICH_ITEM_FIELDS: Record<string, StudioFieldDef[]> = {
  button: [
    {
      key: 'label',
      tab: 'content',
      kind: 'text',
      labelAr: 'نص الزر',
      defaultValue: 'حفظ التغييرات',
      maxLength: 60,
      placeholder: 'أدخل نص الزر...',
      target: 'content',
    },
    {
      key: 'loadingText',
      tab: 'content',
      kind: 'text',
      labelAr: 'نص حالة التحميل',
      defaultValue: 'جارٍ الحفظ…',
      maxLength: 60,
      placeholder: 'جارٍ التنفيذ…',
      target: 'content',
    },
    {
      key: 'icon',
      tab: 'content',
      kind: 'select',
      labelAr: 'أيقونة اختيارية',
      defaultValue: 'none',
      options: ICON_OPTIONS,
      target: 'content',
    },
    {
      key: 'variant',
      tab: 'design',
      kind: 'select',
      labelAr: 'النمط البصري (variant)',
      defaultValue: 'primary',
      options: [
        { value: 'primary', labelAr: 'أساسي (primary)' },
        { value: 'secondary', labelAr: 'ثانوي (secondary)' },
        { value: 'outline', labelAr: 'محدد (outline)' },
        { value: 'ghost', labelAr: 'شفاف (ghost)' },
        { value: 'danger', labelAr: 'خطر (danger)' },
      ],
      target: 'prop',
    },
    {
      key: 'size',
      tab: 'design',
      kind: 'select',
      labelAr: 'الحجم ومنطقة اللمس (size)',
      defaultValue: 'md',
      options: [
        { value: 'sm', labelAr: 'صغير (sm · 38px)' },
        { value: 'md', labelAr: 'متوسط (md · 48px)' },
        { value: 'lg', labelAr: 'كبير (lg · 52px)' },
      ],
      target: 'prop',
    },
    {
      key: 'fullWidth',
      tab: 'design',
      kind: 'boolean',
      labelAr: 'عرض كامل للحاوية (fullWidth)',
      defaultValue: false,
      target: 'prop',
    },
    {
      key: 'loading',
      tab: 'states',
      kind: 'boolean',
      labelAr: 'حالة التحميل (loading)',
      defaultValue: false,
      target: 'state',
    },
    {
      key: 'disabled',
      tab: 'states',
      kind: 'boolean',
      labelAr: 'معطّل (disabled)',
      defaultValue: false,
      target: 'state',
    },
  ],

  card: [
    {
      key: 'badge',
      tab: 'content',
      kind: 'text',
      labelAr: 'وسم علوي مختصر',
      defaultValue: 'معتمد',
      maxLength: 32,
      placeholder: 'جديد / معتمد...',
      target: 'content',
    },
    {
      key: 'title',
      tab: 'content',
      kind: 'text',
      labelAr: 'عنوان البطاقة',
      defaultValue: 'سطح تفاعلي بنظام كيان',
      maxLength: 90,
      target: 'content',
    },
    {
      key: 'description',
      tab: 'content',
      kind: 'textarea',
      labelAr: 'الوصف',
      defaultValue: 'بطاقة Kayan مبنية على توكنز المساحات والظلال مع استجابة كاملة للوضعين الفاتح والداكن.',
      maxLength: 260,
      target: 'content',
    },
    {
      key: 'price',
      tab: 'content',
      kind: 'text',
      labelAr: 'قيمة / سعر اختياري',
      defaultValue: '',
      maxLength: 40,
      placeholder: 'مثال: 240 ر.س',
      target: 'content',
    },
    {
      key: 'actionLabel',
      tab: 'content',
      kind: 'text',
      labelAr: 'نص زر الإجراء (اختياري)',
      defaultValue: 'استعراض التفاصيل',
      maxLength: 40,
      target: 'content',
    },
    {
      key: 'imageUrl',
      tab: 'content',
      kind: 'url',
      labelAr: 'رابط صورة (https أو مسار نسبي)',
      defaultValue: '',
      maxLength: 320,
      placeholder: 'https://example.com/preview.jpg',
      descriptionAr: 'تُرفض الروابط غير الآمنة مثل javascript: أو data:.',
      target: 'content',
    },
    {
      key: 'imageAlt',
      tab: 'content',
      kind: 'text',
      labelAr: 'النص البديل للصورة (alt)',
      defaultValue: 'معاينة البطاقة',
      maxLength: 100,
      target: 'content',
    },
    {
      key: 'imagePosition',
      tab: 'design',
      kind: 'select',
      labelAr: 'موضع الصورة',
      defaultValue: 'top',
      options: [
        { value: 'top', labelAr: 'أعلى البطاقة' },
        { value: 'inline', labelAr: 'جانبي (RTL)' },
      ],
      target: 'prop',
    },
    {
      key: 'variant',
      tab: 'design',
      kind: 'select',
      labelAr: 'نمط السطح (variant)',
      defaultValue: 'interactive',
      options: [
        { value: 'standard', labelAr: 'قياسي (standard)' },
        { value: 'outlined', labelAr: 'محدد بحدود (outlined)' },
        { value: 'elevated', labelAr: 'بارز بظل (elevated)' },
        { value: 'interactive', labelAr: 'تفاعلي (interactive)' },
      ],
      target: 'prop',
    },
    {
      key: 'padding',
      tab: 'design',
      kind: 'select',
      labelAr: 'الحشو الداخلي (padding)',
      defaultValue: 'md',
      options: [
        { value: 'none', labelAr: 'بلا حشو (none)' },
        { value: 'sm', labelAr: 'صغير (sm)' },
        { value: 'md', labelAr: 'متوسط (md)' },
        { value: 'lg', labelAr: 'كبير (lg)' },
      ],
      target: 'prop',
    },
  ],

  field: [
    {
      key: 'label',
      tab: 'content',
      kind: 'text',
      labelAr: 'عنوان الحقل (label)',
      defaultValue: 'البريد الإلكتروني',
      maxLength: 60,
      target: 'content',
    },
    {
      key: 'placeholder',
      tab: 'content',
      kind: 'text',
      labelAr: 'النص الإرشادي (placeholder)',
      defaultValue: 'name@kayan.sa',
      maxLength: 80,
      target: 'content',
    },
    {
      key: 'hintText',
      tab: 'content',
      kind: 'text',
      labelAr: 'نص التلميح',
      defaultValue: 'يُستخدم لإرسال تنبيهات النظام.',
      maxLength: 140,
      target: 'content',
    },
    {
      key: 'errorText',
      tab: 'content',
      kind: 'text',
      labelAr: 'نص الخطأ',
      defaultValue: 'صيغة البريد الإلكتروني غير صحيحة.',
      maxLength: 140,
      target: 'content',
    },
    {
      key: 'successText',
      tab: 'content',
      kind: 'text',
      labelAr: 'نص النجاح',
      defaultValue: 'البريد الإلكتروني صالح ومعتمد.',
      maxLength: 140,
      target: 'content',
    },
    {
      key: 'type',
      tab: 'design',
      kind: 'select',
      labelAr: 'نوع الحقل (type)',
      defaultValue: 'email',
      options: [
        { value: 'email', labelAr: 'بريد إلكتروني (email)' },
        { value: 'text', labelAr: 'نص (text)' },
        { value: 'password', labelAr: 'كلمة مرور (password)' },
        { value: 'tel', labelAr: 'هاتف (tel)' },
        { value: 'url', labelAr: 'رابط (url)' },
      ],
      target: 'prop',
    },
    {
      key: 'fieldSize',
      tab: 'design',
      kind: 'select',
      labelAr: 'حجم الحقل (fieldSize)',
      defaultValue: 'md',
      options: [
        { value: 'sm', labelAr: 'صغير (sm)' },
        { value: 'md', labelAr: 'متوسط (md)' },
        { value: 'lg', labelAr: 'كبير (lg)' },
      ],
      target: 'prop',
    },
    {
      key: 'feedback',
      tab: 'states',
      kind: 'select',
      labelAr: 'حالة الرسالة',
      defaultValue: 'hint',
      options: [
        { value: 'hint', labelAr: 'تلميح (hint)' },
        { value: 'success', labelAr: 'نجاح (success)' },
        { value: 'error', labelAr: 'خطأ (error)' },
      ],
      target: 'state',
    },
    {
      key: 'disabled',
      tab: 'states',
      kind: 'boolean',
      labelAr: 'معطّل (disabled)',
      defaultValue: false,
      target: 'state',
    },
  ],

  'state-panel': [
    {
      key: 'title',
      tab: 'content',
      kind: 'text',
      labelAr: 'عنوان مخصص (اختياري)',
      defaultValue: '',
      maxLength: 80,
      placeholder: 'يُستخدم النص الافتراضي للحالة إن تُرك فارغًا',
      target: 'content',
    },
    {
      key: 'description',
      tab: 'content',
      kind: 'textarea',
      labelAr: 'وصف مخصص (اختياري)',
      defaultValue: '',
      maxLength: 200,
      target: 'content',
    },
    {
      key: 'actionLabel',
      tab: 'content',
      kind: 'text',
      labelAr: 'نص زر الإجراء (اختياري)',
      defaultValue: '',
      maxLength: 40,
      placeholder: 'إعادة المحاولة',
      target: 'content',
    },
    {
      key: 'state',
      tab: 'states',
      kind: 'select',
      labelAr: 'الحالة المعروضة (state)',
      defaultValue: 'success',
      options: [
        { value: 'success', labelAr: 'نجاح (success)' },
        { value: 'loading', labelAr: 'تحميل (loading)' },
        { value: 'empty', labelAr: 'فارغ (empty)' },
        { value: 'error', labelAr: 'خطأ (error)' },
        { value: 'offline', labelAr: 'دون اتصال (offline)' },
      ],
      target: 'state',
    },
  ],

  skeleton: [
    {
      key: 'variant',
      tab: 'design',
      kind: 'select',
      labelAr: 'هيكل التحميل (variant)',
      defaultValue: 'card',
      options: [
        { value: 'card', labelAr: 'بطاقة (card)' },
        { value: 'list', labelAr: 'قائمة (list)' },
        { value: 'text', labelAr: 'أسطر نص (text)' },
        { value: 'avatar', labelAr: 'صورة دائرية (avatar)' },
      ],
      target: 'prop',
    },
  ],

  'metric-card': [
    {
      key: 'label',
      tab: 'content',
      kind: 'text',
      labelAr: 'اسم المؤشر',
      defaultValue: 'التوفر التشغيلي',
      maxLength: 50,
      target: 'content',
    },
    {
      key: 'value',
      tab: 'content',
      kind: 'text',
      labelAr: 'القيمة',
      defaultValue: '99.98%',
      maxLength: 32,
      target: 'content',
    },
    {
      key: 'change',
      tab: 'content',
      kind: 'text',
      labelAr: 'وصف التغيّر',
      defaultValue: 'آخر ٣٠ يومًا',
      maxLength: 60,
      target: 'content',
    },
    {
      key: 'icon',
      tab: 'content',
      kind: 'select',
      labelAr: 'أيقونة المؤشر',
      defaultValue: 'chart',
      options: ICON_OPTIONS.filter((o) => o.value !== 'none'),
      target: 'content',
    },
    {
      key: 'trend',
      tab: 'states',
      kind: 'select',
      labelAr: 'الاتجاه (trend)',
      defaultValue: 'positive',
      options: [
        { value: 'positive', labelAr: 'إيجابي (positive)' },
        { value: 'neutral', labelAr: 'محايد (neutral)' },
        { value: 'negative', labelAr: 'سلبي (negative)' },
      ],
      target: 'state',
    },
  ],

  'adaptive-navigation': [
    {
      key: 'item1Label',
      tab: 'content',
      kind: 'text',
      labelAr: 'تسمية العنصر الأول',
      defaultValue: 'الرئيسية',
      maxLength: 28,
      target: 'content',
    },
    {
      key: 'item2Label',
      tab: 'content',
      kind: 'text',
      labelAr: 'تسمية العنصر الثاني',
      defaultValue: 'المتجر',
      maxLength: 28,
      target: 'content',
    },
    {
      key: 'item3Label',
      tab: 'content',
      kind: 'text',
      labelAr: 'تسمية العنصر الثالث',
      defaultValue: 'المؤشرات',
      maxLength: 28,
      target: 'content',
    },
    {
      key: 'mode',
      tab: 'design',
      kind: 'select',
      labelAr: 'تخطيط التنقل (mode)',
      defaultValue: 'auto',
      options: [
        { value: 'auto', labelAr: 'تلقائي (auto)' },
        { value: 'rail', labelAr: 'شريط جانبي (rail)' },
        { value: 'bottom', labelAr: 'شريط سفلي (bottom)' },
      ],
      target: 'prop',
    },
  ],

  sheet: [
    {
      key: 'triggerLabel',
      tab: 'content',
      kind: 'text',
      labelAr: 'نص زر الفتح',
      defaultValue: 'فتح اللوحة التفاعلية',
      maxLength: 48,
      target: 'content',
    },
    {
      key: 'title',
      tab: 'content',
      kind: 'text',
      labelAr: 'عنوان اللوحة',
      defaultValue: 'لوحة كيان المنزلقة',
      maxLength: 60,
      target: 'content',
    },
    {
      key: 'body',
      tab: 'content',
      kind: 'textarea',
      labelAr: 'محتوى اللوحة',
      defaultValue: 'معاينة حقيقية لمكوّن KayanSheet مع دعم RTL والإغلاق بالنقر خارج اللوحة أو مفتاح Escape.',
      maxLength: 240,
      target: 'content',
    },
    {
      key: 'side',
      tab: 'design',
      kind: 'select',
      labelAr: 'جهة الانزلاق (side)',
      defaultValue: 'end',
      options: [
        { value: 'end', labelAr: 'النهاية (end)' },
        { value: 'start', labelAr: 'البداية (start)' },
        { value: 'bottom', labelAr: 'الأسفل (bottom)' },
      ],
      target: 'prop',
    },
  ],

  'swipe-confirm': [
    {
      key: 'label',
      tab: 'content',
      kind: 'text',
      labelAr: 'نص قبل التأكيد',
      defaultValue: 'اسحب للتأكيد الحرج',
      maxLength: 60,
      target: 'content',
    },
    {
      key: 'confirmLabel',
      tab: 'content',
      kind: 'text',
      labelAr: 'نص بعد التأكيد',
      defaultValue: 'تم التأكيد بنجاح',
      maxLength: 60,
      target: 'content',
    },
    {
      key: 'disabled',
      tab: 'states',
      kind: 'boolean',
      labelAr: 'معطّل (disabled)',
      defaultValue: false,
      target: 'state',
    },
  ],

  'adaptive-grid': [
    {
      key: 'gap',
      tab: 'design',
      kind: 'select',
      labelAr: 'الفراغ بين العناصر (gap)',
      defaultValue: 'sm',
      options: [
        { value: 'sm', labelAr: 'صغير (sm)' },
        { value: 'md', labelAr: 'متوسط (md)' },
        { value: 'lg', labelAr: 'كبير (lg)' },
      ],
      target: 'prop',
    },
    {
      key: 'minItemWidth',
      tab: 'design',
      kind: 'select',
      labelAr: 'أدنى عرض للعنصر',
      defaultValue: '160px',
      options: [
        { value: '120px', labelAr: '120px' },
        { value: '160px', labelAr: '160px' },
        { value: '220px', labelAr: '220px' },
        { value: '280px', labelAr: '280px' },
      ],
      target: 'prop',
    },
  ],

  reveal: [
    {
      key: 'title',
      tab: 'content',
      kind: 'text',
      labelAr: 'عنوان البطاقة الداخلية',
      defaultValue: 'ظهور تدريجي',
      maxLength: 60,
      target: 'content',
    },
    {
      key: 'description',
      tab: 'content',
      kind: 'text',
      labelAr: 'وصف مختصر',
      defaultValue: 'دخول متوازن مع احترام تقليل الحركة',
      maxLength: 120,
      target: 'content',
    },
    {
      key: 'direction',
      tab: 'motion',
      kind: 'select',
      labelAr: 'اتجاه الدخول (direction)',
      defaultValue: 'up',
      options: [
        { value: 'up', labelAr: 'من الأسفل للأعلى (up)' },
        { value: 'down', labelAr: 'من الأعلى للأسفل (down)' },
        { value: 'scale', labelAr: 'تكبير لطيف (scale)' },
      ],
      target: 'motion',
    },
    {
      key: 'delay',
      tab: 'motion',
      kind: 'range',
      labelAr: 'التأخير الزمني (delay)',
      defaultValue: 0,
      min: 0,
      max: 800,
      step: 50,
      unit: 'ms',
      target: 'motion',
    },
  ],

  press: [
    {
      key: 'title',
      tab: 'content',
      kind: 'text',
      labelAr: 'عنوان البطاقة',
      defaultValue: 'اضغط أو مرّر المؤشر',
      maxLength: 60,
      target: 'content',
    },
    {
      key: 'description',
      tab: 'content',
      kind: 'text',
      labelAr: 'الوصف',
      defaultValue: 'استجابة انكماش ومغناطيسية خفيفة للأسطح التفاعلية',
      maxLength: 120,
      target: 'content',
    },
    {
      key: 'magnetic',
      tab: 'motion',
      kind: 'boolean',
      labelAr: 'تتبع مغناطيسي للمؤشر (magnetic)',
      defaultValue: true,
      target: 'motion',
    },
    {
      key: 'disabled',
      tab: 'states',
      kind: 'boolean',
      labelAr: 'معطّل (disabled)',
      defaultValue: false,
      target: 'state',
    },
  ],

  stagger: [
    {
      key: 'stepMs',
      tab: 'motion',
      kind: 'range',
      labelAr: 'الفاصل بين العناصر (stepMs)',
      defaultValue: 70,
      min: 30,
      max: 240,
      step: 10,
      unit: 'ms',
      target: 'motion',
    },
  ],

  glass: [
    {
      key: 'title',
      tab: 'content',
      kind: 'text',
      labelAr: 'عنوان البطاقة',
      defaultValue: 'طبقة زجاجية',
      maxLength: 60,
      target: 'content',
    },
    {
      key: 'description',
      tab: 'content',
      kind: 'text',
      labelAr: 'الوصف',
      defaultValue: 'تضبيب خلفي وحدود شفافة متكيفة',
      maxLength: 120,
      target: 'content',
    },
  ],

  glow: [
    {
      key: 'title',
      tab: 'content',
      kind: 'text',
      labelAr: 'عنوان البطاقة',
      defaultValue: 'هالة توهّج تفاعلية',
      maxLength: 60,
      target: 'content',
    },
    {
      key: 'tone',
      tab: 'design',
      kind: 'select',
      labelAr: 'نغمة التوهّج (tone)',
      defaultValue: 'primary',
      options: [
        { value: 'primary', labelAr: 'أساسي (primary)' },
        { value: 'accent', labelAr: 'بارز (accent)' },
        { value: 'success', labelAr: 'نجاح (success)' },
      ],
      target: 'prop',
    },
  ],

  gradient: [
    {
      key: 'title',
      tab: 'content',
      kind: 'text',
      labelAr: 'العنوان',
      defaultValue: 'تدرّج هوية كيان',
      maxLength: 60,
      target: 'content',
    },
    {
      key: 'description',
      tab: 'content',
      kind: 'text',
      labelAr: 'الوصف',
      defaultValue: 'من الأخضر العميق إلى اللمسة البارزة',
      maxLength: 120,
      target: 'content',
    },
  ],

  mesh: [
    {
      key: 'title',
      tab: 'content',
      kind: 'text',
      labelAr: 'العنوان',
      defaultValue: 'خلفية شبكية لونية',
      maxLength: 60,
      target: 'content',
    },
    {
      key: 'description',
      tab: 'content',
      kind: 'text',
      labelAr: 'الوصف',
      defaultValue: 'بؤر شعاعية خفيفة بدون شيدر ثقيل',
      maxLength: 120,
      target: 'content',
    },
  ],

  'animated-border': [
    {
      key: 'title',
      tab: 'content',
      kind: 'text',
      labelAr: 'العنوان',
      defaultValue: 'إطار متدفق',
      maxLength: 60,
      target: 'content',
    },
    {
      key: 'description',
      tab: 'content',
      kind: 'text',
      labelAr: 'الوصف',
      defaultValue: 'ينساب حول البطاقة ويتوقف عند تقليل الحركة',
      maxLength: 120,
      target: 'content',
    },
  ],

  'interactive-tilt': [
    {
      key: 'title',
      tab: 'content',
      kind: 'text',
      labelAr: 'العنوان',
      defaultValue: 'ميلان ثلاثي الأبعاد',
      maxLength: 60,
      target: 'content',
    },
    {
      key: 'description',
      tab: 'content',
      kind: 'text',
      labelAr: 'الوصف',
      defaultValue: 'مرّر المؤشر لمعاينة المنظور اللطيف',
      maxLength: 120,
      target: 'content',
    },
    {
      key: 'maxTilt',
      tab: 'motion',
      kind: 'range',
      labelAr: 'أقصى زاوية ميلان (maxTilt)',
      defaultValue: 10,
      min: 2,
      max: 22,
      step: 1,
      unit: '°',
      target: 'motion',
    },
  ],

  'kayan-icons': [
    {
      key: 'name',
      tab: 'content',
      kind: 'select',
      labelAr: 'اسم الأيقونة (name)',
      defaultValue: 'spark',
      options: ICON_OPTIONS.filter((o) => o.value !== 'none'),
      target: 'prop',
    },
    {
      key: 'size',
      tab: 'design',
      kind: 'range',
      labelAr: 'الحجم (size)',
      defaultValue: 28,
      min: 14,
      max: 72,
      step: 2,
      unit: 'px',
      target: 'prop',
    },
    {
      key: 'strokeWidth',
      tab: 'design',
      kind: 'range',
      labelAr: 'سُمك الخط (strokeWidth)',
      defaultValue: 1.8,
      min: 1,
      max: 3,
      step: 0.2,
      unit: 'px',
      target: 'prop',
    },
  ],
};

export function getItemStudioSchema(entry: ResolvedWebEntry): StudioItemSchema {
  const id = entry.record.id;
  const meta: ComponentMetaEntry = entry.meta;
  const isLive = entry.previewStatus === 'live';
  const licensePolicy = classifyLicensePolicy(entry);

  let fields: StudioFieldDef[] = [];
  if (isLive) {
    if (RICH_ITEM_FIELDS[id]) {
      fields = RICH_ITEM_FIELDS[id];
    } else if (meta.controls && meta.controls.length > 0) {
      fields = meta.controls.map((c) => mapLegacyControlToField(c, meta.defaultLab ?? {}));
    }
  }

  const supportsDesign =
    isLive &&
    !id.startsWith('imported-') &&
    entry.record.provenance.type !== 'external-reference';
  const supportsHoverPreview = isLive && HOVER_CAPABLE_IDS.has(id);
  const supportsMotion =
    isLive &&
    (MOTION_CAPABLE_IDS.has(id) ||
      Boolean(meta.supportsReplay) ||
      fields.some((f) => f.tab === 'motion'));
  const supportsReplay = isLive && (Boolean(meta.supportsReplay) || id === 'reveal' || id === 'stagger' || id === 'swipe-confirm');
  const supportsPause = isLive && PAUSE_CAPABLE_IDS.has(id);

  const supportedExportFormats: StudioExportFormat[] = [];
  if (entry.canCopyCode && isLive) {
    supportedExportFormats.push('tsx');
    if (STANDALONE_HTML_IDS.has(id)) {
      supportedExportFormats.push('html-css');
      if (['press', 'glow', 'glass', 'interactive-tilt', 'reveal', 'stagger'].includes(id)) {
        supportedExportFormats.push('html-css-js');
      }
    }
  }

  const availableTabs: StudioTabId[] = [];
  if (fields.some((f) => f.tab === 'content')) availableTabs.push('content');
  if (fields.some((f) => f.tab === 'design') || supportsDesign) availableTabs.push('design');
  if (fields.some((f) => f.tab === 'states') || supportsHoverPreview) availableTabs.push('states');
  if (fields.some((f) => f.tab === 'motion') || supportsMotion) availableTabs.push('motion');
  if (entry.canCopyCode && isLive) availableTabs.push('code');

  const exportNoteAr =
    licensePolicy === 'restricted-no-export'
      ? 'التصدير متاح فقط للعناصر ذات التنفيذ الحي والعينة المحققة.'
      : licensePolicy === 'kayan-proprietary'
        ? 'عنصر مملوك لـ Kayan Soft — يُرفق إشعار الملكية والاستخدام المقيد (PROPRIETARY_NOTICE.md) تلقائيًا داخل الكود المصدّر.'
        : `عنصر من مصدر خارجي (${entry.record.provenance.license}) — يُحافظ على إشعار المصدر والترخيص الأصلي عند التصدير.`;

  return {
    itemId: id,
    fields,
    supportsDesign,
    supportsHoverPreview,
    supportsMotion,
    supportsReplay,
    supportsPause,
    supportedExportFormats,
    licensePolicy,
    exportNoteAr,
    availableTabs,
  };
}

export function createDefaultStudioConfig(
  entry: ResolvedWebEntry,
  schema: StudioItemSchema = getItemStudioSchema(entry),
  presetId = 'kayan-default',
): StudioItemConfig {
  const values: LabValues = { ...(entry.meta.defaultLab ?? {}) };
  for (const field of schema.fields) {
    values[field.key] = field.defaultValue;
  }
  return {
    schemaVersion: STUDIO_SCHEMA_VERSION,
    itemId: entry.record.id,
    presetId: getBrandPreset(presetId).id,
    values,
    design: {},
    motion: {
      reducedMotion: false,
      durationMs: entry.record.id === 'reveal' ? 460 : entry.record.id === 'stagger' ? 420 : 240,
      delayMs: Number(values.delay ?? 0),
      easing: 'ease-enter',
      direction: (values.direction as 'up' | 'down' | 'scale') ?? 'up',
      stepMs: Number(values.stepMs ?? 70),
      maxTilt: Number(values.maxTilt ?? 10),
      magnetic: values.magnetic !== undefined ? Boolean(values.magnetic) : true,
    },
  };
}

export function normalizeStudioValues(
  rawValues: Record<string, unknown> | undefined,
  schema: StudioItemSchema,
  baseDefaults: LabValues = {},
): LabValues {
  const normalized: LabValues = { ...baseDefaults };
  const source = rawValues && typeof rawValues === 'object' ? rawValues : {};

  for (const field of schema.fields) {
    const incoming = source[field.key];
    if (incoming === undefined || incoming === null) {
      normalized[field.key] = field.defaultValue;
      continue;
    }

    switch (field.kind) {
      case 'boolean':
        normalized[field.key] = typeof incoming === 'boolean' ? incoming : incoming === 'true';
        break;
      case 'number':
      case 'range': {
        const min = field.min ?? 0;
        const max = field.max ?? 10000;
        normalized[field.key] = clampNumber(incoming, min, max, Number(field.defaultValue));
        break;
      }
      case 'select': {
        const candidate = String(incoming);
        const allowed = field.options?.map((o) => o.value) ?? [];
        normalized[field.key] =
          allowed.length === 0 || allowed.includes(candidate)
            ? candidate
            : String(field.defaultValue);
        break;
      }
      case 'url': {
        normalized[field.key] = sanitizeSafeUrl(incoming);
        break;
      }
      case 'color': {
        normalized[field.key] =
          normalizeHexColor(incoming) ?? String(field.defaultValue);
        break;
      }
      case 'text':
      case 'textarea': {
        const maxLen = field.maxLength ?? 280;
        normalized[field.key] = String(incoming).replace(/\u0000/g, '').slice(0, maxLen);
        break;
      }
    }
  }

  return normalized;
}

export function normalizeStudioDesign(raw: unknown): StudioDesignOverrides {
  if (!raw || typeof raw !== 'object') return {};
  const obj = raw as Record<string, unknown>;
  const out: StudioDesignOverrides = {};
  const primary = normalizeHexColor(obj.primaryColor);
  const accent = normalizeHexColor(obj.accentColor);
  const surface = normalizeHexColor(obj.surfaceColor);
  const text = normalizeHexColor(obj.textColor);
  const border = normalizeHexColor(obj.borderColor);
  if (primary) out.primaryColor = primary;
  if (accent) out.accentColor = accent;
  if (surface) out.surfaceColor = surface;
  if (text) out.textColor = text;
  if (border) out.borderColor = border;
  if (obj.radiusPx !== undefined) {
    out.radiusPx = clampNumber(obj.radiusPx, 0, 36, 14);
  }
  if (obj.borderWidthPx !== undefined) {
    out.borderWidthPx = clampNumber(obj.borderWidthPx, 0, 4, 1);
  }
  if (obj.paddingScale === 'compact' || obj.paddingScale === 'normal' || obj.paddingScale === 'spacious') {
    out.paddingScale = obj.paddingScale;
  }
  if (obj.shadow === 'none' || obj.shadow === 'sm' || obj.shadow === 'md' || obj.shadow === 'lg') {
    out.shadow = obj.shadow;
  }
  if (obj.fontFamily === 'kayan-ui' || obj.fontFamily === 'system' || obj.fontFamily === 'mono') {
    out.fontFamily = obj.fontFamily;
  }
  return out;
}

export function normalizeStudioMotion(raw: unknown, fallback: StudioMotionConfig = {}): StudioMotionConfig {
  if (!raw || typeof raw !== 'object') return { ...fallback };
  const obj = raw as Record<string, unknown>;
  const out: StudioMotionConfig = { ...fallback };
  if (obj.durationMs !== undefined) out.durationMs = clampNumber(obj.durationMs, 80, 1400, 240);
  if (obj.delayMs !== undefined) out.delayMs = clampNumber(obj.delayMs, 0, 1000, 0);
  if (obj.easing === 'ease-standard' || obj.easing === 'ease-enter' || obj.easing === 'ease-move' || obj.easing === 'linear') {
    out.easing = obj.easing;
  }
  if (obj.direction === 'up' || obj.direction === 'down' || obj.direction === 'scale') {
    out.direction = obj.direction;
  }
  if (obj.stepMs !== undefined) out.stepMs = clampNumber(obj.stepMs, 20, 300, 70);
  if (obj.maxTilt !== undefined) out.maxTilt = clampNumber(obj.maxTilt, 2, 24, 10);
  if (typeof obj.magnetic === 'boolean') out.magnetic = obj.magnetic;
  if (typeof obj.reducedMotion === 'boolean') out.reducedMotion = obj.reducedMotion;
  if (obj.intensity !== undefined) out.intensity = clampNumber(obj.intensity, 0.1, 1.5, 1);
  return out;
}

/**
 * Safely migrates and validates a stored StudioItemConfig back onto the current schema.
 * Unknown/removed fields are dropped cleanly and newly added fields receive defaults.
 */
export function migrateStudioConfig(
  raw: unknown,
  entry: ResolvedWebEntry,
  schema: StudioItemSchema = getItemStudioSchema(entry),
): StudioItemConfig {
  const defaults = createDefaultStudioConfig(entry, schema);
  if (!raw || typeof raw !== 'object') return defaults;
  const obj = raw as Record<string, unknown>;
  if (obj.itemId !== undefined && obj.itemId !== entry.record.id) {
    return defaults;
  }
  const preset = getBrandPreset(typeof obj.presetId === 'string' ? obj.presetId : undefined);
  return {
    schemaVersion: STUDIO_SCHEMA_VERSION,
    itemId: entry.record.id,
    presetId: preset.id,
    values: normalizeStudioValues(
      obj.values as Record<string, unknown> | undefined,
      schema,
      entry.meta.defaultLab ?? {},
    ),
    design: normalizeStudioDesign(obj.design),
    motion: normalizeStudioMotion(obj.motion, defaults.motion),
  };
}

/**
 * Computes scoped CSS custom properties for the isolated preview stage and for
 * exported wrapper snippets — one single source of truth.
 */
export function resolveStudioCssVariables(
  config: StudioItemConfig,
  mode: StudioThemeMode,
): Record<string, string> {
  const preset = getBrandPreset(config.presetId);
  const p = preset.palette[mode];
  const d = config.design;

  const primary = d.primaryColor ?? p.primary;
  const accent = d.accentColor ?? p.accent;
  const surface = d.surfaceColor ?? p.surface;
  const text = d.textColor ?? p.text;
  const border = d.borderColor ?? p.border;
  const radiusMd = d.radiusPx ?? preset.radiusMdPx;
  const radiusLg = Math.min(36, radiusMd + 6);
  const radiusSm = Math.max(2, radiusMd - 6);
  const shadowKey = d.shadow ?? preset.shadow;
  const fontKey = d.fontFamily ?? preset.fontFamily;
  const padScale = d.paddingScale === 'compact' ? 0.78 : d.paddingScale === 'spacious' ? 1.25 : 1;

  const vars: Record<string, string> = {
    '--k-color-background': p.background,
    '--k-color-surface': surface,
    '--k-color-surface-raised': p.surfaceRaised,
    '--k-color-text': text,
    '--k-color-text-muted': p.textMuted,
    '--k-color-primary': primary,
    '--k-color-primary-strong': d.primaryColor ?? p.primaryStrong,
    '--k-color-secondary': p.secondary,
    '--k-color-accent': accent,
    '--k-color-border': border,
    '--k-color-focus': d.accentColor ?? p.focus,
    '--k-color-danger': p.danger,
    '--k-color-success': p.success,
    '--k-color-warning': p.warning,
    '--k-radius-sm': `${radiusSm}px`,
    '--k-radius-md': `${radiusMd}px`,
    '--k-radius-lg': `${radiusLg}px`,
    '--k-shadow-sm': STUDIO_SHADOWS[shadowKey === 'none' ? 'none' : 'sm'],
    '--k-shadow-md': STUDIO_SHADOWS[shadowKey],
    '--k-shadow-lg': STUDIO_SHADOWS[shadowKey === 'none' ? 'none' : 'lg'],
    '--k-font-ui': STUDIO_FONTS[fontKey],
    '--k-space-3': `${Math.round(12 * padScale)}px`,
    '--k-space-4': `${Math.round(16 * padScale)}px`,
    '--k-space-6': `${Math.round(24 * padScale)}px`,
  };

  if (d.borderWidthPx !== undefined) {
    vars['--k-studio-border-width'] = `${d.borderWidthPx}px`;
  }
  if (config.motion.durationMs !== undefined) {
    vars['--k-studio-duration'] = config.motion.reducedMotion ? '1ms' : `${config.motion.durationMs}ms`;
  }
  if (config.motion.easing) {
    vars['--k-studio-easing'] = STUDIO_EASINGS[config.motion.easing];
  }
  return vars;
}

/**
 * Returns only the CSS variable overrides that differ from the default brand preset,
 * keeping exported React/HTML code clean and minimal.
 */
export function resolveCustomOverrideVars(config: StudioItemConfig): Array<[string, string]> {
  const entries: Array<[string, string]> = [];
  const d = config.design;
  if (d.primaryColor) entries.push(['--k-color-primary', d.primaryColor]);
  if (d.accentColor) entries.push(['--k-color-accent', d.accentColor]);
  if (d.surfaceColor) entries.push(['--k-color-surface', d.surfaceColor]);
  if (d.textColor) entries.push(['--k-color-text', d.textColor]);
  if (d.borderColor) entries.push(['--k-color-border', d.borderColor]);
  if (d.radiusPx !== undefined) {
    entries.push(['--k-radius-md', `${d.radiusPx}px`]);
    entries.push(['--k-radius-lg', `${Math.min(36, d.radiusPx + 6)}px`]);
  }
  if (d.shadow) entries.push(['--k-shadow-md', STUDIO_SHADOWS[d.shadow]]);
  if (d.fontFamily) entries.push(['--k-font-ui', STUDIO_FONTS[d.fontFamily]]);
  if (d.paddingScale && d.paddingScale !== 'normal') {
    const scale = d.paddingScale === 'compact' ? 0.78 : 1.25;
    entries.push(['--k-space-4', `${Math.round(16 * scale)}px`]);
  }
  if (d.borderWidthPx !== undefined) {
    entries.push(['--k-studio-border-width', `${d.borderWidthPx}px`]);
  }
  return entries;
}
