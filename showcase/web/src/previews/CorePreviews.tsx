import React, { useEffect, useState } from 'react';
import {
  KayanAdaptiveGrid,
  KayanAdaptiveNavigation,
  KayanButton,
  KayanCard,
  KayanField,
  KayanIcon,
  KayanMetricCard,
  KayanSheet,
  KayanSkeleton,
  KayanStatePanel,
  KayanSwipeConfirm,
  type KayanButtonSize,
  type KayanButtonVariant,
  type KayanState,
} from '../../../../packages/web/src';
import type { LabValues } from '../catalog/componentMeta';
import type { PreviewDemoState } from '../components/galleryMotionModel';

export const CORE_PREVIEW_IDS = new Set([
  'button',
  'card',
  'field',
  'state-panel',
  'skeleton',
  'adaptive-navigation',
  'sheet',
  'metric-card',
  'swipe-confirm',
  'adaptive-grid',
]);

interface CorePreviewProps {
  id: string;
  mode: 'card' | 'lab';
  lab?: LabValues;
  replayKey?: number;
  demo?: PreviewDemoState;
}

function SheetPreview({
  side,
  mode,
  lab = {},
}: {
  side: 'start' | 'end' | 'bottom';
  mode: 'card' | 'lab';
  lab?: LabValues;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const triggerLabel =
    mode === 'lab' && typeof lab.triggerLabel === 'string' && lab.triggerLabel.trim()
      ? lab.triggerLabel
      : 'فتح اللوحة التفاعلية';
  const title =
    mode === 'lab' && typeof lab.title === 'string' && lab.title.trim()
      ? lab.title
      : 'لوحة كيان المنزلقة';
  const body =
    mode === 'lab' && typeof lab.body === 'string' && lab.body.trim()
      ? lab.body
      : null;

  return (
    <>
      <KayanButton variant="secondary" onClick={() => setOpen(true)}>
        {triggerLabel}
      </KayanButton>
      <KayanSheet
        open={open}
        onClose={() => setOpen(false)}
        title={title}
        side={side}
        className="preview-sheet-demo"
      >
        <p style={{ marginTop: 0, lineHeight: 1.7 }}>
          {body ?? (
            <>
              هذه معاينة حقيقية لمكوّن <strong>KayanSheet</strong> في جهة{' '}
              <code>{side}</code> مع دعم RTL والإغلاق بالخلفية أو مفتاح Escape.
            </>
          )}
        </p>
        <KayanButton onClick={() => setOpen(false)}>إغلاق اللوحة</KayanButton>
      </KayanSheet>
    </>
  );
}

const NAV_IDS = ['overview', 'store', 'stats'] as const;

function AdaptiveNavPreview({
  mode,
  cardDemoTick,
  labels,
}: {
  mode: 'auto' | 'rail' | 'bottom';
  cardDemoTick?: number;
  labels?: [string, string, string];
}) {
  const [userIndex, setUserIndex] = useState<number | null>(null);
  const autoIndex = cardDemoTick !== undefined ? cardDemoTick % NAV_IDS.length : 0;
  const activeId = NAV_IDS[userIndex !== null ? userIndex : autoIndex];
  const [l1, l2, l3] = labels ?? ['الرئيسية', 'المتجر', 'المؤشرات'];

  return (
    <KayanAdaptiveNavigation
      mode={mode}
      activeId={activeId}
      onChange={(nextId) => {
        const idx = NAV_IDS.indexOf(nextId as (typeof NAV_IDS)[number]);
        if (idx >= 0) setUserIndex(idx);
      }}
      aria-label="معاينة التنقّل المتكيّف"
      items={[
        { id: 'overview', label: l1, icon: <KayanIcon name="layers" size={16} /> },
        { id: 'store', label: l2, icon: <KayanIcon name="store" size={16} /> },
        { id: 'stats', label: l3, icon: <KayanIcon name="chart" size={16} /> },
      ]}
    />
  );
}

function safePreviewImageUrl(raw: unknown): string {
  if (typeof raw !== 'string') return '';
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) return trimmed;
  try {
    const u = new URL(trimmed);
    return u.protocol === 'https:' || u.protocol === 'http:' ? u.href : '';
  } catch {
    return '';
  }
}

export function CorePreview({ id, mode, lab = {}, replayKey = 0, demo }: CorePreviewProps) {
  const [clicks, setClicks] = useState(0);
  const cardTick = mode === 'card' ? (demo?.tick ?? 0) : 0;
  const cardActive = mode === 'card' && Boolean(demo?.active);

  if (id === 'button') {
    const variant = (lab.variant as KayanButtonVariant) ?? 'primary';
    const size = (lab.size as KayanButtonSize) ?? 'md';
    const loading =
      mode === 'lab'
        ? Boolean(lab.loading)
        : cardActive && cardTick % 2 === 1;
    const disabled = Boolean(lab.disabled);
    const fullWidth = Boolean(lab.fullWidth);
    const customLabel =
      mode === 'lab' && typeof lab.label === 'string' && lab.label.length > 0
        ? lab.label
        : 'حفظ التغييرات';
    const loadingText =
      mode === 'lab' && typeof lab.loadingText === 'string' && lab.loadingText.length > 0
        ? lab.loadingText
        : 'جارٍ الحفظ…';
    const iconName =
      mode === 'lab' && typeof lab.icon === 'string' && lab.icon !== 'none'
        ? lab.icon
        : null;

    return (
      <div className="preview-stack" style={fullWidth ? { width: '100%' } : undefined}>
        <KayanButton
          variant={variant}
          size={size}
          loading={loading}
          loadingText={loadingText}
          disabled={disabled}
          fullWidth={fullWidth}
          onClick={() => setClicks((c) => c + 1)}
        >
          {iconName && <KayanIcon name={iconName as Parameters<typeof KayanIcon>[0]['name']} size={16} />}
          <span>
            {clicks > 0 && mode === 'lab' && lab.label === undefined
              ? `تم الحفظ (${clicks})`
              : loading
                ? loadingText
                : customLabel}
          </span>
        </KayanButton>
      </div>
    );
  }

  if (id === 'card') {
    const variant =
      (lab.variant as 'standard' | 'outlined' | 'elevated' | 'interactive') ?? 'interactive';
    const padding = (lab.padding as 'none' | 'sm' | 'md' | 'lg') ?? 'md';
    if (mode !== 'lab') {
      return (
        <KayanCard variant={variant} padding={padding} className="preview-full-card">
          <strong>سطح تفاعلي</strong>
          <p style={{ margin: '0.35rem 0 0', color: 'var(--k-color-text-muted)' }}>
            بطاقة Kayan مبنية على توكنز المساحات والظلال.
          </p>
        </KayanCard>
      );
    }

    const badge = typeof lab.badge === 'string' ? lab.badge.trim() : '';
    const title =
      typeof lab.title === 'string' && lab.title.trim() ? lab.title : 'سطح تفاعلي بنظام كيان';
    const description =
      typeof lab.description === 'string'
        ? lab.description
        : 'بطاقة Kayan مبنية على توكنز المساحات والظلال.';
    const price = typeof lab.price === 'string' ? lab.price.trim() : '';
    const actionLabel = typeof lab.actionLabel === 'string' ? lab.actionLabel.trim() : '';
    const imageUrl = safePreviewImageUrl(lab.imageUrl);
    const imageAlt = typeof lab.imageAlt === 'string' ? lab.imageAlt : 'معاينة البطاقة';
    const imagePosition = lab.imagePosition === 'inline' ? 'inline' : 'top';

    const contentBlock = (
      <div className="studio-card-content">
        {badge && <small className="studio-card-badge">{badge}</small>}
        <strong style={{ display: 'block' }}>{title}</strong>
        {description && (
          <p style={{ margin: '0.35rem 0 0', color: 'var(--k-color-text-muted)', lineHeight: 1.65 }}>
            {description}
          </p>
        )}
        {price && <div className="studio-card-price">{price}</div>}
        {actionLabel && (
          <div style={{ marginTop: '0.85rem' }}>
            <KayanButton size="sm" variant="outline">
              {actionLabel}
            </KayanButton>
          </div>
        )}
      </div>
    );

    return (
      <KayanCard variant={variant} padding={padding} className="preview-full-card">
        {imageUrl && imagePosition === 'inline' ? (
          <div className="studio-card-inline">
            <img src={imageUrl} alt={imageAlt} className="studio-card-img studio-card-img--inline" />
            {contentBlock}
          </div>
        ) : (
          <>
            {imageUrl && <img src={imageUrl} alt={imageAlt} className="studio-card-img" />}
            {contentBlock}
          </>
        )}
      </KayanCard>
    );
  }

  if (id === 'field') {
    const demoFeedbackOrder = ['hint', 'success', 'error'] as const;
    const feedback =
      mode === 'lab'
        ? ((lab.feedback as string) ?? 'hint')
        : demoFeedbackOrder[cardTick % demoFeedbackOrder.length];
    const fieldSize = (lab.fieldSize as 'sm' | 'md' | 'lg') ?? 'md';
    const type = (lab.type as string) ?? 'email';
    const disabled = Boolean(lab.disabled);
    const label =
      mode === 'lab' && typeof lab.label === 'string' && lab.label.trim()
        ? lab.label
        : 'البريد الإلكتروني';
    const placeholder =
      mode === 'lab' && typeof lab.placeholder === 'string'
        ? lab.placeholder
        : 'name@kayan.sa';
    const hintText =
      mode === 'lab' && typeof lab.hintText === 'string'
        ? lab.hintText
        : 'يُستخدم لإرسال تنبيهات النظام.';
    const errorText =
      mode === 'lab' && typeof lab.errorText === 'string'
        ? lab.errorText
        : 'صيغة البريد الإلكتروني غير صحيحة.';
    const successText =
      mode === 'lab' && typeof lab.successText === 'string'
        ? lab.successText
        : 'البريد الإلكتروني صالح ومعتمد.';

    return (
      <div className="preview-full-width">
        <KayanField
          label={label}
          placeholder={placeholder}
          type={type}
          fieldSize={fieldSize}
          disabled={disabled}
          hint={feedback === 'hint' ? hintText : undefined}
          error={feedback === 'error' ? errorText : undefined}
          success={feedback === 'success' ? successText : undefined}
        />
      </div>
    );
  }

  if (id === 'state-panel') {
    const demoStates: KayanState[] = ['success', 'loading', 'empty', 'error'];
    const state =
      mode === 'lab'
        ? ((lab.state as KayanState) ?? 'success')
        : demoStates[cardTick % demoStates.length];
    const copy: Record<KayanState, [string, string]> = {
      loading: ['جارٍ تجهيز البيانات', 'نحضّر محتوى الصفحة الآن.'],
      empty: ['لا توجد عناصر بعد', 'ستظهر السجلات هنا بمجرد إضافتها.'],
      error: ['تعذّر إتمام الطلب', 'تحقّق من المدخلات وأعد المحاولة.'],
      success: ['تم الحفظ بنجاح', 'جميع التغييرات أصبحت فعّالة الآن.'],
      offline: ['لا يوجد اتصال بالإنترنت', 'أعد الاتصال لمواصلة المزامنة.'],
    };
    const [defTitle, defDesc] = copy[state];
    const title =
      mode === 'lab' && typeof lab.title === 'string' && lab.title.trim() ? lab.title : defTitle;
    const description =
      mode === 'lab' && typeof lab.description === 'string' && lab.description.trim()
        ? lab.description
        : defDesc;
    const actionLabel =
      mode === 'lab' && typeof lab.actionLabel === 'string' ? lab.actionLabel.trim() : '';

    return (
      <div className="preview-full-width">
        <KayanStatePanel
          state={state}
          title={title}
          description={description}
          action={
            actionLabel ? (
              <KayanButton variant="outline" size="sm">
                {actionLabel}
              </KayanButton>
            ) : undefined
          }
        />
      </div>
    );
  }

  if (id === 'skeleton') {
    const variant = (lab.variant as 'text' | 'avatar' | 'card' | 'list') ?? 'card';
    return (
      <div className="preview-full-width preview-center">
        <KayanSkeleton variant={variant} />
      </div>
    );
  }

  if (id === 'adaptive-navigation') {
    const navMode = (lab.mode as 'auto' | 'rail' | 'bottom') ?? 'auto';
    const labels: [string, string, string] | undefined =
      mode === 'lab'
        ? [
            String(lab.item1Label || 'الرئيسية'),
            String(lab.item2Label || 'المتجر'),
            String(lab.item3Label || 'المؤشرات'),
          ]
        : undefined;
    return (
      <div className="preview-full-width preview-center">
        <AdaptiveNavPreview
          mode={navMode}
          cardDemoTick={mode === 'card' ? cardTick : undefined}
          labels={labels}
        />
      </div>
    );
  }

  if (id === 'sheet') {
    const side = (lab.side as 'start' | 'end' | 'bottom') ?? 'end';
    return <SheetPreview side={side} mode={mode} lab={lab} />;
  }

  if (id === 'metric-card') {
    const trend = (lab.trend as 'positive' | 'negative' | 'neutral') ?? 'positive';
    const changeMap = {
      positive: 'آخر ٣٠ يومًا',
      neutral: 'مستقر هذا الأسبوع',
      negative: 'انخفاض ٢٪ عن الشهر الماضي',
    };
    const label =
      mode === 'lab' && typeof lab.label === 'string' && lab.label.trim()
        ? lab.label
        : 'التوفر التشغيلي';
    const value =
      mode === 'lab' && typeof lab.value === 'string' && lab.value.trim() ? lab.value : '99.98%';
    const change =
      mode === 'lab' && typeof lab.change === 'string' && lab.change.trim()
        ? lab.change
        : changeMap[trend];
    const iconName =
      mode === 'lab' && typeof lab.icon === 'string' && lab.icon !== 'none' ? lab.icon : 'chart';

    return (
      <div className="preview-full-width">
        <KayanMetricCard
          label={label}
          value={value}
          change={change}
          trend={trend}
          icon={
            <KayanIcon
              name={iconName as Parameters<typeof KayanIcon>[0]['name']}
              size={18}
            />
          }
        />
      </div>
    );
  }

  if (id === 'swipe-confirm') {
    const disabled = Boolean(lab.disabled);
    const label =
      mode === 'lab' && typeof lab.label === 'string' && lab.label.trim()
        ? lab.label
        : 'اسحب للتأكيد الحرج';
    const confirmLabel =
      mode === 'lab' && typeof lab.confirmLabel === 'string' && lab.confirmLabel.trim()
        ? lab.confirmLabel
        : 'تم التأكيد بنجاح';
    return (
      <div
        className={`preview-full-width${cardActive ? ' preview-swipe-demo' : ''}`}
        key={`${replayKey}-${mode === 'card' ? (demo?.replayNonce ?? 0) : 0}`}
      >
        <KayanSwipeConfirm label={label} confirmLabel={confirmLabel} disabled={disabled} />
      </div>
    );
  }

  if (id === 'adaptive-grid') {
    const gap = (lab.gap as 'sm' | 'md' | 'lg') ?? 'sm';
    const minItemWidth =
      (lab.minItemWidth as string) ?? (mode === 'card' ? '100px' : '160px');
    return (
      <div className="preview-full-width">
        <KayanAdaptiveGrid gap={gap} minItemWidth={minItemWidth}>
          <KayanCard variant="outlined" padding="sm">
            بطاقة ١
          </KayanCard>
          <KayanCard variant="outlined" padding="sm">
            بطاقة ٢
          </KayanCard>
          {mode === 'lab' && (
            <KayanCard variant="outlined" padding="sm">
              بطاقة ٣
            </KayanCard>
          )}
        </KayanAdaptiveGrid>
      </div>
    );
  }

  return null;
}
