import React, { useRef } from 'react';
import { KayanIcon } from '../../../../packages/web/src';
import { getCategoryLabelAr, getStatusLabelAr } from '../catalog/catalogUtils';
import {
  getPreviewStatusLabelAr,
  type ResolvedWebEntry,
} from '../registry/webRegistry';
import { ComponentPreview } from '../previews/PreviewRegistry';
import { buildItemHash } from '../routing/router';
import { useCardAutoplay } from './GalleryMotionContext';

interface CatalogCardProps {
  entry: ResolvedWebEntry;
  cardIndex?: number;
  baseStatus?: string;
  onToggleApprove?: (itemId: string, baseStatus: string, currentStatus: string) => void;
  isImported?: boolean;
}

/**
 * Pure presentation hint for phone viewports (<= 720px):
 * Only genuinely compact previews that remain legible without zoom at ~165px width
 * opt into the mobile 2-column grid; all wider previews stay in 1 spacious column.
 */
const MOBILE_COMPACT_PREVIEW_IDS = new Set([
  // Components (2 balanced pairs)
  'fluid-morph-dialog',
  'fluid-morph-button',
  'fluid-copy-morph',
  'fluid-spring-switch',
  // States & loading (1 balanced pair)
  'fluid-morph-loader',
  'fluid-progress-ring',
  // Icons (1 balanced pair)
  'kayan-icons',
  'fluid-icon-morph',
  // Motion (1 balanced pair)
  'fluid-word-cycle',
  'fluid-text-reveal',
  // Shapes & effects (3 balanced pairs)
  'glass',
  'glow',
  'gradient',
  'mesh',
  'animated-border',
  'interactive-tilt',
]);

export function CatalogCard({
  entry,
  cardIndex = 0,
  baseStatus,
  onToggleApprove,
  isImported = false,
}: CatalogCardProps) {
  const { record, meta, previewStatus, githubSourceUrl, isTrial } = entry;
  const isApproved = record.status === 'approved';
  const itemHash = buildItemHash(record.id);
  const cardRef = useRef<HTMLElement>(null);

  const {
    hasMotion,
    isPlaying,
    cardPaused,
    prefersReducedMotion,
    demo,
    toggleCardPaused,
    replayCard,
  } = useCardAutoplay(record.id, cardIndex, cardRef);

  const isCompactScaleStage =
    previewStatus === 'live' &&
    (record.id.startsWith('rvios-') ||
      record.id === 'fluid-dashboard' ||
      record.id === 'fluid-spring-calendar' ||
      record.id === 'fluid-bot');

  const isMobileCompact =
    previewStatus === 'live' && MOBILE_COMPACT_PREVIEW_IDS.has(record.id);

  return (
    <article
      ref={cardRef}
      className={`exp-card${previewStatus !== 'live' ? ' exp-card--no-preview' : ''}${isMobileCompact ? ' exp-card--mobile-compact' : ''}${entry.referenceOnly ? ' exp-card--reference' : ''}`}
      data-component-id={record.id}
      data-preview-status={previewStatus}
      data-reference-only={entry.referenceOnly ? 'true' : 'false'}
      data-component-key={entry.componentKey ?? ''}
      data-has-motion={hasMotion ? 'true' : 'false'}
      data-motion-playing={hasMotion && isPlaying ? 'true' : 'false'}
      data-mobile-density={isMobileCompact ? 'compact' : 'spacious'}
    >
      <div
        className={`exp-card__stage${isCompactScaleStage ? ' exp-card__stage--scaled' : ''}`}
        data-motion-paused={hasMotion && !isPlaying ? 'true' : undefined}
      >
        <div className="exp-card__stage-bar">
          {hasMotion ? (
            <div
              className="exp-card__motion-controls"
              role="group"
              aria-label={`التحكم في حركة ${meta.titleAr}`}
            >
              <button
                type="button"
                className="exp-stage-icon-btn"
                onClick={toggleCardPaused}
                aria-pressed={!isPlaying}
                aria-label={
                  isPlaying
                    ? `إيقاف معاينة حركة ${meta.titleAr}`
                    : `تشغيل معاينة حركة ${meta.titleAr}`
                }
                title={
                  prefersReducedMotion
                    ? 'تقليل الحركة مفعّل في النظام'
                    : isPlaying
                      ? 'إيقاف الحركة'
                      : 'تشغيل الحركة'
                }
                disabled={prefersReducedMotion && !cardPaused}
                data-testid={`card-motion-toggle-${record.id}`}
              >
                {isPlaying ? (
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
                    <rect x="2.2" y="1.8" width="2.6" height="8.4" rx="0.8" />
                    <rect x="7.2" y="1.8" width="2.6" height="8.4" rx="0.8" />
                  </svg>
                ) : (
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
                    <path d="M3 1.9L10.2 6L3 10.1V1.9Z" />
                  </svg>
                )}
              </button>
              <button
                type="button"
                className="exp-stage-icon-btn"
                onClick={replayCard}
                aria-label={`إعادة تشغيل حركة ${meta.titleAr}`}
                title="إعادة تشغيل الحركة"
                data-testid={`card-motion-replay-${record.id}`}
              >
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M13 8a5 5 0 1 1-1.35-3.4" />
                  <path d="M13 2.5v3h-3" />
                </svg>
              </button>
            </div>
          ) : (
            <span aria-hidden="true" />
          )}

          <a
            href={itemHash}
            className="exp-stage-view-link"
            aria-label={`عرض ${meta.titleAr}`}
          >
            <span>عرض</span>
            <KayanIcon name="arrow-up-right" size={13} strokeWidth={2.2} />
          </a>
        </div>

        <div className="exp-card__stage-inner">
          <ComponentPreview entry={entry} id={record.id} mode="card" demo={demo} />
        </div>
      </div>

      <footer className="exp-card__footer">
        <div className="exp-card__heading">
          <h3 className="exp-card__title">
            <a
              href={itemHash}
              className="exp-card__title-link"
              aria-label={`فتح صفحة ${meta.titleAr}`}
            >
              {meta.titleAr}
            </a>
          </h3>
          <div className="exp-card__meta" aria-label="بيانات العنصر">
            <span>{getCategoryLabelAr(record.category)}</span>
            <span aria-hidden="true">·</span>
            <span className={`status-text status-text--${record.status}`}>
              {getStatusLabelAr(record.status)}
            </span>
            {entry.referenceOnly && (
              <>
                <span aria-hidden="true">·</span>
                <span className="status-text status-text--reference">مرجع خارجي</span>
              </>
            )}
            {isImported && (
              <>
                <span aria-hidden="true">·</span>
                <span className="status-text status-text--imported">مستورد</span>
              </>
            )}
            {isTrial && (
              <>
                <span aria-hidden="true">·</span>
                <span className="status-text status-text--trial">تجريبي</span>
              </>
            )}
            <span aria-hidden="true">·</span>
            <span className={`readiness-note readiness-note--${previewStatus}`}>
              {getPreviewStatusLabelAr(previewStatus)}
            </span>
          </div>
        </div>

        <div className="exp-card__end-meta">
          {onToggleApprove && !entry.referenceOnly && (
            <button
              type="button"
              className={`approval-toggle-btn${isApproved ? ' is-approved' : ''}`}
              onClick={() =>
                onToggleApprove(record.id, baseStatus ?? record.status, record.status)
              }
              aria-pressed={isApproved}
              aria-label={
                isApproved
                  ? `إلغاء اعتماد ${meta.titleAr}`
                  : `اعتماد ${meta.titleAr}`
              }
              title={isApproved ? 'معتمد — اضغط لإرجاعه للمراجعة' : 'اضغط لاعتماد العنصر'}
              data-testid={`card-approve-btn-${record.id}`}
            >
              {isApproved ? 'معتمد ✓' : 'اعتماد'}
            </button>
          )}
          <code className="exp-card__id" dir="ltr" title={record.id}>
            {record.id}
          </code>
          <a
            href={githubSourceUrl}
            target="_blank"
            rel="noreferrer"
            className="exp-card__source"
            aria-label={`المصدر البرمجي لـ ${meta.titleAr}`}
            title="فتح المصدر على GitHub"
          >
            <KayanIcon name="arrow-up-right" size={14} />
          </a>
        </div>
      </footer>
    </article>
  );
}
