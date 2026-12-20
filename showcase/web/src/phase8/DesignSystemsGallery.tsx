import React, { useState } from 'react';
import {
  KayanButton,
  KayanCard,
  KayanField,
  KayanMetricCard,
} from '../../../../packages/web/src';
import { buildStudioHash } from '../routing/router';
import {
  BUILTIN_DESIGN_SYSTEMS,
  DESIGN_SYSTEM_VS_TEMPLATE_COMPARISON,
  duplicateDesignSystem,
  loadComposerPersistedState,
  resolvePageScopedCssVars,
  saveComposerPersistedState,
  type DesignSystemProfile,
} from './designSystemsModel';

export function DesignSystemsGallery() {
  const [mode, setMode] = useState<'light' | 'dark'>('light');
  const [systems, setSystems] = useState<DesignSystemProfile[]>(
    () => loadComposerPersistedState().designSystems,
  );
  const [selectedId, setSelectedId] = useState<string>(BUILTIN_DESIGN_SYSTEMS[0].id);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const handleDuplicateAndOpen = (sys: DesignSystemProfile) => {
    const persisted = loadComposerPersistedState();
    const copy = duplicateDesignSystem(sys);
    const next = {
      ...persisted,
      designSystems: [...persisted.designSystems, copy],
      pages: persisted.pages.map((p, idx) =>
        idx === 0 ? { ...p, designSystemId: copy.id } : p,
      ),
    };
    saveComposerPersistedState(next);
    setSystems(next.designSystems);
    setSelectedId(copy.id);
    setStatusMsg(`تم نسخ «${sys.nameAr}» كمسودة محلية باسم «${copy.nameAr}» دون تعديل الأصل المعتمد.`);
  };

  return (
    <section
      className="p8-ds-gallery"
      data-testid="phase8-design-systems"
      aria-labelledby="p8-ds-heading"
    >
      <header className="p7-header">
        <div>
          <p className="p7-kicker">المرحلة 08 · أنظمة التصميم الجاهزة (Design Systems)</p>
          <h2 id="p8-ds-heading">ثلاثة أنظمة تصميم قابلة لإعادة الاستخدام على نفس المكوّنات</h2>
          <p className="p7-lead">
            تستخدم أنظمة التصميم الثلاثة (<strong>كيان الأساسي</strong>،{' '}
            <strong>نظام التجارة</strong>، <strong>نظام لوحات البيانات</strong>) نفس مكوّنات{' '}
            <code>@kayan-ui/web</code> بالضبط. لتعديل أي نظام معتمد استخدم{' '}
            <strong>«نسخ النظام»</strong> أولًا؛ تبقى النسخ الأصلية محمية وتُحفظ التعديلات محليًا
            فقط.
          </p>
        </div>
        <div className="p7-toolbar-controls">
          <div className="p7-mini-toggle" role="group" aria-label="وضع معاينة الأنظمة">
            <button
              type="button"
              aria-pressed={mode === 'light'}
              className={mode === 'light' ? 'is-active' : ''}
              onClick={() => setMode('light')}
            >
              فاتح
            </button>
            <button
              type="button"
              aria-pressed={mode === 'dark'}
              className={mode === 'dark' ? 'is-active' : ''}
              onClick={() => setMode('dark')}
            >
              داكن
            </button>
          </div>
          <a href={`${buildStudioHash()}?tab=composer`} className="p3-launch-btn">
            فتح مؤلّف الصفحات ↗
          </a>
        </div>
      </header>

      {statusMsg && (
        <div className="p8-status-banner" role="status" aria-live="polite">
          <span>{statusMsg}</span>
          <a href={`${buildStudioHash()}?tab=composer`} className="p7-link-inline">
            تحرير المسودة في الاستوديو ↗
          </a>
        </div>
      )}

      {/* Design System vs Page Template comparison */}
      <div className="p8-compare-table-wrap">
        <table className="p7-data-table" aria-label="الفرق بين نظام التصميم وقالب الصفحة">
          <thead>
            <tr>
              <th>المعيار</th>
              <th>نظام التصميم (Design System)</th>
              <th>قالب الصفحة (Page Template)</th>
            </tr>
          </thead>
          <tbody>
            {DESIGN_SYSTEM_VS_TEMPLATE_COMPARISON.map((row) => (
              <tr key={row.aspectAr}>
                <td>
                  <strong>{row.aspectAr}</strong>
                </td>
                <td>{row.designSystemAr}</td>
                <td>{row.pageTemplateAr}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Live side-by-side preview of the 3+ Design Systems on the SAME components */}
      <div className="p8-ds-grid">
        {systems.map((sys) => {
          const vars = resolvePageScopedCssVars(sys, mode) as unknown as React.CSSProperties;
          const isSelected = sys.id === selectedId;
          return (
            <article
              key={sys.id}
              className={`p8-ds-card${isSelected ? ' is-selected' : ''}`}
              data-testid={`p8-ds-card-${sys.slug}`}
            >
              <div className="p8-ds-card__head">
                <div>
                  <span className="p7-meta-inline">
                    {sys.approved ? 'نظام معتمد (محمي)' : 'مسودة محلية قابلة للتعديل'} · v{sys.version}
                  </span>
                  <h3>
                    {sys.nameAr} <small dir="ltr">({sys.enName})</small>
                  </h3>
                </div>
                <div className="p8-ds-swatches" aria-hidden="true">
                  <span style={{ background: sys.paletteByMode[mode].primary }} />
                  <span style={{ background: sys.paletteByMode[mode].accent }} />
                  <span style={{ background: sys.paletteByMode[mode].surface }} />
                </div>
              </div>

              <p className="p7-sf-desc">{sys.summaryAr}</p>

              <div className="p8-ds-rules-line">
                <span>الحواف: {sys.rules.radiusPx}px</span>
                <span aria-hidden="true">·</span>
                <span>الظل: {sys.rules.shadow}</span>
                <span aria-hidden="true">·</span>
                <span>الحركة: {sys.rules.motion}</span>
                <span aria-hidden="true">·</span>
                <span>الكثافة: {sys.rules.density}</span>
              </div>

              {/* Scoped live preview using the EXACT same components */}
              <div
                className="p8-ds-live-specimen"
                data-kayan-mode={mode}
                style={vars}
              >
                <KayanMetricCard label="الأداء الشهري" value="98.4%" change="+4.2%" trend="positive" />
                <KayanCard padding="sm" className="p8-ds-specimen-card">
                  <KayanField label="حقل موحّد" placeholder="نفس المكوّن بنظام مختلف" />
                  <div className="p7-demo-actions">
                    <KayanButton size="sm">إجراء أساسي</KayanButton>
                    <KayanButton size="sm" variant="outline">
                      ثانوي
                    </KayanButton>
                  </div>
                </KayanCard>
              </div>

              <div className="p8-ds-card__actions">
                <KayanButton
                  size="sm"
                  variant="secondary"
                  data-testid={`p8-duplicate-${sys.slug}`}
                  onClick={() => handleDuplicateAndOpen(sys)}
                >
                  نسخ النظام قبل التعديل
                </KayanButton>
                <a
                  href={`${buildStudioHash()}?tab=composer`}
                  className="route-btn-link route-btn-link--sm"
                  onClick={() => {
                    const persisted = loadComposerPersistedState();
                    const updated = {
                      ...persisted,
                      pages: persisted.pages.map((p) =>
                        p.id === persisted.activePageId ? { ...p, designSystemId: sys.id } : p,
                      ),
                    };
                    saveComposerPersistedState(updated);
                  }}
                >
                  تجربة في المؤلّف ↗
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
