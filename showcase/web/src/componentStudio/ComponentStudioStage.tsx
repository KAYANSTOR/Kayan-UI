import React, { useEffect } from 'react';
import { KayanButton, KayanIcon } from '../../../../packages/web/src';
import { ComponentPreview } from '../previews/PreviewRegistry';
import { buildItemHash } from '../routing/router';
import type { ResolvedWebEntry } from '../registry/webRegistry';
import {
  resolveStudioCssVariables,
  type StudioItemConfig,
  type StudioItemSchema,
  type StudioThemeMode,
  type StudioTransientState,
  type StudioViewport,
} from './studioSchema';

interface ComponentStudioStageProps {
  entry: ResolvedWebEntry;
  canonicalEntry?: ResolvedWebEntry;
  schema: StudioItemSchema;
  config: StudioItemConfig;
  transient: StudioTransientState;
  onViewportChange: (viewport: StudioViewport) => void;
  onPreviewModeChange: (mode: StudioThemeMode) => void;
  onToggleHover: () => void;
  onTogglePause: () => void;
  onToggleReducedMotion: () => void;
  onReplay: () => void;
  onReset: () => void;
  onToggleFullscreen: () => void;
  onQuickCopyCode: () => void;
}

const VIEWPORT_OPTIONS: Array<{ id: StudioViewport; labelAr: string; hint: string }> = [
  { id: 'mobile', labelAr: 'جوال', hint: '375px' },
  { id: 'tablet', labelAr: 'لوحي', hint: '768px' },
  { id: 'desktop', labelAr: 'كمبيوتر', hint: '100%' },
];

export function ComponentStudioStage({
  entry,
  canonicalEntry,
  schema,
  config,
  transient,
  onViewportChange,
  onPreviewModeChange,
  onToggleHover,
  onTogglePause,
  onToggleReducedMotion,
  onReplay,
  onReset,
  onToggleFullscreen,
  onQuickCopyCode,
}: ComponentStudioStageProps) {
  const { record, previewStatus, canonicalId, canCopyCode } = entry;
  const cssVars = resolveStudioCssVariables(config, transient.previewMode) as React.CSSProperties;

  useEffect(() => {
    if (!transient.fullscreen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onToggleFullscreen();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [transient.fullscreen, onToggleFullscreen]);

  const stageContent = (
    <div
      className={`studio-stage-shell${transient.fullscreen ? ' is-fullscreen' : ''}`}
      data-testid={transient.fullscreen ? 'studio-fullscreen-stage' : 'studio-stage-shell'}
    >
      <div className="studio-stage-toolbar" role="toolbar" aria-label="أدوات المعاينة الحية">
        <div className="studio-seg" role="group" aria-label="حجم شاشة المعاينة">
          {VIEWPORT_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              className={`studio-seg__btn${transient.viewport === opt.id ? ' is-active' : ''}`}
              aria-pressed={transient.viewport === opt.id}
              onClick={() => onViewportChange(opt.id)}
              title={`معاينة بحجم ${opt.labelAr} (${opt.hint})`}
              data-testid={`studio-viewport-${opt.id}`}
            >
              {opt.labelAr}
            </button>
          ))}
        </div>

        <div className="studio-stage-toolbar__group">
          <div className="studio-seg" role="group" aria-label="وضع إضاءة المعاينة">
            <button
              type="button"
              className={`studio-seg__btn${transient.previewMode === 'light' ? ' is-active' : ''}`}
              aria-pressed={transient.previewMode === 'light'}
              onClick={() => onPreviewModeChange('light')}
              title="وضع المعاينة الفاتح"
              data-testid="studio-theme-light"
            >
              <KayanIcon name="sun" size={14} />
              <span>فاتح</span>
            </button>
            <button
              type="button"
              className={`studio-seg__btn${transient.previewMode === 'dark' ? ' is-active' : ''}`}
              aria-pressed={transient.previewMode === 'dark'}
              onClick={() => onPreviewModeChange('dark')}
              title="وضع المعاينة الداكن"
              data-testid="studio-theme-dark"
            >
              <KayanIcon name="moon" size={14} />
              <span>داكن</span>
            </button>
          </div>

          {schema.supportsHoverPreview && (
            <button
              type="button"
              className={`studio-tool-btn${transient.hoverPreview ? ' is-active' : ''}`}
              aria-pressed={transient.hoverPreview}
              onClick={onToggleHover}
              title="معاينة حالة التحويم على الجوال أو اللمس"
              data-testid="studio-hover-toggle"
            >
              التحويم
            </button>
          )}

          {schema.supportsPause && (
            <button
              type="button"
              className={`studio-tool-btn${transient.motionPaused ? ' is-active' : ''}`}
              aria-pressed={transient.motionPaused}
              onClick={onTogglePause}
              data-testid="studio-pause-toggle"
            >
              {transient.motionPaused ? 'استئناف' : 'إيقاف'}
            </button>
          )}

          {schema.supportsMotion && (
            <button
              type="button"
              className={`studio-tool-btn${config.motion.reducedMotion ? ' is-active' : ''}`}
              aria-pressed={Boolean(config.motion.reducedMotion)}
              onClick={onToggleReducedMotion}
              title="محاكاة تقليل الحركة"
              data-testid="studio-reduced-motion-toggle"
            >
              تقليل الحركة
            </button>
          )}

          <button
            type="button"
            className="studio-tool-btn"
            onClick={onToggleFullscreen}
            aria-label={transient.fullscreen ? 'إنهاء ملء المساحة' : 'معاينة بملء المساحة'}
            data-testid="studio-fullscreen-btn"
          >
            {transient.fullscreen ? 'إغلاق التوسيع' : 'ملء المساحة'}
          </button>
        </div>
      </div>

      <div
        className={`studio-viewport-wrap studio-viewport-wrap--${transient.viewport}`}
        data-viewport={transient.viewport}
      >
        <div
          className={`inspector__stage studio-isolated-frame${
            record.id.startsWith('fluid-') ? ' inspector__stage--fluid' : ''
          }`}
          dir="rtl"
          data-testid="item-live-stage"
          data-kayan-mode={transient.previewMode}
          data-studio-hover={transient.hoverPreview ? 'true' : undefined}
          data-studio-paused={transient.motionPaused ? 'true' : undefined}
          data-studio-reduced-motion={config.motion.reducedMotion ? 'true' : undefined}
          data-studio-viewport={transient.viewport}
          style={cssVars}
        >
          <div className="studio-isolated-frame__inner">
            <ComponentPreview
              entry={entry}
              id={record.id}
              mode="lab"
              lab={config.values}
              replayKey={transient.replayKey}
            />
          </div>
        </div>
      </div>

      <div className="studio-quick-bar" aria-label="إجراءات سريعة للمعاينة">
        {schema.supportsReplay && (
          <KayanButton variant="outline" size="sm" onClick={onReplay} data-testid="studio-replay-btn">
            إعادة التشغيل
          </KayanButton>
        )}
        <KayanButton variant="ghost" size="sm" onClick={onReset} data-testid="studio-reset-btn">
          إعادة الضبط
        </KayanButton>
        {canCopyCode && (
          <KayanButton
            variant="secondary"
            size="sm"
            onClick={onQuickCopyCode}
            data-testid="studio-quick-copy-btn"
          >
            <KayanIcon name="copy" size={14} />
            <span>نسخ الكود</span>
          </KayanButton>
        )}
      </div>

      {previewStatus === 'alias-reexport' && canonicalId && (
        <div className="alias-callout" role="note">
          <p>
            هذا السجل يوثّق إعادة التصدير في <code>packages/web/src/rvios.ts</code> فقط. لمنع تكرار
            المعاينات الحية عبر أكثر من معرّف، تُعرض المعاينة الفعلية على السجل الأصلي فقط.
          </p>
          <a href={buildItemHash(canonicalId)} className="route-btn-link">
            الانتقال إلى {canonicalEntry?.meta.titleAr ?? canonicalId} ({canonicalId})
          </a>
        </div>
      )}
    </div>
  );

  if (transient.fullscreen) {
    return (
      <div className="studio-fullscreen-backdrop" role="dialog" aria-modal="true" aria-label="معاينة بملء المساحة">
        {stageContent}
      </div>
    );
  }

  return stageContent;
}
