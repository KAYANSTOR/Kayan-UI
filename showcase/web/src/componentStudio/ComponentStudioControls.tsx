import React from 'react';
import {
  getBrandPreset,
  type StudioDesignOverrides,
  type StudioFieldDef,
  type StudioItemConfig,
  type StudioItemSchema,
  type StudioMotionConfig,
  type StudioTabId,
} from './studioSchema';

const TAB_LABELS: Record<StudioTabId, string> = {
  content: 'المحتوى',
  design: 'التصميم',
  states: 'الحالات',
  motion: 'الحركة',
  code: 'الكود',
};

interface ComponentStudioControlsProps {
  schema: StudioItemSchema;
  config: StudioItemConfig;
  activeTab: StudioTabId;
  hoverPreview: boolean;
  onTabChange: (tab: StudioTabId) => void;
  onFieldChange: (key: string, value: string | number | boolean) => void;
  onDesignChange: (patch: Partial<StudioDesignOverrides>) => void;
  onMotionChange: (patch: Partial<StudioMotionConfig>) => void;
  onToggleHover: () => void;
  renderCodePanel: () => React.ReactNode;
}

function StudioFieldInput({
  field,
  value,
  onChange,
}: {
  field: StudioFieldDef;
  value: string | number | boolean | undefined;
  onChange: (next: string | number | boolean) => void;
}) {
  const inputId = `studio-field-${field.key}`;

  if (field.kind === 'select') {
    const current = String(value ?? field.defaultValue ?? '');
    return (
      <div className="lab-control">
        <label htmlFor={inputId}>{field.labelAr}</label>
        <select
          id={inputId}
          className="lab-select"
          value={current}
          onChange={(e) => onChange(e.target.value)}
        >
          {(field.options ?? []).map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.labelAr}
            </option>
          ))}
        </select>
        {field.descriptionAr && <small className="studio-field-hint">{field.descriptionAr}</small>}
      </div>
    );
  }

  if (field.kind === 'boolean') {
    const checked = Boolean(value);
    return (
      <label className="lab-checkbox" htmlFor={inputId}>
        <input
          id={inputId}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
        />
        <span>{field.labelAr}</span>
      </label>
    );
  }

  if (field.kind === 'range') {
    const numVal = Number(value ?? field.defaultValue ?? field.min ?? 0);
    return (
      <div className="lab-control">
        <div className="lab-range-head">
          <label htmlFor={inputId}>{field.labelAr}</label>
          <output htmlFor={inputId}>
            {numVal}
            {field.unit ?? ''}
          </output>
        </div>
        <input
          id={inputId}
          type="range"
          min={field.min ?? 0}
          max={field.max ?? 100}
          step={field.step ?? 1}
          value={numVal}
          onChange={(e) => onChange(Number(e.target.value))}
        />
      </div>
    );
  }

  if (field.kind === 'number') {
    const numVal = Number(value ?? field.defaultValue ?? 0);
    return (
      <div className="lab-control">
        <label htmlFor={inputId}>{field.labelAr}</label>
        <input
          id={inputId}
          type="number"
          className="studio-input"
          min={field.min}
          max={field.max}
          step={field.step ?? 1}
          value={numVal}
          onChange={(e) => onChange(Number(e.target.value))}
        />
      </div>
    );
  }

  if (field.kind === 'textarea') {
    return (
      <div className="lab-control">
        <label htmlFor={inputId}>{field.labelAr}</label>
        <textarea
          id={inputId}
          className="studio-textarea"
          rows={3}
          maxLength={field.maxLength ?? 260}
          placeholder={field.placeholder}
          value={String(value ?? '')}
          onChange={(e) => onChange(e.target.value)}
        />
        {field.descriptionAr && <small className="studio-field-hint">{field.descriptionAr}</small>}
      </div>
    );
  }

  if (field.kind === 'color') {
    return (
      <div className="lab-control">
        <label htmlFor={inputId}>{field.labelAr}</label>
        <div className="studio-color-row">
          <input
            id={inputId}
            type="color"
            className="studio-color-picker"
            value={String(value ?? field.defaultValue ?? '#1F3B22')}
            onChange={(e) => onChange(e.target.value)}
          />
          <code dir="ltr">{String(value ?? field.defaultValue ?? '')}</code>
        </div>
      </div>
    );
  }

  // text or url
  return (
    <div className="lab-control">
      <label htmlFor={inputId}>{field.labelAr}</label>
      <input
        id={inputId}
        type={field.kind === 'url' ? 'url' : 'text'}
        className="studio-input"
        dir={field.kind === 'url' ? 'ltr' : undefined}
        maxLength={field.maxLength ?? 200}
        placeholder={field.placeholder}
        value={String(value ?? '')}
        onChange={(e) => onChange(e.target.value)}
      />
      {field.descriptionAr && <small className="studio-field-hint">{field.descriptionAr}</small>}
    </div>
  );
}

export function ComponentStudioControls({
  schema,
  config,
  activeTab,
  hoverPreview,
  onTabChange,
  onFieldChange,
  onDesignChange,
  onMotionChange,
  onToggleHover,
  renderCodePanel,
}: ComponentStudioControlsProps) {
  const tabs = schema.availableTabs;
  const currentTab = tabs.includes(activeTab) ? activeTab : tabs[0];
  const preset = getBrandPreset(config.presetId);
  const fieldsForTab = (tab: Exclude<StudioTabId, 'code'>) =>
    schema.fields.filter((f) => f.tab === tab);

  if (tabs.length === 0) {
    return (
      <p className="inspector__empty-note">
        هذا العنصر مسجل دون خيارات تخصيص أو معاينة حيّة قابلة للتعديل حاليًا.
      </p>
    );
  }

  return (
    <div className="studio-controls-wrap">
      <div className="studio-tabs" role="tablist" aria-label="أقسام تخصيص المكوّن">
        {tabs.map((tab) => {
          const selected = currentTab === tab;
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              id={`studio-tab-${tab}`}
              aria-selected={selected}
              aria-controls={`studio-panel-${tab}`}
              className={`studio-tab${selected ? ' is-active' : ''}`}
              onClick={() => onTabChange(tab)}
              data-testid={`studio-tab-${tab}`}
            >
              {TAB_LABELS[tab]}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`studio-panel-${currentTab}`}
        aria-labelledby={`studio-tab-${currentTab}`}
        className="studio-tabpanel"
      >
        {currentTab === 'content' && (
          <div className="lab-controls lab-controls--cockpit">
            {fieldsForTab('content').map((field) => (
              <StudioFieldInput
                key={field.key}
                field={field}
                value={config.values[field.key]}
                onChange={(next) => onFieldChange(field.key, next)}
              />
            ))}
          </div>
        )}

        {currentTab === 'design' && (
          <div className="lab-controls lab-controls--cockpit">
            {fieldsForTab('design').map((field) => (
              <StudioFieldInput
                key={field.key}
                field={field}
                value={config.values[field.key]}
                onChange={(next) => onFieldChange(field.key, next)}
              />
            ))}

            {schema.supportsDesign && (
              <div className="studio-design-group">
                <div className="studio-design-group__head">
                  <strong>تخصيص التوكنز البصرية</strong>
                  <small>اختياري — فوق المظهر الحالي</small>
                </div>

                <div className="studio-color-grid">
                  <div className="lab-control">
                    <label htmlFor="studio-design-primary">اللون الأساسي</label>
                    <div className="studio-color-row">
                      <input
                        id="studio-design-primary"
                        type="color"
                        className="studio-color-picker"
                        value={config.design.primaryColor ?? preset.palette.light.primary}
                        onChange={(e) => onDesignChange({ primaryColor: e.target.value })}
                      />
                      <code dir="ltr">{config.design.primaryColor ?? preset.palette.light.primary}</code>
                    </div>
                  </div>
                  <div className="lab-control">
                    <label htmlFor="studio-design-accent">اللون البارز</label>
                    <div className="studio-color-row">
                      <input
                        id="studio-design-accent"
                        type="color"
                        className="studio-color-picker"
                        value={config.design.accentColor ?? preset.palette.light.accent}
                        onChange={(e) => onDesignChange({ accentColor: e.target.value })}
                      />
                      <code dir="ltr">{config.design.accentColor ?? preset.palette.light.accent}</code>
                    </div>
                  </div>
                  <div className="lab-control">
                    <label htmlFor="studio-design-surface">لون السطح</label>
                    <div className="studio-color-row">
                      <input
                        id="studio-design-surface"
                        type="color"
                        className="studio-color-picker"
                        value={config.design.surfaceColor ?? preset.palette.light.surface}
                        onChange={(e) => onDesignChange({ surfaceColor: e.target.value })}
                      />
                      <code dir="ltr">{config.design.surfaceColor ?? preset.palette.light.surface}</code>
                    </div>
                  </div>
                  <div className="lab-control">
                    <label htmlFor="studio-design-text">لون النص</label>
                    <div className="studio-color-row">
                      <input
                        id="studio-design-text"
                        type="color"
                        className="studio-color-picker"
                        value={config.design.textColor ?? preset.palette.light.text}
                        onChange={(e) => onDesignChange({ textColor: e.target.value })}
                      />
                      <code dir="ltr">{config.design.textColor ?? preset.palette.light.text}</code>
                    </div>
                  </div>
                </div>

                <div className="lab-control">
                  <div className="lab-range-head">
                    <label htmlFor="studio-design-radius">نصف قطر الزوايا</label>
                    <output htmlFor="studio-design-radius">
                      {config.design.radiusPx ?? preset.radiusMdPx}px
                    </output>
                  </div>
                  <input
                    id="studio-design-radius"
                    type="range"
                    min={0}
                    max={32}
                    step={2}
                    value={config.design.radiusPx ?? preset.radiusMdPx}
                    onChange={(e) => onDesignChange({ radiusPx: Number(e.target.value) })}
                    data-testid="studio-design-radius"
                  />
                </div>

                <div className="studio-two-col">
                  <div className="lab-control">
                    <label htmlFor="studio-design-shadow">الظل</label>
                    <select
                      id="studio-design-shadow"
                      className="lab-select"
                      value={config.design.shadow ?? preset.shadow}
                      onChange={(e) =>
                        onDesignChange({
                          shadow: e.target.value as StudioDesignOverrides['shadow'],
                        })
                      }
                    >
                      <option value="none">بدون ظل (none)</option>
                      <option value="sm">خفيف (sm)</option>
                      <option value="md">متوسط (md)</option>
                      <option value="lg">عميق (lg)</option>
                    </select>
                  </div>

                  <div className="lab-control">
                    <label htmlFor="studio-design-padding">المسافات الداخلية</label>
                    <select
                      id="studio-design-padding"
                      className="lab-select"
                      value={config.design.paddingScale ?? 'normal'}
                      onChange={(e) =>
                        onDesignChange({
                          paddingScale: e.target.value as StudioDesignOverrides['paddingScale'],
                        })
                      }
                    >
                      <option value="compact">مضغوطة</option>
                      <option value="normal">قياسية</option>
                      <option value="spacious">رحبة</option>
                    </select>
                  </div>
                </div>

                <div className="lab-control">
                  <label htmlFor="studio-design-font">الخط</label>
                  <select
                    id="studio-design-font"
                    className="lab-select"
                    value={config.design.fontFamily ?? preset.fontFamily}
                    onChange={(e) =>
                      onDesignChange({
                        fontFamily: e.target.value as StudioDesignOverrides['fontFamily'],
                      })
                    }
                  >
                    <option value="kayan-ui">خط كيان (Tajawal / Inter)</option>
                    <option value="system">خط النظام</option>
                    <option value="mono">أحادي المسافة (Mono)</option>
                  </select>
                </div>
              </div>
            )}
          </div>
        )}

        {currentTab === 'states' && (
          <div className="lab-controls lab-controls--cockpit">
            {fieldsForTab('states').map((field) => (
              <StudioFieldInput
                key={field.key}
                field={field}
                value={config.values[field.key]}
                onChange={(next) => onFieldChange(field.key, next)}
              />
            ))}

            {schema.supportsHoverPreview && (
              <label className="lab-checkbox" htmlFor="studio-hover-state-check">
                <input
                  id="studio-hover-state-check"
                  type="checkbox"
                  checked={hoverPreview}
                  onChange={onToggleHover}
                />
                <span>معاينة التحويم (مفيد للجوال — لا يُضمَّن في الكود المصدّر)</span>
              </label>
            )}
          </div>
        )}

        {currentTab === 'motion' && (
          <div className="lab-controls lab-controls--cockpit">
            {fieldsForTab('motion').map((field) => (
              <StudioFieldInput
                key={field.key}
                field={field}
                value={config.values[field.key]}
                onChange={(next) => onFieldChange(field.key, next)}
              />
            ))}

            {schema.supportsMotion && (
              <>
                <div className="lab-control">
                  <div className="lab-range-head">
                    <label htmlFor="studio-motion-duration">المدة الزمنية للحركة</label>
                    <output htmlFor="studio-motion-duration">{config.motion.durationMs ?? 240}ms</output>
                  </div>
                  <input
                    id="studio-motion-duration"
                    type="range"
                    min={80}
                    max={1200}
                    step={20}
                    value={config.motion.durationMs ?? 240}
                    onChange={(e) => onMotionChange({ durationMs: Number(e.target.value) })}
                  />
                </div>

                <div className="lab-control">
                  <label htmlFor="studio-motion-easing">منحنى الحركة (easing)</label>
                  <select
                    id="studio-motion-easing"
                    className="lab-select"
                    value={config.motion.easing ?? 'ease-enter'}
                    onChange={(e) =>
                      onMotionChange({
                        easing: e.target.value as StudioMotionConfig['easing'],
                      })
                    }
                  >
                    <option value="ease-enter">دخول ناعم (ease-enter)</option>
                    <option value="ease-standard">قياسي (ease-standard)</option>
                    <option value="ease-move">انتقال متوازن (ease-move)</option>
                    <option value="linear">خطي (linear)</option>
                  </select>
                </div>

                <label className="lab-checkbox" htmlFor="studio-motion-reduced">
                  <input
                    id="studio-motion-reduced"
                    type="checkbox"
                    checked={Boolean(config.motion.reducedMotion)}
                    onChange={(e) => onMotionChange({ reducedMotion: e.target.checked })}
                  />
                  <span>احترام/محاكاة تقليل الحركة (reduced motion)</span>
                </label>
              </>
            )}
          </div>
        )}

        {currentTab === 'code' && renderCodePanel()}
      </div>
    </div>
  );
}
