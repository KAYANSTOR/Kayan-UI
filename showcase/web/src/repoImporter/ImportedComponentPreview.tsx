import React from 'react';
import { KayanIcon } from '../../../../packages/web/src';
import { isSafeHttpUrl, type ImportedComponentRecord } from './repoImporterModel';

interface ImportedComponentPreviewProps {
  item: ImportedComponentRecord;
  mode?: 'card' | 'lab';
}

/**
 * Renders a safe, static Kayan-styled preview of an imported repository component.
 * Never executes untrusted code or injects raw HTML.
 */
export function ImportedComponentPreview({
  item,
  mode = 'card',
}: ImportedComponentPreviewProps) {
  const snippetPreview = item.codeSnippet
    ? item.codeSnippet.split('\n').slice(0, mode === 'lab' ? 14 : 6).join('\n')
    : '';
  const safeFileUrl = isSafeHttpUrl(item.fileUrl) ? item.fileUrl : item.repoUrl;

  return (
    <div
      className={`imp-preview${mode === 'lab' ? ' imp-preview--lab' : ''}`}
      data-testid={`imported-preview-${item.id}`}
    >
      <div className="imp-preview__top">
        <div className="imp-preview__repo" dir="ltr">
          <KayanIcon name="grid" size={14} />
          <span>{item.repoFullName}</span>
        </div>
        <span className="imp-preview__license" dir="ltr">
          {item.license}
        </span>
      </div>

      <div className="imp-preview__identity">
        <strong className="imp-preview__name" dir="ltr">
          {item.name}
        </strong>
        <p className="imp-preview__desc">{item.descriptionAr}</p>
      </div>

      {snippetPreview && (
        <pre className="imp-preview__code" dir="ltr">
          <code>{snippetPreview}</code>
        </pre>
      )}

      <div className="imp-preview__footer">
        <code className="imp-preview__path" dir="ltr" title={item.filePath}>
          {item.filePath}
        </code>
        {item.props.length > 0 && (
          <span className="imp-preview__props-count">
            {item.props.length} خصائص موثّقة
          </span>
        )}
        {mode === 'lab' && isSafeHttpUrl(safeFileUrl) && (
          <a
            href={safeFileUrl}
            target="_blank"
            rel="noreferrer"
            className="imp-preview__ext-link"
          >
            فتح الملف الأصلي
            <KayanIcon name="arrow-up-right" size={13} />
          </a>
        )}
      </div>
    </div>
  );
}
