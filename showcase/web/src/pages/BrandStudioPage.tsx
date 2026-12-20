import React, { useEffect, useMemo, useRef, useState } from 'react';
import { KayanButton, KayanIcon } from '../../../../packages/web/src';
import {
  APPLICATION_SCOPES,
  buildScopedCssVariables,
  computeScopeImpactDiff,
  createInitialStudioWorkspace,
  exportBrandDocument,
  exportThemeAsCss,
  getFactoryPresetById,
  isValidHex,
  normalizeHex,
  resolveBrandTokens,
  SEMANTIC_ROLE_METADATA,
  TARGET_COMPONENTS,
  TARGET_PAGES,
  TARGET_STATES,
  type ApplicationScopeKind,
  type AppliedScopeSnapshot,
  type BrandTheme,
  type SemanticRoleKey,
  type StudioDraftRecord,
  type StudioWorkspaceState,
  type TargetComponentId,
  type TargetPageId,
  type TargetSlotKey,
  type TargetStateId,
  type ThemeMode,
  validateImportedBrandDocument,
} from '../studio/brandStudioModel';
import {
  cloneWorkspace,
  getActiveDraft,
  saveStudioPersistedState,
  type PersistedStudioState,
} from '../studio/brandStudioStorage';
import { BrandPreviewSandbox } from '../studio/BrandPreviewSandbox';
import { Phase4Workbench } from '../phase4/Phase4Workbench';
import { KayanKeyboardTabs } from '../phase4/SharedTabs';
import { PageComposerWorkbench } from '../phase8/PageComposerWorkbench';
import { FinalReviewWorkbench } from '../phase9/FinalReviewWorkbench';

type EditorTabId = 'raw' | 'roles' | 'assignments' | 'export';
type StudioSectionTab = 'brand' | 'components' | 'composer' | 'intake';

interface BrandStudioPageProps {
  persisted: PersistedStudioState;
  globalDark: boolean;
  onPersistedChange: (next: PersistedStudioState) => void;
  onApplyScope: (snapshot: AppliedScopeSnapshot | null) => void;
}

async function copyTextSafe(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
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
}

function downloadFile(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function BrandStudioPage({
  persisted,
  globalDark,
  onPersistedChange,
  onApplyScope,
}: BrandStudioPageProps) {
  const activeDraft = getActiveDraft(persisted);
  const workspace = activeDraft.workspace;
  const activeTheme =
    workspace.themes.find((t) => t.id === workspace.activeThemeId) ?? workspace.themes[0];
  const comparisonTheme =
    workspace.themes.find((t) => t.id !== activeTheme.id) ?? null;

  const [studioSection, setStudioSection] = useState<StudioSectionTab>(() => {
    if (typeof window !== 'undefined') {
      const q = window.location.hash.split('?')[1] ?? '';
      const tabParam = new URLSearchParams(q).get('tab');
      if (
        tabParam === 'composer' ||
        tabParam === 'components' ||
        tabParam === 'brand' ||
        tabParam === 'intake'
      ) {
        return tabParam;
      }
    }
    return 'brand';
  });

  useEffect(() => {
    const onHash = () => {
      const q = window.location.hash.split('?')[1] ?? '';
      const tabParam = new URLSearchParams(q).get('tab');
      if (
        tabParam === 'composer' ||
        tabParam === 'components' ||
        tabParam === 'brand' ||
        tabParam === 'intake'
      ) {
        setStudioSection(tabParam);
      }
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  const [tab, setTab] = useState<EditorTabId>('raw');
  const [previewMode, setPreviewMode] = useState<ThemeMode>(globalDark ? 'dark' : 'light');
  const [undoStack, setUndoStack] = useState<StudioWorkspaceState[]>([]);
  const [redoStack, setRedoStack] = useState<StudioWorkspaceState[]>([]);
  const [hexDrafts, setHexDrafts] = useState<Record<string, string>>({});
  const [hexErrors, setHexErrors] = useState<Record<string, string>>({});
  const [newRawLabel, setNewRawLabel] = useState('');
  const [newRawLight, setNewRawLight] = useState('#0284C7');
  const [newRawDark, setNewRawDark] = useState('#38BDF8');
  const [importText, setImportText] = useState('');
  const [importErrors, setImportErrors] = useState<string[]>([]);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const flashStatus = (msg: string) => {
    setStatusMessage(msg);
    window.setTimeout(() => {
      setStatusMessage((curr) => (curr === msg ? null : curr));
    }, 3200);
  };

  const commitWorkspace = (
    updater: (prev: StudioWorkspaceState) => StudioWorkspaceState,
    opts?: { bumpVersion?: boolean; skipHistory?: boolean; message?: string },
  ) => {
    const prevWs = cloneWorkspace(workspace);
    const nextWs = updater(cloneWorkspace(workspace));
    if (!opts?.skipHistory) {
      setUndoStack((s) => [...s.slice(-24), prevWs]);
      setRedoStack([]);
    }

    const updatedDraft: StudioDraftRecord = {
      ...activeDraft,
      version: opts?.bumpVersion ? activeDraft.version + 1 : activeDraft.version,
      updatedAt: new Date().toISOString(),
      workspace: nextWs,
    };

    const nextPersisted: PersistedStudioState = {
      ...persisted,
      drafts: persisted.drafts.map((d) => (d.id === activeDraft.id ? updatedDraft : d)),
    };
    saveStudioPersistedState(nextPersisted);
    onPersistedChange(nextPersisted);
    if (opts?.message) flashStatus(opts.message);
  };

  const handleUndo = () => {
    if (undoStack.length === 0) return;
    const prev = undoStack[undoStack.length - 1];
    setUndoStack((s) => s.slice(0, -1));
    setRedoStack((s) => [...s, cloneWorkspace(workspace)]);
    commitWorkspace(() => prev, { skipHistory: true, message: 'تم التراجع عن آخر تعديل' });
  };

  const handleRedo = () => {
    if (redoStack.length === 0) return;
    const next = redoStack[redoStack.length - 1];
    setRedoStack((s) => s.slice(0, -1));
    setUndoStack((s) => [...s, cloneWorkspace(workspace)]);
    commitWorkspace(() => next, { skipHistory: true, message: 'تمت إعادة التعديل' });
  };

  const handleRenameDraft = (name: string) => {
    const updatedDraft: StudioDraftRecord = {
      ...activeDraft,
      name,
      updatedAt: new Date().toISOString(),
    };
    const nextPersisted: PersistedStudioState = {
      ...persisted,
      drafts: persisted.drafts.map((d) => (d.id === activeDraft.id ? updatedDraft : d)),
    };
    saveStudioPersistedState(nextPersisted);
    onPersistedChange(nextPersisted);
  };

  const handleSwitchDraft = (draftId: string) => {
    const nextPersisted: PersistedStudioState = {
      ...persisted,
      activeDraftId: draftId,
    };
    setUndoStack([]);
    setRedoStack([]);
    setHexDrafts({});
    setHexErrors({});
    saveStudioPersistedState(nextPersisted);
    onPersistedChange(nextPersisted);
    flashStatus('تم تحميل المسودة المحلية');
  };

  const handleDuplicateDraft = () => {
    const copyId = `draft-${Date.now()}`;
    const copyDraft: StudioDraftRecord = {
      id: copyId,
      name: `${activeDraft.name} (نسخة)`,
      version: 1,
      updatedAt: new Date().toISOString(),
      workspace: cloneWorkspace(workspace),
    };
    const nextPersisted: PersistedStudioState = {
      ...persisted,
      activeDraftId: copyId,
      drafts: [...persisted.drafts, copyDraft],
    };
    setUndoStack([]);
    setRedoStack([]);
    saveStudioPersistedState(nextPersisted);
    onPersistedChange(nextPersisted);
    flashStatus(`تم إنشاء نسخة جديدة: ${copyDraft.name}`);
  };

  const handleSaveVersion = () => {
    commitWorkspace((ws) => ws, {
      bumpVersion: true,
      skipHistory: true,
      message: `تم حفظ الإصدار v${activeDraft.version + 1} محليًا`,
    });
  };

  const handleResetWorkspace = () => {
    setHexDrafts({});
    setHexErrors({});
    commitWorkspace(() => createInitialStudioWorkspace(), {
      bumpVersion: true,
      message: 'تمت استعادة الإعدادات الافتراضية لجميع السمات',
    });
  };

  const handleSelectTheme = (themeId: string) => {
    setHexDrafts({});
    setHexErrors({});
    commitWorkspace((ws) => ({ ...ws, activeThemeId: themeId }), {
      skipHistory: true,
      message: 'تم تبديل السمة النشطة',
    });
  };

  const handleDuplicateTheme = () => {
    const newId = `custom-${Date.now()}`;
    const copyTheme: BrandTheme = {
      ...JSON.parse(JSON.stringify(activeTheme)),
      id: newId,
      nameAr: `${activeTheme.nameAr} — نسخة`,
      slug: `${activeTheme.slug}-copy-${String(Date.now()).slice(-4)}`,
      isBuiltinPreset: false,
    };
    commitWorkspace(
      (ws) => ({
        ...ws,
        activeThemeId: newId,
        themes: [...ws.themes, copyTheme],
      }),
      { message: `تم نسخ السمة: ${copyTheme.nameAr}` },
    );
  };

  const updateRawTokenHex = (tokenId: string, mode: ThemeMode, rawInput: string) => {
    const key = `${tokenId}:${mode}`;
    setHexDrafts((prev) => ({ ...prev, [key]: rawInput }));
    const normalized = normalizeHex(rawInput);
    if (!normalized) {
      setHexErrors((prev) => ({
        ...prev,
        [key]: 'أدخل قيمة HEX صالحة مثل #0284C7 أو #FFF',
      }));
      return;
    }

    setHexErrors((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });

    commitWorkspace((ws) => {
      const t = ws.themes.find((item) => item.id === ws.activeThemeId);
      const tok = t?.rawTokens.find((r) => r.id === tokenId);
      if (tok) {
        tok.hexByMode[mode] = normalized;
      }
      return ws;
    });
  };

  const handleAddRawToken = (e: React.FormEvent) => {
    e.preventDefault();
    const label = newRawLabel.trim();
    const lightNorm = normalizeHex(newRawLight);
    const darkNorm = normalizeHex(newRawDark);
    if (!label || !lightNorm || !darkNorm) {
      flashStatus('تحقّق من اسم اللون وقيم HEX للوضعين الفاتح والداكن');
      return;
    }
    const id = `raw-custom-${Date.now().toString(36)}`;
    commitWorkspace(
      (ws) => {
        const t = ws.themes.find((item) => item.id === ws.activeThemeId);
        t?.rawTokens.push({
          id,
          labelAr: label,
          hexByMode: { light: lightNorm, dark: darkNorm },
        });
        return ws;
      },
      { message: `تمت إضافة القيمة الخام: ${label}` },
    );
    setNewRawLabel('');
  };

  const handleMapRole = (role: SemanticRoleKey, rawId: string) => {
    commitWorkspace((ws) => {
      const t = ws.themes.find((item) => item.id === ws.activeThemeId);
      if (t) {
        t.rolesByMode[previewMode][role] = rawId;
      }
      return ws;
    });
  };

  const handleSetPageOverride = (role: SemanticRoleKey, rawId: string) => {
    commitWorkspace((ws) => {
      const t = ws.themes.find((item) => item.id === ws.activeThemeId);
      if (!t) return ws;
      const pageBucket = (t.pageOverrides[ws.activePageId] ??= {});
      const modeBucket = (pageBucket[previewMode] ??= {});
      if (!rawId) {
        delete modeBucket[role];
      } else {
        modeBucket[role] = rawId;
      }
      return ws;
    });
  };

  const handleSetInstanceSlot = (slot: TargetSlotKey, role: SemanticRoleKey) => {
    commitWorkspace((ws) => {
      const t = ws.themes.find((item) => item.id === ws.activeThemeId);
      if (!t) return ws;
      const compBucket = (t.instanceAssignments[ws.activeComponentId] ??= {});
      const stateBucket = (compBucket[ws.activeStateId] ??= {});
      stateBucket[slot] = role;
      return ws;
    });
  };

  const handleApplyToScope = () => {
    const snapshot: AppliedScopeSnapshot = {
      scope: workspace.applicationScope,
      themeId: activeTheme.id,
      themeNameAr: activeTheme.nameAr,
      pageId: workspace.activePageId,
      componentId: workspace.activeComponentId,
      stateId: workspace.activeStateId,
      appliedAt: new Date().toISOString(),
      theme: JSON.parse(JSON.stringify(activeTheme)),
    };
    const nextPersisted: PersistedStudioState = {
      ...persisted,
      appliedScope: snapshot,
    };
    saveStudioPersistedState(nextPersisted);
    onPersistedChange(nextPersisted);
    onApplyScope(snapshot);
    const scopeLabel =
      APPLICATION_SCOPES.find((s) => s.id === workspace.applicationScope)?.labelAr ??
      workspace.applicationScope;
    flashStatus(`تم التطبيق على النطاق: ${scopeLabel}`);
  };

  const handleClearAppliedScope = () => {
    const nextPersisted: PersistedStudioState = {
      ...persisted,
      appliedScope: null,
    };
    saveStudioPersistedState(nextPersisted);
    onPersistedChange(nextPersisted);
    onApplyScope(null);
    flashStatus('تم فصل التخصيص وإعادة المعرض للهوية الافتراضية');
  };

  const exportJsonText = useMemo(
    () => JSON.stringify(exportBrandDocument(activeDraft), null, 2),
    [activeDraft],
  );
  const exportCssText = useMemo(() => exportThemeAsCss(activeTheme), [activeTheme]);

  const handleImportJson = (rawText: string) => {
    setImportErrors([]);
    let parsed: unknown;
    try {
      parsed = JSON.parse(rawText);
    } catch {
      setImportErrors(['تعذّر قراءة JSON — تحقّق من صحة الأقواس وعلامات التنصيص.']);
      return;
    }

    const result = validateImportedBrandDocument(parsed);
    if (!result.ok) {
      setImportErrors(result.errors);
      return;
    }

    const importedDraftId = `draft-import-${Date.now()}`;
    const importedDraft: StudioDraftRecord = {
      id: importedDraftId,
      name: `${result.data.draftName} (مستورد)`,
      version: Math.max(1, Number(result.data.draftVersion) || 1),
      updatedAt: new Date().toISOString(),
      workspace: result.data.workspace,
    };

    const nextPersisted: PersistedStudioState = {
      ...persisted,
      activeDraftId: importedDraftId,
      drafts: [...persisted.drafts, importedDraft],
    };
    saveStudioPersistedState(nextPersisted);
    onPersistedChange(nextPersisted);
    setImportText('');
    setUndoStack([]);
    setRedoStack([]);
    flashStatus(`تم استيراد المسودة بنجاح: ${importedDraft.name}`);
  };

  const handleFileImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = String(reader.result ?? '');
      setImportText(content);
      handleImportJson(content);
    };
    reader.readAsText(file, 'utf-8');
    e.target.value = '';
  };

  const baselineTheme = activeTheme.isBuiltinPreset
    ? getFactoryPresetById(activeTheme.id)
    : activeTheme;

  const impactSummary = useMemo(
    () =>
      computeScopeImpactDiff({
        draftTheme: activeTheme,
        baselineTheme,
        mode: previewMode,
        scope: workspace.applicationScope,
        pageId: workspace.activePageId,
        componentId: workspace.activeComponentId,
        stateId: workspace.activeStateId,
      }),
    [
      activeTheme,
      baselineTheme,
      previewMode,
      workspace.applicationScope,
      workspace.activePageId,
      workspace.activeComponentId,
      workspace.activeStateId,
    ],
  );

  const activeResolved = useMemo(
    () =>
      resolveBrandTokens({
        theme: activeTheme,
        mode: previewMode,
        pageId: workspace.activePageId,
        componentId: workspace.activeComponentId,
        stateId: workspace.activeStateId,
      }),
    [
      activeTheme,
      previewMode,
      workspace.activePageId,
      workspace.activeComponentId,
      workspace.activeStateId,
    ],
  );

  const activeComponentDef =
    TARGET_COMPONENTS.find((c) => c.id === workspace.activeComponentId) ??
    TARGET_COMPONENTS[0];
  const currentPageOverrides =
    activeTheme.pageOverrides[workspace.activePageId]?.[previewMode] ?? {};

  return (
    <section className="brand-studio" aria-labelledby="brand-studio-title">
      <header className="brand-studio__hero">
        <div>
          <p className="hero__kicker">الاستوديو · المرحلة 02 (حفظ محلي فقط)</p>
          <h1 id="brand-studio-title">محرر الهوية وقوالب السمات</h1>
          <p className="brand-studio__lead">
            إدارة الألوان على ثلاثة مستويات: <strong>قيم خام (HEX)</strong>، ثم{' '}
            <strong>أدوار دلالية</strong>، ثم <strong>تخصيصات</strong> مرتبطة بعنصر وحالة أو صفحة
            محددة. تُحفظ المسودات في هذا المتصفح فقط (بلا مزامنة بين الأجهزة أو نشر تلقائي).
          </p>
        </div>

        <div className="brand-studio__mode-switch" role="group" aria-label="وضع معاينة الاستوديو">
          <button
            type="button"
            className={`studio-mode-btn${previewMode === 'light' ? ' is-active' : ''}`}
            aria-pressed={previewMode === 'light'}
            onClick={() => setPreviewMode('light')}
          >
            <KayanIcon name="sun" size={15} />
            <span>وضع فاتح</span>
          </button>
          <button
            type="button"
            className={`studio-mode-btn${previewMode === 'dark' ? ' is-active' : ''}`}
            aria-pressed={previewMode === 'dark'}
            onClick={() => setPreviewMode('dark')}
          >
            <KayanIcon name="moon" size={15} />
            <span>وضع داكن</span>
          </button>
        </div>
      </header>

      <div className="p4-studio-mode-bar">
        <KayanKeyboardTabs
          variant="pills"
          size="md"
          labelAr="أقسام الاستوديو"
          testIdPrefix="studio-section"
          activeId={studioSection}
          onChange={(id) => setStudioSection(id as StudioSectionTab)}
          tabs={[
            {
              id: 'brand',
              labelAr: '١. محرر الهوية والسمات (المرحلة 02)',
              content: null,
            },
            {
              id: 'components',
              labelAr: '٢. مخصّص المكوّنات (المرحلة 04)',
              content: null,
            },
            {
              id: 'composer',
              labelAr: '٣. مؤلّف الصفحات وأنظمة التصميم (المرحلة 08)',
              content: null,
            },
            {
              id: 'intake',
              labelAr: '٤. المراجعة النهائية واستقبال المراجع (المرحلة 09)',
              content: null,
            },
          ]}
        />
      </div>

      {statusMessage && (
        <div className="studio-toast" role="status" aria-live="polite">
          <KayanIcon name="check" size={16} />
          <span>{statusMessage}</span>
        </div>
      )}

      {studioSection === 'intake' ? (
        <FinalReviewWorkbench />
      ) : studioSection === 'composer' ? (
        <PageComposerWorkbench previewMode={previewMode} />
      ) : studioSection === 'components' ? (
        <div
          className="p4-studio-scoped-wrap"
          data-studio-mode={previewMode}
          style={buildScopedCssVariables(activeResolved) as unknown as React.CSSProperties}
        >
          <Phase4Workbench context="studio" defaultGroup="all" />
        </div>
      ) : (
        <>

      {/* Draft & Preset Toolbar */}
      <div className="studio-toolbar" role="region" aria-label="إدارة المسودات والسمات">
        <div className="studio-toolbar__group">
          <label htmlFor="studio-draft-select" className="studio-label">
            المسودة المحلية
          </label>
          <div className="studio-inline-row">
            <select
              id="studio-draft-select"
              className="lab-select"
              value={activeDraft.id}
              onChange={(e) => handleSwitchDraft(e.target.value)}
            >
              {persisted.drafts.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name} (v{d.version})
                </option>
              ))}
            </select>
            <input
              type="text"
              className="studio-text-input"
              aria-label="اسم المسودة الحالية"
              value={activeDraft.name}
              onChange={(e) => handleRenameDraft(e.target.value)}
              placeholder="اسم المسودة"
            />
            <span className="studio-version-tag" dir="ltr">
              v{activeDraft.version}
            </span>
          </div>
        </div>

        <div className="studio-toolbar__actions">
          <KayanButton variant="secondary" size="sm" onClick={handleSaveVersion}>
            حفظ إصدار
          </KayanButton>
          <KayanButton variant="outline" size="sm" onClick={handleDuplicateDraft}>
            تكرار المسودة
          </KayanButton>
          <KayanButton
            variant="outline"
            size="sm"
            onClick={handleUndo}
            disabled={undoStack.length === 0}
          >
            تراجع ({undoStack.length})
          </KayanButton>
          <KayanButton
            variant="outline"
            size="sm"
            onClick={handleRedo}
            disabled={redoStack.length === 0}
          >
            إعادة ({redoStack.length})
          </KayanButton>
          <KayanButton variant="ghost" size="sm" onClick={handleResetWorkspace}>
            إعادة تعيين
          </KayanButton>
        </div>
      </div>

      {/* Theme Preset Switcher */}
      <div className="studio-presets" role="region" aria-label="قوالب السمات الجاهزة والمخصصة">
        <div className="studio-presets__list">
          {workspace.themes.map((theme) => {
            const lightRes = resolveBrandTokens({ theme, mode: 'light' });
            const darkRes = resolveBrandTokens({ theme, mode: 'dark' });
            const active = theme.id === activeTheme.id;
            return (
              <button
                key={theme.id}
                type="button"
                data-testid={`preset-btn-${theme.slug}`}
                className={`studio-preset-card${active ? ' is-active' : ''}`}
                aria-pressed={active}
                onClick={() => handleSelectTheme(theme.id)}
              >
                <div className="studio-preset-card__swatches" aria-hidden="true">
                  <span style={{ background: lightRes.roles.primary }} />
                  <span style={{ background: lightRes.roles.accent }} />
                  <span style={{ background: darkRes.roles.background }} />
                  <span style={{ background: darkRes.roles.accent }} />
                </div>
                <div className="studio-preset-card__text">
                  <strong>{theme.nameAr}</strong>
                  <small>{theme.isBuiltinPreset ? 'قالب مدمج' : 'سمة مخصصة'}</small>
                </div>
              </button>
            );
          })}
        </div>
        <button type="button" className="studio-add-theme-btn" onClick={handleDuplicateTheme}>
          + نسخ السمة النشطة
        </button>
      </div>

      {/* Main Two-Column Workbench */}
      <div className="studio-workbench">
        <div className="studio-editor-col">
          <div className="studio-tabs" role="tablist" aria-label="مستويات محرر الهوية">
            {(
              [
                { id: 'raw', label: '١. القيم الخام (HEX)' },
                { id: 'roles', label: '٢. الأدوار الدلالية' },
                { id: 'assignments', label: '٣. التخصيص والنطاق' },
                { id: 'export', label: 'JSON / CSS' },
              ] as Array<{ id: EditorTabId; label: string }>
            ).map((t) => (
              <button
                key={t.id}
                role="tab"
                type="button"
                id={`studio-tab-${t.id}`}
                aria-selected={tab === t.id}
                aria-controls={`studio-panel-${t.id}`}
                className={`studio-tab${tab === t.id ? ' is-active' : ''}`}
                onClick={() => setTab(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>

          {tab === 'raw' && (
            <div
              id="studio-panel-raw"
              role="tabpanel"
              aria-labelledby="studio-tab-raw"
              className="studio-panel"
            >
              <p className="studio-panel__hint">
                كل قيمة خام تحتفظ بلون <strong>فاتح</strong> ولون <strong>داكن</strong> مستقلّين.
                التعديل هنا لا يستخدم استبدالًا نصيًا شاملًا بل يحدّث الأدوار المرتبطة فقط.
              </p>

              <div className="studio-raw-list">
                {activeTheme.rawTokens.map((tok) => {
                  const lightKey = `${tok.id}:light`;
                  const darkKey = `${tok.id}:dark`;
                  const lightText = hexDrafts[lightKey] ?? tok.hexByMode.light;
                  const darkText = hexDrafts[darkKey] ?? tok.hexByMode.dark;
                  return (
                    <div key={tok.id} className="studio-raw-row">
                      <div className="studio-raw-row__label">
                        <strong>{tok.labelAr}</strong>
                        <code dir="ltr">{tok.id}</code>
                      </div>

                      <div className="studio-raw-row__modes">
                        <div className="studio-hex-control">
                          <label htmlFor={`color-${lightKey}`}>فاتح</label>
                          <div className="studio-hex-input-wrap">
                            <input
                              id={`color-${lightKey}`}
                              type="color"
                              value={isValidHex(tok.hexByMode.light) ? tok.hexByMode.light : '#000000'}
                              onChange={(e) => updateRawTokenHex(tok.id, 'light', e.target.value)}
                              aria-label={`منتقي اللون الفاتح لـ ${tok.labelAr}`}
                            />
                            <input
                              type="text"
                              dir="ltr"
                              data-testid={`hex-${tok.id}-light`}
                              className={`studio-hex-text${hexErrors[lightKey] ? ' is-invalid' : ''}`}
                              value={lightText}
                              aria-label={`قيمة HEX للوضع الفاتح لـ ${tok.labelAr}`}
                              aria-invalid={Boolean(hexErrors[lightKey])}
                              onChange={(e) => updateRawTokenHex(tok.id, 'light', e.target.value)}
                            />
                          </div>
                          {hexErrors[lightKey] && (
                            <span className="studio-field-error" role="alert">
                              {hexErrors[lightKey]}
                            </span>
                          )}
                        </div>

                        <div className="studio-hex-control">
                          <label htmlFor={`color-${darkKey}`}>داكن</label>
                          <div className="studio-hex-input-wrap">
                            <input
                              id={`color-${darkKey}`}
                              type="color"
                              value={isValidHex(tok.hexByMode.dark) ? tok.hexByMode.dark : '#000000'}
                              onChange={(e) => updateRawTokenHex(tok.id, 'dark', e.target.value)}
                              aria-label={`منتقي اللون الداكن لـ ${tok.labelAr}`}
                            />
                            <input
                              type="text"
                              dir="ltr"
                              data-testid={`hex-${tok.id}-dark`}
                              className={`studio-hex-text${hexErrors[darkKey] ? ' is-invalid' : ''}`}
                              value={darkText}
                              aria-label={`قيمة HEX للوضع الداكن لـ ${tok.labelAr}`}
                              aria-invalid={Boolean(hexErrors[darkKey])}
                              onChange={(e) => updateRawTokenHex(tok.id, 'dark', e.target.value)}
                            />
                          </div>
                          {hexErrors[darkKey] && (
                            <span className="studio-field-error" role="alert">
                              {hexErrors[darkKey]}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <form className="studio-add-raw" onSubmit={handleAddRawToken}>
                <h4>إضافة قيمة لون خام جديدة</h4>
                <div className="studio-add-raw__grid">
                  <input
                    type="text"
                    className="studio-text-input"
                    value={newRawLabel}
                    onChange={(e) => setNewRawLabel(e.target.value)}
                    placeholder="مثال: سماوي العلامة الفرعية"
                    aria-label="اسم اللون الخام الجديد"
                  />
                  <input
                    type="text"
                    dir="ltr"
                    className="studio-hex-text"
                    value={newRawLight}
                    onChange={(e) => setNewRawLight(e.target.value)}
                    placeholder="#0284C7"
                    aria-label="قيمة HEX للوضع الفاتح"
                  />
                  <input
                    type="text"
                    dir="ltr"
                    className="studio-hex-text"
                    value={newRawDark}
                    onChange={(e) => setNewRawDark(e.target.value)}
                    placeholder="#38BDF8"
                    aria-label="قيمة HEX للوضع الداكن"
                  />
                  <KayanButton type="submit" size="sm">
                    إضافة
                  </KayanButton>
                </div>
              </form>
            </div>
          )}

          {tab === 'roles' && (
            <div
              id="studio-panel-roles"
              role="tabpanel"
              aria-labelledby="studio-tab-roles"
              className="studio-panel"
            >
              <p className="studio-panel__hint">
                ربط الأدوار الدلالية للوضع الحالي (
                <strong>{previewMode === 'light' ? 'الفاتح' : 'الداكن'}</strong>) بالقيم الخام يدويًا.
              </p>

              <div className="studio-roles-list">
                {SEMANTIC_ROLE_METADATA.map((role) => {
                  const mappedRawId = activeTheme.rolesByMode[previewMode][role.key];
                  const resolvedHex = activeResolved.roles[role.key];
                  return (
                    <div key={role.key} className="studio-role-row">
                      <div className="studio-role-row__info">
                        <span
                          className="studio-swatch"
                          style={{ background: resolvedHex }}
                          aria-hidden="true"
                        />
                        <div>
                          <strong>{role.labelAr}</strong>
                          <small>{role.descriptionAr}</small>
                          <code dir="ltr">{role.cssVars.join(', ')}</code>
                        </div>
                      </div>
                      <select
                        className="lab-select"
                        aria-label={`ربط الدور ${role.labelAr} بقيمة خام`}
                        value={mappedRawId}
                        onChange={(e) => handleMapRole(role.key, e.target.value)}
                      >
                        {activeTheme.rawTokens.map((rt) => (
                          <option key={rt.id} value={rt.id}>
                            {rt.labelAr} ({rt.hexByMode[previewMode]})
                          </option>
                        ))}
                      </select>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {tab === 'assignments' && (
            <div
              id="studio-panel-assignments"
              role="tabpanel"
              aria-labelledby="studio-tab-assignments"
              className="studio-panel"
            >
              <div className="studio-subblock">
                <h3>أ. تخصيص صفحة محددة ({previewMode === 'light' ? 'فاتح' : 'داكن'})</h3>
                <p className="studio-panel__hint">
                  اختر الصفحة ثم بدّل أي دور دلالي فيها وحده — تظل الصفحات الأخرى دون تغيير.
                </p>
                <div className="studio-inline-row">
                  <label htmlFor="studio-page-select">الصفحة المستهدفة</label>
                  <select
                    id="studio-page-select"
                    className="lab-select"
                    value={workspace.activePageId}
                    onChange={(e) =>
                      commitWorkspace(
                        (ws) => ({ ...ws, activePageId: e.target.value as TargetPageId }),
                        { skipHistory: true },
                      )
                    }
                  >
                    {TARGET_PAGES.map((pg) => (
                      <option key={pg.id} value={pg.id}>
                        {pg.labelAr}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="studio-override-grid">
                  {(['accent', 'primary', 'surface', 'background', 'border'] as SemanticRoleKey[]).map(
                    (roleKey) => {
                      const meta = SEMANTIC_ROLE_METADATA.find((m) => m.key === roleKey)!;
                      const currentOverride = currentPageOverrides[roleKey] ?? '';
                      return (
                        <div key={roleKey} className="studio-override-row">
                          <label htmlFor={`page-ov-${roleKey}`}>{meta.labelAr}</label>
                          <select
                            id={`page-ov-${roleKey}`}
                            className="lab-select"
                            value={currentOverride}
                            onChange={(e) => handleSetPageOverride(roleKey, e.target.value)}
                          >
                            <option value="">وراثة من السمة المختارة</option>
                            {activeTheme.rawTokens.map((rt) => (
                              <option key={rt.id} value={rt.id}>
                                {rt.labelAr} ({rt.hexByMode[previewMode]})
                              </option>
                            ))}
                          </select>
                        </div>
                      );
                    },
                  )}
                </div>
              </div>

              <div className="studio-subblock">
                <h3>ب. ربط الأدوار بنسخة مكوّن وحالة</h3>
                <div className="studio-dual-select">
                  <div className="lab-control">
                    <label htmlFor="studio-comp-select">المكوّن</label>
                    <select
                      id="studio-comp-select"
                      className="lab-select"
                      value={workspace.activeComponentId}
                      onChange={(e) =>
                        commitWorkspace(
                          (ws) => ({
                            ...ws,
                            activeComponentId: e.target.value as TargetComponentId,
                          }),
                          { skipHistory: true },
                        )
                      }
                    >
                      {TARGET_COMPONENTS.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.labelAr}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="lab-control">
                    <label htmlFor="studio-state-select">الحالة</label>
                    <select
                      id="studio-state-select"
                      className="lab-select"
                      value={workspace.activeStateId}
                      onChange={(e) =>
                        commitWorkspace(
                          (ws) => ({ ...ws, activeStateId: e.target.value as TargetStateId }),
                          { skipHistory: true },
                        )
                      }
                    >
                      {TARGET_STATES.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.labelAr}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="studio-override-grid">
                  {activeComponentDef.slots.map((slot) => {
                    const currentRole =
                      activeTheme.instanceAssignments[workspace.activeComponentId]?.[
                        workspace.activeStateId
                      ]?.[slot.key] ??
                      activeTheme.instanceAssignments[workspace.activeComponentId]?.default?.[
                        slot.key
                      ] ??
                      'primary';
                    return (
                      <div key={slot.key} className="studio-override-row">
                        <label htmlFor={`slot-${slot.key}`}>{slot.labelAr}</label>
                        <select
                          id={`slot-${slot.key}`}
                          className="lab-select"
                          value={currentRole}
                          onChange={(e) =>
                            handleSetInstanceSlot(slot.key, e.target.value as SemanticRoleKey)
                          }
                        >
                          {SEMANTIC_ROLE_METADATA.map((m) => (
                            <option key={m.key} value={m.key}>
                              {m.labelAr}
                            </option>
                          ))}
                        </select>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="studio-subblock">
                <h3>ترتيب أولوية الحل (Cascade Order)</h3>
                <ol className="studio-cascade-list">
                  {activeResolved.precedenceTrace.map((step) => (
                    <li key={step.tier} className={step.active ? 'is-active' : ''}>
                      <span>{step.labelAr}</span>
                      <strong>{step.active ? 'مفعّل' : 'افتراضي'}</strong>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          )}

          {tab === 'export' && (
            <div
              id="studio-panel-export"
              role="tabpanel"
              aria-labelledby="studio-tab-export"
              className="studio-panel"
            >
              <div className="studio-subblock">
                <div className="studio-block-head">
                  <h3>تصدير CSS للسمة المختارة ({activeTheme.nameAr})</h3>
                  <div className="studio-inline-row">
                    <KayanButton
                      size="sm"
                      variant="secondary"
                      onClick={async () => {
                        if (await copyTextSafe(exportCssText)) {
                          flashStatus('تم نسخ CSS للسمة المختارة');
                        }
                      }}
                    >
                      نسخ CSS
                    </KayanButton>
                    <KayanButton
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        downloadFile(`${activeTheme.slug}.css`, exportCssText, 'text/css')
                      }
                    >
                      تنزيل .css
                    </KayanButton>
                  </div>
                </div>
                <pre className="code-block studio-code-preview" dir="ltr">
                  <code>{exportCssText}</code>
                </pre>
              </div>

              <div className="studio-subblock">
                <div className="studio-block-head">
                  <h3>تصدير واستيراد JSON (مفحوص بالمخطط schemaVersion: 2)</h3>
                  <div className="studio-inline-row">
                    <KayanButton
                      size="sm"
                      variant="secondary"
                      onClick={async () => {
                        if (await copyTextSafe(exportJsonText)) {
                          flashStatus('تم نسخ JSON للمسودة');
                        }
                      }}
                    >
                      نسخ JSON
                    </KayanButton>
                    <KayanButton
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        downloadFile(
                          `${activeTheme.slug}-brand-v${activeDraft.version}.json`,
                          exportJsonText,
                          'application/json',
                        )
                      }
                    >
                      تنزيل .json
                    </KayanButton>
                  </div>
                </div>

                <div className="studio-import-box">
                  <div className="studio-inline-row">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".json,application/json"
                      className="studio-file-input"
                      onChange={handleFileImport}
                      aria-label="استيراد ملف JSON للسمة"
                    />
                    <KayanButton
                      size="sm"
                      variant="outline"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      رفع ملف JSON
                    </KayanButton>
                    <KayanButton
                      size="sm"
                      onClick={() => handleImportJson(importText)}
                      disabled={!importText.trim()}
                    >
                      فحص واستيراد النص
                    </KayanButton>
                  </div>
                  <textarea
                    dir="ltr"
                    rows={5}
                    className="studio-json-textarea"
                    aria-label="لصق ملف JSON للاستيراد"
                    placeholder='{"schemaVersion": 2, ...}'
                    value={importText}
                    onChange={(e) => setImportText(e.target.value)}
                  />
                  {importErrors.length > 0 && (
                    <div className="studio-error-box" role="alert">
                      <strong>رفض الاستيراد — أخطاء المخطط:</strong>
                      <ul>
                        {importErrors.map((err, i) => (
                          <li key={i}>{err}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Explicit Scope & Pre-Apply Impact Card */}
          <section className="studio-apply-panel" aria-labelledby="studio-apply-heading">
            <h3 id="studio-apply-heading">نطاق التطبيق الصريح ومعاينة الأثر قبل الاعتماد</h3>
            <div className="studio-scope-grid" role="radiogroup" aria-label="نطاق تطبيق السمة">
              {APPLICATION_SCOPES.map((sc) => {
                const selected = workspace.applicationScope === sc.id;
                return (
                  <button
                    key={sc.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    data-testid={`scope-btn-${sc.id}`}
                    className={`studio-scope-card${selected ? ' is-active' : ''}`}
                    onClick={() =>
                      commitWorkspace(
                        (ws) => ({ ...ws, applicationScope: sc.id as ApplicationScopeKind }),
                        { skipHistory: true },
                      )
                    }
                  >
                    <strong>{sc.labelAr}</strong>
                    <small>{sc.descriptionAr}</small>
                  </button>
                );
              })}
            </div>

            <div className="studio-impact-box">
              <div className="studio-impact-box__head">
                <strong>القيم المتغيرة في هذه المسودة ({impactSummary.changedRoles.length})</strong>
                <span
                  className={`studio-contrast-summary${
                    impactSummary.failingContrastCount > 0 ? ' is-warn' : ' is-ok'
                  }`}
                >
                  {impactSummary.failingContrastCount > 0
                    ? `تحذير تباين: ${impactSummary.failingContrastCount} فحوص أقل من 4.5:1`
                    : 'جميع فحوص التباين الأساسية ناجحة'}
                </span>
              </div>

              {impactSummary.changedRoles.length === 0 ? (
                <p className="studio-panel__hint">
                  لا توجد تغييرات مقارنةً بالنسخة الأصلية للسمة الحالية في الوضع{' '}
                  {previewMode === 'light' ? 'الفاتح' : 'الداكن'}.
                </p>
              ) : (
                <ul className="studio-diff-list">
                  {impactSummary.changedRoles.map((ch) => (
                    <li key={ch.role}>
                      <div>
                        <strong>{ch.labelAr}</strong>
                        <small>{ch.linkedElementsAr.join(' · ')}</small>
                      </div>
                      <div className="studio-diff-swatches" dir="ltr">
                        <span className="studio-swatch-sm" style={{ background: ch.beforeHex }} />
                        <code>{ch.beforeHex}</code>
                        <span>→</span>
                        <span className="studio-swatch-sm" style={{ background: ch.afterHex }} />
                        <code>{ch.afterHex}</code>
                      </div>
                    </li>
                  ))}
                </ul>
              )}

              <details className="studio-contrast-details">
                <summary>عرض جميع فحوص التباين (WCAG AA 4.5:1)</summary>
                <div className="studio-contrast-grid">
                  {impactSummary.contrastChecks.map((check) => (
                    <div
                      key={check.id}
                      className={`studio-contrast-row${check.passes ? ' is-pass' : ' is-fail'}`}
                    >
                      <span>{check.labelAr}</span>
                      <code dir="ltr">{check.ratio}:1</code>
                      <strong>{check.passes ? 'مقبول' : 'ضعيف'}</strong>
                    </div>
                  ))}
                </div>
              </details>
            </div>

            <div className="studio-apply-actions">
              <KayanButton onClick={handleApplyToScope}>
                تطبيق على النطاق المختار
              </KayanButton>
              {persisted.appliedScope && (
                <KayanButton variant="outline" onClick={handleClearAppliedScope}>
                  فصل التطبيق الحالي ({persisted.appliedScope.themeNameAr})
                </KayanButton>
              )}
            </div>
          </section>
        </div>

        <BrandPreviewSandbox
          activeTheme={activeTheme}
          comparisonTheme={comparisonTheme}
          previewMode={previewMode}
          activePageId={workspace.activePageId}
          activeComponentId={workspace.activeComponentId}
          activeStateId={workspace.activeStateId}
          onSelectPage={(pageId) =>
            commitWorkspace((ws) => ({ ...ws, activePageId: pageId }), { skipHistory: true })
          }
          onSelectComponent={(componentId) =>
            commitWorkspace((ws) => ({ ...ws, activeComponentId: componentId }), {
              skipHistory: true,
            })
          }
          onSelectState={(stateId) =>
            commitWorkspace((ws) => ({ ...ws, activeStateId: stateId }), { skipHistory: true })
          }
        />
      </div>
        </>
      )}
    </section>
  );
}
