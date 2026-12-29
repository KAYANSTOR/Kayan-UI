import type { ResolvedWebEntry } from '../registry/webRegistry';
import {
  STUDIO_EASINGS,
  STUDIO_SHADOWS,
  classifyLicensePolicy,
  getBrandPreset,
  resolveCustomOverrideVars,
  sanitizeSafeUrl,
  type StudioExportFormat,
  type StudioItemConfig,
  type StudioItemSchema,
} from './studioSchema';

/* -------------------------------------------------------------------------- */
/*  Security Escapers                                                         */
/* -------------------------------------------------------------------------- */

export function escapeJsxText(value: unknown): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\{/g, '&#123;')
    .replace(/\}/g, '&#125;');
}

/** Formats a string safely for a JSX prop expression, handling quotes, newlines, and backslashes. */
export function formatJsxStringValue(value: unknown): string {
  const raw = String(value ?? '');
  if (!raw.includes('\n') && !raw.includes('\r') && !raw.includes('"') && !raw.includes('\\')) {
    return `"${raw}"`;
  }
  return `{${JSON.stringify(raw)}}`;
}

export function escapeHtml(value: unknown): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function escapeCssValue(value: unknown): string {
  return String(value ?? '').replace(/[;{}<>\\/\r\n]/g, '').trim();
}

export function escapeJsString(value: unknown): string {
  return JSON.stringify(String(value ?? ''));
}

/* -------------------------------------------------------------------------- */
/*  License & Provenance Notice Header                                        */
/* -------------------------------------------------------------------------- */

export function buildLicenseHeader(entry: ResolvedWebEntry, format: StudioExportFormat): string {
  const policy = classifyLicensePolicy(entry);
  const id = entry.record.id;
  const license = entry.record.provenance.license || 'Unspecified';
  const sourcePath = entry.record.implementations?.web ?? 'catalog';
  const refRepo = entry.sourceRecord?.repository ?? '';

  const lines: string[] = [];
  if (policy === 'kayan-proprietary') {
    lines.push(
      `Kayan-UI Studio Export — ${id}`,
      `Owner: Kayan Soft (Proprietary — Restricted Use / ملكية خاصة لـ Kayan Soft)`,
      `Notice: راجع PROPRIETARY_NOTICE.md — لا يُمنح أي ترخيص عام للنشر أو إعادة التوزيع خارج مشاريع Kayan Soft.`,
      `Source: ${sourcePath}`,
    );
  } else {
    lines.push(
      `Kayan-UI Studio Export — ${id}`,
      `Origin: External / Upstream Material`,
      `License: ${license}`,
      refRepo ? `Upstream Repository: ${refRepo}` : `Source: ${sourcePath}`,
      `Notice: احتفظ بإشعار الترخيص الأصلي والإسناد عند الاستخدام أو التوزيع.`,
    );
  }

  if (format === 'tsx') {
    return `/**\n${lines.map((l) => ` * ${l}`).join('\n')}\n */`;
  }
  return `<!--\n${lines.map((l) => `  ${l}`).join('\n')}\n-->`;
}

function buildWrapperStyleObject(config: StudioItemConfig): {
  styleAttr: string;
  needsWrapper: boolean;
} {
  const pairs = resolveCustomOverrideVars(config);
  if (config.motion.durationMs !== undefined && config.motion.durationMs !== 240 && config.motion.durationMs !== 460 && config.motion.durationMs !== 420) {
    pairs.push(['--k-studio-duration', `${config.motion.durationMs}ms`]);
  }
  if (config.design.borderWidthPx !== undefined && config.design.borderWidthPx !== 1) {
    if (!pairs.some(([k]) => k === '--k-studio-border-width')) {
      pairs.push(['--k-studio-border-width', `${config.design.borderWidthPx}px`]);
    }
  }
  if (pairs.length === 0) {
    return { styleAttr: '', needsWrapper: false };
  }
  const objLines = pairs
    .map(([k, v]) => `    ${JSON.stringify(k)}: ${JSON.stringify(escapeCssValue(v))},`)
    .join('\n');
  return {
    needsWrapper: true,
    styleAttr: `style={{\n${objLines}\n  } as React.CSSProperties}`,
  };
}

function propIfDiff(name: string, val: unknown, def: unknown): string {
  if (val === undefined || val === def) return '';
  if (typeof val === 'boolean') return val ? ` ${name}` : ` ${name}={false}`;
  if (typeof val === 'number') return ` ${name}={${val}}`;
  return ` ${name}=${formatJsxStringValue(val)}`;
}

/* -------------------------------------------------------------------------- */
/*  React / TSX Code Generator                                                */
/* -------------------------------------------------------------------------- */

export interface StudioExportBundle {
  format: StudioExportFormat;
  filename: string;
  mimeType: string;
  code: string;
  dependencies: string[];
  styleImports: string[];
  setupNoteAr: string;
}

export function exportReactTsx(
  entry: ResolvedWebEntry,
  config: StudioItemConfig,
  schema: StudioItemSchema,
): StudioExportBundle {
  const id = entry.record.id;
  const v = config.values;
  const header = buildLicenseHeader(entry, 'tsx');
  const { styleAttr, needsWrapper } = buildWrapperStyleObject(config);
  const preset = getBrandPreset(config.presetId);
  const wrap = (inner: string): string => {
    const indented = inner
      .split('\n')
      .map((l) => (l ? `      ${l}` : l))
      .join('\n');
    if (needsWrapper) {
      return `  return (\n    <div dir="rtl" ${styleAttr}>\n${indented}\n    </div>\n  );`;
    }
    if (config.presetId !== 'kayan-default') {
      return `  return (\n    // Preset: ${preset.nameAr} (${preset.sourceRef})\n    <div dir="rtl">\n${indented}\n    </div>\n  );`;
    }
    return `  return (\n${inner
      .split('\n')
      .map((l) => (l ? `    ${l}` : l))
      .join('\n')}\n  );`;
  };

  let body = '';
  const imports = new Set<string>();
  let extraComment = '';
  let deps = [...entry.dependencies];
  const styleImports = ['@kayan-ui/web/src/styles.css'];

  if (id === 'button') {
    imports.add('KayanButton');
    const iconName = String(v.icon ?? 'none');
    const hasIcon = iconName !== 'none' && iconName !== '';
    if (hasIcon) imports.add('KayanIcon');
    const label = escapeJsxText(v.label ?? 'حفظ التغييرات');
    const loadingText = String(v.loadingText ?? '');
    const props = [
      propIfDiff('variant', v.variant, 'primary'),
      propIfDiff('size', v.size, 'md'),
      propIfDiff('loading', Boolean(v.loading), false),
      v.loading && loadingText ? ` loadingText=${formatJsxStringValue(loadingText)}` : '',
      propIfDiff('disabled', Boolean(v.disabled), false),
      propIfDiff('fullWidth', Boolean(v.fullWidth), false),
    ].join('');
    const inner = hasIcon
      ? `<KayanIcon name=${formatJsxStringValue(iconName)} size={16} />\n  <span>${label}</span>`
      : label;
    body = `<KayanButton${props}>\n  ${inner.replace(/\n/g, '\n  ')}\n</KayanButton>`;
  } else if (id === 'card') {
    imports.add('KayanCard');
    const actionLabel = String(v.actionLabel ?? '').trim();
    if (actionLabel) imports.add('KayanButton');
    const safeImg = sanitizeSafeUrl(v.imageUrl);
    const imgAlt = String(v.imageAlt ?? 'معاينة البطاقة');
    const imgPos = String(v.imagePosition ?? 'top');
    const badge = String(v.badge ?? '').trim();
    const title = escapeJsxText(v.title ?? 'سطح تفاعلي');
    const desc = escapeJsxText(v.description ?? '');
    const price = String(v.price ?? '').trim();
    const props = [
      propIfDiff('variant', v.variant, 'standard'),
      propIfDiff('padding', v.padding, 'md'),
    ].join('');

    const parts: string[] = [];
    if (safeImg) {
      parts.push(
        `<img src=${formatJsxStringValue(safeImg)} alt=${formatJsxStringValue(imgAlt)} style={{ width: ${imgPos === 'inline' ? "'96px'" : "'100%'"}, height: ${imgPos === 'inline' ? "'96px'" : "'160px'"}, objectFit: 'cover', borderRadius: 'var(--k-radius-md)' }} />`,
      );
    }
    const textParts: string[] = [];
    if (badge) textParts.push(`<small style={{ fontWeight: 700, color: 'var(--k-color-primary)' }}>${escapeJsxText(badge)}</small>`);
    textParts.push(`<strong style={{ display: 'block', marginTop: '0.25rem' }}>${title}</strong>`);
    if (desc) textParts.push(`<p style={{ margin: '0.35rem 0 0', color: 'var(--k-color-text-muted)' }}>${desc}</p>`);
    if (price) textParts.push(`<div style={{ marginTop: '0.5rem', fontWeight: 800 }}>${escapeJsxText(price)}</div>`);
    if (actionLabel) {
      textParts.push(`<KayanButton size="sm" variant="outline" style={{ marginTop: '0.75rem' }}>${escapeJsxText(actionLabel)}</KayanButton>`);
    }
    if (safeImg && imgPos === 'inline') {
      body = `<KayanCard${props}>\n  <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>\n    ${parts[0]}\n    <div>\n      ${textParts.join('\n      ')}\n    </div>\n  </div>\n</KayanCard>`;
    } else {
      body = `<KayanCard${props}>\n  ${[...parts, ...textParts].join('\n  ')}\n</KayanCard>`;
    }
  } else if (id === 'field') {
    imports.add('KayanField');
    const feedback = String(v.feedback ?? 'hint');
    const props = [
      ` label=${formatJsxStringValue(v.label ?? 'البريد الإلكتروني')}`,
      ` placeholder=${formatJsxStringValue(v.placeholder ?? 'name@kayan.sa')}`,
      propIfDiff('type', v.type, 'text'),
      propIfDiff('fieldSize', v.fieldSize, 'md'),
      propIfDiff('disabled', Boolean(v.disabled), false),
      feedback === 'hint' && v.hintText ? ` hint=${formatJsxStringValue(v.hintText)}` : '',
      feedback === 'error' && v.errorText ? ` error=${formatJsxStringValue(v.errorText)}` : '',
      feedback === 'success' && v.successText ? ` success=${formatJsxStringValue(v.successText)}` : '',
    ].join('');
    body = `<KayanField${props} />`;
  } else if (id === 'state-panel') {
    imports.add('KayanStatePanel');
    const actionLabel = String(v.actionLabel ?? '').trim();
    if (actionLabel) imports.add('KayanButton');
    const stateVal = String(v.state ?? 'success');
    const defaultTitles: Record<string, string> = {
      loading: 'جارٍ تجهيز البيانات',
      empty: 'لا توجد عناصر بعد',
      error: 'تعذّر إتمام الطلب',
      success: 'تم الحفظ بنجاح',
      offline: 'لا يوجد اتصال بالإنترنت',
    };
    const defaultDescs: Record<string, string> = {
      loading: 'نحضّر محتوى الصفحة الآن.',
      empty: 'ستظهر السجلات هنا بمجرد إضافتها.',
      error: 'تحقّق من المدخلات وأعد المحاولة.',
      success: 'جميع التغييرات أصبحت فعّالة الآن.',
      offline: 'أعد الاتصال لمواصلة المزامنة.',
    };
    const titleVal = String(v.title ?? '').trim() || defaultTitles[stateVal] || 'حالة النظام';
    const descVal = String(v.description ?? '').trim() || defaultDescs[stateVal] || '';
    const actionProp = actionLabel
      ? `\n  action={<KayanButton variant="outline" size="sm">${escapeJsxText(actionLabel)}</KayanButton>}`
      : '';
    body = `<KayanStatePanel\n  state=${formatJsxStringValue(stateVal)}\n  title=${formatJsxStringValue(titleVal)}\n  description=${formatJsxStringValue(descVal)}${actionProp}\n/>`;
  } else if (id === 'metric-card') {
    imports.add('KayanMetricCard');
    imports.add('KayanIcon');
    body = `<KayanMetricCard\n  label=${formatJsxStringValue(v.label ?? 'التوفر التشغيلي')}\n  value=${formatJsxStringValue(v.value ?? '99.98%')}\n  change=${formatJsxStringValue(v.change ?? 'آخر ٣٠ يومًا')}\n  trend=${formatJsxStringValue(v.trend ?? 'positive')}\n  icon={<KayanIcon name=${formatJsxStringValue(v.icon ?? 'chart')} size={18} />}\n/>`;
  } else if (id === 'adaptive-navigation') {
    imports.add('KayanAdaptiveNavigation');
    imports.add('KayanIcon');
    body = `<KayanAdaptiveNavigation${propIfDiff('mode', v.mode, 'auto')}\n  activeId="overview"\n  onChange={() => {}}\n  items={[\n    { id: 'overview', label: ${formatJsxStringValue(v.item1Label ?? 'الرئيسية')}, icon: <KayanIcon name="layers" size={16} /> },\n    { id: 'store', label: ${formatJsxStringValue(v.item2Label ?? 'المتجر')}, icon: <KayanIcon name="store" size={16} /> },\n    { id: 'stats', label: ${formatJsxStringValue(v.item3Label ?? 'المؤشرات')}, icon: <KayanIcon name="chart" size={16} /> },\n  ]}\n/>`;
  } else if (id === 'sheet') {
    imports.add('KayanSheet');
    imports.add('KayanButton');
    const code = `${header}\nimport { useState } from 'react';\nimport { KayanButton, KayanSheet } from '@kayan-ui/web';\nimport '@kayan-ui/web/src/styles.css';\n\nexport function Example() {\n  const [open, setOpen] = useState(false);\n  return (\n    <>\n      <KayanButton variant="secondary" onClick={() => setOpen(true)}>\n        ${escapeJsxText(v.triggerLabel ?? 'فتح اللوحة التفاعلية')}\n      </KayanButton>\n      <KayanSheet\n        open={open}\n        onClose={() => setOpen(false)}\n        title=${formatJsxStringValue(v.title ?? 'لوحة كيان المنزلقة')}${propIfDiff('side', v.side, 'end')}\n      >\n        <p>${escapeJsxText(v.body ?? '')}</p>\n        <KayanButton onClick={() => setOpen(false)}>إغلاق اللوحة</KayanButton>\n      </KayanSheet>\n    </>\n  );\n}\n`;
    return {
      format: 'tsx',
      filename: `kayan-${id}.tsx`,
      mimeType: 'text/plain;charset=utf-8',
      code,
      dependencies: deps,
      styleImports,
      setupNoteAr: 'انسخ الملف داخل مشروع React يحتوي حزمة @kayan-ui/web وملف الأنماط الموضح أعلاه.',
    };
  } else if (id === 'swipe-confirm') {
    imports.add('KayanSwipeConfirm');
    body = `<KayanSwipeConfirm\n  label=${formatJsxStringValue(v.label ?? 'اسحب للتأكيد الحرج')}\n  confirmLabel=${formatJsxStringValue(v.confirmLabel ?? 'تم التأكيد بنجاح')}${propIfDiff('disabled', Boolean(v.disabled), false)}\n/>`;
  } else if (id === 'adaptive-grid') {
    imports.add('KayanAdaptiveGrid');
    imports.add('KayanCard');
    body = `<KayanAdaptiveGrid${propIfDiff('gap', v.gap, 'md')}${propIfDiff('minItemWidth', v.minItemWidth, '220px')}>\n  <KayanCard variant="outlined" padding="sm">بطاقة ١</KayanCard>\n  <KayanCard variant="outlined" padding="sm">بطاقة ٢</KayanCard>\n  <KayanCard variant="outlined" padding="sm">بطاقة ٣</KayanCard>\n</KayanAdaptiveGrid>`;
  } else if (id === 'skeleton') {
    imports.add('KayanSkeleton');
    body = `<KayanSkeleton${propIfDiff('variant', v.variant, 'card')} />`;
  } else if (id === 'reveal') {
    imports.add('KayanReveal');
    imports.add('KayanCard');
    const delay = Number(v.delay ?? config.motion.delayMs ?? 0);
    const direction = String(v.direction ?? config.motion.direction ?? 'up');
    if (config.motion.reducedMotion) {
      extraComment = '\n// يحترم تقليل الحركة عبر prefers-reduced-motion داخل styles.css';
    }
    body = `<KayanReveal${propIfDiff('direction', direction, 'up')}${propIfDiff('delay', delay, 0)}>\n  <KayanCard variant="outlined" padding="sm">\n    <strong>${escapeJsxText(v.title ?? 'ظهور تدريجي')}</strong>\n    <p>${escapeJsxText(v.description ?? 'دخول متوازن مع احترام تقليل الحركة')}</p>\n  </KayanCard>\n</KayanReveal>`;
  } else if (id === 'press') {
    imports.add('KayanPress');
    imports.add('KayanCard');
    body = `<KayanPress${propIfDiff('magnetic', Boolean(v.magnetic ?? true), true)}${propIfDiff('disabled', Boolean(v.disabled), false)}>\n  <KayanCard variant="outlined" padding="md">\n    <strong>${escapeJsxText(v.title ?? 'اضغط أو مرّر المؤشر')}</strong>\n    <p>${escapeJsxText(v.description ?? '')}</p>\n  </KayanCard>\n</KayanPress>`;
  } else if (id === 'stagger') {
    imports.add('KayanStagger');
    imports.add('KayanCard');
    body = `<KayanStagger${propIfDiff('stepMs', Number(v.stepMs ?? 70), 70)}>\n  <KayanCard variant="outlined" padding="sm">٠١ · تحليل التجربة</KayanCard>\n  <KayanCard variant="outlined" padding="sm">٠٢ · بناء المكوّن</KayanCard>\n  <KayanCard variant="outlined" padding="sm">٠٣ · التحقق والاعتماد</KayanCard>\n</KayanStagger>`;
  } else if (id === 'glass') {
    imports.add('KayanGlass');
    body = `<KayanGlass>\n  <div style={{ padding: '1.25rem' }}>\n    <strong>${escapeJsxText(v.title ?? 'طبقة زجاجية')}</strong>\n    <p style={{ margin: '0.25rem 0 0' }}>${escapeJsxText(v.description ?? '')}</p>\n  </div>\n</KayanGlass>`;
  } else if (id === 'glow') {
    imports.add('KayanGlow');
    imports.add('KayanCard');
    body = `<KayanGlow${propIfDiff('tone', v.tone, 'primary')}>\n  <KayanCard variant="outlined" padding="md">\n    <strong>${escapeJsxText(v.title ?? 'هالة توهّج تفاعلية')}</strong>\n  </KayanCard>\n</KayanGlow>`;
  } else if (id === 'gradient') {
    imports.add('KayanGradient');
    body = `<KayanGradient>\n  <div style={{ padding: '1.25rem' }}>\n    <strong>${escapeJsxText(v.title ?? 'تدرّج هوية كيان')}</strong>\n    <p style={{ margin: '0.25rem 0 0' }}>${escapeJsxText(v.description ?? '')}</p>\n  </div>\n</KayanGradient>`;
  } else if (id === 'mesh') {
    imports.add('KayanMesh');
    body = `<KayanMesh>\n  <div style={{ padding: '1.25rem' }}>\n    <strong>${escapeJsxText(v.title ?? 'خلفية شبكية لونية')}</strong>\n    <p style={{ margin: '0.25rem 0 0' }}>${escapeJsxText(v.description ?? '')}</p>\n  </div>\n</KayanMesh>`;
  } else if (id === 'animated-border') {
    imports.add('KayanAnimatedBorder');
    body = `<KayanAnimatedBorder>\n  <div style={{ padding: '1.25rem' }}>\n    <strong>${escapeJsxText(v.title ?? 'إطار متدفق')}</strong>\n    <p style={{ margin: '0.25rem 0 0' }}>${escapeJsxText(v.description ?? '')}</p>\n  </div>\n</KayanAnimatedBorder>`;
  } else if (id === 'interactive-tilt') {
    imports.add('KayanTilt');
    imports.add('KayanCard');
    body = `<KayanTilt${propIfDiff('maxTilt', Number(v.maxTilt ?? 10), 10)}>\n  <KayanCard variant="elevated" padding="md">\n    <strong>${escapeJsxText(v.title ?? 'ميلان ثلاثي الأبعاد')}</strong>\n    <p style={{ margin: '0.25rem 0 0' }}>${escapeJsxText(v.description ?? '')}</p>\n  </KayanCard>\n</KayanTilt>`;
  } else if (id === 'kayan-icons') {
    imports.add('KayanIcon');
    body = `<KayanIcon name=${formatJsxStringValue(v.name ?? 'spark')}${propIfDiff('size', Number(v.size ?? 28), 20)}${propIfDiff('strokeWidth', Number(v.strokeWidth ?? 1.8), 1.8)} label=${formatJsxStringValue(`أيقونة ${String(v.name ?? 'spark')}`)} />`;
  } else {
    // Fallback to existing verified componentMeta.codeExample for RVIOS / Fluid / MotionPrimitives
    const fallbackCode = entry.meta.codeExample(config.values);
    const wrapped = needsWrapper
      ? `/* متغيرات التصميم المخصصة:\n${resolveCustomOverrideVars(config)
          .map(([k, val]) => `   ${k}: ${escapeCssValue(val)};`)
          .join('\n')}\n*/\n${fallbackCode}`
      : fallbackCode;
    return {
      format: 'tsx',
      filename: `kayan-${id}.tsx`,
      mimeType: 'text/plain;charset=utf-8',
      code: `${header}\n\n${wrapped}\n`,
      dependencies: deps,
      styleImports: id.startsWith('mp-') ? ['motion/react'] : styleImports,
      setupNoteAr: schema.exportNoteAr,
    };
  }

  const importList = [...imports].sort().join(', ');
  const code = `${header}\nimport React from 'react';\nimport { ${importList} } from '@kayan-ui/web';\nimport '@kayan-ui/web/src/styles.css';${extraComment}\n\nexport function Example() {\n${wrap(body)}\n}\n`;

  return {
    format: 'tsx',
    filename: `kayan-${id}.tsx`,
    mimeType: 'text/plain;charset=utf-8',
    code,
    dependencies: deps,
    styleImports,
    setupNoteAr: 'ثبّت أو اربط حزمة @kayan-ui/web واستورد ملف الأنماط styles.css مع تفعيل dir="rtl".',
  };
}

/* -------------------------------------------------------------------------- */
/*  Standalone HTML / CSS (/ JS) Code Generator                               */
/* -------------------------------------------------------------------------- */

function buildStandaloneTokenCss(config: StudioItemConfig): string {
  const preset = getBrandPreset(config.presetId);
  const p = preset.palette.light;
  const d = config.design;
  const primary = escapeCssValue(d.primaryColor ?? p.primary);
  const accent = escapeCssValue(d.accentColor ?? p.accent);
  const surface = escapeCssValue(d.surfaceColor ?? p.surface);
  const text = escapeCssValue(d.textColor ?? p.text);
  const border = escapeCssValue(d.borderColor ?? p.border);
  const radiusMd = d.radiusPx ?? preset.radiusMdPx;
  const radiusLg = Math.min(36, radiusMd + 6);
  const shadow = STUDIO_SHADOWS[d.shadow ?? preset.shadow];
  const easing = STUDIO_EASINGS[config.motion.easing ?? 'ease-enter'];
  const duration = config.motion.reducedMotion ? '1ms' : `${config.motion.durationMs ?? 240}ms`;

  return `:root {
  --k-color-bg: ${escapeCssValue(p.background)};
  --k-color-surface: ${surface};
  --k-color-text: ${text};
  --k-color-text-muted: ${escapeCssValue(p.textMuted)};
  --k-color-primary: ${primary};
  --k-color-secondary: ${escapeCssValue(p.secondary)};
  --k-color-accent: ${accent};
  --k-color-border: ${border};
  --k-color-danger: ${escapeCssValue(p.danger)};
  --k-color-success: ${escapeCssValue(p.success)};
  --k-color-warning: ${escapeCssValue(p.warning)};
  --k-radius-md: ${radiusMd}px;
  --k-radius-lg: ${radiusLg}px;
  --k-shadow-md: ${shadow};
  --k-duration: ${duration};
  --k-easing: ${easing};
  --k-font-ui: Tajawal, Inter, system-ui, sans-serif;
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}`;
}

export function exportHtmlCss(
  entry: ResolvedWebEntry,
  config: StudioItemConfig,
  includeJs: boolean,
): StudioExportBundle {
  const id = entry.record.id;
  const v = config.values;
  const format: StudioExportFormat = includeJs ? 'html-css-js' : 'html-css';
  const header = buildLicenseHeader(entry, format);
  const tokenCss = buildStandaloneTokenCss(config);
  let componentCss = '';
  let htmlMarkup = '';
  let jsScript = '';

  if (id === 'button') {
    const variant = escapeCssValue(v.variant ?? 'primary');
    const size = escapeCssValue(v.size ?? 'md');
    const fullWidth = Boolean(v.fullWidth);
    const loading = Boolean(v.loading);
    const disabled = Boolean(v.disabled) || loading;
    const text = loading ? String(v.loadingText ?? 'جارٍ الحفظ…') : String(v.label ?? 'حفظ التغييرات');

    componentCss = `.kayan-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  min-height: ${size === 'sm' ? '38px' : size === 'lg' ? '52px' : '48px'};
  padding: 0 ${size === 'sm' ? '0.85rem' : size === 'lg' ? '1.4rem' : '1.15rem'};
  width: ${fullWidth ? '100%' : 'auto'};
  border-radius: var(--k-radius-md);
  border: 1px solid transparent;
  font-family: var(--k-font-ui);
  font-weight: 700;
  font-size: ${size === 'sm' ? '0.875rem' : size === 'lg' ? '1.05rem' : '0.95rem'};
  cursor: pointer;
  transition: transform var(--k-duration) var(--k-easing), box-shadow var(--k-duration) var(--k-easing);
}
.kayan-btn--primary { background: var(--k-color-primary); color: var(--k-color-surface); }
.kayan-btn--secondary { background: var(--k-color-secondary); color: var(--k-color-text); border-color: var(--k-color-border); }
.kayan-btn--outline { background: var(--k-color-surface); color: var(--k-color-text); border-color: var(--k-color-border); }
.kayan-btn--ghost { background: transparent; color: var(--k-color-primary); }
.kayan-btn--danger { background: var(--k-color-danger); color: #ffffff; }
.kayan-btn:hover:not(:disabled) { transform: translateY(-1.5px); box-shadow: var(--k-shadow-md); }
.kayan-btn:active:not(:disabled) { transform: scale(0.98); }
.kayan-btn:disabled { opacity: 0.56; cursor: not-allowed; }`;
    htmlMarkup = `<button type="button" class="kayan-btn kayan-btn--${variant}"${disabled ? ' disabled' : ''}${loading ? ' aria-busy="true"' : ''}>${escapeHtml(text)}</button>`;
  } else if (id === 'card') {
    const variant = escapeCssValue(v.variant ?? 'interactive');
    const padMap: Record<string, string> = { none: '0', sm: '12px', md: '16px', lg: '24px' };
    const pad = padMap[String(v.padding ?? 'md')] ?? '16px';
    const safeImg = sanitizeSafeUrl(v.imageUrl);
    const badge = String(v.badge ?? '').trim();
    const title = String(v.title ?? 'سطح تفاعلي');
    const desc = String(v.description ?? '');
    const price = String(v.price ?? '').trim();
    const actionLabel = String(v.actionLabel ?? '').trim();

    componentCss = `.kayan-card {
  background: var(--k-color-surface);
  color: var(--k-color-text);
  border-radius: var(--k-radius-lg);
  padding: ${pad};
  border: 1px solid ${variant === 'standard' ? 'transparent' : 'var(--k-color-border)'};
  box-shadow: ${variant === 'elevated' ? 'var(--k-shadow-md)' : 'none'};
  font-family: var(--k-font-ui);
  max-width: 420px;
  transition: transform var(--k-duration) var(--k-easing), box-shadow var(--k-duration) var(--k-easing);
}
.kayan-card--interactive:hover { transform: translateY(-2.5px); box-shadow: var(--k-shadow-md); }
.kayan-card img { width: 100%; height: 160px; object-fit: cover; border-radius: var(--k-radius-md); margin-bottom: 12px; }
.kayan-card small { font-weight: 700; color: var(--k-color-primary); }
.kayan-card h3 { margin: 6px 0 0; font-size: 1.05rem; }
.kayan-card p { margin: 6px 0 0; color: var(--k-color-text-muted); line-height: 1.65; }`;
    htmlMarkup = `<article class="kayan-card kayan-card--${variant}">
  ${safeImg ? `<img src="${escapeHtml(safeImg)}" alt="${escapeHtml(v.imageAlt ?? '')}" />` : ''}
  ${badge ? `<small>${escapeHtml(badge)}</small>` : ''}
  <h3>${escapeHtml(title)}</h3>
  ${desc ? `<p>${escapeHtml(desc)}</p>` : ''}
  ${price ? `<div><strong>${escapeHtml(price)}</strong></div>` : ''}
  ${actionLabel ? `<button type="button" style="margin-top:12px;padding:8px 14px;border-radius:var(--k-radius-md);border:1px solid var(--k-color-border);background:var(--k-color-surface);color:var(--k-color-text);cursor:pointer;">${escapeHtml(actionLabel)}</button>` : ''}
</article>`;
  } else if (id === 'field') {
    const type = escapeCssValue(v.type ?? 'email');
    const feedback = String(v.feedback ?? 'hint');
    const disabled = Boolean(v.disabled);
    const msgText =
      feedback === 'error'
        ? String(v.errorText ?? '')
        : feedback === 'success'
          ? String(v.successText ?? '')
          : String(v.hintText ?? '');
    const borderCol =
      feedback === 'error'
        ? 'var(--k-color-danger)'
        : feedback === 'success'
          ? 'var(--k-color-success)'
          : 'var(--k-color-border)';

    componentCss = `.kayan-field { display: grid; gap: 6px; font-family: var(--k-font-ui); max-width: 360px; }
.kayan-field label { font-size: 0.9rem; font-weight: 600; color: var(--k-color-text); }
.kayan-field input {
  min-height: ${v.fieldSize === 'sm' ? '38px' : v.fieldSize === 'lg' ? '52px' : '48px'};
  padding: 0 14px;
  border-radius: var(--k-radius-md);
  border: 1px solid ${borderCol};
  background: var(--k-color-surface);
  color: var(--k-color-text);
  font: inherit;
}
.kayan-field small { color: ${feedback === 'error' ? 'var(--k-color-danger)' : feedback === 'success' ? 'var(--k-color-success)' : 'var(--k-color-text-muted)'}; }`;
    htmlMarkup = `<div class="kayan-field">
  <label for="kayan-input">${escapeHtml(v.label ?? 'البريد الإلكتروني')}</label>
  <input id="kayan-input" type="${escapeHtml(type)}" placeholder="${escapeHtml(v.placeholder ?? '')}"${disabled ? ' disabled' : ''}${feedback === 'error' ? ' aria-invalid="true"' : ''} />
  ${msgText ? `<small>${escapeHtml(msgText)}</small>` : ''}
</div>`;
  } else if (id === 'reveal') {
    const delay = Number(v.delay ?? 0);
    const direction = String(v.direction ?? 'up');
    const transformFrom =
      direction === 'down'
        ? 'translate3d(0, -18px, 0)'
        : direction === 'scale'
          ? 'scale(0.94)'
          : 'translate3d(0, 18px, 0)';
    componentCss = `.kayan-reveal {
  opacity: 0;
  transform: ${transformFrom};
  transition: opacity var(--k-duration) var(--k-easing) ${delay}ms, transform var(--k-duration) var(--k-easing) ${delay}ms;
  background: var(--k-color-surface);
  border: 1px solid var(--k-color-border);
  border-radius: var(--k-radius-lg);
  padding: 16px;
  font-family: var(--k-font-ui);
}
.kayan-reveal.is-visible { opacity: 1; transform: none; }`;
    htmlMarkup = `<div class="kayan-reveal${includeJs ? '' : ' is-visible'}" data-kayan-reveal>
  <strong>${escapeHtml(v.title ?? 'ظهور تدريجي')}</strong>
  <p style="margin:6px 0 0;color:var(--k-color-text-muted);">${escapeHtml(v.description ?? '')}</p>
</div>`;
    if (includeJs) {
      jsScript = `const el = document.querySelector('[data-kayan-reveal]');
if (el && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) { el.classList.add('is-visible'); io.disconnect(); }
  }, { threshold: 0.1 });
  io.observe(el);
} else if (el) { el.classList.add('is-visible'); }`;
    }
  } else if (id === 'glow') {
    const tone = String(v.tone ?? 'primary');
    const glowColor =
      tone === 'accent'
        ? 'var(--k-color-accent)'
        : tone === 'success'
          ? 'var(--k-color-success)'
          : 'var(--k-color-primary)';
    componentCss = `.kayan-glow {
  position: relative;
  isolation: isolate;
  padding: 18px;
  border-radius: var(--k-radius-lg);
  background: var(--k-color-surface);
  border: 1px solid var(--k-color-border);
  font-family: var(--k-font-ui);
}
.kayan-glow::before {
  content: '';
  position: absolute;
  inset: -14%;
  z-index: -1;
  border-radius: 36%;
  filter: blur(32px);
  opacity: 0.36;
  background: radial-gradient(circle at var(--k-gx, 50%) var(--k-gy, 50%), ${glowColor}, transparent 70%);
}`;
    htmlMarkup = `<div class="kayan-glow" data-kayan-glow><strong>${escapeHtml(v.title ?? 'هالة توهّج تفاعلية')}</strong></div>`;
    if (includeJs) {
      jsScript = `const glow = document.querySelector('[data-kayan-glow]');
if (glow) {
  glow.addEventListener('pointermove', (e) => {
    const r = glow.getBoundingClientRect();
    glow.style.setProperty('--k-gx', (((e.clientX - r.left) / Math.max(1, r.width)) * 100).toFixed(1) + '%');
    glow.style.setProperty('--k-gy', (((e.clientY - r.top) / Math.max(1, r.height)) * 100).toFixed(1) + '%');
  });
}`;
    }
  } else {
    componentCss = `.kayan-surface {
  padding: 18px;
  border-radius: var(--k-radius-lg);
  border: 1px solid var(--k-color-border);
  background: var(--k-color-surface);
  color: var(--k-color-text);
  font-family: var(--k-font-ui);
  box-shadow: var(--k-shadow-md);
}`;
    const titleVal = escapeHtml(v.title ?? v.label ?? entry.meta.titleAr);
    const descVal = escapeHtml(v.description ?? v.change ?? entry.meta.descriptionAr);
    htmlMarkup = `<section class="kayan-surface">
  <strong>${titleVal}</strong>
  <p style="margin:6px 0 0;color:var(--k-color-text-muted);">${descVal}</p>
</section>`;
  }

  const code = `${header}
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(entry.meta.titleAr)} — Kayan-UI</title>
  <style>
${tokenCss}

body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 24px;
  background: var(--k-color-bg);
  color: var(--k-color-text);
}

${componentCss}
  </style>
</head>
<body>
  ${htmlMarkup.replace(/\n/g, '\n  ')}${
    includeJs && jsScript
      ? `\n  <script>\n${jsScript
          .split('\n')
          .map((l) => `    ${l}`)
          .join('\n')}\n  </script>`
      : ''
  }
</body>
</html>
`;

  return {
    format,
    filename: `kayan-${id}.html`,
    mimeType: 'text/html;charset=utf-8',
    code,
    dependencies: [],
    styleImports: [],
    setupNoteAr: includeJs
      ? 'ملف HTML مستقل بالكامل يضم CSS وJavaScript والتوكنز المحددة واحترام تقليل الحركة.'
      : 'ملف HTML/CSS مستقل يطابق الإعدادات الحالية ويمكن فتحه مباشرة في أي متصفح.',
  };
}

export function exportStudioCode(
  entry: ResolvedWebEntry,
  config: StudioItemConfig,
  schema: StudioItemSchema,
  format: StudioExportFormat,
): StudioExportBundle {
  if (format === 'html-css') {
    return exportHtmlCss(entry, config, false);
  }
  if (format === 'html-css-js') {
    return exportHtmlCss(entry, config, true);
  }
  return exportReactTsx(entry, config, schema);
}

export function downloadTextFile(filename: string, content: string, mimeType = 'text/plain;charset=utf-8'): boolean {
  try {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    return true;
  } catch {
    return false;
  }
}
