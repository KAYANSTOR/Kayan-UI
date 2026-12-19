export type Phase4ComponentId =
  | 'button'
  | 'field'
  | 'card-content'
  | 'card-product'
  | 'card-feature'
  | 'card-comparison'
  | 'card-metric'
  | 'tabs'
  | 'data-controls';

export type SchemaControlKey =
  | 'variant'
  | 'size'
  | 'state'
  | 'radius'
  | 'border'
  | 'shadow'
  | 'effect'
  | 'divider';

export type RadiusToken = 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'pill';
export type BorderToken = 'none' | 'subtle' | 'strong' | 'dashed' | 'accent';
export type ShadowToken = 'none' | 'sm' | 'md' | 'lg' | 'glow';
export type EffectToken =
  | 'none'
  | 'glass'
  | 'glow'
  | 'gradient'
  | 'mesh'
  | 'animated-border'
  | 'tilt';
export type DividerToken = 'none' | 'hairline' | 'wave' | 'angle' | 'dots';
export type SizeToken = 'sm' | 'md' | 'lg';
export type ComponentStateToken =
  | 'default'
  | 'hover'
  | 'focus'
  | 'disabled'
  | 'loading'
  | 'error'
  | 'success';

export interface ComponentControlSettings {
  variant: string;
  size: SizeToken;
  state: ComponentStateToken;
  radius: RadiusToken;
  border: BorderToken;
  shadow: ShadowToken;
  effect: EffectToken;
  divider: DividerToken;
}

export interface OptionMeta<T extends string = string> {
  value: T;
  labelAr: string;
}

export interface Phase4ComponentSchema {
  id: Phase4ComponentId;
  titleAr: string;
  subtitleAr: string;
  group: 'components' | 'tabs-cards';
  reusesLocalAr: string;
  supportedControls: SchemaControlKey[];
  variantOptions: OptionMeta[];
  supportedStates: ComponentStateToken[];
  defaults: ComponentControlSettings;
}

export interface ComponentInstanceRecord {
  instanceId: string;
  labelAr: string;
  componentId: Phase4ComponentId;
  settings: ComponentControlSettings;
  activePresetName: string | null;
}

export interface SavedVariantPreset {
  id: string;
  name: string;
  componentId: Phase4ComponentId;
  settings: ComponentControlSettings;
  createdAt: string;
}

export interface Phase4PersistedWorkspace {
  schemaVersion: 1;
  instances: Record<string, ComponentInstanceRecord>;
  presets: SavedVariantPreset[];
}

export const PHASE4_STORAGE_KEY = 'kayan-ui-phase4-workspace-v1';

export const SIZE_OPTIONS: OptionMeta<SizeToken>[] = [
  { value: 'sm', labelAr: 'صغير (SM)' },
  { value: 'md', labelAr: 'متوسط (MD)' },
  { value: 'lg', labelAr: 'كبير (LG)' },
];

export const STATE_OPTIONS: OptionMeta<ComponentStateToken>[] = [
  { value: 'default', labelAr: 'افتراضي' },
  { value: 'hover', labelAr: 'تحويم' },
  { value: 'focus', labelAr: 'تركيز لوحة المفاتيح' },
  { value: 'disabled', labelAr: 'معطّل' },
  { value: 'loading', labelAr: 'تحميل' },
  { value: 'error', labelAr: 'خطأ' },
  { value: 'success', labelAr: 'نجاح' },
];

export const RADIUS_OPTIONS: OptionMeta<RadiusToken>[] = [
  { value: 'none', labelAr: 'حاد (0px)' },
  { value: 'sm', labelAr: 'صغير (8px)' },
  { value: 'md', labelAr: 'متوسط (14px)' },
  { value: 'lg', labelAr: 'كبير (22px)' },
  { value: 'xl', labelAr: 'ناعم جدًا (30px)' },
  { value: 'pill', labelAr: 'كبسولي (999px)' },
];

export const BORDER_OPTIONS: OptionMeta<BorderToken>[] = [
  { value: 'none', labelAr: 'بدون حد' },
  { value: 'subtle', labelAr: 'حد ناعم' },
  { value: 'strong', labelAr: 'حد واضح' },
  { value: 'dashed', labelAr: 'حد متقطع' },
  { value: 'accent', labelAr: 'حد مميّز (Accent)' },
];

export const SHADOW_OPTIONS: OptionMeta<ShadowToken>[] = [
  { value: 'none', labelAr: 'بدون ظل' },
  { value: 'sm', labelAr: 'ظل خفيف' },
  { value: 'md', labelAr: 'ظل متوسط' },
  { value: 'lg', labelAr: 'ظل عميق' },
  { value: 'glow', labelAr: 'هالة مضيئة' },
];

export const EFFECT_OPTIONS: OptionMeta<EffectToken>[] = [
  { value: 'none', labelAr: 'بدون مؤثر إضافي' },
  { value: 'glass', labelAr: 'زجاجي (KayanGlass)' },
  { value: 'glow', labelAr: 'توهّج (KayanGlow)' },
  { value: 'gradient', labelAr: 'تدرّج (KayanGradient)' },
  { value: 'mesh', labelAr: 'شبكة لونية (KayanMesh)' },
  { value: 'animated-border', labelAr: 'إطار متدفق (KayanAnimatedBorder)' },
  { value: 'tilt', labelAr: 'ميلان 3D (KayanTilt)' },
];

export const DIVIDER_OPTIONS: OptionMeta<DividerToken>[] = [
  { value: 'none', labelAr: 'بدون فاصل' },
  { value: 'hairline', labelAr: 'خط شعري' },
  { value: 'wave', labelAr: 'موجه SVG ناعمة' },
  { value: 'angle', labelAr: 'قطع مائل SVG' },
  { value: 'dots', labelAr: 'نقاط متدرجة' },
];

export const PHASE4_COMPONENT_SCHEMAS: Phase4ComponentSchema[] = [
  {
    id: 'button',
    titleAr: 'الزر التفاعلي (Button)',
    subtitleAr: 'يعيد استخدام KayanButton المحلي مع جميع الأنماط والأحجام والحالات.',
    group: 'components',
    reusesLocalAr: 'KayanButton (@kayan-ui/web)',
    supportedControls: ['variant', 'size', 'state', 'radius', 'border', 'shadow', 'effect'],
    variantOptions: [
      { value: 'primary', labelAr: 'رئيسي (Primary)' },
      { value: 'secondary', labelAr: 'ثانوي (Secondary)' },
      { value: 'outline', labelAr: 'محدّد (Outline)' },
      { value: 'ghost', labelAr: 'شفاف (Ghost)' },
      { value: 'danger', labelAr: 'تحذيري (Danger)' },
    ],
    supportedStates: ['default', 'hover', 'focus', 'disabled', 'loading'],
    defaults: {
      variant: 'primary',
      size: 'md',
      state: 'default',
      radius: 'md',
      border: 'subtle',
      shadow: 'sm',
      effect: 'none',
      divider: 'none',
    },
  },
  {
    id: 'field',
    titleAr: 'حقل الإدخال (Field)',
    subtitleAr: 'يعيد استخدام KayanField المحلي مع حالات التحقق والتركيز والتعطيل.',
    group: 'components',
    reusesLocalAr: 'KayanField (@kayan-ui/web)',
    supportedControls: ['size', 'state', 'radius', 'border', 'shadow'],
    variantOptions: [{ value: 'standard', labelAr: 'قياسي' }],
    supportedStates: ['default', 'focus', 'disabled', 'error', 'success'],
    defaults: {
      variant: 'standard',
      size: 'md',
      state: 'default',
      radius: 'md',
      border: 'subtle',
      shadow: 'none',
      effect: 'none',
      divider: 'none',
    },
  },
  {
    id: 'card-content',
    titleAr: 'بطاقة محتوى (Content Card)',
    subtitleAr: 'بطاقة مقالات وتوثيق مبنية على KayanCard مع فاصل ومؤثرات اختيارية.',
    group: 'tabs-cards',
    reusesLocalAr: 'KayanCard + KayanButton (@kayan-ui/web)',
    supportedControls: ['variant', 'size', 'state', 'radius', 'border', 'shadow', 'effect', 'divider'],
    variantOptions: [
      { value: 'standard', labelAr: 'قياسية (Standard)' },
      { value: 'outlined', labelAr: 'محدّدة (Outlined)' },
      { value: 'elevated', labelAr: 'مرتفعة (Elevated)' },
      { value: 'interactive', labelAr: 'تفاعلية (Interactive)' },
    ],
    supportedStates: ['default', 'hover', 'focus', 'disabled'],
    defaults: {
      variant: 'outlined',
      size: 'md',
      state: 'default',
      radius: 'lg',
      border: 'subtle',
      shadow: 'sm',
      effect: 'none',
      divider: 'hairline',
    },
  },
  {
    id: 'card-product',
    titleAr: 'بطاقة منتج (Product Card)',
    subtitleAr: 'بطاقة عرض منتج عربية مع السعر والتوفر وإجراء الشراء على KayanCard.',
    group: 'tabs-cards',
    reusesLocalAr: 'KayanCard + KayanButton + KayanIcon (@kayan-ui/web)',
    supportedControls: ['variant', 'size', 'state', 'radius', 'border', 'shadow', 'effect', 'divider'],
    variantOptions: [
      { value: 'standard', labelAr: 'قياسية (Standard)' },
      { value: 'outlined', labelAr: 'محدّدة (Outlined)' },
      { value: 'elevated', labelAr: 'مرتفعة (Elevated)' },
      { value: 'interactive', labelAr: 'تفاعلية (Interactive)' },
    ],
    supportedStates: ['default', 'hover', 'focus', 'disabled'],
    defaults: {
      variant: 'elevated',
      size: 'md',
      state: 'default',
      radius: 'lg',
      border: 'subtle',
      shadow: 'md',
      effect: 'none',
      divider: 'wave',
    },
  },
  {
    id: 'card-feature',
    titleAr: 'بطاقة ميزة (Feature Card)',
    subtitleAr: 'بطاقة إبراز خصائص النظام مع أيقونة وقائمة نقاط واضحة.',
    group: 'tabs-cards',
    reusesLocalAr: 'KayanCard + KayanIcon (@kayan-ui/web)',
    supportedControls: ['variant', 'size', 'state', 'radius', 'border', 'shadow', 'effect', 'divider'],
    variantOptions: [
      { value: 'standard', labelAr: 'قياسية (Standard)' },
      { value: 'outlined', labelAr: 'محدّدة (Outlined)' },
      { value: 'elevated', labelAr: 'مرتفعة (Elevated)' },
      { value: 'interactive', labelAr: 'تفاعلية (Interactive)' },
    ],
    supportedStates: ['default', 'hover', 'focus', 'disabled'],
    defaults: {
      variant: 'interactive',
      size: 'md',
      state: 'default',
      radius: 'lg',
      border: 'subtle',
      shadow: 'sm',
      effect: 'none',
      divider: 'dots',
    },
  },
  {
    id: 'card-comparison',
    titleAr: 'بطاقة مقارنة (Comparison Card)',
    subtitleAr: 'مقارنة خطتين جنبًا إلى جنب مع تمييز الخطة الموصى بها.',
    group: 'tabs-cards',
    reusesLocalAr: 'KayanCard + KayanButton + KayanIcon (@kayan-ui/web)',
    supportedControls: ['variant', 'size', 'state', 'radius', 'border', 'shadow', 'effect', 'divider'],
    variantOptions: [
      { value: 'outlined', labelAr: 'محدّدة (Outlined)' },
      { value: 'elevated', labelAr: 'مرتفعة (Elevated)' },
      { value: 'standard', labelAr: 'قياسية (Standard)' },
    ],
    supportedStates: ['default', 'hover', 'focus'],
    defaults: {
      variant: 'outlined',
      size: 'md',
      state: 'default',
      radius: 'lg',
      border: 'strong',
      shadow: 'sm',
      effect: 'none',
      divider: 'hairline',
    },
  },
  {
    id: 'card-metric',
    titleAr: 'بطاقة مؤشر (Metric Card)',
    subtitleAr: 'تعيد استخدام KayanMetricCard المحلي لعرض مؤشرات الأداء والاتجاهات.',
    group: 'tabs-cards',
    reusesLocalAr: 'KayanMetricCard + KayanIcon (@kayan-ui/web)',
    supportedControls: ['variant', 'size', 'state', 'radius', 'border', 'shadow', 'effect'],
    variantOptions: [
      { value: 'positive', labelAr: 'اتجاه إيجابي' },
      { value: 'neutral', labelAr: 'اتجاه مستقر' },
      { value: 'negative', labelAr: 'اتجاه منخفض' },
    ],
    supportedStates: ['default', 'hover', 'focus'],
    defaults: {
      variant: 'positive',
      size: 'md',
      state: 'default',
      radius: 'lg',
      border: 'subtle',
      shadow: 'sm',
      effect: 'none',
      divider: 'none',
    },
  },
  {
    id: 'tabs',
    titleAr: 'التبويبات الموحّدة بلوحة المفاتيح (Tabs)',
    subtitleAr: 'ثلاثة أنماط (خطي، كبسولي، مقسّم) بسلوك لوحة مفاتيح موحّد ودعم كامل لـ RTL.',
    group: 'tabs-cards',
    reusesLocalAr: 'سلوك لوحة مفاتيح مشترك (ArrowRight/ArrowLeft/Home/End)',
    supportedControls: ['variant', 'size', 'state', 'radius', 'border', 'shadow'],
    variantOptions: [
      { value: 'underline', labelAr: 'خط سفلي (Underline)' },
      { value: 'pills', labelAr: 'كبسولات (Pills)' },
      { value: 'segmented', labelAr: 'مقسّم (Segmented)' },
    ],
    supportedStates: ['default', 'focus', 'disabled'],
    defaults: {
      variant: 'pills',
      size: 'md',
      state: 'default',
      radius: 'md',
      border: 'subtle',
      shadow: 'none',
      effect: 'none',
      divider: 'none',
    },
  },
  {
    id: 'data-controls',
    titleAr: 'منظومة الفلاتر والجدول والترقيم والتأكيد',
    subtitleAr: 'بحث + تصفية + جدول عربي + ترقيم صفحات + تنبيه + قائمة + درج + تأكيد بالسحب.',
    group: 'components',
    reusesLocalAr: 'KayanField + KayanButton + KayanSheet + KayanStatePanel + KayanSwipeConfirm + MenuMorph',
    supportedControls: ['size', 'state', 'radius', 'border', 'shadow'],
    variantOptions: [{ value: 'standard', labelAr: 'قياسي' }],
    supportedStates: ['default', 'disabled'],
    defaults: {
      variant: 'standard',
      size: 'md',
      state: 'default',
      radius: 'lg',
      border: 'subtle',
      shadow: 'sm',
      effect: 'none',
      divider: 'none',
    },
  },
];

export function getComponentSchema(id: Phase4ComponentId): Phase4ComponentSchema {
  return PHASE4_COMPONENT_SCHEMAS.find((s) => s.id === id) ?? PHASE4_COMPONENT_SCHEMAS[0];
}

export function getSupportedControlsFor(id: Phase4ComponentId): SchemaControlKey[] {
  return getComponentSchema(id).supportedControls;
}

export function sanitizeSettingsForComponent(
  componentId: Phase4ComponentId,
  partial: Partial<ComponentControlSettings>,
): ComponentControlSettings {
  const schema = getComponentSchema(componentId);
  const next: ComponentControlSettings = { ...schema.defaults };
  for (const key of schema.supportedControls) {
    if (key === 'variant' && partial.variant !== undefined) {
      if (schema.variantOptions.some((o) => o.value === partial.variant)) {
        next.variant = partial.variant;
      }
    } else if (key === 'state' && partial.state !== undefined) {
      if (schema.supportedStates.includes(partial.state)) {
        next.state = partial.state;
      }
    } else if (key === 'size' && partial.size !== undefined) {
      next.size = partial.size;
    } else if (key === 'radius' && partial.radius !== undefined) {
      next.radius = partial.radius;
    } else if (key === 'border' && partial.border !== undefined) {
      next.border = partial.border;
    } else if (key === 'shadow' && partial.shadow !== undefined) {
      next.shadow = partial.shadow;
    } else if (key === 'effect' && partial.effect !== undefined) {
      next.effect = partial.effect;
    } else if (key === 'divider' && partial.divider !== undefined) {
      next.divider = partial.divider;
    }
  }
  return next;
}

export function createDefaultPhase4Workspace(): Phase4PersistedWorkspace {
  const cardProductSchema = getComponentSchema('card-product');
  const buttonSchema = getComponentSchema('button');
  const tabsSchema = getComponentSchema('tabs');

  return {
    schemaVersion: 1,
    instances: {
      'instance-a': {
        instanceId: 'instance-a',
        labelAr: 'النسخة أ (المحددة للتخصيص)',
        componentId: 'card-product',
        settings: { ...cardProductSchema.defaults },
        activePresetName: null,
      },
      'instance-b': {
        instanceId: 'instance-b',
        labelAr: 'النسخة ب (مرجعية معزولة)',
        componentId: 'card-product',
        settings: { ...cardProductSchema.defaults },
        activePresetName: null,
      },
      'instance-btn-a': {
        instanceId: 'instance-btn-a',
        labelAr: 'نسخة الزر أ (قابلة للتخصيص)',
        componentId: 'button',
        settings: { ...buttonSchema.defaults },
        activePresetName: null,
      },
      'instance-btn-b': {
        instanceId: 'instance-btn-b',
        labelAr: 'نسخة الزر ب (مرجعية)',
        componentId: 'button',
        settings: { ...buttonSchema.defaults },
        activePresetName: null,
      },
      'instance-tabs-a': {
        instanceId: 'instance-tabs-a',
        labelAr: 'تبويبات مخصّصة',
        componentId: 'tabs',
        settings: { ...tabsSchema.defaults },
        activePresetName: null,
      },
    },
    presets: [
      {
        id: 'preset-product-glass-pill',
        name: 'بطاقة منتج زجاجية بموجة',
        componentId: 'card-product',
        settings: sanitizeSettingsForComponent('card-product', {
          variant: 'elevated',
          radius: 'xl',
          border: 'accent',
          shadow: 'lg',
          effect: 'glass',
          divider: 'wave',
        }),
        createdAt: '2026-12-19T00:00:00.000Z',
      },
      {
        id: 'preset-btn-glow-pill',
        name: 'زر كبسولي متوهّج',
        componentId: 'button',
        settings: sanitizeSettingsForComponent('button', {
          variant: 'primary',
          size: 'lg',
          radius: 'pill',
          shadow: 'glow',
          effect: 'glow',
        }),
        createdAt: '2026-12-19T00:00:00.000Z',
      },
    ],
  };
}

/**
 * Pure immutable update of a single instance's settings without touching any other instance.
 */
export function updateInstanceSettings(
  workspace: Phase4PersistedWorkspace,
  instanceId: string,
  patch: Partial<ComponentControlSettings>,
): Phase4PersistedWorkspace {
  const target = workspace.instances[instanceId];
  if (!target) return workspace;
  const merged = sanitizeSettingsForComponent(target.componentId, {
    ...target.settings,
    ...patch,
  });
  return {
    ...workspace,
    instances: {
      ...workspace.instances,
      [instanceId]: {
        ...target,
        settings: merged,
        activePresetName: null,
      },
    },
  };
}

/**
 * Switch a single instance to a different schema component without affecting other instances.
 */
export function switchInstanceComponent(
  workspace: Phase4PersistedWorkspace,
  instanceId: string,
  nextComponentId: Phase4ComponentId,
): Phase4PersistedWorkspace {
  const target = workspace.instances[instanceId];
  if (!target) return workspace;
  const schema = getComponentSchema(nextComponentId);
  return {
    ...workspace,
    instances: {
      ...workspace.instances,
      [instanceId]: {
        ...target,
        componentId: nextComponentId,
        settings: { ...schema.defaults },
        activePresetName: null,
      },
    },
  };
}

/**
 * Save a named variant/preset locally without altering the original component schema defaults.
 */
export function saveNamedVariantPreset(
  workspace: Phase4PersistedWorkspace,
  input: {
    name: string;
    componentId: Phase4ComponentId;
    settings: ComponentControlSettings;
    instanceId?: string;
  },
): Phase4PersistedWorkspace {
  const trimmed = input.name.trim();
  if (!trimmed) return workspace;
  const preset: SavedVariantPreset = {
    id: `preset-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    name: trimmed,
    componentId: input.componentId,
    settings: sanitizeSettingsForComponent(input.componentId, input.settings),
    createdAt: new Date().toISOString(),
  };
  const nextInstances = { ...workspace.instances };
  if (input.instanceId && nextInstances[input.instanceId]) {
    nextInstances[input.instanceId] = {
      ...nextInstances[input.instanceId],
      activePresetName: trimmed,
    };
  }
  return {
    ...workspace,
    instances: nextInstances,
    presets: [preset, ...workspace.presets],
  };
}

/**
 * Apply a saved named preset strictly to ONE chosen instance without mutating other instances.
 */
export function applyPresetToInstance(
  workspace: Phase4PersistedWorkspace,
  instanceId: string,
  preset: SavedVariantPreset,
): Phase4PersistedWorkspace {
  const target = workspace.instances[instanceId];
  if (!target) return workspace;
  return {
    ...workspace,
    instances: {
      ...workspace.instances,
      [instanceId]: {
        ...target,
        componentId: preset.componentId,
        settings: sanitizeSettingsForComponent(preset.componentId, preset.settings),
        activePresetName: preset.name,
      },
    },
  };
}

export function resetInstanceToDefaults(
  workspace: Phase4PersistedWorkspace,
  instanceId: string,
): Phase4PersistedWorkspace {
  const target = workspace.instances[instanceId];
  if (!target) return workspace;
  const schema = getComponentSchema(target.componentId);
  return {
    ...workspace,
    instances: {
      ...workspace.instances,
      [instanceId]: {
        ...target,
        settings: { ...schema.defaults },
        activePresetName: null,
      },
    },
  };
}

const RADIUS_MAP: Record<RadiusToken, string> = {
  none: '0px',
  sm: '8px',
  md: '14px',
  lg: '22px',
  xl: '30px',
  pill: '999px',
};

const SHADOW_MAP: Record<ShadowToken, string> = {
  none: 'none',
  sm: '0 2px 10px rgba(15, 23, 42, 0.08)',
  md: '0 10px 28px rgba(15, 23, 42, 0.14)',
  lg: '0 22px 50px rgba(15, 23, 42, 0.22)',
  glow: '0 0 0 1px rgba(2, 132, 199, 0.35), 0 14px 36px rgba(2, 132, 199, 0.26)',
};

const BORDER_MAP: Record<BorderToken, string> = {
  none: '1px solid transparent',
  subtle: '1px solid var(--fl-border)',
  strong: '2px solid var(--fl-text)',
  dashed: '1.5px dashed var(--fl-accent-pill)',
  accent: '2px solid var(--fl-accent-pill)',
};

export function buildInstanceCssVars(settings: ComponentControlSettings): Record<string, string> {
  return {
    '--p4-radius': RADIUS_MAP[settings.radius],
    '--p4-shadow': SHADOW_MAP[settings.shadow],
    '--p4-border': BORDER_MAP[settings.border],
  };
}

export function loadPhase4Workspace(): Phase4PersistedWorkspace {
  const fallback = createDefaultPhase4Workspace();
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(PHASE4_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<Phase4PersistedWorkspace>;
    if (parsed.schemaVersion !== 1 || !parsed.instances || !Array.isArray(parsed.presets)) {
      return fallback;
    }
    return {
      schemaVersion: 1,
      instances: { ...fallback.instances, ...parsed.instances },
      presets: parsed.presets,
    };
  } catch {
    return fallback;
  }
}

export function savePhase4Workspace(workspace: Phase4PersistedWorkspace): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PHASE4_STORAGE_KEY, JSON.stringify(workspace));
    window.dispatchEvent(new CustomEvent('kayan-phase4-sync', { detail: workspace }));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export interface ShapeCatalogItem {
  id: string;
  nameAr: string;
  family: 'geometric' | 'organic' | 'mask' | 'divider';
  viewBox: string;
  pathD: string;
  clipPathCss?: string;
}

export const PHASE4_SHAPES: ShapeCatalogItem[] = [
  // Geometric
  {
    id: 'geo-squircle',
    nameAr: 'مربع مستدير فائق (Squircle)',
    family: 'geometric',
    viewBox: '0 0 120 120',
    pathD: 'M60 10 C102 10 110 18 110 60 C110 102 102 110 60 110 C18 110 10 102 10 60 C10 18 18 10 60 10 Z',
  },
  {
    id: 'geo-hexagon',
    nameAr: 'سداسي متوازن',
    family: 'geometric',
    viewBox: '0 0 120 120',
    pathD: 'M60 10 L104 35 L104 85 L60 110 L16 85 L16 35 Z',
  },
  {
    id: 'geo-star',
    nameAr: 'نجمة رباعية حادة',
    family: 'geometric',
    viewBox: '0 0 120 120',
    pathD: 'M60 8 Q68 52 112 60 Q68 68 60 112 Q52 68 8 60 Q52 52 60 8 Z',
  },
  // Organic
  {
    id: 'org-pebble',
    nameAr: 'حصاة عضوية ناعمة',
    family: 'organic',
    viewBox: '0 0 120 120',
    pathD: 'M63 14 C91 12 108 32 107 58 C106 87 86 108 57 106 C30 104 12 86 14 58 C16 31 36 16 63 14 Z',
  },
  {
    id: 'org-cloud-drop',
    nameAr: 'قطرة سائلة متدفقة',
    family: 'organic',
    viewBox: '0 0 120 120',
    pathD: 'M60 12 C78 34 104 54 100 78 C96 100 78 109 60 109 C42 109 22 98 20 77 C18 54 42 34 60 12 Z',
  },
  {
    id: 'org-wave-blob',
    nameAr: 'كتلة موجية عضوية',
    family: 'organic',
    viewBox: '0 0 120 120',
    pathD: 'M46 16 C74 8 105 25 107 54 C109 82 88 105 60 107 C32 109 11 90 13 62 C15 35 20 23 46 16 Z',
  },
  // SVG Masks
  {
    id: 'mask-arch',
    nameAr: 'قناع قوس معماري',
    family: 'mask',
    viewBox: '0 0 120 120',
    pathD: 'M16 112 L16 56 A44 44 0 0 1 104 56 L104 112 Z',
    clipPathCss: 'inset(0 round 56px 56px 12px 12px)',
  },
  {
    id: 'mask-ticket',
    nameAr: 'قناع بطاقة مائلة الزوايا',
    family: 'mask',
    viewBox: '0 0 120 120',
    pathD: 'M18 12 L102 12 L110 28 L110 92 L102 108 L18 108 L10 92 L10 28 Z',
    clipPathCss: 'polygon(14% 0%, 86% 0%, 100% 16%, 100% 84%, 86% 100%, 14% 100%, 0% 84%, 0% 16%)',
  },
  {
    id: 'mask-slant',
    nameAr: 'قناع قطع بانورامي',
    family: 'mask',
    viewBox: '0 0 120 120',
    pathD: 'M8 22 L112 8 L112 98 L8 112 Z',
    clipPathCss: 'polygon(0 12%, 100% 0, 100% 88%, 0 100%)',
  },
  // Dividers
  {
    id: 'div-wave',
    nameAr: 'فاصل موجة ناعمة',
    family: 'divider',
    viewBox: '0 0 400 32',
    pathD: 'M0 16 Q100 0 200 16 T400 16',
  },
  {
    id: 'div-angle',
    nameAr: 'فاصل زاوية هندسية',
    family: 'divider',
    viewBox: '0 0 400 32',
    pathD: 'M0 26 L180 8 L220 24 L400 6',
  },
  {
    id: 'div-double-curve',
    nameAr: 'فاصل منحنى مزدوج',
    family: 'divider',
    viewBox: '0 0 400 32',
    pathD: 'M0 20 C120 4 280 28 400 12',
  },
];

export interface EffectCatalogItem {
  id: 'gradients' | 'glass' | 'glow' | 'lighting' | 'shadows' | 'borders' | 'tilt';
  nameAr: string;
  reusesLocalAr: string;
  descriptionAr: string;
  cssSnippet: string;
}

export const PHASE4_EFFECTS: EffectCatalogItem[] = [
  {
    id: 'gradients',
    nameAr: 'التدرجات والشبكات اللونية (Gradients)',
    reusesLocalAr: 'KayanGradient + KayanMesh',
    descriptionAr: 'تدرجات هوية وبؤر شعاعية ناعمة بلا شيدرات ثقيلة.',
    cssSnippet: `background: linear-gradient(135deg, var(--k-color-primary), var(--fl-accent-pill));`,
  },
  {
    id: 'glass',
    nameAr: 'السطوح الزجاجية (Glass)',
    reusesLocalAr: 'KayanGlass',
    descriptionAr: 'تضبيب خلفي متكيّف مع انعكاس ضوئي خفيف وحدود شبه شفافة.',
    cssSnippet: `backdrop-filter: blur(18px) saturate(1.4);\nbackground: var(--fl-glass-dock);\nborder: 1px solid var(--fl-stage-border);`,
  },
  {
    id: 'glow',
    nameAr: 'الهالات والتوهج (Glow)',
    reusesLocalAr: 'KayanGlow',
    descriptionAr: 'هالة مضيئة تتبع المؤشر بدرجات primary وaccent وsuccess.',
    cssSnippet: `box-shadow: 0 0 0 1px rgba(2, 132, 199, 0.35), 0 16px 36px rgba(2, 132, 199, 0.24);`,
  },
  {
    id: 'lighting',
    nameAr: 'الإضاءة السطحية الموجّهة (Lighting)',
    reusesLocalAr: 'إضاءة شعاعية أصلية متوافقة مع تقليل الحركة',
    descriptionAr: 'بؤرة ضوء علوي ناعم تبرز عمق البطاقة دون إضعاف التباين.',
    cssSnippet: `background: radial-gradient(circle at var(--light-x, 50%) 0%, rgba(56, 189, 248, 0.24), transparent 62%);`,
  },
  {
    id: 'shadows',
    nameAr: 'مستويات الظلال (Shadows)',
    reusesLocalAr: 'توكنز الظلال (--k-shadow-sm / md / lg)',
    descriptionAr: 'تدرّج ارتفاعات بصري متّسق بين الوضع الفاتح والداكن.',
    cssSnippet: `box-shadow: var(--p4-shadow);`,
  },
  {
    id: 'borders',
    nameAr: 'الحدود والإطارات المتدفقة (Borders)',
    reusesLocalAr: 'KayanAnimatedBorder',
    descriptionAr: 'حدود ثابتة ومتقطعة وإطار متدفق يتوقف تلقائيًا مع تقليل الحركة.',
    cssSnippet: `border: 2px solid var(--fl-accent-pill);\nborder-radius: var(--p4-radius);`,
  },
  {
    id: 'tilt',
    nameAr: 'الميلان ثلاثي الأبعاد (Tilt)',
    reusesLocalAr: 'KayanTilt',
    descriptionAr: 'ميلان منظوري خفيف متتبع للمؤشر مع لمعة سطحية.',
    cssSnippet: `transform: perspective(900px) rotateX(var(--k-rx)) rotateY(var(--k-ry));`,
  },
];
