import React from 'react';
import { KayanButton, KayanIcon } from '../../../../packages/web/src';
import type { ResolvedWebEntry } from '../registry/webRegistry';
import {
  downloadTextFile,
  exportStudioCode,
} from './studioExporters';
import type {
  StudioExportFormat,
  StudioItemConfig,
  StudioItemSchema,
} from './studioSchema';

interface ComponentStudioExportPanelProps {
  entry: ResolvedWebEntry;
  schema: StudioItemSchema;
  config: StudioItemConfig;
  format: StudioExportFormat;
  onFormatChange: (format: StudioExportFormat) => void;
  onCopy: (text: string, label: string) => void;
  onToast: (message: string) => void;
}

const FORMAT_LABELS: Record<StudioExportFormat, string> = {
  tsx: 'React / TSX',
  'html-css': 'HTML / CSS',
  'html-css-js': 'HTML / CSS / JS',
};

export function ComponentStudioExportPanel({
  entry,
  schema,
  config,
  format,
  onFormatChange,
  onCopy,
  onToast,
}: ComponentStudioExportPanelProps) {
  if (schema.supportedExportFormats.length === 0) {
    return (
      <div className="code-unavailable" role="status">
        <p>{schema.exportNoteAr}</p>
      </div>
    );
  }

  const activeFormat = schema.supportedExportFormats.includes(format)
    ? format
    : schema.supportedExportFormats[0];
  const bundle = exportStudioCode(entry, config, schema, activeFormat);

  const handleDownload = () => {
    const ok = downloadTextFile(bundle.filename, bundle.code, bundle.mimeType);
    onToast(ok ? `تم تنزيل ${bundle.filename}` : 'تعذّر تنزيل الملف في هذا المتصفح.');
  };

  return (
    <div className="studio-export-panel" data-testid="studio-export-panel">
      <div className="studio-export-head">
        <div className="studio-seg" role="group" aria-label="صيغة الكود المصدّر">
          {schema.supportedExportFormats.map((fmt) => (
            <button
              key={fmt}
              type="button"
              className={`studio-seg__btn${activeFormat === fmt ? ' is-active' : ''}`}
              aria-pressed={activeFormat === fmt}
              onClick={() => onFormatChange(fmt)}
              data-testid={`studio-export-fmt-${fmt}`}
            >
              {FORMAT_LABELS[fmt]}
            </button>
          ))}
        </div>

        <div className="studio-export-actions">
          <KayanButton
            variant="secondary"
            size="sm"
            onClick={() => onCopy(bundle.code, FORMAT_LABELS[activeFormat])}
            data-testid="studio-copy-code-btn"
          >
            <KayanIcon name="copy" size={14} />
            <span>نسخ الكود</span>
          </KayanButton>
          <KayanButton
            variant="outline"
            size="sm"
            onClick={handleDownload}
            data-testid="studio-download-code-btn"
          >
            تنزيل {bundle.filename}
          </KayanButton>
        </div>
      </div>

      <div
        className={`studio-license-note studio-license-note--${schema.licensePolicy}`}
        role="note"
        data-testid="studio-license-note"
      >
        {schema.exportNoteAr}
      </div>

      <pre className="code-block studio-code-block" dir="ltr" data-testid="studio-code-output">
        <code>{bundle.code}</code>
      </pre>

      <div className="studio-export-meta">
        <p>{bundle.setupNoteAr}</p>
        {(bundle.dependencies.length > 0 || bundle.styleImports.length > 0) && (
          <div className="studio-export-deps" dir="ltr">
            {bundle.dependencies.map((d) => (
              <code key={`dep-${d}`}>{d}</code>
            ))}
            {bundle.styleImports.map((s) => (
              <code key={`css-${s}`}>{s}</code>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
