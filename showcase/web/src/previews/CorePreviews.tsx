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

function SheetPreview({ side }: { side: 'start' | 'end' | 'bottom' }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <>
      <KayanButton variant="secondary" onClick={() => setOpen(true)}>
        فتح اللوحة التفاعلية
      </KayanButton>
      <KayanSheet
        open={open}
        onClose={() => setOpen(false)}
        title="لوحة كيان المنزلقة"
        side={side}
        className="preview-sheet-demo"
      >
        <p style={{ marginTop: 0, lineHeight: 1.7 }}>
          هذه معاينة حقيقية لمكوّن <strong>KayanSheet</strong> في جهة{' '}
          <code>{side}</code> مع دعم RTL والإغلاق بالخلفية أو مفتاح Escape.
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
}: {
  mode: 'auto' | 'rail' | 'bottom';
  cardDemoTick?: number;
}) {
  const [userIndex, setUserIndex] = useState<number | null>(null);
  const autoIndex = cardDemoTick !== undefined ? cardDemoTick % NAV_IDS.length : 0;
  const activeId = NAV_IDS[userIndex !== null ? userIndex : autoIndex];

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
        { id: 'overview', label: 'الرئيسية', icon: <KayanIcon name="layers" size={16} /> },
        { id: 'store', label: 'المتجر', icon: <KayanIcon name="store" size={16} /> },
        { id: 'stats', label: 'المؤشرات', icon: <KayanIcon name="chart" size={16} /> },
      ]}
    />
  );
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
    return (
      <div className="preview-stack">
        <KayanButton
          variant={variant}
          size={size}
          loading={loading}
          disabled={disabled}
          fullWidth={fullWidth}
          onClick={() => setClicks((c) => c + 1)}
        >
          {clicks > 0 && mode === 'lab'
            ? `تم الحفظ (${clicks})`
            : loading
              ? 'جارٍ الحفظ…'
              : 'حفظ التغييرات'}
        </KayanButton>
      </div>
    );
  }

  if (id === 'card') {
    const variant =
      (lab.variant as 'standard' | 'outlined' | 'elevated' | 'interactive') ?? 'interactive';
    const padding = (lab.padding as 'none' | 'sm' | 'md' | 'lg') ?? 'md';
    return (
      <KayanCard variant={variant} padding={padding} className="preview-full-card">
        <strong>سطح تفاعلي</strong>
        <p style={{ margin: '0.35rem 0 0', color: 'var(--k-color-text-muted)' }}>
          بطاقة Kayan مبنية على توكنز المساحات والظلال.
        </p>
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
    return (
      <div className="preview-full-width">
        <KayanField
          label="البريد الإلكتروني"
          placeholder="name@kayan.sa"
          type={type}
          fieldSize={fieldSize}
          disabled={disabled}
          hint={feedback === 'hint' ? 'يُستخدم لإرسال تنبيهات النظام.' : undefined}
          error={feedback === 'error' ? 'صيغة البريد الإلكتروني غير صحيحة.' : undefined}
          success={feedback === 'success' ? 'البريد الإلكتروني صالح ومعتمد.' : undefined}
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
    const [title, description] = copy[state];
    return (
      <div className="preview-full-width">
        <KayanStatePanel state={state} title={title} description={description} />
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
    return (
      <div className="preview-full-width preview-center">
        <AdaptiveNavPreview mode={navMode} cardDemoTick={mode === 'card' ? cardTick : undefined} />
      </div>
    );
  }

  if (id === 'sheet') {
    const side = (lab.side as 'start' | 'end' | 'bottom') ?? 'end';
    return <SheetPreview side={side} />;
  }

  if (id === 'metric-card') {
    const trend = (lab.trend as 'positive' | 'negative' | 'neutral') ?? 'positive';
    const changeMap = {
      positive: 'آخر ٣٠ يومًا',
      neutral: 'مستقر هذا الأسبوع',
      negative: 'انخفاض ٢٪ عن الشهر الماضي',
    };
    return (
      <div className="preview-full-width">
        <KayanMetricCard
          label="التوفر التشغيلي"
          value="99.98%"
          change={changeMap[trend]}
          trend={trend}
          icon={<KayanIcon name="chart" size={18} />}
        />
      </div>
    );
  }

  if (id === 'swipe-confirm') {
    const disabled = Boolean(lab.disabled);
    return (
      <div
        className={`preview-full-width${cardActive ? ' preview-swipe-demo' : ''}`}
        key={`${replayKey}-${mode === 'card' ? (demo?.replayNonce ?? 0) : 0}`}
      >
        <KayanSwipeConfirm
          label="اسحب للتأكيد الحرج"
          confirmLabel="تم التأكيد بنجاح"
          disabled={disabled}
        />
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
