import React, { useEffect, useState } from 'react';
import { KayanButton, KayanIcon, KayanStatePanel } from '../../../../packages/web/src';
import {
  getCategoryLabelAr,
  getKindLabelAr,
  getProvenanceTypeLabelAr,
  getStatusLabelAr,
  type CatalogRecord,
} from '../catalog/catalogUtils';
import type { LabValues } from '../catalog/componentMeta';
import {
  GALLERY_SECTIONS,
  WEB_REGISTRY,
  getPreviewStatusLabelAr,
  type ResolvedWebEntry,
} from '../registry/webRegistry';
import { ComponentPreview } from '../previews/PreviewRegistry';
import {
  APPROVAL_STATUS_OPTIONS,
  getEffectiveStatus,
  loadApprovalOverrides,
  setItemApprovalStatus,
  subscribeApprovalOverrides,
  type ApprovalOverridesMap,
  type ApprovalStatus,
} from '../catalog/approvalStore';
import {
  importedRecordToResolvedEntry,
  loadImportedComponents,
  removeImportedComponentById,
  saveImportedComponents,
  subscribeImportedComponents,
  type ImportedComponentRecord,
} from '../repoImporter/repoImporterModel';
import {
  buildDirectItemUrl,
  buildGalleryHash,
  buildItemHash,
} from '../routing/router';
import { LOCAL_INTAKE_BY_ID } from '../intake/localIntakeRegistry';
import { SITE_EXTRACTED_BY_ID } from '../siteShowcase/siteExtractedRegistry';
import { MOTION_PRIMITIVES_BY_ID } from '../motionPrimitives/motionPrimitivesRegistry';

interface ItemDetailPageProps {
  itemId: string;
  registry?: typeof WEB_REGISTRY;
}

async function copyTextSafe(text: string): Promise<boolean> {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

export function ItemDetailPage({ itemId, registry = WEB_REGISTRY }: ItemDetailPageProps) {
  const [approvals, setApprovals] = useState<ApprovalOverridesMap>(() =>
    loadApprovalOverrides(),
  );
  const [importedItems, setImportedItems] = useState<ImportedComponentRecord[]>(() =>
    loadImportedComponents(),
  );

  useEffect(() => subscribeApprovalOverrides(setApprovals), []);
  useEffect(() => subscribeImportedComponents(setImportedItems), []);

  const importedMatch = importedItems.find((item) => item.id === itemId);
  const rawEntry: ResolvedWebEntry | undefined =
    registry.byId.get(itemId) ??
    LOCAL_INTAKE_BY_ID.get(itemId) ??
    SITE_EXTRACTED_BY_ID.get(itemId) ??
    MOTION_PRIMITIVES_BY_ID.get(itemId) ??
    (importedMatch ? importedRecordToResolvedEntry(importedMatch) : undefined);

  const effectiveStatus = rawEntry
    ? getEffectiveStatus(rawEntry.record.id, rawEntry.record.status, approvals)
    : 'review';
  const entry: ResolvedWebEntry | undefined = rawEntry
    ? {
        ...rawEntry,
        record: { ...rawEntry.record, status: effectiveStatus },
      }
    : undefined;

  const [lab, setLab] = useState<LabValues>({});
  const [replayKey, setReplayKey] = useState(0);
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (!rawEntry) return;
    setLab({ ...(rawEntry.meta.defaultLab ?? {}) });
    setReplayKey(0);
    setCopiedCode(false);
    setCopiedLink(false);
  }, [rawEntry?.record.id]);

  if (!entry) {
    return (
      <section className="item-page item-page--not-found" aria-label="العنصر غير موجود">
        <div className="item-page__breadcrumb">
          <a href={buildGalleryHash('all')}>المعرض</a>
          <span aria-hidden="true">/</span>
          <code>{itemId}</code>
        </div>
        <KayanStatePanel
          state="empty"
          title="العنصر غير موجود في سجل الويب"
          description={`المعرّف «${itemId}» غير مسجّل ضمن عناصر الويب الحالية في الكتالوج أو وصلة التسجيل.`}
          action={
            <a href={buildGalleryHash('all')} className="route-btn-link">
              العودة إلى المعرض
            </a>
          }
        />
      </section>
    );
  }

  const { record, meta, previewStatus, canCopyCode, canonicalId, dependencies, sourceRecord } =
    entry;
  const sectionDef = GALLERY_SECTIONS.find((s) => s.id === entry.section);
  const canonicalEntry = canonicalId ? registry.byId.get(canonicalId) : undefined;
  const directUrl = buildDirectItemUrl(record.id);
  const controls = meta.controls ?? [];
  const codeSnippet = canCopyCode ? meta.codeExample(lab) : null;

  const updateControl = (key: string, value: string | number | boolean) => {
    setLab((prev) => ({ ...prev, [key]: value }));
  };

  const handleCopyCode = async () => {
    if (!canCopyCode || !codeSnippet) return;
    const ok = await copyTextSafe(codeSnippet);
    if (ok) {
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  const handleCopyLink = async () => {
    const ok = await copyTextSafe(directUrl);
    if (ok) {
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const supportItems: Array<{ key: keyof CatalogRecord['supports']; label: string }> = [
    { key: 'rtl', label: 'العربية وRTL' },
    { key: 'light', label: 'الوضع الفاتح' },
    { key: 'dark', label: 'الوضع الداكن' },
    { key: 'reduced_motion', label: 'تقليل الحركة' },
    { key: 'keyboard', label: 'لوحة المفاتيح' },
  ];

  return (
    <article
      className="item-page"
      data-item-id={record.id}
      data-preview-status={previewStatus}
      data-reference-only={entry.referenceOnly ? 'true' : 'false'}
      aria-labelledby="item-page-title"
    >
      <nav className="item-page__breadcrumb" aria-label="مسار التنقل">
        <a href={buildGalleryHash('all')}>المعرض</a>
        <span aria-hidden="true">/</span>
        {sectionDef && (
          <>
            <a href={buildGalleryHash(sectionDef.id)}>{sectionDef.titleAr}</a>
            <span aria-hidden="true">/</span>
          </>
        )}
        <span aria-current="page">{meta.titleAr}</span>
      </nav>

      <header className="item-page__header item-page__header--compact">
        <div className="item-page__title-group">
          <div className="inspector__meta-line">
            <code>{record.id}</code>
            <span aria-hidden="true">·</span>
            <span>{getKindLabelAr(record.kind)}</span>
            <span aria-hidden="true">·</span>
            <span>{getCategoryLabelAr(record.category)}</span>
            <span aria-hidden="true">·</span>
            <span className={`status-text status-text--${record.status}`}>
              {getStatusLabelAr(record.status)}
            </span>
            {entry.referenceOnly && (
              <>
                <span aria-hidden="true">·</span>
                <span className="status-text status-text--reference">مرجع خارجي · غير canonical</span>
              </>
            )}
            <span aria-hidden="true">·</span>
            <span className={`readiness-note readiness-note--${previewStatus}`}>
              {getPreviewStatusLabelAr(previewStatus)}
            </span>
            {entry.isTrial && (
              <>
                <span aria-hidden="true">·</span>
                <span className="status-text status-text--trial">سجل تجريبي</span>
              </>
            )}
          </div>
          <h1 id="item-page-title">
            {meta.titleAr} <span className="item-page__en-name-inline">{record.name}</span>
          </h1>
          <p className="item-page__desc">{meta.descriptionAr}</p>
        </div>

        <div className="item-page__actions">
          <code className="item-page__inline-hash" dir="ltr" data-testid="direct-permalink">
            {buildItemHash(record.id)}
          </code>
          <KayanButton
            variant="outline"
            size="sm"
            onClick={handleCopyLink}
            aria-live="polite"
          >
            {copiedLink ? (
              <>
                <KayanIcon name="check" size={14} />
                <span>تم النسخ</span>
              </>
            ) : (
              <span>نسخ الرابط</span>
            )}
          </KayanButton>
          {importedMatch && (
            <KayanButton
              variant="outline"
              size="sm"
              onClick={() => {
                const updated = removeImportedComponentById(importedItems, importedMatch.id);
                saveImportedComponents(updated);
                setImportedItems(updated);
                window.location.hash = buildGalleryHash('all');
              }}
              data-testid="item-remove-imported"
            >
              حذف من المعرض
            </KayanButton>
          )}
          <a href={buildGalleryHash(entry.section)} className="route-btn-link route-btn-link--ghost route-btn-link--sm">
            العودة للقسم
          </a>
        </div>
      </header>

      {!entry.referenceOnly && <section
        className="item-approval-bar"
        aria-label="اعتماد العنصر من الموقع"
        data-testid="item-approval-bar"
      >
        <div className="item-approval-bar__info">
          <strong>حالة الاعتماد في الموقع:</strong>
          <span className={`status-text status-text--${record.status}`}>
            {getStatusLabelAr(record.status)}
          </span>
        </div>
        <div className="item-approval-bar__actions" role="group" aria-label="تغيير حالة الاعتماد">
          {APPROVAL_STATUS_OPTIONS.map((opt) => {
            const active = record.status === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                className={`item-approval-btn item-approval-btn--${opt.value}${active ? ' is-active' : ''}`}
                aria-pressed={active}
                onClick={() => {
                  const baseStatus = rawEntry?.record.status ?? 'review';
                  const updated = setItemApprovalStatus(
                    record.id,
                    opt.value as ApprovalStatus,
                    baseStatus,
                  );
                  setApprovals(updated);
                }}
                data-testid={`item-status-btn-${opt.value}`}
              >
                {opt.value === 'approved' && active ? `${opt.labelAr} ✓` : opt.labelAr}
              </button>
            );
          })}
        </div>
      </section>}

      <div className="item-cockpit" data-testid="item-cockpit">
        <section className="inspector__block item-cockpit__stage-panel" aria-labelledby="item-preview-heading">
          <div className="inspector__block-head">
            <h2 id="item-preview-heading">المعاينة الحية</h2>
            <div className="inspector__stage-actions">
              {previewStatus === 'live' && meta.supportsReplay && (
                <KayanButton
                  variant="outline"
                  size="sm"
                  onClick={() => setReplayKey((k) => k + 1)}
                >
                  إعادة التشغيل
                </KayanButton>
              )}
              {previewStatus === 'live' && controls.length > 0 && (
                <KayanButton
                  variant="ghost"
                  size="sm"
                  onClick={() => setLab({ ...(meta.defaultLab ?? {}) })}
                >
                  استعادة الافتراضي
                </KayanButton>
              )}
            </div>
          </div>

          <div
            className={`inspector__stage${record.id.startsWith('fluid-') ? ' inspector__stage--fluid' : ''}`}
            data-testid="item-live-stage"
          >
            <ComponentPreview
              entry={entry}
              id={record.id}
              mode="lab"
              lab={lab}
              replayKey={replayKey}
            />
          </div>

          {previewStatus === 'alias-reexport' && canonicalId && (
            <div className="alias-callout" role="note">
              <p>
                هذا السجل يوثّق إعادة التصدير في <code>packages/web/src/rvios.ts</code> فقط.
                لمنع تكرار المعاينات الحية عبر أكثر من معرّف، تُعرض المعاينة الفعلية على السجل
                الأصلي فقط.
              </p>
              <a href={buildItemHash(canonicalId)} className="route-btn-link">
                الانتقال إلى {canonicalEntry?.meta.titleAr ?? canonicalId} ({canonicalId})
              </a>
            </div>
          )}
        </section>

        <section
          className="inspector__block item-cockpit__controls-panel"
          aria-labelledby="item-lab-heading"
          data-testid="item-controls-panel"
        >
          <div className="inspector__block-head">
            <h2 id="item-lab-heading">الحالات والخصائص التفاعلية</h2>
            <span className="inspector__muted-note">
              {entry.referenceOnly ? 'توافق المصدر غير مدقق في Kayan' : 'الخصائص المدعومة فعليًا'}
            </span>
          </div>

          {entry.referenceOnly ? (
            <p className="inspector__empty-note">
              هذه معاينة للمصدر الأصلي فقط؛ لم يُقيّم توافقها مع واجهات Kayan أو دعم RTL ولوحة المفاتيح.
            </p>
          ) : previewStatus !== 'live' ? (
            <p className="inspector__empty-note">
              لا تتوفر عناصر تحكم حيّة لأن هذا السجل مصنّف كـ «{getPreviewStatusLabelAr(previewStatus)}».
            </p>
          ) : controls.length === 0 ? (
            <p className="inspector__empty-note">
              هذا المكوّن لا يوفّر خصائص تبديل خارجية إضافية؛ يمكنك التفاعل معه مباشرة داخل منصة
              المعاينة.
            </p>
          ) : (
            <div className="lab-controls lab-controls--cockpit">
              {controls.map((ctrl) => {
                if (ctrl.kind === 'select') {
                  const current = String(lab[ctrl.key] ?? ctrl.options[0]?.value ?? '');
                  return (
                    <div className="lab-control" key={ctrl.key}>
                      <label htmlFor={`lab-${ctrl.key}`}>{ctrl.labelAr}</label>
                      <select
                        id={`lab-${ctrl.key}`}
                        className="lab-select"
                        value={current}
                        onChange={(e) => updateControl(ctrl.key, e.target.value)}
                      >
                        {ctrl.options.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.labelAr}
                          </option>
                        ))}
                      </select>
                    </div>
                  );
                }

                if (ctrl.kind === 'boolean') {
                  const checked = Boolean(lab[ctrl.key]);
                  return (
                    <label className="lab-checkbox" key={ctrl.key}>
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={(e) => updateControl(ctrl.key, e.target.checked)}
                      />
                      <span>{ctrl.labelAr}</span>
                    </label>
                  );
                }

                const numVal = Number(lab[ctrl.key] ?? ctrl.min);
                return (
                  <div className="lab-control" key={ctrl.key}>
                    <div className="lab-range-head">
                      <label htmlFor={`lab-${ctrl.key}`}>{ctrl.labelAr}</label>
                      <output htmlFor={`lab-${ctrl.key}`}>
                        {numVal}
                        {ctrl.unit ?? ''}
                      </output>
                    </div>
                    <input
                      id={`lab-${ctrl.key}`}
                      type="range"
                      min={ctrl.min}
                      max={ctrl.max}
                      step={ctrl.step ?? 1}
                      value={numVal}
                      onChange={(e) => updateControl(ctrl.key, Number(e.target.value))}
                    />
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>

      <div className="item-page__grid">
        <div className="item-page__primary">

          <section className="inspector__block" aria-labelledby="item-code-heading">
            <div className="inspector__block-head">
              <h2 id="item-code-heading">عينة الاستخدام</h2>
              <KayanButton
                variant="secondary"
                size="sm"
                onClick={handleCopyCode}
                disabled={!canCopyCode}
                aria-live="polite"
                title={
                  canCopyCode
                    ? 'نسخ مثال الاستخدام'
                    : 'النسخ متاح فقط لعينات الاستخدام الصحيحة المربوطة بمعاينة حية'
                }
              >
                {!canCopyCode ? (
                  <span>النسخ غير متاح (بلا عينة محققة)</span>
                ) : copiedCode ? (
                  <>
                    <KayanIcon name="check" size={14} />
                    <span>تم النسخ</span>
                  </>
                ) : (
                  <span>نسخ المثال</span>
                )}
              </KayanButton>
            </div>

            {canCopyCode && codeSnippet ? (
              <>
                <pre className="code-block" dir="ltr">
                  <code>{codeSnippet}</code>
                </pre>
                <p className="code-disclaimer">
                  عينة استخدام فعلية مرتبطة بالتنفيذ المربوط حاليًا — حالة السجل في الكتالوج:{' '}
                  <strong>{getStatusLabelAr(record.status)}</strong>.
                </p>
              </>
            ) : (
              <div className="code-unavailable" role="status">
                <p>
                  {entry.referenceOnly
                    ? 'هذه معاينة مرجعية من UI Moments وليست عينة استخدام لمكوّن Kayan؛ لا تتوفر شيفرة Kayan قابلة للنسخ.'
                    : <>لا تتوفر عينة كود قابلة للنسخ لهذا السجل لأنه{' '}
                      <strong>{getPreviewStatusLabelAr(previewStatus)}</strong>.</>}
                  {canonicalId && (
                    <>
                      {' '}
                      استخدم عينة السجل الأصلي{' '}
                      <a href={buildItemHash(canonicalId)}>
                        <code>{canonicalId}</code>
                      </a>
                      .
                    </>
                  )}
                </p>
              </div>
            )}
          </section>

          {meta.props.length > 0 && previewStatus === 'live' && (
            <section className="inspector__block" aria-labelledby="item-props-heading">
              <h2 id="item-props-heading">الخصائص المهمة</h2>
              <div className="props-table-wrap">
                <table className="props-table">
                  <thead>
                    <tr>
                      <th>الخاصية</th>
                      <th>النوع</th>
                      <th>الافتراضي</th>
                      <th>الوصف</th>
                    </tr>
                  </thead>
                  <tbody>
                    {meta.props.map((prop) => (
                      <tr key={prop.name}>
                        <td>
                          <code>{prop.name}</code>
                        </td>
                        <td>
                          <code className="type-code">{prop.type}</code>
                        </td>
                        <td>
                          <code>{prop.defaultValue ?? '—'}</code>
                        </td>
                        <td>{prop.descriptionAr}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}
        </div>

        <aside className="item-page__sidebar" aria-label="الاعتماديات والمصدر والترخيص">
          <section className="sidebar-card">
            <h2>الاعتماديات</h2>
            <ul className="dep-list" dir="ltr">
              {dependencies.map((dep) => (
                <li key={dep}>
                  <code>{dep}</code>
                </li>
              ))}
            </ul>
          </section>

          <section className="sidebar-card">
            <h2>المصدر والترخيص</h2>
            <dl className="spec-list spec-list--compact">
              <div>
                <dt>نوع الأصل</dt>
                <dd>{getProvenanceTypeLabelAr(record.provenance.type)}</dd>
              </div>
              <div>
                <dt>الترخيص</dt>
                <dd>{record.provenance.license}</dd>
              </div>
              {record.provenance.source_id && (
                <div>
                  <dt>معرّف المصدر</dt>
                  <dd>
                    <code>{record.provenance.source_id}</code>
                  </dd>
                </div>
              )}
              <div>
                <dt>الإسناد</dt>
                <dd>
                  {record.provenance.attribution_required ? (
                    <span className="attribution-note">مطلوب عند التوزيع</span>
                  ) : (
                    'غير مطلوب خارجيًا'
                  )}
                </dd>
              </div>
              <div>
                <dt>ملف التنفيذ</dt>
                <dd className="spec-links">
                  <a href={entry.githubSourceUrl} target="_blank" rel="noreferrer">
                    <code>{record.implementations?.web ?? 'غير محدد'}</code>
                    <KayanIcon name="arrow-up-right" size={14} />
                  </a>
                  {sourceRecord?.repository && (
                    <a href={sourceRecord.repository} target="_blank" rel="noreferrer">
                      مستودع المرجع
                      <KayanIcon name="arrow-up-right" size={14} />
                    </a>
                  )}
                </dd>
              </div>
            </dl>
          </section>

          <section className="sidebar-card">
            <h2>سجل الكتالوج والتوافق</h2>
            <dl className="spec-list spec-list--compact">
              <div>
                <dt>الرمز البرمجي</dt>
                <dd>
                  <code>{entry.componentKey ?? 'غير مربوط بمعاينة مستقلة'}</code>
                </dd>
              </div>
              <div>
                <dt>الحالات الموثّقة</dt>
                <dd>{record.states.join(' · ')}</dd>
              </div>
              <div>
                <dt>الأنماط الموثّقة</dt>
                <dd>{record.variants.join(' · ')}</dd>
              </div>
              <div>
                <dt>التوافق والوصولية</dt>
                <dd>
                  {supportItems
                    .map((s) => `${record.supports[s.key] ? '✓' : '×'} ${s.label}`)
                    .join(' · ')}
                </dd>
              </div>
              <div>
                <dt>النطاق</dt>
                <dd>
                  {record.platforms.includes('flutter')
                    ? 'مشترك (الويب + Flutter — يعرض هذا المعرض الويب فقط)'
                    : 'الويب فقط'}
                </dd>
              </div>
            </dl>
          </section>
        </aside>
      </div>
    </article>
  );
}
