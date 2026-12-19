import React from 'react';
import { KayanIcon } from '../../../../packages/web/src';
import {
  getCategoryLabelAr,
  getGitHubSourceUrl,
  getKindLabelAr,
  getStatusLabelAr,
  type CatalogRecord,
} from '../catalog/catalogUtils';
import { getComponentMeta } from '../catalog/componentMeta';
import { ComponentPreview, hasRealPreview } from '../previews/PreviewRegistry';

interface CatalogCardProps {
  item: CatalogRecord;
  onInspect: (item: CatalogRecord) => void;
}

export function CatalogCard({ item, onInspect }: CatalogCardProps) {
  const meta = getComponentMeta(item);
  const ready = hasRealPreview(item.id);
  const isWidePreview =
    item.id.startsWith('rvios-') ||
    item.id === 'fluid-dashboard' ||
    item.id === 'fluid-spring-calendar' ||
    item.id === 'fluid-bot';

  return (
    <article
      className={`catalog-card${isWidePreview ? ' catalog-card--tall' : ''}`}
      data-component-id={item.id}
      data-preview-ready={ready ? 'true' : 'false'}
    >
      <div className="catalog-card__header">
        <div className="catalog-card__meta">
          <span>{getKindLabelAr(item.kind)}</span>
          <span aria-hidden="true">·</span>
          <span>{getCategoryLabelAr(item.category)}</span>
          <span aria-hidden="true">·</span>
          <span className={`status-text status-text--${item.status}`}>
            {getStatusLabelAr(item.status)}
          </span>
        </div>
        <code className="catalog-card__id">{item.id}</code>
      </div>

      <div className="catalog-card__title-row">
        <h3>
          <button
            type="button"
            className="catalog-card__title-btn"
            onClick={() => onInspect(item)}
            aria-label={`فتح تفاصيل ومختبر ${meta.titleAr}`}
          >
            {meta.titleAr}
          </button>
        </h3>
        <span className="catalog-card__en">{item.name.replace(/^Kayan\s+/, '')}</span>
      </div>

      <p className="catalog-card__desc">{meta.descriptionAr}</p>

      <div className={`preview-stage${isWidePreview ? ' preview-stage--roomy' : ''}`}>
        <ComponentPreview id={item.id} mode="card" />
      </div>

      <div className="catalog-card__footer">
        <button
          type="button"
          className="card-inspect-btn"
          onClick={() => onInspect(item)}
          aria-label={`التفاصيل والمختبر لـ ${meta.titleAr}`}
        >
          <span>التفاصيل والمختبر</span>
          <KayanIcon name="layers" size={15} />
        </button>

        <div className="catalog-card__links">
          <span className="license-note">{item.provenance.license}</span>
          <a
            href={getGitHubSourceUrl(item)}
            target="_blank"
            rel="noreferrer"
            className="source-link"
          >
            المصدر
            <KayanIcon name="arrow-up-right" size={14} />
          </a>
        </div>
      </div>
    </article>
  );
}
