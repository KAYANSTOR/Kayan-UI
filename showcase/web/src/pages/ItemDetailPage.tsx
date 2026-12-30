import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { KayanButton, KayanIcon, KayanStatePanel } from '../../../../packages/web/src';
import {
  getCategoryLabelAr,
  getKindLabelAr,
  getProvenanceTypeLabelAr,
  getStatusLabelAr,
  type CatalogRecord,
} from '../catalog/catalogUtils';
import {
  GALLERY_SECTIONS,
  WEB_REGISTRY,
  getPreviewStatusLabelAr,
  type ResolvedWebEntry,
} from '../registry/webRegistry';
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
import { CORE_ADVANCED_BY_ID } from '../coreAdvanced/coreAdvancedRegistry';
import { MOTION_ADVANCED_BY_ID } from '../motionAdvanced/motionAdvancedRegistry';
import { DATA_ADVANCED_BY_ID } from '../dataAdvanced/dataAdvancedRegistry';
import { ROADMAP_BY_ID } from '../roadmapSuite/roadmapRegistry';
import { WAVE2_BY_ID } from '../wave2Suite/wave2Registry';
import { WAVE3_BY_ID } from '../wave3Suite/wave3Registry';
import {
  createDefaultStudioConfig,
  getItemStudioSchema,
  normalizeStudioDesign,
  normalizeStudioMotion,
  normalizeStudioValues,
  type StudioDesignOverrides,
  type StudioExportFormat,
  type StudioItemConfig,
  type StudioMotionConfig,
  type StudioTabId,
  type StudioThemeMode,
  type StudioTransientState,
  type StudioViewport,
} from '../componentStudio/studioSchema';
import {
  deleteNamedPreset,
  getPresetsForItem,
  loadAllStudioPresets,
  renameNamedPreset,
  restoreSavedPreset,
  saveAllStudioPresets,
  saveNamedPreset,
  type SavedStudioPreset,
  type StudioPresetsStore,
} from '../componentStudio/studioStorage';
import { exportStudioCode } from '../componentStudio/studioExporters';
import { ComponentStudioStage } from '../componentStudio/ComponentStudioStage';
import { ComponentStudioPresets } from '../componentStudio/ComponentStudioPresets';
import { ComponentStudioControls } from '../componentStudio/ComponentStudioControls';
import { ComponentStudioExportPanel } from '../componentStudio/ComponentStudioExportPanel';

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

function getDocumentThemeMode(): StudioThemeMode {
  if (typeof document === 'undefined') return 'light';
  return document.documentElement.getAttribute('data-kayan-mode') === 'dark' ? 'dark' : 'light';
}

export function ItemDetailPage({ itemId, registry = WEB_REGISTRY }: ItemDetailPageProps) {
  const [approvals, setApprovals] = useState<ApprovalOverridesMap>(() =>
    loadApprovalOverrides(),
  );
  const [importedItems, setImportedItems] = useState<ImportedComponentRecord[]>(() =>
    loadImportedComponents(),
  );
  const [presetStore, setPresetStore] = useState<StudioPresetsStore>(() =>
    loadAllStudioPresets(),
  );

  useEffect(() => subscribeApprovalOverrides(setApprovals), []);
  useEffect(() => subscribeImportedComponents(setImportedItems), []);

  const importedMatch = importedItems.find((item) => item.id === itemId);
  const rawEntry: ResolvedWebEntry | undefined =
    registry.byId.get(itemId) ??
    WAVE3_BY_ID.get(itemId) ??
    WAVE2_BY_ID.get(itemId) ??
    ROADMAP_BY_ID.get(itemId) ??
    DATA_ADVANCED_BY_ID.get(itemId) ??
    CORE_ADVANCED_BY_ID.get(itemId) ??
    MOTION_ADVANCED_BY_ID.get(itemId) ??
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

  const schema = useMemo(() => (entry ? getItemStudioSchema(entry) : null), [entry?.record.id, entry?.previewStatus, entry?.canCopyCode]);

  const [config, setConfig] = useState<StudioItemConfig | null>(() =>
    rawEntry && schema ? createDefaultStudioConfig(rawEntry, schema) : null,
  );
  const [activeTab, setActiveTab] = useState<StudioTabId>('content');
  const [exportFormat, setExportFormat] = useState<StudioExportFormat>('tsx');
  const [transient, setTransient] = useState<StudioTransientState>(() => ({
    hoverPreview: false,
    motionPaused: false,
    replayKey: 0,
    viewport: 'desktop',
    previewMode: getDocumentThemeMode(),
    fullscreen: false,
  }));
  const [copiedLink, setCopiedLink] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 2600);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (!rawEntry) {
      setConfig(null);
      return;
    }
    const nextSchema = getItemStudioSchema(rawEntry);
    const nextCfg = createDefaultStudioConfig(rawEntry, nextSchema);
    setConfig(nextCfg);
    setActiveTab(nextSchema.availableTabs[0] ?? 'code');
    setExportFormat(nextSchema.supportedExportFormats[0] ?? 'tsx');
    setTransient({
      hoverPreview: false,
      motionPaused: false,
      replayKey: 0,
      viewport: 'desktop',
      previewMode: getDocumentThemeMode(),
      fullscreen: false,
    });
    setCopiedLink(false);
  }, [rawEntry?.record.id]);

  if (!entry || !schema || !config) {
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
  const savedPresets = getPresetsForItem(presetStore, record.id);

  const handleFieldChange = (key: string, value: string | number | boolean) => {
    setConfig((prev) => {
      if (!prev) return prev;
      const merged = { ...prev.values, [key]: value };
      const normalizedValues = normalizeStudioValues(merged, schema, entry.meta.defaultLab ?? {});
      // Keep motion fields mirrored between values and motion config
      const nextMotion = { ...prev.motion };
      if (key === 'delay') nextMotion.delayMs = Number(normalizedValues.delay ?? 0);
      if (key === 'direction' && (value === 'up' || value === 'down' || value === 'scale')) {
        nextMotion.direction = value;
      }
      if (key === 'stepMs') nextMotion.stepMs = Number(normalizedValues.stepMs ?? 70);
      if (key === 'maxTilt') nextMotion.maxTilt = Number(normalizedValues.maxTilt ?? 10);
      if (key === 'magnetic') nextMotion.magnetic = Boolean(normalizedValues.magnetic);
      return {
        ...prev,
        values: normalizedValues,
        motion: nextMotion,
      };
    });
  };

  const handleDesignChange = (patch: Partial<StudioDesignOverrides>) => {
    setConfig((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        design: normalizeStudioDesign({ ...prev.design, ...patch }),
      };
    });
  };

  const handleMotionChange = (patch: Partial<StudioMotionConfig>) => {
    setConfig((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        motion: normalizeStudioMotion({ ...prev.motion, ...patch }, prev.motion),
      };
    });
  };

  const handleSelectBrandPreset = (presetId: string) => {
    setConfig((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        presetId,
        design: {},
      };
    });
    showToast('تم تطبيق المظهر الجاهز من التوكنز المسجّلة');
  };

  const handleSaveNamedPreset = (name: string) => {
    try {
      const { store, preset } = saveNamedPreset(presetStore, record.id, name, config);
      setPresetStore(store);
      saveAllStudioPresets(store);
      showToast(`تم حفظ الإعداد «${preset.name}» على هذا الجهاز`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'تعذّر حفظ الإعداد.');
    }
  };

  const handleRestoreSavedPreset = (preset: SavedStudioPreset) => {
    const restored = restoreSavedPreset(preset, entry, schema);
    setConfig(restored);
    showToast(`تمت استعادة الإعداد «${preset.name}»`);
  };

  const handleRenameSavedPreset = (presetId: string, newName: string) => {
    const updated = renameNamedPreset(presetStore, record.id, presetId, newName);
    setPresetStore(updated);
    saveAllStudioPresets(updated);
    showToast('تم تحديث اسم الإعداد');
  };

  const handleDeleteSavedPreset = (presetId: string) => {
    const updated = deleteNamedPreset(presetStore, record.id, presetId);
    setPresetStore(updated);
    saveAllStudioPresets(updated);
    showToast('تم حذف الإعداد المحفوظ');
  };

  const handleReset = () => {
    setConfig(createDefaultStudioConfig(entry, schema));
    setTransient((prev) => ({ ...prev, hoverPreview: false, motionPaused: false, replayKey: prev.replayKey + 1 }));
    showToast('تمت إعادة ضبط العنصر للقيم الافتراضية');
  };

  const handleCopyText = async (text: string, label = 'الكود') => {
    const ok = await copyTextSafe(text);
    showToast(ok ? `تم نسخ ${label} بنجاح` : 'تعذّر النسخ في هذا المتصفح.');
  };

  const handleQuickCopyCode = async () => {
    if (!canCopyCode || schema.supportedExportFormats.length === 0) return;
    const fmt = schema.supportedExportFormats.includes(exportFormat)
      ? exportFormat
      : schema.supportedExportFormats[0];
    const bundle = exportStudioCode(entry, config, schema, fmt);
    await handleCopyText(bundle.code, fmt === 'tsx' ? 'كود React/TSX' : 'كود HTML/CSS');
  };

  const handleCopyLink = async () => {
    const ok = await copyTextSafe(directUrl);
    if (ok) {
      setCopiedLink(true);
      showToast('تم نسخ رابط العنصر المباشر');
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
      className="item-page studio-page"
      data-item-id={record.id}
      data-preview-status={previewStatus}
      aria-labelledby="item-page-title"
    >
      {toast && (
        <div className="studio-toast" role="status" aria-live="polite" data-testid="studio-toast">
          {toast}
        </div>
      )}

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

      <section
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
                  showToast(`تم تحديث الحالة إلى «${opt.labelAr}»`);
                }}
                data-testid={`item-status-btn-${opt.value}`}
              >
                {opt.value === 'approved' && active ? `${opt.labelAr} ✓` : opt.labelAr}
              </button>
            );
          })}
        </div>
      </section>

      {previewStatus === 'live' && (
        <ComponentStudioPresets
          activePresetId={config.presetId}
          savedPresets={savedPresets}
          onSelectBrandPreset={handleSelectBrandPreset}
          onSaveNamedPreset={handleSaveNamedPreset}
          onRestoreSavedPreset={handleRestoreSavedPreset}
          onRenameSavedPreset={handleRenameSavedPreset}
          onDeleteSavedPreset={handleDeleteSavedPreset}
        />
      )}

      <div className="studio-workbench" data-testid="item-cockpit">
        <section className="inspector__block studio-workbench__stage" aria-labelledby="item-preview-heading">
          <div className="inspector__block-head">
            <h2 id="item-preview-heading">المعاينة الحية المعزولة</h2>
            <span className="inspector__muted-note">
              {transient.viewport === 'mobile'
                ? 'جوال · 375px'
                : transient.viewport === 'tablet'
                  ? 'لوحي · 768px'
                  : 'كمبيوتر · كامل العرض'}
            </span>
          </div>

          <ComponentStudioStage
            entry={entry}
            canonicalEntry={canonicalEntry}
            schema={schema}
            config={config}
            transient={transient}
            onViewportChange={(viewport: StudioViewport) =>
              setTransient((prev) => ({ ...prev, viewport }))
            }
            onPreviewModeChange={(previewMode: StudioThemeMode) =>
              setTransient((prev) => ({ ...prev, previewMode }))
            }
            onToggleHover={() =>
              setTransient((prev) => ({ ...prev, hoverPreview: !prev.hoverPreview }))
            }
            onTogglePause={() =>
              setTransient((prev) => ({ ...prev, motionPaused: !prev.motionPaused }))
            }
            onToggleReducedMotion={() =>
              handleMotionChange({ reducedMotion: !config.motion.reducedMotion })
            }
            onReplay={() =>
              setTransient((prev) => ({ ...prev, replayKey: prev.replayKey + 1 }))
            }
            onReset={handleReset}
            onToggleFullscreen={() =>
              setTransient((prev) => ({ ...prev, fullscreen: !prev.fullscreen }))
            }
            onQuickCopyCode={handleQuickCopyCode}
          />
        </section>

        <section
          className="inspector__block item-cockpit__controls-panel studio-workbench__controls"
          aria-labelledby="item-lab-heading"
          data-testid="item-controls-panel"
        >
          <div className="inspector__block-head">
            <h2 id="item-lab-heading">لوحة التخصيص</h2>
            <span className="inspector__muted-note">تحديث فوري</span>
          </div>

          <ComponentStudioControls
            schema={schema}
            config={config}
            activeTab={activeTab}
            hoverPreview={transient.hoverPreview}
            onTabChange={setActiveTab}
            onFieldChange={handleFieldChange}
            onDesignChange={handleDesignChange}
            onMotionChange={handleMotionChange}
            onToggleHover={() =>
              setTransient((prev) => ({ ...prev, hoverPreview: !prev.hoverPreview }))
            }
            renderCodePanel={() => (
              <ComponentStudioExportPanel
                entry={entry}
                schema={schema}
                config={config}
                format={exportFormat}
                onFormatChange={setExportFormat}
                onCopy={handleCopyText}
                onToast={showToast}
              />
            )}
          />
        </section>
      </div>

      <div className="item-page__grid">
        <div className="item-page__primary">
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
