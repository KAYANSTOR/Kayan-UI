import { WEB_REGISTRY, type ResolvedWebEntry } from '../registry/webRegistry';
import { normalizeHex, type ThemeMode } from '../studio/brandStudioModel';

export const COMPOSER_SCHEMA_VERSION = 3 as const;
export const COMPOSER_STORAGE_KEY = 'kayan-phase8-composer-v3';
export const PENDING_ADD_STORAGE_KEY = 'kayan-phase8-pending-add';

export type ComposerShadowPreset = 'none' | 'soft' | 'elevated' | 'crisp';
export type ComposerEffectPreset = 'none' | 'glass' | 'spotlight' | 'gradient-ring';
export type ComposerShapePreset = 'standard' | 'rounded' | 'pill-accent' | 'sharp';
export type ComposerMotionPreset = 'standard' | 'snappy' | 'gentle' | 'reduced';
export type ComposerViewport = 'desktop' | 'tablet' | 'mobile';

export interface DesignSystemRules {
  radiusPx: number;
  borderWidthPx: number;
  shadow: ComposerShadowPreset;
  motion: ComposerMotionPreset;
  density: 'compact' | 'comfortable' | 'spacious';
  allowedVariants: string[];
}

export interface DesignSystemPalette {
  background: string;
  surface: string;
  text: string;
  textMuted: string;
  primary: string;
  accent: string;
  border: string;
}

export interface DesignSystemProfile {
  id: string;
  slug: string;
  nameAr: string;
  enName: string;
  summaryAr: string;
  approved: boolean;
  isBuiltin: boolean;
  version: number;
  sourceSystemId?: string;
  paletteByMode: Record<ThemeMode, DesignSystemPalette>;
  rules: DesignSystemRules;
  featuredComponentIds: string[];
}

export interface ScopedInstanceStyle {
  radiusPx?: number;
  borderWidthPx?: number;
  shadow?: ComposerShadowPreset;
  effect?: ComposerEffectPreset;
  shape?: ComposerShapePreset;
  motion?: ComposerMotionPreset;
  accentOverrideHex?: string;
  surfaceOverrideHex?: string;
}

export interface ComposerBlock {
  instanceId: string;
  componentId: string;
  componentVersion: string;
  labelAr: string;
  state: 'default' | 'hover' | 'focus' | 'loading' | 'disabled';
  labProps: Record<string, string | number | boolean>;
  scopedStyle: ScopedInstanceStyle;
}

export interface PageBrandOverride {
  accentHex?: string;
  primaryHex?: string;
  surfaceHex?: string;
  borderHex?: string;
}

export interface PageComposition {
  id: string;
  nameAr: string;
  version: number;
  updatedAt: string;
  designSystemId: string;
  pageBrandOverride: PageBrandOverride;
  blocks: ComposerBlock[];
}

export interface ComposerPersistedState {
  schemaVersion: typeof COMPOSER_SCHEMA_VERSION;
  activePageId: string;
  designSystems: DesignSystemProfile[];
  pages: PageComposition[];
}

export const DESIGN_SYSTEM_VS_TEMPLATE_COMPARISON = [
  {
    aspectAr: 'الغرض الأساسي',
    designSystemAr: 'يحدّد الهوية اللونية وقواعد الحواف والظلال والحركة والأنماط المسموحة عبر نفس المكوّنات.',
    pageTemplateAr: 'يجمع صفحات وأقسامًا محددة المحتوى لسيناريو معيّن (تسويق، لوحة، متجر).',
  },
  {
    aspectAr: 'تأثير التبديل',
    designSystemAr: 'تبديل نظام التصميم يغيّر مظهر كل المكوّنات فورًا دون فقدان البنية أو المحتوى أو الحالة.',
    pageTemplateAr: 'تبديل القالب يغيّر تخطيط الصفحة والمحتوى والمكوّنات المستخدمة.',
  },
  {
    aspectAr: 'آلية التعديل الآمن',
    designSystemAr: 'يتطلب «نسخ النظام» قبل تعديل أي نظام معتمد، وتُحفظ المسودات محليًا دون نشر تلقائي.',
    pageTemplateAr: 'يُنسخ قسم منفرد أو تُعدّل الصفحة داخل مؤلف الصفحات كوصفة JSON.',
  },
];

export const BUILTIN_DESIGN_SYSTEMS: DesignSystemProfile[] = [
  {
    id: 'ds-kayan-base',
    slug: 'kayan-base',
    nameAr: 'كيان الأساسي',
    enName: 'Kayan Base',
    summaryAr: 'النظام المعتمد للواجهات العربية العامة: توازن بين الوضوح الطباعي والحواف المرنة.',
    approved: true,
    isBuiltin: true,
    version: 1,
    paletteByMode: {
      light: {
        background: '#F8FAFC',
        surface: '#FFFFFF',
        text: '#0F172A',
        textMuted: '#475569',
        primary: '#0F172A',
        accent: '#0284C7',
        border: '#CBD5E1',
      },
      dark: {
        background: '#0B1120',
        surface: '#111827',
        text: '#F8FAFC',
        textMuted: '#94A3B8',
        primary: '#E2E8F0',
        accent: '#38BDF8',
        border: '#334155',
      },
    },
    rules: {
      radiusPx: 14,
      borderWidthPx: 1,
      shadow: 'soft',
      motion: 'standard',
      density: 'comfortable',
      allowedVariants: ['primary', 'secondary', 'outline', 'ghost'],
    },
    featuredComponentIds: ['button', 'field', 'card', 'metric-card'],
  },
  {
    id: 'ds-commerce',
    slug: 'kayan-commerce',
    nameAr: 'نظام التجارة',
    enName: 'Commerce System',
    summaryAr: 'نظام مخصص للمتاجر وصفحات الشراء: زوايا أوسع، تباين دافئ وزمردي لإبراز قرار الشراء.',
    approved: true,
    isBuiltin: true,
    version: 1,
    paletteByMode: {
      light: {
        background: '#FAFAF9',
        surface: '#FFFFFF',
        text: '#1C1917',
        textMuted: '#57534E',
        primary: '#065F46',
        accent: '#047857',
        border: '#D6D3D1',
      },
      dark: {
        background: '#0C1412',
        surface: '#13201C',
        text: '#F5F5F4',
        textMuted: '#A8A29E',
        primary: '#10B981',
        accent: '#34D399',
        border: '#2A4038',
      },
    },
    rules: {
      radiusPx: 20,
      borderWidthPx: 1,
      shadow: 'elevated',
      motion: 'gentle',
      density: 'spacious',
      allowedVariants: ['primary', 'outline', 'ghost'],
    },
    featuredComponentIds: ['button', 'field', 'card', 'metric-card'],
  },
  {
    id: 'ds-dashboard',
    slug: 'kayan-dashboard',
    nameAr: 'نظام لوحات البيانات',
    enName: 'Dashboard System',
    summaryAr: 'كثافة معلوماتية منضبطة وحواف هندسية دقيقة مع إبراز أزرق نيلي للعمليات والجداول.',
    approved: true,
    isBuiltin: true,
    version: 1,
    paletteByMode: {
      light: {
        background: '#F1F5F9',
        surface: '#FFFFFF',
        text: '#0F172A',
        textMuted: '#475569',
        primary: '#1D4ED8',
        accent: '#4F46E5',
        border: '#CBD5E1',
      },
      dark: {
        background: '#090D1A',
        surface: '#11182C',
        text: '#F1F5F9',
        textMuted: '#94A3B8',
        primary: '#60A5FA',
        accent: '#818CF8',
        border: '#273452',
      },
    },
    rules: {
      radiusPx: 8,
      borderWidthPx: 1,
      shadow: 'crisp',
      motion: 'snappy',
      density: 'compact',
      allowedVariants: ['primary', 'secondary', 'outline'],
    },
    featuredComponentIds: ['button', 'field', 'card', 'metric-card'],
  },
];

export function cloneDesignSystem(sys: DesignSystemProfile): DesignSystemProfile {
  return JSON.parse(JSON.stringify(sys));
}

export function duplicateDesignSystem(
  source: DesignSystemProfile,
  customNameAr?: string,
): DesignSystemProfile {
  const copy = cloneDesignSystem(source);
  const stamp = Date.now().toString(36);
  copy.id = `ds-draft-${source.slug}-${stamp}`;
  copy.slug = `${source.slug}-draft-${stamp.slice(-4)}`;
  copy.nameAr = customNameAr?.trim() || `${source.nameAr} (نسخة مسودة)`;
  copy.enName = `${source.enName} Draft`;
  copy.approved = false;
  copy.isBuiltin = false;
  copy.version = 1;
  copy.sourceSystemId = source.id;
  return copy;
}

export function getLiveComposableEntries(): ResolvedWebEntry[] {
  return WEB_REGISTRY.entries.filter((e) => e.previewStatus === 'live');
}

export function createComposerBlock(
  componentId: string,
  instanceSuffix?: string,
): ComposerBlock | null {
  const entry = WEB_REGISTRY.byId.get(componentId);
  if (!entry || entry.previewStatus !== 'live') return null;
  return {
    instanceId: `blk-${componentId}-${instanceSuffix ?? Math.random().toString(36).slice(2, 7)}`,
    componentId: entry.record.id,
    componentVersion: '1.0.0',
    labelAr: entry.meta.titleAr,
    state: 'default',
    labProps: { ...(entry.meta.defaultLab ?? {}) },
    scopedStyle: {},
  };
}

export function createInitialComposerState(): ComposerPersistedState {
  const starterBlocks = [
    createComposerBlock('metric-card', 'seed1'),
    createComposerBlock('card', 'seed2'),
    createComposerBlock('button', 'seed3'),
  ].filter((b): b is ComposerBlock => b !== null);

  return {
    schemaVersion: COMPOSER_SCHEMA_VERSION,
    activePageId: 'page-kayan-starter',
    designSystems: BUILTIN_DESIGN_SYSTEMS.map(cloneDesignSystem),
    pages: [
      {
        id: 'page-kayan-starter',
        nameAr: 'صفحة مجمّعة أولى',
        version: 1,
        updatedAt: new Date().toISOString(),
        designSystemId: 'ds-kayan-base',
        pageBrandOverride: {},
        blocks: starterBlocks,
      },
    ],
  };
}

export function reorderBlocks(
  blocks: ComposerBlock[],
  fromIndex: number,
  toIndex: number,
): ComposerBlock[] {
  if (
    fromIndex < 0 ||
    toIndex < 0 ||
    fromIndex >= blocks.length ||
    toIndex >= blocks.length ||
    fromIndex === toIndex
  ) {
    return blocks;
  }
  const next = [...blocks];
  const [moved] = next.splice(fromIndex, 1);
  next.splice(toIndex, 0, moved);
  return next;
}

export function duplicateBlockAt(blocks: ComposerBlock[], index: number): ComposerBlock[] {
  const target = blocks[index];
  if (!target) return blocks;
  const copy: ComposerBlock = {
    ...JSON.parse(JSON.stringify(target)),
    instanceId: `blk-${target.componentId}-${Date.now().toString(36).slice(-5)}`,
    labelAr: `${target.labelAr} (نسخة)`,
  };
  const next = [...blocks];
  next.splice(index + 1, 0, copy);
  return next;
}

export function shadowPresetToCss(shadow: ComposerShadowPreset): string {
  switch (shadow) {
    case 'none':
      return 'none';
    case 'soft':
      return '0 8px 22px -14px rgba(15, 23, 42, 0.22)';
    case 'elevated':
      return '0 18px 36px -18px rgba(15, 23, 42, 0.32)';
    case 'crisp':
      return '0 2px 0 0 rgba(15, 23, 42, 0.14), 0 6px 14px -10px rgba(15, 23, 42, 0.2)';
  }
}

export function motionPresetToDurationMs(motion: ComposerMotionPreset): number {
  switch (motion) {
    case 'reduced':
      return 0;
    case 'snappy':
      return 140;
    case 'standard':
      return 240;
    case 'gentle':
      return 380;
  }
}

export function resolvePageScopedCssVars(
  system: DesignSystemProfile,
  mode: ThemeMode,
  pageOverride: PageBrandOverride = {},
): Record<string, string> {
  const p = system.paletteByMode[mode];
  const accent = pageOverride.accentHex || p.accent;
  const primary = pageOverride.primaryHex || p.primary;
  const surface = pageOverride.surfaceHex || p.surface;
  const border = pageOverride.borderHex || p.border;

  return {
    '--k-color-background': p.background,
    '--k-color-surface': surface,
    '--k-color-surface-raised': surface,
    '--k-color-text': p.text,
    '--k-color-text-muted': p.textMuted,
    '--k-color-primary': primary,
    '--k-color-primary-strong': primary,
    '--k-color-accent': accent,
    '--k-color-border': border,
    '--k-color-focus': accent,
    '--fluid-surface': surface,
    '--fluid-text': p.text,
    '--fluid-text-2': p.textMuted,
    '--fluid-accent': accent,
    '--fluid-border': border,
    '--p8-radius': `${system.rules.radiusPx}px`,
    '--p8-border-width': `${system.rules.borderWidthPx}px`,
    '--p8-shadow': shadowPresetToCss(system.rules.shadow),
    '--p8-motion-ms': `${motionPresetToDurationMs(system.rules.motion)}ms`,
  };
}

export function resolveBlockScopedCssVars(
  system: DesignSystemProfile,
  style: ScopedInstanceStyle,
): Record<string, string> {
  const vars: Record<string, string> = {};
  const radius =
    style.shape === 'sharp'
      ? 2
      : style.shape === 'pill-accent'
        ? 26
        : style.shape === 'rounded'
          ? 20
          : style.radiusPx ?? system.rules.radiusPx;
  vars['--p8-block-radius'] = `${radius}px`;
  if (typeof style.borderWidthPx === 'number') {
    vars['--p8-block-border-width'] = `${style.borderWidthPx}px`;
  }
  if (style.shadow) {
    vars['--p8-block-shadow'] = shadowPresetToCss(style.shadow);
  }
  if (style.motion) {
    vars['--p8-motion-ms'] = `${motionPresetToDurationMs(style.motion)}ms`;
  }
  if (style.accentOverrideHex) {
    vars['--k-color-accent'] = style.accentOverrideHex;
    vars['--k-color-primary'] = style.accentOverrideHex;
    vars['--fluid-accent'] = style.accentOverrideHex;
  }
  if (style.surfaceOverrideHex) {
    vars['--k-color-surface'] = style.surfaceOverrideHex;
    vars['--fluid-surface'] = style.surfaceOverrideHex;
  }
  return vars;
}

export interface ExportedCompositionRecipe {
  schemaVersion: typeof COMPOSER_SCHEMA_VERSION;
  exportedAt: string;
  note: string;
  designSystem: DesignSystemProfile;
  page: PageComposition;
}

export function exportCompositionRecipe(
  page: PageComposition,
  system: DesignSystemProfile,
): ExportedCompositionRecipe {
  return {
    schemaVersion: COMPOSER_SCHEMA_VERSION,
    exportedAt: new Date().toISOString(),
    note: 'Kayan-UI scoped page recipe (local structured JSON — never executed as code).',
    designSystem: cloneDesignSystem(system),
    page: JSON.parse(JSON.stringify(page)),
  };
}

export function exportCompositionCss(
  page: PageComposition,
  system: DesignSystemProfile,
): string {
  const lightVars = resolvePageScopedCssVars(system, 'light', page.pageBrandOverride);
  const darkVars = resolvePageScopedCssVars(system, 'dark', page.pageBrandOverride);
  const lines: string[] = [
    `/* Kayan-UI Scoped Page CSS — ${page.nameAr} (${system.enName}) */`,
    `[data-kayan-page="${page.id}"] {`,
    ...Object.entries(lightVars).map(([k, v]) => `  ${k}: ${v};`),
    `}`,
    ``,
    `[data-kayan-mode="dark"] [data-kayan-page="${page.id}"],`,
    `[data-kayan-page="${page.id}"][data-kayan-mode="dark"] {`,
    ...Object.entries(darkVars).map(([k, v]) => `  ${k}: ${v};`),
    `}`,
  ];

  for (const blk of page.blocks) {
    const instVars = resolveBlockScopedCssVars(system, blk.scopedStyle);
    if (Object.keys(instVars).length > 0) {
      lines.push(``);
      lines.push(`[data-kayan-instance="${blk.instanceId}"] {`);
      for (const [k, v] of Object.entries(instVars)) {
        lines.push(`  ${k}: ${v};`);
      }
      lines.push(`}`);
    }
  }
  return lines.join('\n');
}

export function exportCompositionReactSample(
  page: PageComposition,
  system: DesignSystemProfile,
): { code: string; declaredDependencies: string[] } {
  const deps = new Set<string>(['react', '@kayan-ui/web']);
  const imports = new Set<string>();
  const bodyLines: string[] = [];

  for (const blk of page.blocks) {
    const entry = WEB_REGISTRY.byId.get(blk.componentId);
    if (entry) {
      for (const dep of entry.dependencies) deps.add(dep);
      const symbol = entry.componentKey || entry.record.name.replace(/\s+/g, '');
      imports.add(symbol);
      bodyLines.push(
        `        {/* ${blk.labelAr} (${blk.componentId} v${blk.componentVersion}) · state=${blk.state} */}`,
        `        <div data-kayan-instance="${blk.instanceId}">`,
        `          <${symbol} />`,
        `        </div>`,
      );
    }
  }

  const declaredDependencies = Array.from(deps);
  const importList = Array.from(imports).join(', ') || 'KayanCard';
  const code = `/**
 * Kayan-UI React/TSX Page Sample — ${page.nameAr}
 * Design System: ${system.nameAr} (${system.id} v${system.version})
 * Declared Dependencies: ${declaredDependencies.join(', ')}
 * Note: Scoped React sample only (requires your existing host app & scoped CSS).
 */
import React from 'react';
import { ${importList} } from '@kayan-ui/web';

export function ComposedKayanPage() {
  return (
    <main dir="rtl" data-kayan-page="${page.id}" data-design-system="${system.slug}">
      <div className="kayan-composed-stack">
${bodyLines.join('\n') || '        {/* أضف مكوّنات من السجل الموحّد */}'}
      </div>
    </main>
  );
}
`;
  return { code, declaredDependencies };
}

const UNSAFE_PAYLOAD_PATTERN = /<\s*script|javascript:|on[a-z]+\s*=|<\s*style|<\s*iframe/i;

function containsUnsafeString(value: unknown): boolean {
  if (typeof value === 'string') return UNSAFE_PAYLOAD_PATTERN.test(value);
  if (Array.isArray(value)) return value.some(containsUnsafeString);
  if (value && typeof value === 'object') {
    return Object.values(value).some(containsUnsafeString);
  }
  return false;
}

export function validateImportedComposition(
  raw: unknown,
): { ok: true; data: ExportedCompositionRecipe } | { ok: false; errors: string[] } {
  const errors: string[] = [];
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { ok: false, errors: ['يجب أن يكون الملف كائن JSON صالحًا.'] };
  }
  if (containsUnsafeString(raw)) {
    return {
      ok: false,
      errors: [
        'تم رفض الاستيراد لأسباب أمنية: يحتوي الملف على نصوص HTML/JS غير مصرح بها (لا يُقبل كود خام بديلًا عن القيم المنظّمة).',
      ],
    };
  }

  const doc = raw as Record<string, unknown>;
  if (doc.schemaVersion !== COMPOSER_SCHEMA_VERSION) {
    errors.push(`إصدار المخطط غير مطابق (المتوقع schemaVersion: ${COMPOSER_SCHEMA_VERSION}).`);
  }

  const ds = doc.designSystem as DesignSystemProfile | undefined;
  if (!ds || typeof ds !== 'object' || typeof ds.id !== 'string' || !ds.paletteByMode?.light || !ds.paletteByMode?.dark) {
    errors.push('حقل designSystem غير مكتمل أو يفتقد قيم الوضعين الفاتح والداكن.');
  } else {
    for (const mode of ['light', 'dark'] as const) {
      const pal = ds.paletteByMode[mode];
      for (const key of ['background', 'surface', 'text', 'primary', 'accent', 'border'] as const) {
        if (!normalizeHex(String(pal[key] ?? ''))) {
          errors.push(`قيمة HEX غير صالحة في النظام (${mode}.${key}).`);
        }
      }
    }
  }

  const page = doc.page as PageComposition | undefined;
  if (!page || typeof page !== 'object' || typeof page.id !== 'string' || !Array.isArray(page.blocks)) {
    errors.push('حقل page غير صالح أو يفتقد مصفوفة blocks.');
  } else {
    if (page.pageBrandOverride) {
      for (const [k, v] of Object.entries(page.pageBrandOverride)) {
        if (v !== undefined && v !== '' && !normalizeHex(String(v))) {
          errors.push(`تخصيص الصفحة (${k}) يجب أن يكون قيمة HEX صالحة.`);
        }
      }
    }
    for (const blk of page.blocks) {
      if (!blk || typeof blk.componentId !== 'string' || typeof blk.instanceId !== 'string') {
        errors.push('أحد العناصر داخل blocks يفتقد componentId أو instanceId.');
        continue;
      }
      const regEntry = WEB_REGISTRY.byId.get(blk.componentId);
      if (!regEntry) {
        errors.push(`المعرّف «${blk.componentId}» غير موجود في سجل الويب الموحّد (WEB_REGISTRY).`);
      }
      if (blk.scopedStyle?.accentOverrideHex && !normalizeHex(blk.scopedStyle.accentOverrideHex)) {
        errors.push(`لون التخصيص للمكوّن ${blk.instanceId} ليس HEX صالحًا.`);
      }
      if (blk.scopedStyle?.surfaceOverrideHex && !normalizeHex(blk.scopedStyle.surfaceOverrideHex)) {
        errors.push(`لون السطح للمكوّن ${blk.instanceId} ليس HEX صالحًا.`);
      }
    }
  }

  if (errors.length > 0) {
    return { ok: false, errors };
  }

  return { ok: true, data: doc as unknown as ExportedCompositionRecipe };
}

export function loadComposerPersistedState(): ComposerPersistedState {
  if (typeof window === 'undefined') return createInitialComposerState();
  try {
    const raw = window.localStorage.getItem(COMPOSER_STORAGE_KEY);
    if (!raw) return createInitialComposerState();
    const parsed = JSON.parse(raw) as ComposerPersistedState;
    if (
      parsed &&
      parsed.schemaVersion === COMPOSER_SCHEMA_VERSION &&
      Array.isArray(parsed.designSystems) &&
      Array.isArray(parsed.pages) &&
      parsed.pages.length > 0
    ) {
      // Ensure built-in approved systems always exist unmodified by ID
      const existingIds = new Set(parsed.designSystems.map((s) => s.id));
      const mergedSystems = [...parsed.designSystems];
      for (const builtin of BUILTIN_DESIGN_SYSTEMS) {
        if (!existingIds.has(builtin.id)) mergedSystems.unshift(cloneDesignSystem(builtin));
      }
      return { ...parsed, designSystems: mergedSystems };
    }
  } catch {
    // Fall back safely
  }
  return createInitialComposerState();
}

export function saveComposerPersistedState(state: ComposerPersistedState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(COMPOSER_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota errors
  }
}

export function queueComponentForStudioComposer(componentId: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PENDING_ADD_STORAGE_KEY, componentId);
  } catch {
    // Ignore
  }
}

export function consumePendingStudioComponent(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    const id = window.localStorage.getItem(PENDING_ADD_STORAGE_KEY);
    if (id) {
      window.localStorage.removeItem(PENDING_ADD_STORAGE_KEY);
      return id;
    }
  } catch {
    // Ignore
  }
  return null;
}
