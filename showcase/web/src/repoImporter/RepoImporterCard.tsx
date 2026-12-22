import React, { useState } from 'react';
import { KayanIcon } from '../../../../packages/web/src';
import { getCategoryLabelAr } from '../catalog/catalogUtils';
import { GALLERY_SECTIONS } from '../registry/webRegistry';
import { buildItemHash } from '../routing/router';
import {
  isSafeHttpUrl,
  mergeImportedComponents,
  parseGitHubRepoUrl,
  saveImportedComponents,
  type ImportedComponentRecord,
  type RepoImportApiResponse,
} from './repoImporterModel';

interface RepoImporterCardProps {
  importedItems: ImportedComponentRecord[];
  onImportedChange: (items: ImportedComponentRecord[]) => void;
  onRemoveImported: (itemId: string) => void;
}

export function RepoImporterCard({
  importedItems,
  onImportedChange,
  onRemoveImported,
}: RepoImporterCardProps) {
  const [repoUrl, setRepoUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [result, setResult] = useState<RepoImportApiResponse | null>(null);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [showSavedList, setShowSavedList] = useState(false);

  const sectionLabelMap = new Map(GALLERY_SECTIONS.map((s) => [s.id, s.titleAr]));

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    const parsed = parseGitHubRepoUrl(repoUrl);
    if (!parsed) {
      setErrorMsg(
        'أدخل رابط مستودع GitHub عام وصحيح يبدأ بـ https://github.com/owner/repo',
      );
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const response = await fetch('/api/repo-import', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ repoUrl: parsed.canonicalUrl }),
      });

      const data = (await response.json().catch(() => ({}))) as Partial<RepoImportApiResponse> & {
        error?: string;
      };

      if (!response.ok) {
        setErrorMsg(
          data.error ||
            `تعذّر تحليل المستودع حاليًا (رمز الحالة ${response.status}).`,
        );
        return;
      }

      if (!data.repo || !Array.isArray(data.components) || data.components.length === 0) {
        setErrorMsg('لم يعثر الوكيل على مكوّنات واجهة قابلة للاستيراد في هذا المستودع.');
        return;
      }

      setResult({
        repo: data.repo,
        components: data.components,
      });
      setSelectedIds(new Set(data.components.map((c) => c.id)));
    } catch {
      setErrorMsg(
        'تعذّر الاتصال بخادم الوكيل. تحقّق من تشغيل الخادم واتصال الشبكة ثم أعد المحاولة.',
      );
    } finally {
      setLoading(false);
    }
  };

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleToggleAll = () => {
    if (!result) return;
    if (selectedIds.size === result.components.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(result.components.map((c) => c.id)));
    }
  };

  const handleAddSelected = () => {
    if (!result || selectedIds.size === 0) return;
    const chosen = result.components.filter((c) => selectedIds.has(c.id));
    const merged = mergeImportedComponents(importedItems, chosen);
    saveImportedComponents(merged);
    onImportedChange(merged);
    setSuccessMsg(
      `تمت إضافة ${chosen.length} مكوّن من ${result.repo.fullName} إلى المعرض بنجاح.`,
    );
    setResult(null);
    setSelectedIds(new Set());
    setRepoUrl('');
    setShowSavedList(true);
  };

  return (
    <section
      className="repo-agent-card"
      aria-labelledby="repo-agent-title"
      data-testid="repo-importer-card"
    >
      <div className="repo-agent-card__head">
        <div className="repo-agent-card__title-group">
          <div className="repo-agent-card__eyebrow">
            <KayanIcon name="grid" size={14} />
            <span>وكيل استيراد المستودعات بالذكاء الاصطناعي</span>
          </div>
          <h2 id="repo-agent-title">استيراد مكوّنات من أي مستودع GitHub</h2>
          <p>
            أرفق رابط مستودع عام ليحلّل الوكيل ملفات الواجهة ويستخرج المكوّنات والخصائص
            والتراخيص باللغة العربية، ثم يضيفها مباشرة إلى معرضك لتعتمادها وتستعرضها.
          </p>
        </div>

        {importedItems.length > 0 && (
          <button
            type="button"
            className="repo-agent-card__saved-toggle"
            onClick={() => setShowSavedList((prev) => !prev)}
            aria-expanded={showSavedList}
            data-testid="repo-imported-toggle"
          >
            <span>المستوردة ({importedItems.length})</span>
          </button>
        )}
      </div>

      <form className="repo-agent-card__form" onSubmit={handleSubmit} noValidate>
        <label htmlFor="repo-import-url" className="exp-sr-only">
          رابط مستودع GitHub
        </label>
        <input
          id="repo-import-url"
          type="url"
          dir="ltr"
          className="repo-agent-card__input"
          placeholder="https://github.com/owner/repository"
          value={repoUrl}
          onChange={(e) => {
            setRepoUrl(e.target.value);
            if (errorMsg) setErrorMsg(null);
          }}
          disabled={loading}
          autoComplete="off"
          spellCheck={false}
          data-testid="repo-import-input"
        />
        <button
          type="submit"
          className="repo-agent-card__submit"
          disabled={loading}
          data-testid="repo-import-submit"
        >
          {loading ? 'جارٍ تحليل المستودع…' : 'تحليل واستيراد المكوّنات'}
        </button>
      </form>

      {errorMsg && (
        <div
          className="repo-agent-card__message repo-agent-card__message--error"
          role="alert"
          data-testid="repo-import-error"
        >
          <span>{errorMsg}</span>
        </div>
      )}

      {successMsg && (
        <div
          className="repo-agent-card__message repo-agent-card__message--success"
          role="status"
          aria-live="polite"
          data-testid="repo-import-success"
        >
          <span>{successMsg}</span>
        </div>
      )}

      {result && (
        <div className="repo-agent-results" data-testid="repo-import-results">
          <div className="repo-agent-results__head">
            <div>
              <strong dir="ltr">{result.repo.fullName}</strong>
              <span className="repo-agent-results__meta">
                {result.repo.analyzedFiles} ملفات محلّلة · الترخيص: {result.repo.license} ·
                اكتُشف {result.components.length} مكوّنات
              </span>
            </div>
            <div className="repo-agent-results__actions">
              <button
                type="button"
                className="repo-agent-link-btn"
                onClick={handleToggleAll}
              >
                {selectedIds.size === result.components.length
                  ? 'إلغاء تحديد الكل'
                  : 'تحديد الكل'}
              </button>
              <button
                type="button"
                className="repo-agent-card__submit repo-agent-card__submit--compact"
                onClick={handleAddSelected}
                disabled={selectedIds.size === 0}
                data-testid="repo-import-add-selected"
              >
                إضافة المحدد ({selectedIds.size}) للمعرض
              </button>
            </div>
          </div>

          <ul className="repo-agent-list">
            {result.components.map((comp) => {
              const checked = selectedIds.has(comp.id);
              return (
                <li
                  key={comp.id}
                  className={`repo-agent-item${checked ? ' is-selected' : ''}`}
                >
                  <label className="repo-agent-item__label">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleSelect(comp.id)}
                    />
                    <div className="repo-agent-item__body">
                      <div className="repo-agent-item__top">
                        <strong>{comp.titleAr}</strong>
                        <code dir="ltr">{comp.name}</code>
                      </div>
                      <p>{comp.descriptionAr}</p>
                      <div className="repo-agent-item__meta">
                        <span>{sectionLabelMap.get(comp.section) ?? comp.section}</span>
                        <span aria-hidden="true">·</span>
                        <span>{getCategoryLabelAr(comp.category)}</span>
                        <span aria-hidden="true">·</span>
                        <code dir="ltr">{comp.filePath}</code>
                      </div>
                    </div>
                  </label>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {showSavedList && importedItems.length > 0 && (
        <div className="repo-agent-saved" data-testid="repo-imported-list">
          <h3>المكوّنات المستوردة في معرضك</h3>
          <ul className="repo-agent-saved__list">
            {importedItems.map((item) => (
              <li key={item.id} className="repo-agent-saved__row">
                <div className="repo-agent-saved__info">
                  <a href={buildItemHash(item.id)} className="repo-agent-saved__title">
                    {item.titleAr}
                  </a>
                  <span className="repo-agent-saved__meta" dir="ltr">
                    {item.repoFullName} · {item.name}
                  </span>
                </div>
                <div className="repo-agent-saved__actions">
                  {isSafeHttpUrl(item.fileUrl) && (
                    <a
                      href={item.fileUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="repo-agent-link-btn"
                      aria-label={`المصدر الأصلي لـ ${item.titleAr}`}
                    >
                      المصدر
                      <KayanIcon name="arrow-up-right" size={13} />
                    </a>
                  )}
                  <button
                    type="button"
                    className="repo-agent-remove-btn"
                    onClick={() => onRemoveImported(item.id)}
                    aria-label={`حذف ${item.titleAr} من المعرض`}
                  >
                    حذف
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
