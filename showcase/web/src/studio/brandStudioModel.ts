export type ThemeMode = 'light' | 'dark';

export type SemanticRoleKey =
  | 'background'
  | 'surface'
  | 'surfaceRaised'
  | 'text'
  | 'textMuted'
  | 'primary'
  | 'primaryStrong'
  | 'secondary'
  | 'accent'
  | 'success'
  | 'warning'
  | 'error'
  | 'border'
  | 'focus';

export type TargetComponentId = 'button' | 'field' | 'card' | 'metric-card' | 'badge';
export type TargetStateId = 'default' | 'hover' | 'focus' | 'active' | 'error' | 'disabled';
export type TargetPageId = 'page-store' | 'page-analytics' | 'gallery-root';
export type ApplicationScopeKind = 'instance' | 'page' | 'design-system' | 'gallery';

export type TargetSlotKey = 'bgRole' | 'textRole' | 'borderRole' | 'focusRole' | 'accentRole';

export interface RawColorToken {
  id: string;
  labelAr: string;
  hexByMode: Record<ThemeMode, string>;
}

export type RoleMappingMap = Record<SemanticRoleKey, string>;

export type InstanceStateAssignmentMap = Partial<Record<TargetSlotKey, SemanticRoleKey>>;

export interface BrandTheme {
  id: string;
  nameAr: string;
  slug: string;
  descriptionAr: string;
  baseSystemId: 'kayan-default' | 'web-reference' | 'kayan-obsidian-sky';
  isBuiltinPreset: boolean;
  rawTokens: RawColorToken[];
  rolesByMode: Record<ThemeMode, RoleMappingMap>;
  /**
   * Level 3A: Page/preview-level role overrides (map a semantic role to a raw token ID on that page).
   */
  pageOverrides: Partial<Record<TargetPageId, Partial<Record<ThemeMode, Partial<Record<SemanticRoleKey, string>>>>>>;
  /**
   * Level 3B: Component instance & state assignments (map UI element slots -> semantic roles).
   */
  instanceAssignments: Record<
    TargetComponentId,
    Partial<Record<TargetStateId, InstanceStateAssignmentMap>>
  >;
}

export interface StudioWorkspaceState {
  schemaVersion: 2;
  activeThemeId: string;
  activePageId: TargetPageId;
  activeComponentId: TargetComponentId;
  activeStateId: TargetStateId;
  applicationScope: ApplicationScopeKind;
  themes: BrandTheme[];
}

export interface StudioDraftRecord {
  id: string;
  name: string;
  version: number;
  updatedAt: string;
  workspace: StudioWorkspaceState;
}

export interface AppliedScopeSnapshot {
  scope: ApplicationScopeKind;
  themeId: string;
  themeNameAr: string;
  pageId: TargetPageId;
  componentId: TargetComponentId;
  stateId: TargetStateId;
  appliedAt: string;
  theme: BrandTheme;
}

export interface BrandExportDocument {
  schemaVersion: 2;
  exportedAt: string;
  source: 'kayan-ui-brand-studio-local';
  draftName: string;
  draftVersion: number;
  workspace: StudioWorkspaceState;
}

export interface SemanticRoleMeta {
  key: SemanticRoleKey;
  labelAr: string;
  cssVars: string[];
  descriptionAr: string;
}

export const SEMANTIC_ROLE_METADATA: SemanticRoleMeta[] = [
  { key: 'background', labelAr: 'خلفية الصفحة (background)', cssVars: ['--k-color-background'], descriptionAr: 'خلفية الشاشة والحاوية الرئيسية.' },
  { key: 'surface', labelAr: 'السطح الأساسي (surface)', cssVars: ['--k-color-surface', '--fluid-surface'], descriptionAr: 'خلفية البطاقات والحقول والمكوّنات.' },
  { key: 'surfaceRaised', labelAr: 'السطح المرتفع (surfaceRaised)', cssVars: ['--k-color-surface-raised', '--fluid-surface-2'], descriptionAr: 'أسطح التنبيهات والبطاقات البارزة.' },
  { key: 'text', labelAr: 'النص الأساسي (text)', cssVars: ['--k-color-text', '--fluid-text'], descriptionAr: 'العناوين والنصوص الأساسية عالية التباين.' },
  { key: 'textMuted', labelAr: 'النص الثانوي (textMuted)', cssVars: ['--k-color-text-muted', '--fluid-text-2'], descriptionAr: 'الأوصاف والتسميات المساعدة.' },
  { key: 'primary', labelAr: 'اللون الأساسي (primary)', cssVars: ['--k-color-primary'], descriptionAr: 'الأزرار الرئيسية والروابط الفعالة.' },
  { key: 'primaryStrong', labelAr: 'الأساسي الداكن (primaryStrong)', cssVars: ['--k-color-primary-strong'], descriptionAr: 'حالات التمرير والتأكيد على العناصر الأساسية.' },
  { key: 'secondary', labelAr: 'الثانوي (secondary)', cssVars: ['--k-color-secondary'], descriptionAr: 'خلفيات الأزرار الثانوية والشارات الهادئة.' },
  { key: 'accent', labelAr: 'لون التمييز (accent)', cssVars: ['--k-color-accent', '--fluid-accent'], descriptionAr: 'الشارات المميّزة وإبراز المؤشرات المرتبطة به.' },
  { key: 'success', labelAr: 'النجاح (success)', cssVars: ['--k-color-success'], descriptionAr: 'رسائل النجاح ومؤشرات الأداء الإيجابية.' },
  { key: 'warning', labelAr: 'التحذير (warning)', cssVars: ['--k-color-warning'], descriptionAr: 'حالات الانتظار والتنبيه غير الحرج.' },
  { key: 'error', labelAr: 'الخطأ (error)', cssVars: ['--k-color-danger'], descriptionAr: 'رسائل الخطأ والإجراءات الخطرة.' },
  { key: 'border', labelAr: 'الحدود (border)', cssVars: ['--k-color-border', '--fluid-border'], descriptionAr: 'إطارات البطاقات والحقول والفواصل.' },
  { key: 'focus', labelAr: 'التركيز (focus)', cssVars: ['--k-color-focus', '--fluid-focus'], descriptionAr: 'إطار التنقل بلوحة المفاتيح وحلقة التركيز.' },
];

export const SEMANTIC_ROLE_KEYS: SemanticRoleKey[] = SEMANTIC_ROLE_METADATA.map((r) => r.key);

export const TARGET_PAGES: Array<{ id: TargetPageId; labelAr: string; descriptionAr: string }> = [
  { id: 'page-store', labelAr: 'الصفحة المصغّرة أ: المتجر والطلبات', descriptionAr: 'صفحة التشغيل اليومي مع زر الإجراء والبطاقة وحقل البحث.' },
  { id: 'page-analytics', labelAr: 'الصفحة المصغّرة ب: المراجعة والتقارير', descriptionAr: 'صفحة مستقلة للتحقق من عدم تأثر الصفحات غير المختارة.' },
  { id: 'gallery-root', labelAr: 'المعرض الحي الكامل (Gallery)', descriptionAr: 'تطبيق مقصور على جذر المعرض عند اختياره صراحةً.' },
];

export const TARGET_COMPONENTS: Array<{
  id: TargetComponentId;
  labelAr: string;
  slots: Array<{ key: TargetSlotKey; labelAr: string }>;
}> = [
  {
    id: 'button',
    labelAr: 'زر الإجراء (KayanButton)',
    slots: [
      { key: 'bgRole', labelAr: 'خلفية الزر' },
      { key: 'textRole', labelAr: 'نص الزر' },
      { key: 'borderRole', labelAr: 'حدود الزر' },
    ],
  },
  {
    id: 'field',
    labelAr: 'حقل الإدخال (KayanField)',
    slots: [
      { key: 'bgRole', labelAr: 'خلفية الحقل' },
      { key: 'textRole', labelAr: 'نص الحقل' },
      { key: 'borderRole', labelAr: 'حدود الحقل' },
      { key: 'focusRole', labelAr: 'تركيز الحقل' },
    ],
  },
  {
    id: 'card',
    labelAr: 'البطاقة (KayanCard)',
    slots: [
      { key: 'bgRole', labelAr: 'سطح البطاقة' },
      { key: 'textRole', labelAr: 'نص البطاقة' },
      { key: 'borderRole', labelAr: 'حدود البطاقة' },
      { key: 'accentRole', labelAr: 'إبراز البطاقة' },
    ],
  },
  {
    id: 'metric-card',
    labelAr: 'بطاقة المؤشر (KayanMetricCard)',
    slots: [
      { key: 'bgRole', labelAr: 'خلفية المؤشر' },
      { key: 'textRole', labelAr: 'نص المؤشر' },
      { key: 'accentRole', labelAr: 'لون الشرارة/الشارة' },
      { key: 'borderRole', labelAr: 'حدود المؤشر' },
    ],
  },
  {
    id: 'badge',
    labelAr: 'شارة التمييز (Accent Badge)',
    slots: [
      { key: 'bgRole', labelAr: 'خلفية الشارة' },
      { key: 'textRole', labelAr: 'نص الشارة' },
      { key: 'borderRole', labelAr: 'حدود الشارة' },
    ],
  },
];

export const TARGET_STATES: Array<{ id: TargetStateId; labelAr: string }> = [
  { id: 'default', labelAr: 'الافتراضي (default)' },
  { id: 'hover', labelAr: 'التمرير (hover)' },
  { id: 'focus', labelAr: 'التركيز (focus)' },
  { id: 'active', labelAr: 'الضغط/التفعيل (active)' },
  { id: 'error', labelAr: 'الخطأ (error)' },
  { id: 'disabled', labelAr: 'التعطيل (disabled)' },
];

export const APPLICATION_SCOPES: Array<{
  id: ApplicationScopeKind;
  labelAr: string;
  descriptionAr: string;
}> = [
  {
    id: 'instance',
    labelAr: 'نسخة مكوّن واحدة',
    descriptionAr: 'تطبيق مقصور على العنصر والحالة المختارة فقط داخل المعاينة.',
  },
  {
    id: 'page',
    labelAr: 'صفحة واحدة',
    descriptionAr: 'تطبيق المتغيرات على الصفحة المصغّرة المختارة فقط دون بقية الصفحات.',
  },
  {
    id: 'design-system',
    labelAr: 'نظام تصميم محدد',
    descriptionAr: 'تطبيق السمة على حاوية نظام التصميم في الاستوديو وجاهز للتصدير.',
  },
  {
    id: 'gallery',
    labelAr: 'المعرض نفسه (تطبيق صريح)',
    descriptionAr: 'يطبّق المتغيرات على جذر المعرض المحلي فقط عند التأكيد ويمكن فصله فورًا.',
  },
];

/* ==========================================================================
   HEX Validation & WCAG 2.1 Contrast
   ========================================================================== */
const HEX_REGEX = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

export function isValidHex(input: string): boolean {
  return HEX_REGEX.test(input.trim());
}

export function normalizeHex(input: string): string | null {
  const trimmed = input.trim();
  if (!HEX_REGEX.test(trimmed)) return null;
  const raw = trimmed.slice(1).toUpperCase();
  if (raw.length === 3) {
    return `#${raw[0]}${raw[0]}${raw[1]}${raw[1]}${raw[2]}${raw[2]}`;
  }
  return `#${raw}`;
}

export function hexToRgb(hex: string): [number, number, number] {
  const normalized = normalizeHex(hex) ?? '#000000';
  const r = parseInt(normalized.slice(1, 3), 16);
  const g = parseInt(normalized.slice(3, 5), 16);
  const b = parseInt(normalized.slice(5, 7), 16);
  return [r, g, b];
}

export function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((c) => {
    const srgb = c / 255;
    return srgb <= 0.03928 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrastRatio(hexA: string, hexB: string): number {
  const lumA = relativeLuminance(hexA);
  const lumB = relativeLuminance(hexB);
  const bright = Math.max(lumA, lumB);
  const dark = Math.min(lumA, lumB);
  return Number(((bright + 0.05) / (dark + 0.05)).toFixed(2));
}

export interface ContrastCheckResult {
  id: string;
  labelAr: string;
  fgRole: SemanticRoleKey;
  bgRole: SemanticRoleKey;
  fgHex: string;
  bgHex: string;
  ratio: number;
  minimumRequired: number;
  passes: boolean;
}

export function evaluateThemeContrast(
  roles: Record<SemanticRoleKey, string>,
): ContrastCheckResult[] {
  const checks: Array<{
    id: string;
    labelAr: string;
    fgRole: SemanticRoleKey;
    bgRole: SemanticRoleKey;
    minimumRequired: number;
  }> = [
    { id: 'text-surface', labelAr: 'النص الأساسي فوق السطح', fgRole: 'text', bgRole: 'surface', minimumRequired: 4.5 },
    { id: 'muted-surface', labelAr: 'النص الثانوي فوق السطح', fgRole: 'textMuted', bgRole: 'surface', minimumRequired: 4.5 },
    { id: 'text-bg', labelAr: 'النص الأساسي فوق الخلفية', fgRole: 'text', bgRole: 'background', minimumRequired: 4.5 },
    { id: 'btn-primary', labelAr: 'نص الزر فوق الأساسي', fgRole: 'surface', bgRole: 'primary', minimumRequired: 4.5 },
    { id: 'accent-badge', labelAr: 'النص الأساسي فوق لون التمييز', fgRole: 'text', bgRole: 'accent', minimumRequired: 4.5 },
    { id: 'error-surface', labelAr: 'لون الخطأ فوق السطح', fgRole: 'error', bgRole: 'surface', minimumRequired: 4.5 },
    { id: 'success-surface', labelAr: 'لون النجاح فوق السطح', fgRole: 'success', bgRole: 'surface', minimumRequired: 4.5 },
  ];

  return checks.map((c) => {
    const fgHex = roles[c.fgRole];
    const bgHex = roles[c.bgRole];
    const ratio = contrastRatio(fgHex, bgHex);
    return {
      ...c,
      fgHex,
      bgHex,
      ratio,
      passes: ratio >= c.minimumRequired,
    };
  });
}

/* ==========================================================================
   Default Raw Tokens, Assignments & Official Presets
   ========================================================================== */
function defaultInstanceAssignments(): BrandTheme['instanceAssignments'] {
  return {
    button: {
      default: { bgRole: 'primary', textRole: 'surface', borderRole: 'primary' },
      hover: { bgRole: 'primaryStrong', textRole: 'surface', borderRole: 'primaryStrong' },
      focus: { bgRole: 'primary', textRole: 'surface', borderRole: 'focus' },
      active: { bgRole: 'accent', textRole: 'text', borderRole: 'accent' },
      error: { bgRole: 'error', textRole: 'surface', borderRole: 'error' },
      disabled: { bgRole: 'secondary', textRole: 'textMuted', borderRole: 'border' },
    },
    field: {
      default: { bgRole: 'surface', textRole: 'text', borderRole: 'border', focusRole: 'focus' },
      hover: { bgRole: 'surface', textRole: 'text', borderRole: 'primaryStrong', focusRole: 'focus' },
      focus: { bgRole: 'surface', textRole: 'text', borderRole: 'focus', focusRole: 'focus' },
      error: { bgRole: 'surface', textRole: 'text', borderRole: 'error', focusRole: 'error' },
      disabled: { bgRole: 'surfaceRaised', textRole: 'textMuted', borderRole: 'border', focusRole: 'border' },
    },
    card: {
      default: { bgRole: 'surface', textRole: 'text', borderRole: 'border', accentRole: 'accent' },
      hover: { bgRole: 'surfaceRaised', textRole: 'text', borderRole: 'primaryStrong', accentRole: 'accent' },
      focus: { bgRole: 'surface', textRole: 'text', borderRole: 'focus', accentRole: 'accent' },
      active: { bgRole: 'surfaceRaised', textRole: 'text', borderRole: 'accent', accentRole: 'accent' },
    },
    'metric-card': {
      default: { bgRole: 'surface', textRole: 'text', accentRole: 'accent', borderRole: 'border' },
      hover: { bgRole: 'surfaceRaised', textRole: 'text', accentRole: 'primary', borderRole: 'primary' },
    },
    badge: {
      default: { bgRole: 'accent', textRole: 'text', borderRole: 'accent' },
      hover: { bgRole: 'primary', textRole: 'surface', borderRole: 'primary' },
      error: { bgRole: 'error', textRole: 'surface', borderRole: 'error' },
    },
  };
}

function standardRoleMap(): RoleMappingMap {
  return {
    background: 'raw-bg',
    surface: 'raw-surface',
    surfaceRaised: 'raw-surface-raised',
    text: 'raw-text',
    textMuted: 'raw-text-muted',
    primary: 'raw-primary',
    primaryStrong: 'raw-primary-strong',
    secondary: 'raw-secondary',
    accent: 'raw-accent',
    success: 'raw-success',
    warning: 'raw-warning',
    error: 'raw-danger',
    border: 'raw-border',
    focus: 'raw-focus',
  };
}

/**
 * Preset 1: Official Kayan Default identity (preserves tokens/generated/kayan.css exact values).
 */
export function createKayanDefaultPreset(): BrandTheme {
  return {
    id: 'preset-kayan-default',
    nameAr: 'هوية الويب الحالية — كيان الافتراضية',
    slug: 'kayan-default',
    descriptionAr: 'الهوية الرسمية لنظام كيان من tokens/generated/kayan.css بدون تعديل غير مصرّح.',
    baseSystemId: 'kayan-default',
    isBuiltinPreset: true,
    rawTokens: [
      { id: 'raw-bg', labelAr: 'خلفية كيان', hexByMode: { light: '#F7FAF5', dark: '#101811' } },
      { id: 'raw-surface', labelAr: 'سطح كيان', hexByMode: { light: '#FFFFFF', dark: '#18231A' } },
      { id: 'raw-surface-raised', labelAr: 'سطح مرتفع', hexByMode: { light: '#FFFFFF', dark: '#213022' } },
      { id: 'raw-text', labelAr: 'حبر النص', hexByMode: { light: '#172019', dark: '#F2F7F1' } },
      { id: 'raw-text-muted', labelAr: 'نص خافت', hexByMode: { light: '#5F6B61', dark: '#B7C5B8' } },
      { id: 'raw-primary', labelAr: 'الأخضر المؤسسي', hexByMode: { light: '#1F3B22', dark: '#A8D5A8' } },
      { id: 'raw-primary-strong', labelAr: 'أخضر التفاعل', hexByMode: { light: '#315D36', dark: '#C7E8C7' } },
      { id: 'raw-secondary', labelAr: 'ثانوي هادئ', hexByMode: { light: '#D8E2D0', dark: '#334A36' } },
      { id: 'raw-accent', labelAr: 'ذهبي كيان المميّز', hexByMode: { light: '#F2D600', dark: '#F2D600' } },
      { id: 'raw-success', labelAr: 'نجاح', hexByMode: { light: '#18794E', dark: '#63D49B' } },
      { id: 'raw-warning', labelAr: 'تحذير', hexByMode: { light: '#9A6700', dark: '#F0B429' } },
      { id: 'raw-danger', labelAr: 'خطر', hexByMode: { light: '#C9372C', dark: '#FF8A80' } },
      { id: 'raw-border', labelAr: 'حدود', hexByMode: { light: '#D8E2D0', dark: '#3A503D' } },
      { id: 'raw-focus', labelAr: 'حلقة التركيز', hexByMode: { light: '#F2D600', dark: '#F2D600' } },
    ],
    rolesByMode: {
      light: standardRoleMap(),
      dark: standardRoleMap(),
    },
    pageOverrides: {},
    instanceAssignments: defaultInstanceAssignments(),
  };
}

/**
 * Preset 2: Separate sample identity defined in tokens/generated/kayan.css (`web-reference`).
 */
export function createWebReferencePreset(): BrandTheme {
  return {
    id: 'preset-web-reference',
    nameAr: 'مرجع الويب — السمة البنفسجية (العينة)',
    slug: 'web-reference',
    descriptionAr: 'هوية عينة منفصلة مستمدة من مرجع web-reference في tokens/generated/kayan.css.',
    baseSystemId: 'web-reference',
    isBuiltinPreset: true,
    rawTokens: [
      { id: 'raw-bg', labelAr: 'خلفية المرجع', hexByMode: { light: '#F7F8FC', dark: '#0B1020' } },
      { id: 'raw-surface', labelAr: 'سطح المرجع', hexByMode: { light: '#FFFFFF', dark: '#121A2F' } },
      { id: 'raw-surface-raised', labelAr: 'سطح مرتفع', hexByMode: { light: '#FFFFFF', dark: '#18233D' } },
      { id: 'raw-text', labelAr: 'حبر النص', hexByMode: { light: '#171A2B', dark: '#F5F7FF' } },
      { id: 'raw-text-muted', labelAr: 'نص خافت', hexByMode: { light: '#626B85', dark: '#AAB5CF' } },
      { id: 'raw-primary', labelAr: 'بنفسجي رئيسي', hexByMode: { light: '#6347E8', dark: '#7C5CFF' } },
      { id: 'raw-primary-strong', labelAr: 'بنفسجي تفاعلي', hexByMode: { light: '#7C5CFF', dark: '#A78BFA' } },
      { id: 'raw-secondary', labelAr: 'لافندر ناعم', hexByMode: { light: '#E9E5FF', dark: '#27224D' } },
      { id: 'raw-accent', labelAr: 'تمييز أرجواني', hexByMode: { light: '#A78BFA', dark: '#A78BFA' } },
      { id: 'raw-success', labelAr: 'نجاح زمردي', hexByMode: { light: '#159570', dark: '#34D399' } },
      { id: 'raw-warning', labelAr: 'تحذير عنبري', hexByMode: { light: '#B7791F', dark: '#FBBF24' } },
      { id: 'raw-danger', labelAr: 'خطر قرمزي', hexByMode: { light: '#D6455D', dark: '#FB7185' } },
      { id: 'raw-border', labelAr: 'حدود زرقاء', hexByMode: { light: '#DDE1F0', dark: '#2C3858' } },
      { id: 'raw-focus', labelAr: 'تركيز بنفسجي', hexByMode: { light: '#7C5CFF', dark: '#A78BFA' } },
    ],
    rolesByMode: {
      light: standardRoleMap(),
      dark: standardRoleMap(),
    },
    pageOverrides: {},
    instanceAssignments: defaultInstanceAssignments(),
  };
}

/**
 * Preset 3: Curated showcase Glass/Sky Obsidian preset matching Fluid showcase aesthetics.
 */
export function createObsidianSkyPreset(): BrandTheme {
  return {
    id: 'preset-obsidian-sky',
    nameAr: 'كيان أوبسيديان — سماوي زجاجي',
    slug: 'kayan-obsidian-sky',
    descriptionAr: 'سمة عالية التباين بدرجات الأوبسيديان والأزرق السماوي متوافقة مع البطاقات الزجاجية.',
    baseSystemId: 'kayan-obsidian-sky',
    isBuiltinPreset: true,
    rawTokens: [
      { id: 'raw-bg', labelAr: 'خلفية صافية', hexByMode: { light: '#F6F9FC', dark: '#080A0D' } },
      { id: 'raw-surface', labelAr: 'سطح زجاجي', hexByMode: { light: '#FFFFFF', dark: '#14171C' } },
      { id: 'raw-surface-raised', labelAr: 'سطح مرتفع', hexByMode: { light: '#EDF4FB', dark: '#1D222A' } },
      { id: 'raw-text', labelAr: 'أوبسيديان داكن', hexByMode: { light: '#111317', dark: '#F3F6FA' } },
      { id: 'raw-text-muted', labelAr: 'رمادي متوازن', hexByMode: { light: '#546170', dark: '#9CA8B6' } },
      { id: 'raw-primary', labelAr: 'أوبسيديان التفاعل', hexByMode: { light: '#111317', dark: '#6FC4FD' } },
      { id: 'raw-primary-strong', labelAr: 'سماوي عميق', hexByMode: { light: '#0369A1', dark: '#9AD8FF' } },
      { id: 'raw-secondary', labelAr: 'ثانوي سماوي خفيف', hexByMode: { light: '#E3F1FD', dark: '#1A2B3D' } },
      { id: 'raw-accent', labelAr: 'سماوي مشرق', hexByMode: { light: '#6FC4FD', dark: '#38BDF8' } },
      { id: 'raw-success', labelAr: 'نجاح', hexByMode: { light: '#0F7B50', dark: '#4ADE80' } },
      { id: 'raw-warning', labelAr: 'تحذير', hexByMode: { light: '#9A6700', dark: '#FBBF24' } },
      { id: 'raw-danger', labelAr: 'خطر', hexByMode: { light: '#C82333', dark: '#FB7185' } },
      { id: 'raw-border', labelAr: 'حدود دقيقة', hexByMode: { light: '#D4E1EE', dark: '#293240' } },
      { id: 'raw-focus', labelAr: 'حلقة سماوية', hexByMode: { light: '#0284C7', dark: '#6FC4FD' } },
    ],
    rolesByMode: {
      light: standardRoleMap(),
      dark: standardRoleMap(),
    },
    pageOverrides: {},
    instanceAssignments: defaultInstanceAssignments(),
  };
}

export function getFactoryPresetById(id: string): BrandTheme {
  if (id === 'preset-web-reference') return createWebReferencePreset();
  if (id === 'preset-obsidian-sky') return createObsidianSkyPreset();
  return createKayanDefaultPreset();
}

export function createInitialStudioWorkspace(): StudioWorkspaceState {
  const kayan = createKayanDefaultPreset();
  const webRef = createWebReferencePreset();
  const obsidian = createObsidianSkyPreset();
  return {
    schemaVersion: 2,
    activeThemeId: kayan.id,
    activePageId: 'page-store',
    activeComponentId: 'button',
    activeStateId: 'default',
    applicationScope: 'page',
    themes: [kayan, webRef, obsidian],
  };
}

/* ==========================================================================
   Precedence Resolution Engine:
   instance+state > page/preview > selected theme > design-system defaults
   ========================================================================== */
export interface ResolutionInput {
  theme: BrandTheme;
  mode: ThemeMode;
  pageId?: TargetPageId;
  componentId?: TargetComponentId;
  stateId?: TargetStateId;
  systemDefaults?: BrandTheme;
}

export interface ResolvedTokenResult {
  roles: Record<SemanticRoleKey, string>;
  roleRawSources: Record<SemanticRoleKey, string>;
  componentSlots: Record<TargetSlotKey, { role: SemanticRoleKey; hex: string }>;
  precedenceTrace: Array<{
    tier: 'system-default' | 'theme' | 'page' | 'instance-state';
    labelAr: string;
    active: boolean;
  }>;
}

function getRawHexLookup(theme: BrandTheme, mode: ThemeMode): Map<string, string> {
  const map = new Map<string, string>();
  for (const token of theme.rawTokens) {
    const valid = normalizeHex(token.hexByMode[mode]);
    if (valid) map.set(token.id, valid);
  }
  return map;
}

export function resolveBrandTokens({
  theme,
  mode,
  pageId,
  componentId,
  stateId = 'default',
  systemDefaults = createKayanDefaultPreset(),
}: ResolutionInput): ResolvedTokenResult {
  const defaultRaw = getRawHexLookup(systemDefaults, mode);
  const themeRaw = getRawHexLookup(theme, mode);

  const roles = {} as Record<SemanticRoleKey, string>;
  const roleRawSources = {} as Record<SemanticRoleKey, string>;

  // Tier 1 & Tier 2: Design-system defaults -> Selected theme semantic role mapping
  for (const roleKey of SEMANTIC_ROLE_KEYS) {
    const defRawId = systemDefaults.rolesByMode[mode][roleKey];
    const defHex = defaultRaw.get(defRawId) ?? '#111317';

    const themeRawId = theme.rolesByMode[mode]?.[roleKey];
    const themeHex = themeRawId ? themeRaw.get(themeRawId) : undefined;

    roles[roleKey] = themeHex ?? defHex;
    roleRawSources[roleKey] = themeRawId ?? defRawId;
  }

  // Tier 3: Page or preview override
  let hasPageOverride = false;
  if (pageId && theme.pageOverrides[pageId]?.[mode]) {
    const pageMap = theme.pageOverrides[pageId]![mode]!;
    for (const roleKey of SEMANTIC_ROLE_KEYS) {
      const overrideRawId = pageMap[roleKey];
      if (overrideRawId) {
        const resolved = themeRaw.get(overrideRawId) ?? defaultRaw.get(overrideRawId);
        if (resolved) {
          roles[roleKey] = resolved;
          roleRawSources[roleKey] = overrideRawId;
          hasPageOverride = true;
        }
      }
    }
  }

  // Tier 4: Component instance + selected state
  const fallbackSlots: Record<TargetSlotKey, SemanticRoleKey> = {
    bgRole: 'primary',
    textRole: 'surface',
    borderRole: 'border',
    focusRole: 'focus',
    accentRole: 'accent',
  };

  let hasInstanceOverride = false;
  const componentSlots = {} as Record<TargetSlotKey, { role: SemanticRoleKey; hex: string }>;
  const defaultCompMap = componentId ? theme.instanceAssignments[componentId]?.default : undefined;
  const stateCompMap =
    componentId && stateId !== 'default'
      ? theme.instanceAssignments[componentId]?.[stateId]
      : undefined;

  for (const slotKey of Object.keys(fallbackSlots) as TargetSlotKey[]) {
    const assignedRole =
      stateCompMap?.[slotKey] ?? defaultCompMap?.[slotKey] ?? fallbackSlots[slotKey];
    if (stateCompMap?.[slotKey] || defaultCompMap?.[slotKey]) {
      hasInstanceOverride = true;
    }
    componentSlots[slotKey] = {
      role: assignedRole,
      hex: roles[assignedRole],
    };
  }

  return {
    roles,
    roleRawSources,
    componentSlots,
    precedenceTrace: [
      { tier: 'instance-state', labelAr: '١. نسخة المكوّن والحالة المختارة', active: hasInstanceOverride },
      { tier: 'page', labelAr: '٢. تخصيص الصفحة / المعاينة', active: hasPageOverride },
      { tier: 'theme', labelAr: '٣. السمة المختارة', active: true },
      { tier: 'system-default', labelAr: '٤. افتراضيات نظام التصميم', active: true },
    ],
  };
}

/* ==========================================================================
   CSS Custom Properties Generation (Strictly Scoped — No Global Replacement)
   ========================================================================== */
export function buildScopedCssVariables(
  resolved: ResolvedTokenResult,
): Record<string, string> {
  const { roles } = resolved;
  return {
    '--k-color-background': roles.background,
    '--k-color-surface': roles.surface,
    '--k-color-surface-raised': roles.surfaceRaised,
    '--k-color-text': roles.text,
    '--k-color-text-muted': roles.textMuted,
    '--k-color-primary': roles.primary,
    '--k-color-primary-strong': roles.primaryStrong,
    '--k-color-secondary': roles.secondary,
    '--k-color-accent': roles.accent,
    '--k-color-success': roles.success,
    '--k-color-warning': roles.warning,
    '--k-color-danger': roles.error,
    '--k-color-border': roles.border,
    '--k-color-focus': roles.focus,
    '--fluid-accent': roles.accent,
    '--fluid-on-accent': roles.text,
    '--fluid-surface': roles.surface,
    '--fluid-surface-2': roles.surfaceRaised,
    '--fluid-text': roles.text,
    '--fluid-text-2': roles.textMuted,
    '--fluid-border': roles.border,
    '--fluid-focus': roles.focus,
    '--fl-page': roles.background,
    '--fl-surface': roles.surface,
    '--fl-surface-2': roles.surfaceRaised,
    '--fl-text': roles.text,
    '--fl-text-body': roles.text,
    '--fl-text-muted': roles.textMuted,
    '--fl-border': roles.border,
    '--fl-action': roles.primary,
    '--fl-on-action': roles.surface,
    '--fl-accent-pill': roles.accent,
    '--fl-on-accent-pill': roles.text,
  };
}

export function buildComponentInstanceVariables(
  theme: BrandTheme,
  mode: ThemeMode,
  pageId: TargetPageId,
  componentId: TargetComponentId,
  stateId: TargetStateId,
): Record<string, string> {
  const res = resolveBrandTokens({ theme, mode, pageId, componentId, stateId });
  return {
    '--ks-slot-bg': res.componentSlots.bgRole.hex,
    '--ks-slot-text': res.componentSlots.textRole.hex,
    '--ks-slot-border': res.componentSlots.borderRole.hex,
    '--ks-slot-focus': res.componentSlots.focusRole.hex,
    '--ks-slot-accent': res.componentSlots.accentRole.hex,
  };
}

/* ==========================================================================
   Pre-Apply Impact Preview
   ========================================================================== */
export interface ScopeImpactChange {
  role: SemanticRoleKey;
  labelAr: string;
  beforeHex: string;
  afterHex: string;
  linkedElementsAr: string[];
}

export interface ScopeImpactSummary {
  scope: ApplicationScopeKind;
  changedRoles: ScopeImpactChange[];
  contrastChecks: ContrastCheckResult[];
  failingContrastCount: number;
}

const ROLE_ELEMENT_LINKS_AR: Record<SemanticRoleKey, string[]> = {
  background: ['خلفية الصفحة والحاوية'],
  surface: ['البطاقات', 'حقول الإدخال', 'أسطح اللوحات'],
  surfaceRaised: ['البطاقات البارزة', 'أسطح الحالات الثانوية'],
  text: ['العناوين', 'النص الأساسي'],
  textMuted: ['الأوصاف', 'العناوين المساعدة'],
  primary: ['الأزرار الأساسية', 'الروابط النشطة'],
  primaryStrong: ['حالة التمرير على الأزرار الأساسية'],
  secondary: ['الأزرار الثانوية', 'الخلفيات الهادئة'],
  accent: ['شارات التمييز المرتبطة بـ accent', 'مؤشر التحديد والرسوم المرتبطة'],
  success: ['تنبيهات النجاح', 'مؤشرات النمو الإيجابية'],
  warning: ['شارات المراجعة والتحذير'],
  error: ['حقول الخطأ', 'أزرار الخطر'],
  border: ['حدود البطاقات والحقول'],
  focus: ['إطار التركيز بلوحة المفاتيح'],
};

export function computeScopeImpactDiff(params: {
  draftTheme: BrandTheme;
  baselineTheme: BrandTheme;
  mode: ThemeMode;
  scope: ApplicationScopeKind;
  pageId: TargetPageId;
  componentId: TargetComponentId;
  stateId: TargetStateId;
}): ScopeImpactSummary {
  const { draftTheme, baselineTheme, mode, scope, pageId, componentId, stateId } = params;
  const effectivePage = scope === 'page' ? pageId : undefined;
  const afterResolved = resolveBrandTokens({
    theme: draftTheme,
    mode,
    pageId: effectivePage,
    componentId,
    stateId,
  });
  const beforeResolved = resolveBrandTokens({
    theme: baselineTheme,
    mode,
    pageId: effectivePage,
    componentId,
    stateId,
  });

  const changedRoles: ScopeImpactChange[] = [];
  for (const meta of SEMANTIC_ROLE_METADATA) {
    const beforeHex = beforeResolved.roles[meta.key];
    const afterHex = afterResolved.roles[meta.key];
    if (beforeHex !== afterHex) {
      changedRoles.push({
        role: meta.key,
        labelAr: meta.labelAr,
        beforeHex,
        afterHex,
        linkedElementsAr: ROLE_ELEMENT_LINKS_AR[meta.key],
      });
    }
  }

  const contrastChecks = evaluateThemeContrast(afterResolved.roles);
  const failingContrastCount = contrastChecks.filter((c) => !c.passes).length;

  return {
    scope,
    changedRoles,
    contrastChecks,
    failingContrastCount,
  };
}

/* ==========================================================================
   CSS Export for Selected Theme
   ========================================================================== */
export function exportThemeAsCss(theme: BrandTheme): string {
  const safeSlug = theme.slug.replace(/[^a-zA-Z0-9_-]/g, '-') || 'custom-theme';
  const renderBlock = (selector: string, vars: Record<string, string>) => {
    const lines = Object.entries(vars).map(([k, v]) => `  ${k}: ${v};`);
    return `${selector} {\n${lines.join('\n')}\n}`;
  };

  const lightResolved = resolveBrandTokens({ theme, mode: 'light' });
  const darkResolved = resolveBrandTokens({ theme, mode: 'dark' });

  const chunks: string[] = [
    `/* Kayan-UI Brand Studio — ${theme.nameAr} (${safeSlug}) */`,
    renderBlock(`[data-kayan-brand="${safeSlug}"][data-kayan-mode="light"]`, buildScopedCssVariables(lightResolved)),
    renderBlock(`[data-kayan-brand="${safeSlug}"][data-kayan-mode="dark"]`, buildScopedCssVariables(darkResolved)),
  ];

  for (const page of TARGET_PAGES) {
    for (const mode of ['light', 'dark'] as ThemeMode[]) {
      const overrideMap = theme.pageOverrides[page.id]?.[mode];
      if (overrideMap && Object.keys(overrideMap).length > 0) {
        const pageResolved = resolveBrandTokens({ theme, mode, pageId: page.id });
        const vars: Record<string, string> = {};
        for (const role of Object.keys(overrideMap) as SemanticRoleKey[]) {
          const meta = SEMANTIC_ROLE_METADATA.find((m) => m.key === role);
          for (const cssVar of meta?.cssVars ?? []) {
            vars[cssVar] = pageResolved.roles[role];
          }
        }
        chunks.push(
          renderBlock(
            `[data-kayan-brand="${safeSlug}"][data-kayan-mode="${mode}"] [data-kayan-page="${page.id}"]`,
            vars,
          ),
        );
      }
    }
  }

  for (const comp of TARGET_COMPONENTS) {
    const stateMap = theme.instanceAssignments[comp.id];
    if (!stateMap) continue;
    for (const state of TARGET_STATES) {
      if (!stateMap[state.id]) continue;
      for (const mode of ['light', 'dark'] as ThemeMode[]) {
        const vars = buildComponentInstanceVariables(theme, mode, 'page-store', comp.id, state.id);
        chunks.push(
          renderBlock(
            `[data-kayan-brand="${safeSlug}"][data-kayan-mode="${mode}"] [data-kayan-component="${comp.id}"][data-kayan-state="${state.id}"]`,
            vars,
          ),
        );
      }
    }
  }

  return chunks.join('\n\n') + '\n';
}

/* ==========================================================================
   Schema-Validated JSON Export & Import
   ========================================================================== */
export function exportBrandDocument(
  draft: StudioDraftRecord,
): BrandExportDocument {
  return {
    schemaVersion: 2,
    exportedAt: new Date().toISOString(),
    source: 'kayan-ui-brand-studio-local',
    draftName: draft.name,
    draftVersion: draft.version,
    workspace: JSON.parse(JSON.stringify(draft.workspace)) as StudioWorkspaceState,
  };
}

export type ImportValidationResult =
  | { ok: true; data: BrandExportDocument }
  | { ok: false; errors: string[] };

export function validateImportedBrandDocument(rawInput: unknown): ImportValidationResult {
  const errors: string[] = [];
  if (!rawInput || typeof rawInput !== 'object' || Array.isArray(rawInput)) {
    return { ok: false, errors: ['الملف يجب أن يكون كائن JSON صالحًا.'] };
  }

  const doc = rawInput as Record<string, unknown>;
  if (doc.schemaVersion !== 2) {
    errors.push('إصدار المخطط غير مدعوم (المطلوب schemaVersion: 2).');
  }

  if (typeof doc.draftName !== 'string' || doc.draftName.trim().length === 0) {
    errors.push('حقل اسم المسودة (draftName) مفقود أو فارغ.');
  }

  const ws = doc.workspace as Record<string, unknown> | undefined;
  if (!ws || typeof ws !== 'object') {
    errors.push('كائن مساحة العمل (workspace) مفقود.');
    return { ok: false, errors };
  }

  if (ws.schemaVersion !== 2) {
    errors.push('إصدار مساحة العمل يجب أن يساوي 2.');
  }

  if (!Array.isArray(ws.themes) || ws.themes.length === 0) {
    errors.push('يجب أن تحتوي السمة المصدّرة على سمة واحدة على الأقل داخل themes[].');
    return { ok: false, errors };
  }

  const validRoleSet = new Set<string>(SEMANTIC_ROLE_KEYS);

  ws.themes.forEach((themeObj, tIdx) => {
    if (!themeObj || typeof themeObj !== 'object') {
      errors.push(`السمة رقم ${tIdx + 1} غير صالحة.`);
      return;
    }
    const theme = themeObj as Record<string, unknown>;
    if (typeof theme.id !== 'string' || !theme.id.trim()) {
      errors.push(`معرّف السمة رقم ${tIdx + 1} مفقود.`);
    }
    if (typeof theme.nameAr !== 'string' || !theme.nameAr.trim()) {
      errors.push(`اسم السمة رقم ${tIdx + 1} مفقود.`);
    }
    if (!Array.isArray(theme.rawTokens) || theme.rawTokens.length === 0) {
      errors.push(`السمة «${String(theme.nameAr ?? tIdx + 1)}» تفتقد القيم الخام (rawTokens).`);
    } else {
      const rawIds = new Set<string>();
      for (const rt of theme.rawTokens) {
        if (!rt || typeof rt !== 'object') {
          errors.push('قيمة لون خام غير صالحة.');
          continue;
        }
        const entry = rt as Record<string, unknown>;
        if (typeof entry.id !== 'string' || !entry.id.trim()) {
          errors.push('معرّف لون خام مفقود.');
          continue;
        }
        rawIds.add(entry.id);
        const hbm = entry.hexByMode as Record<string, unknown> | undefined;
        if (!hbm || typeof hbm.light !== 'string' || !isValidHex(hbm.light)) {
          errors.push(`قيمة HEX للوضع الفاتح في «${entry.id}» غير صالحة.`);
        }
        if (!hbm || typeof hbm.dark !== 'string' || !isValidHex(hbm.dark)) {
          errors.push(`قيمة HEX للوضع الداكن في «${entry.id}» غير صالحة.`);
        }
      }

      const rbm = theme.rolesByMode as Record<string, unknown> | undefined;
      for (const mode of ['light', 'dark'] as const) {
        const roleMap = rbm?.[mode] as Record<string, unknown> | undefined;
        if (!roleMap || typeof roleMap !== 'object') {
          errors.push(`خريطة الأدوار للوضع ${mode === 'light' ? 'الفاتح' : 'الداكن'} مفقودة.`);
          continue;
        }
        for (const roleKey of SEMANTIC_ROLE_KEYS) {
          const refId = roleMap[roleKey];
          if (typeof refId !== 'string' || !rawIds.has(refId)) {
            errors.push(`الدور «${roleKey}» في الوضع ${mode} يشير إلى قيمة خام غير موجودة.`);
          }
        }
      }
    }

    if (theme.pageOverrides && typeof theme.pageOverrides === 'object') {
      for (const [, modesObj] of Object.entries(theme.pageOverrides as Record<string, unknown>)) {
        if (!modesObj || typeof modesObj !== 'object') continue;
        for (const [, mapObj] of Object.entries(modesObj as Record<string, unknown>)) {
          if (!mapObj || typeof mapObj !== 'object') continue;
          for (const roleKey of Object.keys(mapObj as Record<string, unknown>)) {
            if (!validRoleSet.has(roleKey)) {
              errors.push(`تخصيص الصفحة يحتوي على دور غير معروف: ${roleKey}.`);
            }
          }
        }
      }
    }
  });

  if (errors.length > 0) {
    return { ok: false, errors: errors.slice(0, 8) };
  }

  return { ok: true, data: rawInput as BrandExportDocument };
}
