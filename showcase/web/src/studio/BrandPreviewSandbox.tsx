import React from 'react';
import { KayanButton, KayanCard, KayanField, KayanIcon, KayanMetricCard } from '../../../../packages/web/src';
import {
  buildComponentInstanceVariables,
  buildScopedCssVariables,
  resolveBrandTokens,
  TARGET_COMPONENTS,
  TARGET_PAGES,
  TARGET_STATES,
  type BrandTheme,
  type TargetComponentId,
  type TargetPageId,
  type TargetStateId,
  type ThemeMode,
} from './brandStudioModel';

interface BrandPreviewSandboxProps {
  activeTheme: BrandTheme;
  comparisonTheme: BrandTheme | null;
  previewMode: ThemeMode;
  activePageId: TargetPageId;
  activeComponentId: TargetComponentId;
  activeStateId: TargetStateId;
  onSelectPage: (pageId: TargetPageId) => void;
  onSelectComponent: (componentId: TargetComponentId) => void;
  onSelectState: (stateId: TargetStateId) => void;
}

function asCssStyle(vars: Record<string, string>): React.CSSProperties {
  return vars as unknown as React.CSSProperties;
}

export function BrandPreviewSandbox({
  activeTheme,
  comparisonTheme,
  previewMode,
  activePageId,
  activeComponentId,
  activeStateId,
  onSelectPage,
  onSelectComponent,
  onSelectState,
}: BrandPreviewSandboxProps) {
  const themeResolved = resolveBrandTokens({
    theme: activeTheme,
    mode: previewMode,
    pageId: activePageId,
    componentId: activeComponentId,
    stateId: activeStateId,
  });

  const buttonVars = buildComponentInstanceVariables(
    activeTheme,
    previewMode,
    activePageId,
    'button',
    activeComponentId === 'button' ? activeStateId : 'default',
  );
  const fieldVars = buildComponentInstanceVariables(
    activeTheme,
    previewMode,
    activePageId,
    'field',
    activeComponentId === 'field' ? activeStateId : 'default',
  );
  const cardVars = buildComponentInstanceVariables(
    activeTheme,
    previewMode,
    activePageId,
    'card',
    activeComponentId === 'card' ? activeStateId : 'default',
  );
  const metricVars = buildComponentInstanceVariables(
    activeTheme,
    previewMode,
    activePageId,
    'metric-card',
    activeComponentId === 'metric-card' ? activeStateId : 'default',
  );
  const badgeVars = buildComponentInstanceVariables(
    activeTheme,
    previewMode,
    activePageId,
    'badge',
    activeComponentId === 'badge' ? activeStateId : 'default',
  );

  const pageAResolved = resolveBrandTokens({
    theme: activeTheme,
    mode: previewMode,
    pageId: 'page-store',
  });
  const pageBResolved = resolveBrandTokens({
    theme: activeTheme,
    mode: previewMode,
    pageId: 'page-analytics',
  });
  const comparisonResolved = comparisonTheme
    ? resolveBrandTokens({ theme: comparisonTheme, mode: previewMode })
    : null;

  const activeCompLabel =
    TARGET_COMPONENTS.find((c) => c.id === activeComponentId)?.labelAr ?? activeComponentId;
  const activeStateLabel =
    TARGET_STATES.find((s) => s.id === activeStateId)?.labelAr ?? activeStateId;

  return (
    <div className="studio-preview-col">
      {/* Main Isolated Live Sandbox */}
      <section
        className="studio-sandbox"
        data-testid="studio-live-sandbox"
        data-kayan-brand={activeTheme.slug}
        data-kayan-mode={previewMode}
        data-kayan-page={activePageId}
        style={asCssStyle(buildScopedCssVariables(themeResolved))}
        aria-label={`معاينة فورية لسمة ${activeTheme.nameAr}`}
      >
        <div className="studio-sandbox__head">
          <div>
            <p className="studio-eyebrow">
              معاينة معزولة · {previewMode === 'light' ? 'الوضع الفاتح' : 'الوضع الداكن'}
            </p>
            <h3>{activeTheme.nameAr}</h3>
          </div>
          <span
            className="studio-accent-badge"
            data-testid="studio-accent-badge"
            data-kayan-component="badge"
            data-kayan-state={activeComponentId === 'badge' ? activeStateId : 'default'}
            style={asCssStyle(badgeVars)}
            onClick={() => onSelectComponent('badge')}
            title="انقر لتعديل تعيينات شارة التمييز"
          >
            accent: {themeResolved.roles.accent}
          </span>
        </div>

        <p className="studio-sandbox__meta">
          النسخة النشطة: <strong>{activeCompLabel}</strong> · الحالة:{' '}
          <strong>{activeStateLabel}</strong>
        </p>

        <div className="studio-sandbox__grid">
          <div
            className={`studio-specimen${activeComponentId === 'button' ? ' is-focused-target' : ''}`}
            data-kayan-component="button"
            data-kayan-state={activeComponentId === 'button' ? activeStateId : 'default'}
            style={asCssStyle(buttonVars)}
          >
            <div className="studio-specimen__head">
              <span>زر (KayanButton)</span>
              <button
                type="button"
                className="studio-link-btn"
                onClick={() => onSelectComponent('button')}
              >
                تحديد
              </button>
            </div>
            <div className="studio-specimen__body studio-specimen__row">
              <KayanButton
                variant="primary"
                disabled={activeComponentId === 'button' && activeStateId === 'disabled'}
                className="studio-scoped-btn"
              >
                اعتماد الهوية
              </KayanButton>
              <KayanButton variant="secondary" size="sm">
                إلغاء
              </KayanButton>
            </div>
          </div>

          <div
            className={`studio-specimen${activeComponentId === 'field' ? ' is-focused-target' : ''}`}
            data-kayan-component="field"
            data-kayan-state={activeComponentId === 'field' ? activeStateId : 'default'}
            style={asCssStyle(fieldVars)}
          >
            <div className="studio-specimen__head">
              <span>حقل إدخال (KayanField)</span>
              <button
                type="button"
                className="studio-link-btn"
                onClick={() => onSelectComponent('field')}
              >
                تحديد
              </button>
            </div>
            <div className="studio-specimen__body studio-scoped-field">
              <KayanField
                label="اسم المتجر"
                defaultValue="متجر كيان النموذجي"
                disabled={activeComponentId === 'field' && activeStateId === 'disabled'}
                error={
                  activeComponentId === 'field' && activeStateId === 'error'
                    ? 'قيمة غير صالحة في حالة الخطأ'
                    : undefined
                }
                hint={
                  !(activeComponentId === 'field' && activeStateId === 'error')
                    ? 'يرتبط حد التركيز بدور focus.'
                    : undefined
                }
              />
            </div>
          </div>

          <div
            className={`studio-specimen${activeComponentId === 'card' ? ' is-focused-target' : ''}`}
            data-kayan-component="card"
            data-kayan-state={activeComponentId === 'card' ? activeStateId : 'default'}
            style={asCssStyle(cardVars)}
          >
            <div className="studio-specimen__head">
              <span>بطاقة (KayanCard)</span>
              <button
                type="button"
                className="studio-link-btn"
                onClick={() => onSelectComponent('card')}
              >
                تحديد
              </button>
            </div>
            <div className="studio-specimen__body studio-scoped-card">
              <KayanCard variant="outlined" padding="md">
                <div className="studio-mini-card-head">
                  <strong>بطاقة معاينة حيّة</strong>
                  <span className="studio-mini-accent-dot" aria-hidden="true" />
                </div>
                <p>النص والسطح والحدود تتحول فورًا وفق الأدوار الدلالية المختارة.</p>
              </KayanCard>
            </div>
          </div>

          <div
            className={`studio-specimen${activeComponentId === 'metric-card' ? ' is-focused-target' : ''}`}
            data-kayan-component="metric-card"
            data-kayan-state={activeComponentId === 'metric-card' ? activeStateId : 'default'}
            style={asCssStyle(metricVars)}
          >
            <div className="studio-specimen__head">
              <span>بطاقة مؤشر (KayanMetricCard)</span>
              <button
                type="button"
                className="studio-link-btn"
                onClick={() => onSelectComponent('metric-card')}
              >
                تحديد
              </button>
            </div>
            <div className="studio-specimen__body studio-scoped-metric">
              <KayanMetricCard
                label="معدل التجاوب"
                value="99.4%"
                change="بيانات عينة للمعاينة"
                trend="positive"
                icon={<KayanIcon name="chart" size={16} />}
              />
            </div>
          </div>
        </div>

        <div className="studio-state-strip" role="group" aria-label="حالة المعاينة">
          <span>حالة العنصر:</span>
          {TARGET_STATES.map((st) => (
            <button
              key={st.id}
              type="button"
              className={`studio-state-btn${activeStateId === st.id ? ' is-active' : ''}`}
              aria-pressed={activeStateId === st.id}
              onClick={() => onSelectState(st.id)}
            >
              {st.labelAr.split(' (')[0]}
            </button>
          ))}
        </div>
      </section>

      {/* Miniature Pages Side-by-Side (Proves Page Isolation) */}
      <section className="studio-isolation-card" aria-labelledby="mini-pages-heading">
        <div className="studio-isolation-card__head">
          <h3 id="mini-pages-heading">معاينة الصفحات المصغّرة (عزل النطاق)</h3>
          <span>انقر على صفحة لاختيارها كنطاق التخصيص</span>
        </div>

        <div className="studio-mini-pages">
          {([
            { id: 'page-store' as TargetPageId, resolved: pageAResolved, title: 'أ. المتجر والطلبات', desc: 'صفحة مبيعات يومية' },
            { id: 'page-analytics' as TargetPageId, resolved: pageBResolved, title: 'ب. المراجعة والتقارير', desc: 'تظل مستقلة إن لم تُختَر' },
          ]).map((pg) => {
            const meta = TARGET_PAGES.find((p) => p.id === pg.id);
            const selected = activePageId === pg.id;
            return (
              <button
                key={pg.id}
                type="button"
                data-testid={`mini-page-${pg.id}`}
                data-kayan-page={pg.id}
                className={`studio-mini-page${selected ? ' is-selected' : ''}`}
                style={asCssStyle(buildScopedCssVariables(pg.resolved))}
                onClick={() => onSelectPage(pg.id)}
                aria-pressed={selected}
                title={meta?.descriptionAr}
              >
                <div className="studio-mini-page__bar">
                  <strong>{pg.title}</strong>
                  <span
                    className="studio-mini-page__badge"
                    style={{
                      background: pg.resolved.roles.accent,
                      color: pg.resolved.roles.text,
                    }}
                  >
                    {selected ? 'محددة' : 'مستقلة'}
                  </span>
                </div>
                <p className="studio-mini-page__desc">{pg.desc}</p>
                <div className="studio-mini-page__surface">
                  <span
                    className="studio-mini-page__chip"
                    style={{
                      background: pg.resolved.roles.primary,
                      color: pg.resolved.roles.surface,
                    }}
                  >
                    زر أساسي
                  </span>
                  <span
                    className="studio-mini-page__accent-line"
                    style={{ background: pg.resolved.roles.accent }}
                    aria-hidden="true"
                  />
                  <code dir="ltr" className="studio-mini-page__hex">
                    accent {pg.resolved.roles.accent}
                  </code>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Side-by-Side Unselected Theme Isolation Card */}
      {comparisonTheme && comparisonResolved && (
        <section
          className="studio-comparison-card"
          data-testid="studio-comparison-theme"
          data-kayan-brand={comparisonTheme.slug}
          data-kayan-mode={previewMode}
          style={asCssStyle(buildScopedCssVariables(comparisonResolved))}
          aria-label={`سمة مقارنة غير محددة: ${comparisonTheme.nameAr}`}
        >
          <div className="studio-comparison-card__top">
            <div>
              <p className="studio-eyebrow">سمة مقارنة (Theme B — غير معدّلة)</p>
              <strong>{comparisonTheme.nameAr}</strong>
            </div>
            <span
              className="studio-comparison-card__badge"
              style={{
                background: comparisonResolved.roles.accent,
                color: comparisonResolved.roles.text,
              }}
            >
              accent: {comparisonResolved.roles.accent}
            </span>
          </div>
          <p className="studio-comparison-card__note">
            أي تعديل على لون التمييز أو الأدوار في السمة النشطة يظل معزولًا ولا يؤثر على هذه السمة.
          </p>
        </section>
      )}
    </div>
  );
}
