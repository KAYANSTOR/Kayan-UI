import React from 'react';
import { KayanIcon } from '../../../../packages/web/src';
import { getCategoryLabelAr, getStatusLabelAr } from '../catalog/catalogUtils';
import {
  getPreviewStatusLabelAr,
  type ResolvedWebEntry,
} from '../registry/webRegistry';
import { ComponentPreview } from '../previews/PreviewRegistry';
import { buildItemHash } from '../routing/router';

interface CatalogCardProps {
  entry: ResolvedWebEntry;
}

export function CatalogCard({ entry }: CatalogCardProps) {
  const { record, meta, previewStatus, githubSourceUrl, isTrial } = entry;
  const itemHash = buildItemHash(record.id);
  const isWidePreview =
    previewStatus === 'live' &&
    (record.id.startsWith('rvios-') ||
      record.id === 'fluid-dashboard' ||
      record.id === 'fluid-spring-calendar' ||
      record.id === 'fluid-bot');

  const isFeaturedStage =
    record.id === 'fluid-shape-morph' ||
    record.id === 'fluid-icon-morph' ||
    record.id === 'fluid-menu-morph' ||
    record.id === 'fluid-morph-dialog' ||
    record.id === 'fluid-pet' ||
    record.id === 'fluid-bot' ||
    record.id === 'fluid-dashboard' ||
    record.id === 'fluid-spring-calendar' ||
    record.id === 'fluid-splash-choice' ||
    record.id === 'rvios-hero';

  return (
    <article
      className={`catalog-card${isWidePreview ? ' catalog-card--wide' : ''}${
        isFeaturedStage ? ' catalog-card--featured' : ''
      }${previewStatus !== 'live' ? ' catalog-card--no-preview' : ''}`}
      data-component-id={record.id}
      data-preview-status={previewStatus}
      data-component-key={entry.componentKey ?? ''}
    >
      <div
        className={`preview-stage${isWidePreview ? ' preview-stage--roomy' : ''}${
          record.id.startsWith('fluid-') ? ' preview-stage--fluid' : ''
        }`}
      >
        <a
          href={itemHash}
          className="fluid-stage-view-btn"
          aria-label={`عرض ${meta.titleAr}`}
        >
          <span>عرض</span>
          <KayanIcon name="arrow-up-right" size={14} strokeWidth={2.2} />
        </a>

        <div className="preview-stage__inner">
          <ComponentPreview entry={entry} id={record.id} mode="card" />
        </div>
      </div>

      <div className="catalog-card__caption">
        <div className="catalog-card__title-row">
          <h3>
            <a
              href={itemHash}
              className="catalog-card__title-link"
              aria-label={`فتح صفحة ${meta.titleAr}`}
            >
              {meta.titleAr}
            </a>
          </h3>
          <code className="catalog-card__id">{record.id}</code>
        </div>

        <p className="catalog-card__desc">{meta.descriptionAr}</p>

        <div className="catalog-card__submeta">
          <span>{getCategoryLabelAr(record.category)}</span>
          <span aria-hidden="true">·</span>
          <span className={`status-text status-text--${record.status}`}>
            {getStatusLabelAr(record.status)}
          </span>
          {isTrial && (
            <>
              <span aria-hidden="true">·</span>
              <span className="status-text status-text--trial">سجل تجريبي</span>
            </>
          )}
          <span aria-hidden="true">·</span>
          <span className={`readiness-note readiness-note--${previewStatus}`}>
            {getPreviewStatusLabelAr(previewStatus)}
          </span>
          <a
            href={githubSourceUrl}
            target="_blank"
            rel="noreferrer"
            className="source-link catalog-card__source"
          >
            <span>المصدر</span>
            <KayanIcon name="arrow-up-right" size={13} />
          </a>
        </div>
      </div>
    </article>
  );
}
