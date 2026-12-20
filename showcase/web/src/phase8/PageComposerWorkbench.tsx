import React, { useEffect, useMemo, useState } from 'react';
import { KayanButton, KayanField, KayanIcon } from '../../../../packages/web/src';
import { ComponentPreview } from '../previews/PreviewRegistry';
import { WEB_REGISTRY } from '../registry/webRegistry';
import { buildItemHash } from '../routing/router';
import { normalizeHex, type ThemeMode } from '../studio/brandStudioModel';
import {
  consumePendingStudioComponent,
  createComposerBlock,
  createInitialComposerState,
  duplicateBlockAt,
  duplicateDesignSystem,
  exportCompositionCss,
  exportCompositionReactSample,
  exportCompositionRecipe,
  getLiveComposableEntries,
  loadComposerPersistedState,
  reorderBlocks,
  resolveBlockScopedCssVars,
  resolvePageScopedCssVars,
  saveComposerPersistedState,
  validateImportedComposition,
  type ComposerBlock,
  type ComposerEffectPreset,
  type ComposerMotionPreset,
  type ComposerPersistedState,
  type ComposerShadowPreset,
  type ComposerShapePreset,
  type ComposerViewport,
  type DesignSystemProfile,
  type PageComposition,
} from './designSystemsModel';

async function copyTextSafe(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback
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

interface PageComposerWorkbenchProps {
  previewMode: ThemeMode;
}

export function PageComposerWorkbench({ previewMode }: PageComposerWorkbenchProps) {
  const [state, setState] = useState<ComposerPersistedState>(() => loadComposerPersistedState());
  const [paletteQuery, setPaletteQuery] = useState('');
  const [selectedInstanceId, setSelectedInstanceId] = useState<string | null>(
    () => loadComposerPersistedState().pages[0]?.blocks[0]?.instanceId ?? null,
  );
  const [viewport, setViewport] = useState<ComposerViewport>('desktop');
  const [showBeforeAfter, setShowBeforeAfter] = useState(false);
  const [exportTab, setExportTab] = useState<'json' | 'css' | 'tsx' | 'import'>('json');
  const [importText, setImportText] = useState('');
  const [importErrors, setImportErrors] = useState<string[]>([]);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [dragIndex, setDragIndex] = useState<number | null>(null);

  const liveEntries = useMemo(() => getLiveComposableEntries(), []);

  const flash = (msg: string) => {
    setStatusMessage(msg);
    window.setTimeout(() => {
      setStatusMessage((curr) => (curr === msg ? null : curr));
    }, 3200);
  };

  const commit = (
    updater: (prev: ComposerPersistedState) => ComposerPersistedState,
    message?: string,
  ) => {
    setState((prev) => {
      const next = updater(prev);
      saveComposerPersistedState(next);
      return next;
    });
    if (message) flash(message);
  };

  // Support Phase 09 E2E workflow: adding a component directly from ItemDetailPage
  useEffect(() => {
    const pendingId = consumePendingStudioComponent();
    if (!pendingId) return;
    const block = createComposerBlock(pendingId);
    if (!block) return;
    commit(
      (prev) => ({
        ...prev,
        pages: prev.pages.map((p) =>
          p.id === prev.activePageId
            ? {
                ...p,
                version: p.version + 1,
                updatedAt: new Date().toISOString(),
                blocks: [...p.blocks, block],
              }
            : p,
        ),
      }),
      `تم إدراج «${block.labelAr}» من المعرض إلى الصفحة الحالية.`,
    );
    setSelectedInstanceId(block.instanceId);
  }, []);

  const activePage: PageComposition =
    state.pages.find((p) => p.id === state.activePageId) ?? state.pages[0];

  const activeSystem: DesignSystemProfile =
    state.designSystems.find((s) => s.id === activePage.designSystemId) ??
    state.designSystems[0];

  const selectedBlock =
    activePage.blocks.find((b) => b.instanceId === selectedInstanceId) ??
    activePage.blocks[0] ??
    null;

  const selectedRegEntry = selectedBlock
    ? WEB_REGISTRY.byId.get(selectedBlock.componentId) ?? null
    : null;

  const filteredPalette = useMemo(() => {
    const q = paletteQuery.trim().toLowerCase();
    if (!q) return liveEntries.slice(0, 18);
    return liveEntries
      .filter(
        (e) =>
          e.record.id.toLowerCase().includes(q) ||
          e.meta.titleAr.toLowerCase().includes(q) ||
          e.record.name.toLowerCase().includes(q),
      )
      .slice(0, 24);
  }, [liveEntries, paletteQuery]);

  const updateActivePage = (
    mutator: (page: PageComposition) => PageComposition,
    msg?: string,
  ) => {
    commit(
      (prev) => ({
        ...prev,
        pages: prev.pages.map((p) =>
          p.id === activePage.id
            ? { ...mutator(p), updatedAt: new Date().toISOString() }
            : p,
        ),
      }),
      msg,
    );
  };

  const handleInsertComponent = (componentId: string) => {
    const blk = createComposerBlock(componentId);
    if (!blk) return;
    updateActivePage(
      (p) => ({
        ...p,
        version: p.version + 1,
        blocks: [...p.blocks, blk],
      }),
      `تم إدراج «${blk.labelAr}» في الصفحة`,
    );
    setSelectedInstanceId(blk.instanceId);
  };

  const handleMoveBlock = (fromIdx: number, toIdx: number) => {
    updateActivePage((p) => ({
      ...p,
      blocks: reorderBlocks(p.blocks, fromIdx, toIdx),
    }));
  };

  const handleDuplicateBlock = (idx: number) => {
    updateActivePage(
      (p) => {
        const nextBlocks = duplicateBlockAt(p.blocks, idx);
        const inserted = nextBlocks[idx + 1];
        if (inserted) setSelectedInstanceId(inserted.instanceId);
        return { ...p, version: p.version + 1, blocks: nextBlocks };
      },
      'تم تكرار النسخة داخل الصفحة',
    );
  };

  const handleRemoveBlock = (instanceId: string) => {
    updateActivePage(
      (p) => ({
        ...p,
        version: p.version + 1,
        blocks: p.blocks.filter((b) => b.instanceId !== instanceId),
      }),
      'تمت إزالة العنصر من الصفحة',
    );
  };

  const updateSelectedBlock = (updater: (blk: ComposerBlock) => ComposerBlock) => {
    if (!selectedBlock) return;
    updateActivePage((p) => ({
      ...p,
      blocks: p.blocks.map((b) => (b.instanceId === selectedBlock.instanceId ? updater(b) : b)),
    }));
  };

  const handleDuplicateActiveSystem = () => {
    const copy = duplicateDesignSystem(activeSystem);
    commit(
      (prev) => ({
        ...prev,
        designSystems: [...prev.designSystems, copy],
        pages: prev.pages.map((p) =>
          p.id === activePage.id ? { ...p, designSystemId: copy.id } : p,
        ),
      }),
      `تم نسخ النظام «${activeSystem.nameAr}» كمسودة محلية قابلة للتعديل`,
    );
  };

  const updateCustomSystemRule = (patch: Partial<DesignSystemProfile['rules']>) => {
    if (activeSystem.approved || activeSystem.isBuiltin) {
      flash('النظام المعتمد محمي — انقر «نسخ النظام» أولًا لتعديله كمسودة محلية.');
      return;
    }
    commit((prev) => ({
      ...prev,
      designSystems: prev.designSystems.map((s) =>
        s.id === activeSystem.id
          ? { ...s, version: s.version + 1, rules: { ...s.rules, ...patch } }
          : s,
      ),
    }));
  };

  const pageCssVars = useMemo(
    () =>
      resolvePageScopedCssVars(
        activeSystem,
        previewMode,
        activePage.pageBrandOverride,
      ) as unknown as React.CSSProperties,
    [activeSystem, previewMode, activePage.pageBrandOverride],
  );

  const baselineCssVars = useMemo(
    () =>
      resolvePageScopedCssVars(activeSystem, previewMode, {}) as unknown as React.CSSProperties,
    [activeSystem, previewMode],
  );

  const exportedJson = useMemo(
    () => JSON.stringify(exportCompositionRecipe(activePage, activeSystem), null, 2),
    [activePage, activeSystem],
  );
  const exportedCss = useMemo(
    () => exportCompositionCss(activePage, activeSystem),
    [activePage, activeSystem],
  );
  const exportedReact = useMemo(
    () => exportCompositionReactSample(activePage, activeSystem),
    [activePage, activeSystem],
  );

  const handleImportComposition = () => {
    setImportErrors([]);
    let parsed: unknown;
    try {
      parsed = JSON.parse(importText);
    } catch {
      setImportErrors(['تعذّر قراءة JSON — تحقّق من صياغة الملف.']);
      return;
    }
    const check = validateImportedComposition(parsed);
    if (!check.ok) {
      setImportErrors(check.errors);
      return;
    }
    const { designSystem, page } = check.data;
    const importedPage: PageComposition = {
      ...page,
      id: `page-import-${Date.now().toString(36)}`,
      nameAr: `${page.nameAr} (مستورد)`,
      updatedAt: new Date().toISOString(),
    };
    commit(
      (prev) => {
        const hasSystem = prev.designSystems.some((s) => s.id === designSystem.id);
        return {
          ...prev,
          activePageId: importedPage.id,
          designSystems: hasSystem ? prev.designSystems : [...prev.designSystems, designSystem],
          pages: [...prev.pages, importedPage],
        };
      },
      `تم استيراد الصفحة «${importedPage.nameAr}» بعد فحص المخطط بنجاح.`,
    );
    setSelectedInstanceId(importedPage.blocks[0]?.instanceId ?? null);
    setImportText('');
  };

  return (
    <section
      className="p8-composer"
      data-testid="phase8-page-composer"
      aria-labelledby="p8-composer-title"
    >
      {/* Top Toolbar */}
      <header className="p8-composer__bar">
        <div>
          <p className="p7-kicker">المرحلة 08 · مؤلّف الصفحات وأنظمة التصميم (حفظ محلي فقط)</p>
          <h2 id="p8-composer-title">مؤلّف الصفحات المرئي من السجل الموحّد</h2>
        </div>

        <div className="p8-composer__bar-controls">
          <label className="p7-inline-select">
            <span>الصفحة</span>
            <select
              aria-label="اختيار الصفحة المحفوظة"
              data-testid="p8-page-select"
              value={activePage.id}
              onChange={(e) => {
                const targetId = e.target.value;
                const pg = state.pages.find((p) => p.id === targetId);
                commit((prev) => ({ ...prev, activePageId: targetId }));
                setSelectedInstanceId(pg?.blocks[0]?.instanceId ?? null);
              }}
            >
              {state.pages.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.nameAr} (v{p.version})
                </option>
              ))}
            </select>
          </label>

          <label className="p7-inline-select">
            <span>نظام التصميم</span>
            <select
              aria-label="اختيار نظام التصميم للصفحة"
              data-testid="p8-system-select"
              value={activeSystem.id}
              onChange={(e) =>
                updateActivePage(
                  (p) => ({ ...p, designSystemId: e.target.value, version: p.version + 1 }),
                  'تم تبديل نظام التصميم للصفحة مع الحفاظ على الترتيب وتخصيصات العناصر',
                )
              }
            >
              {state.designSystems.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.nameAr} {s.approved ? '(معتمد)' : '(مسودة)'}
                </option>
              ))}
            </select>
          </label>

          <KayanButton
            size="sm"
            variant="secondary"
            data-testid="p8-duplicate-system-btn"
            onClick={handleDuplicateActiveSystem}
          >
            نسخ النظام
          </KayanButton>

          <KayanButton
            size="sm"
            variant="outline"
            data-testid="p8-save-page-btn"
            onClick={() =>
              updateActivePage(
                (p) => ({ ...p, version: p.version + 1 }),
                `تم حفظ الصفحة محليًا (الإصدار v${activePage.version + 1})`,
              )
            }
          >
            حفظ محلي (v{activePage.version})
          </KayanButton>

          <KayanButton
            size="sm"
            variant="ghost"
            onClick={() => {
              const reset = createInitialComposerState();
              saveComposerPersistedState(reset);
              setState(reset);
              setSelectedInstanceId(reset.pages[0].blocks[0]?.instanceId ?? null);
              flash('تمت استعادة مؤلف الصفحات للحالة الافتراضية');
            }}
          >
            إعادة ضبط
          </KayanButton>
        </div>
      </header>

      {statusMessage && (
        <div className="p8-status-banner" role="status" aria-live="polite">
          <KayanIcon name="check" size={16} />
          <span>{statusMessage}</span>
        </div>
      )}

      {/* Main 3-Column Composer Workbench: Palette | Canvas | Inspector */}
      <div className="p8-grid">
        {/* Column 1: Single-Catalog Component Palette */}
        <aside className="p8-panel p8-palette" aria-label="لوحة مكوّنات المعرض الموحّد">
          <div className="p8-panel__head">
            <h3>مكوّنات السجل ({liveEntries.length})</h3>
            <small>مصدر واحد: WEB_REGISTRY</small>
          </div>
          <KayanField
            label="بحث مكوّن للإدراج"
            placeholder="مثال: button, card, metric…"
            value={paletteQuery}
            onChange={(e) => setPaletteQuery(e.target.value)}
          />
          <ul className="p8-palette-list">
            {filteredPalette.map((entry) => (
              <li key={entry.record.id} className="p8-palette-item">
                <div className="p8-palette-item__info">
                  <strong>{entry.meta.titleAr}</strong>
                  <code dir="ltr">{entry.record.id}</code>
                </div>
                <div className="p8-palette-item__actions">
                  <button
                    type="button"
                    className="p8-mini-btn"
                    data-testid={`p8-insert-${entry.record.id}`}
                    onClick={() => handleInsertComponent(entry.record.id)}
                  >
                    + إدراج
                  </button>
                  <a
                    href={buildItemHash(entry.record.id)}
                    className="p8-mini-link"
                    title="فتح سجل المكوّن في المعرض"
                  >
                    المعرض ↗
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </aside>

        {/* Column 2: Interactive Page Canvas */}
        <div className="p8-panel p8-canvas-col">
          <div className="p8-canvas-toolbar">
            <div className="p8-page-name-wrap">
              <label htmlFor="p8-page-name" className="sr-only">
                اسم الصفحة
              </label>
              <input
                id="p8-page-name"
                type="text"
                className="studio-text-input"
                value={activePage.nameAr}
                onChange={(e) => updateActivePage((p) => ({ ...p, nameAr: e.target.value }))}
              />
            </div>

            <div className="p7-mini-toggle" role="group" aria-label="عرض المعاينة">
              {(
                [
                  { id: 'desktop', label: 'سطح مكتب' },
                  { id: 'tablet', label: 'لوحي 768' },
                  { id: 'mobile', label: 'جوال 390' },
                ] as const
              ).map((vp) => (
                <button
                  key={vp.id}
                  type="button"
                  aria-pressed={viewport === vp.id}
                  className={viewport === vp.id ? 'is-active' : ''}
                  onClick={() => setViewport(vp.id)}
                >
                  {vp.label}
                </button>
              ))}
            </div>

            <label className="p7-check-inline">
              <input
                type="checkbox"
                data-testid="p8-before-after-toggle"
                checked={showBeforeAfter}
                onChange={(e) => setShowBeforeAfter(e.target.checked)}
              />
              <span>مقارنة قبل / بعد</span>
            </label>
          </div>

          <p className="p8-kbd-hint">
            إعادة الترتيب متاحة بالأزرار أو السحب أو لوحة المفاتيح (<kbd>Alt + ↑</kbd> /{' '}
            <kbd>Alt + ↓</kbd>) عند التركيز على العنصر.
          </p>

          <div
            className={`p8-canvas-viewport p8-canvas-viewport--${viewport}${
              showBeforeAfter ? ' is-split' : ''
            }`}
          >
            {/* Active Scoped Composition */}
            <div
              className="p8-composed-surface"
              data-testid="p8-composed-surface"
              data-kayan-page={activePage.id}
              data-design-system={activeSystem.slug}
              data-kayan-mode={previewMode}
              style={pageCssVars}
            >
              <div className="p8-surface-caption">
                <span>
                  {showBeforeAfter ? 'بعد التخصيص · ' : ''}
                  النظام: <strong>{activeSystem.nameAr}</strong>
                </span>
                <span className="emb-tabular">{activePage.blocks.length} عناصر</span>
              </div>

              {activePage.blocks.length === 0 ? (
                <p className="p8-empty-canvas">
                  أضف مكوّنات من اللوحة اليمنى لبناء الصفحة من السجل الموحّد.
                </p>
              ) : (
                <div className="p8-blocks-stack">
                  {activePage.blocks.map((blk, idx) => {
                    const isSelected = selectedBlock?.instanceId === blk.instanceId;
                    const blockStyle = resolveBlockScopedCssVars(
                      activeSystem,
                      blk.scopedStyle,
                    ) as unknown as React.CSSProperties;
                    return (
                      <div
                        key={blk.instanceId}
                        tabIndex={0}
                        draggable
                        data-testid={`p8-block-${idx}`}
                        data-block-component={blk.componentId}
                        data-kayan-instance={blk.instanceId}
                        data-block-state={blk.state}
                        className={`p8-block-item${isSelected ? ' is-selected' : ''}${
                          blk.scopedStyle.effect && blk.scopedStyle.effect !== 'none'
                            ? ` p8-eff-${blk.scopedStyle.effect}`
                            : ''
                        }`}
                        style={blockStyle}
                        onClick={() => setSelectedInstanceId(blk.instanceId)}
                        onDragStart={() => setDragIndex(idx)}
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={() => {
                          if (dragIndex !== null && dragIndex !== idx) {
                            handleMoveBlock(dragIndex, idx);
                          }
                          setDragIndex(null);
                        }}
                        onKeyDown={(e) => {
                          if (e.altKey && e.key === 'ArrowUp' && idx > 0) {
                            e.preventDefault();
                            handleMoveBlock(idx, idx - 1);
                          } else if (
                            e.altKey &&
                            e.key === 'ArrowDown' &&
                            idx < activePage.blocks.length - 1
                          ) {
                            e.preventDefault();
                            handleMoveBlock(idx, idx + 1);
                          }
                        }}
                      >
                        <div className="p8-block-item__bar">
                          <span className="p8-block-item__title">
                            <span className="emb-tabular">{idx + 1}.</span> {blk.labelAr}{' '}
                            <code dir="ltr">{blk.componentId}</code>
                          </span>
                          <div className="p8-block-item__tools">
                            <button
                              type="button"
                              className="p8-tool-btn"
                              aria-label="نقل للأعلى"
                              disabled={idx === 0}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleMoveBlock(idx, idx - 1);
                              }}
                            >
                              ↑
                            </button>
                            <button
                              type="button"
                              className="p8-tool-btn"
                              aria-label="نقل للأسفل"
                              disabled={idx === activePage.blocks.length - 1}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleMoveBlock(idx, idx + 1);
                              }}
                            >
                              ↓
                            </button>
                            <button
                              type="button"
                              className="p8-tool-btn"
                              aria-label="تكرار النسخة"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDuplicateBlock(idx);
                              }}
                            >
                              نسخ
                            </button>
                            <a
                              href={buildItemHash(blk.componentId)}
                              className="p8-tool-btn"
                              onClick={(e) => e.stopPropagation()}
                            >
                              الأصل ↗
                            </a>
                            <button
                              type="button"
                              className="p8-tool-btn p8-tool-btn--danger"
                              aria-label="حذف العنصر"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleRemoveBlock(blk.instanceId);
                              }}
                            >
                              ×
                            </button>
                          </div>
                        </div>

                        <div
                          className={`p8-block-item__stage p8-state-${blk.state}`}
                          aria-disabled={blk.state === 'disabled' || undefined}
                        >
                          <ComponentPreview
                            id={blk.componentId}
                            mode="card"
                            lab={blk.labProps}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Before comparison column (Baseline Design System with zero overrides) */}
            {showBeforeAfter && (
              <div
                className="p8-composed-surface p8-composed-surface--baseline"
                data-testid="p8-baseline-surface"
                data-kayan-mode={previewMode}
                style={baselineCssVars}
              >
                <div className="p8-surface-caption">
                  <span>قبل التخصيص (النظام الأساسي بلا تعديلات)</span>
                  <span className="emb-tabular">{activeSystem.enName}</span>
                </div>
                <div className="p8-blocks-stack">
                  {activePage.blocks.map((blk, idx) => (
                    <div key={`base-${blk.instanceId}`} className="p8-block-item is-baseline">
                      <div className="p8-block-item__bar">
                        <span className="p8-block-item__title">
                          {idx + 1}. {blk.labelAr}
                        </span>
                      </div>
                      <div className="p8-block-item__stage">
                        <ComponentPreview id={blk.componentId} mode="card" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Column 3: Scoped Instance & Page Identity Inspector */}
        <aside className="p8-panel p8-inspector" aria-label="فاحص خصائص العنصر والهوية الموضعية">
          {/* Page-level scoped identity override */}
          <div className="p8-inspector-group">
            <h3>هوية هذه الصفحة فقط</h3>
            <p className="p8-hint">
              التعديل هنا يغيّر هذه الصفحة وحدها ولا يمسّ المعرض أو الأنظمة الأخرى.
            </p>
            <div className="p8-color-row">
              <label htmlFor="p8-page-accent">لون تمييز الصفحة</label>
              <div className="p8-color-pair">
                <input
                  id="p8-page-accent"
                  type="color"
                  value={
                    activePage.pageBrandOverride.accentHex ??
                    activeSystem.paletteByMode[previewMode].accent
                  }
                  onChange={(e) => {
                    const hex = normalizeHex(e.target.value);
                    if (hex) {
                      updateActivePage((p) => ({
                        ...p,
                        pageBrandOverride: { ...p.pageBrandOverride, accentHex: hex },
                      }));
                    }
                  }}
                />
                <input
                  type="text"
                  dir="ltr"
                  className="studio-hex-text"
                  data-testid="p8-page-accent-hex"
                  value={
                    activePage.pageBrandOverride.accentHex ??
                    activeSystem.paletteByMode[previewMode].accent
                  }
                  onChange={(e) => {
                    const hex = normalizeHex(e.target.value);
                    if (hex) {
                      updateActivePage((p) => ({
                        ...p,
                        pageBrandOverride: { ...p.pageBrandOverride, accentHex: hex },
                      }));
                    }
                  }}
                />
              </div>
            </div>
            {activePage.pageBrandOverride.accentHex && (
              <button
                type="button"
                className="p7-link-inline"
                onClick={() =>
                  updateActivePage((p) => ({ ...p, pageBrandOverride: {} }))
                }
              >
                إلغاء تخصيص الصفحة والعودة للنظام
              </button>
            )}
          </div>

          {/* System Rules (only editable on duplicated draft systems) */}
          <div className="p8-inspector-group">
            <h3>قواعد النظام ({activeSystem.nameAr})</h3>
            {activeSystem.approved ? (
              <div className="p8-locked-note">
                <p>هذا نظام معتمد ومقفل ضد التعديل المباشر. انسخه أولًا للتخصيص.</p>
                <KayanButton size="sm" variant="outline" onClick={handleDuplicateActiveSystem}>
                  نسخ النظام للتعديل
                </KayanButton>
              </div>
            ) : (
              <div className="p7-stack-sm">
                <label className="p7-range-inline">
                  <span>نصف قطر الحواف ({activeSystem.rules.radiusPx}px)</span>
                  <input
                    type="range"
                    min={0}
                    max={28}
                    value={activeSystem.rules.radiusPx}
                    onChange={(e) =>
                      updateCustomSystemRule({ radiusPx: Number(e.target.value) })
                    }
                  />
                </label>
                <label className="p7-inline-select">
                  <span>الظل</span>
                  <select
                    value={activeSystem.rules.shadow}
                    onChange={(e) =>
                      updateCustomSystemRule({
                        shadow: e.target.value as ComposerShadowPreset,
                      })
                    }
                  >
                    <option value="none">بلا ظل</option>
                    <option value="soft">ناعم</option>
                    <option value="elevated">مرتفع</option>
                    <option value="crisp">حواف حادة</option>
                  </select>
                </label>
              </div>
            )}
          </div>

          {/* Selected Component Instance Overrides */}
          {selectedBlock && (
            <div className="p8-inspector-group">
              <div className="p8-panel__head">
                <h3>تخصيص النسخة المحددة</h3>
                <code dir="ltr">{selectedBlock.componentId}</code>
              </div>

              <label className="p7-inline-select">
                <span>الحالة المعروضة</span>
                <select
                  data-testid="p8-block-state-select"
                  value={selectedBlock.state}
                  onChange={(e) =>
                    updateSelectedBlock((b) => ({
                      ...b,
                      state: e.target.value as ComposerBlock['state'],
                    }))
                  }
                >
                  <option value="default">افتراضي (default)</option>
                  <option value="hover">تمرير (hover)</option>
                  <option value="focus">تركيز (focus)</option>
                  <option value="loading">تحميل (loading)</option>
                  <option value="disabled">معطّل (disabled)</option>
                </select>
              </label>

              {/* Supported lab controls from the authoritative WEB_REGISTRY */}
              {selectedRegEntry?.meta.controls?.slice(0, 3).map((ctrl) =>
                ctrl.kind === 'select' ? (
                  <label className="p7-inline-select" key={ctrl.key}>
                    <span>{ctrl.labelAr}</span>
                    <select
                      value={String(
                        selectedBlock.labProps[ctrl.key] ?? ctrl.options[0]?.value ?? '',
                      )}
                      onChange={(e) =>
                        updateSelectedBlock((b) => ({
                          ...b,
                          labProps: { ...b.labProps, [ctrl.key]: e.target.value },
                        }))
                      }
                    >
                      {ctrl.options.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.labelAr}
                        </option>
                      ))}
                    </select>
                  </label>
                ) : ctrl.kind === 'boolean' ? (
                  <label className="p7-check-inline" key={ctrl.key}>
                    <input
                      type="checkbox"
                      checked={Boolean(selectedBlock.labProps[ctrl.key])}
                      onChange={(e) =>
                        updateSelectedBlock((b) => ({
                          ...b,
                          labProps: { ...b.labProps, [ctrl.key]: e.target.checked },
                        }))
                      }
                    />
                    <span>{ctrl.labelAr}</span>
                  </label>
                ) : null,
              )}

              {/* Scoped instance appearance overrides (affects ONLY this instance) */}
              <div className="p8-color-row">
                <label htmlFor="p8-inst-accent">لون تمييز هذه النسخة فقط</label>
                <div className="p8-color-pair">
                  <input
                    id="p8-inst-accent"
                    type="color"
                    value={
                      selectedBlock.scopedStyle.accentOverrideHex ??
                      activeSystem.paletteByMode[previewMode].accent
                    }
                    onChange={(e) => {
                      const hex = normalizeHex(e.target.value);
                      if (hex) {
                        updateSelectedBlock((b) => ({
                          ...b,
                          scopedStyle: { ...b.scopedStyle, accentOverrideHex: hex },
                        }));
                      }
                    }}
                  />
                  <input
                    type="text"
                    dir="ltr"
                    className="studio-hex-text"
                    data-testid="p8-instance-accent-hex"
                    value={selectedBlock.scopedStyle.accentOverrideHex ?? ''}
                    placeholder="وراثة من الصفحة"
                    onChange={(e) => {
                      const v = e.target.value.trim();
                      if (!v) {
                        updateSelectedBlock((b) => ({
                          ...b,
                          scopedStyle: { ...b.scopedStyle, accentOverrideHex: undefined },
                        }));
                        return;
                      }
                      const hex = normalizeHex(v);
                      if (hex) {
                        updateSelectedBlock((b) => ({
                          ...b,
                          scopedStyle: { ...b.scopedStyle, accentOverrideHex: hex },
                        }));
                      }
                    }}
                  />
                </div>
              </div>

              <label className="p7-inline-select">
                <span>الشكل (Shape)</span>
                <select
                  value={selectedBlock.scopedStyle.shape ?? 'standard'}
                  onChange={(e) =>
                    updateSelectedBlock((b) => ({
                      ...b,
                      scopedStyle: {
                        ...b.scopedStyle,
                        shape: e.target.value as ComposerShapePreset,
                      },
                    }))
                  }
                >
                  <option value="standard">قياسي</option>
                  <option value="rounded">دائري ناعم</option>
                  <option value="pill-accent">حواف ممتدة</option>
                  <option value="sharp">هندسي حاد</option>
                </select>
              </label>

              <label className="p7-inline-select">
                <span>المؤثر الموضعي (Effect)</span>
                <select
                  value={selectedBlock.scopedStyle.effect ?? 'none'}
                  onChange={(e) =>
                    updateSelectedBlock((b) => ({
                      ...b,
                      scopedStyle: {
                        ...b.scopedStyle,
                        effect: e.target.value as ComposerEffectPreset,
                      },
                    }))
                  }
                >
                  <option value="none">بلا مؤثر</option>
                  <option value="glass">زجاج شفاف</option>
                  <option value="spotlight">إضاءة علوية</option>
                  <option value="gradient-ring">حلقة متدرجة</option>
                </select>
              </label>

              <label className="p7-inline-select">
                <span>الظل (Shadow)</span>
                <select
                  value={selectedBlock.scopedStyle.shadow ?? activeSystem.rules.shadow}
                  onChange={(e) =>
                    updateSelectedBlock((b) => ({
                      ...b,
                      scopedStyle: {
                        ...b.scopedStyle,
                        shadow: e.target.value as ComposerShadowPreset,
                      },
                    }))
                  }
                >
                  <option value="none">بلا ظل</option>
                  <option value="soft">ناعم</option>
                  <option value="elevated">مرتفع</option>
                  <option value="crisp">حواف حادة</option>
                </select>
              </label>

              <label className="p7-inline-select">
                <span>الحركة (Motion)</span>
                <select
                  value={selectedBlock.scopedStyle.motion ?? activeSystem.rules.motion}
                  onChange={(e) =>
                    updateSelectedBlock((b) => ({
                      ...b,
                      scopedStyle: {
                        ...b.scopedStyle,
                        motion: e.target.value as ComposerMotionPreset,
                      },
                    }))
                  }
                >
                  <option value="standard">قياسية</option>
                  <option value="snappy">سريعة</option>
                  <option value="gentle">هادئة</option>
                  <option value="reduced">تقليل الحركة (0ms)</option>
                </select>
              </label>
            </div>
          )}
        </aside>
      </div>

      {/* Export & Schema-Validated Import Dock */}
      <section className="p8-export-dock" aria-labelledby="p8-export-heading">
        <div className="p7-stage-toolbar">
          <h3 id="p8-export-heading">تصدير الوصفة (JSON / CSS / React TSX) والاستيراد الآمن</h3>
          <div className="p7-sf-tabs" role="tablist" aria-label="صيغ التصدير والاستيراد">
            {(
              [
                { id: 'json', label: 'وصفة JSON (v3)' },
                { id: 'css', label: 'CSS موضعي' },
                { id: 'tsx', label: 'عينة React/TSX' },
                { id: 'import', label: 'استيراد JSON مفحوص' },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={exportTab === t.id}
                data-testid={`p8-export-tab-${t.id}`}
                className={`p7-chip-btn${exportTab === t.id ? ' is-active' : ''}`}
                onClick={() => setExportTab(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {exportTab === 'json' && (
          <div className="p7-stack-sm">
            <div className="p7-sf-inline-summary">
              <span className="p7-meta-inline">
                وصفة مؤرّخة بمعرّفات وإصدارات مستقرة — لا تحتوي على كود قابل للتنفيذ.
              </span>
              <KayanButton
                size="sm"
                variant="secondary"
                data-testid="p8-copy-json"
                onClick={async () => {
                  if (await copyTextSafe(exportedJson)) flash('تم نسخ وصفة JSON');
                }}
              >
                نسخ JSON
              </KayanButton>
            </div>
            <pre className="p7-code-snippet p8-code-tall" dir="ltr" data-testid="p8-json-output">
              <code>{exportedJson}</code>
            </pre>
          </div>
        )}

        {exportTab === 'css' && (
          <div className="p7-stack-sm">
            <div className="p7-sf-inline-summary">
              <span className="p7-meta-inline">
                متغيرات CSS محصورة في <code>[data-kayan-page]</code> و<code>[data-kayan-instance]</code>.
              </span>
              <KayanButton
                size="sm"
                variant="secondary"
                onClick={async () => {
                  if (await copyTextSafe(exportedCss)) flash('تم نسخ CSS الموضعي');
                }}
              >
                نسخ CSS
              </KayanButton>
            </div>
            <pre className="p7-code-snippet p8-code-tall" dir="ltr">
              <code>{exportedCss}</code>
            </pre>
          </div>
        )}

        {exportTab === 'tsx' && (
          <div className="p7-stack-sm">
            <div className="p7-sf-inline-summary">
              <span className="p7-meta-inline">
                الاعتماديات المصرح بها:{' '}
                <code dir="ltr">{exportedReact.declaredDependencies.join(', ')}</code> (عينة صفحة
                قابلة للاستخدام وليست تصدير مشروع كامل وهمي)
              </span>
              <KayanButton
                size="sm"
                variant="secondary"
                onClick={async () => {
                  if (await copyTextSafe(exportedReact.code)) flash('تم نسخ عينة React/TSX');
                }}
              >
                نسخ React/TSX
              </KayanButton>
            </div>
            <pre className="p7-code-snippet p8-code-tall" dir="ltr">
              <code>{exportedReact.code}</code>
            </pre>
          </div>
        )}

        {exportTab === 'import' && (
          <div className="p7-stack-sm">
            <p className="p8-hint">
              يتم فحص المخطط والتحقق من جميع معرّفات المكوّنات وقيم HEX؛ يُرفض أي JavaScript أو HTML
              أو CSS خام فورًا ولا يُنفّذ أبدًا.
            </p>
            <textarea
              dir="ltr"
              rows={6}
              className="studio-json-textarea"
              data-testid="p8-import-textarea"
              placeholder='{"schemaVersion": 3, ...}'
              value={importText}
              onChange={(e) => setImportText(e.target.value)}
            />
            <div className="p7-demo-actions">
              <KayanButton
                size="sm"
                data-testid="p8-import-submit"
                disabled={!importText.trim()}
                onClick={handleImportComposition}
              >
                فحص واستيراد الوصفة
              </KayanButton>
              <KayanButton
                size="sm"
                variant="outline"
                onClick={() => setImportText(exportedJson)}
              >
                تعبئة الوصفة الحالية للاختبار
              </KayanButton>
            </div>
            {importErrors.length > 0 && (
              <div className="studio-error-box" role="alert" data-testid="p8-import-errors">
                <strong>رفض الاستيراد:</strong>
                <ul>
                  {importErrors.map((err, i) => (
                    <li key={i}>{err}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </section>
    </section>
  );
}
