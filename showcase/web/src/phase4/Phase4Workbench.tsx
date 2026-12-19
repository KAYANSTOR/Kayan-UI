import React, { useEffect, useMemo, useState } from 'react';
import { KayanButton, KayanIcon } from '../../../../packages/web/src';
import {
  applyPresetToInstance,
  BORDER_OPTIONS,
  DIVIDER_OPTIONS,
  EFFECT_OPTIONS,
  getComponentSchema,
  getSupportedControlsFor,
  loadPhase4Workspace,
  PHASE4_COMPONENT_SCHEMAS,
  RADIUS_OPTIONS,
  resetInstanceToDefaults,
  saveNamedVariantPreset,
  savePhase4Workspace,
  SHADOW_OPTIONS,
  SIZE_OPTIONS,
  STATE_OPTIONS,
  switchInstanceComponent,
  updateInstanceSettings,
  type BorderToken,
  type ComponentStateToken,
  type DividerToken,
  type EffectToken,
  type Phase4ComponentId,
  type Phase4PersistedWorkspace,
  type RadiusToken,
  type SchemaControlKey,
  type ShadowToken,
  type SizeToken,
} from './componentSchema';
import { Phase4ComponentRenderer } from './SharedComponents';
import { KayanKeyboardTabs, type SharedTabVariant } from './SharedTabs';

const ALL_CONTROL_LABELS: Record<SchemaControlKey, string> = {
  variant: 'النمط (variant)',
  size: 'الحجم (size)',
  state: 'الحالة (state)',
  radius: 'نصف القطر (radius)',
  border: 'الحدود (border)',
  shadow: 'الظل (shadow)',
  effect: 'المؤثر (effect)',
  divider: 'الفاصل (divider)',
};

const ALL_CONTROL_KEYS: SchemaControlKey[] = [
  'variant',
  'size',
  'state',
  'radius',
  'border',
  'shadow',
  'effect',
  'divider',
];

const CARD_SHOWCASE_IDS: Phase4ComponentId[] = [
  'card-content',
  'card-product',
  'card-feature',
  'card-comparison',
  'card-metric',
];

interface Phase4WorkbenchProps {
  context: 'gallery' | 'studio';
  defaultGroup?: 'components' | 'tabs-cards' | 'all';
}

export function Phase4Workbench({
  context,
  defaultGroup = 'all',
}: Phase4WorkbenchProps) {
  const [workspace, setWorkspace] = useState<Phase4PersistedWorkspace>(() =>
    loadPhase4Workspace(),
  );
  const [selectedInstanceId, setSelectedInstanceId] = useState<string>(() =>
    defaultGroup === 'components' ? 'instance-btn-a' : 'instance-a',
  );
  const [presetName, setPresetName] = useState('');
  const [statusNotice, setStatusNotice] = useState<string | null>(null);
  const [tabVariantShowcase, setTabVariantShowcase] = useState<Record<SharedTabVariant, string>>({
    underline: 't1',
    pills: 't1',
    segmented: 't1',
  });

  // Sync changes seamlessly between Gallery and Studio views
  useEffect(() => {
    const onSync = (e: Event) => {
      const custom = e as CustomEvent<Phase4PersistedWorkspace>;
      if (custom.detail?.schemaVersion === 1) {
        setWorkspace(custom.detail);
      } else {
        setWorkspace(loadPhase4Workspace());
      }
    };
    window.addEventListener('kayan-phase4-sync', onSync);
    return () => window.removeEventListener('kayan-phase4-sync', onSync);
  }, []);

  const flash = (msg: string) => {
    setStatusNotice(msg);
    window.setTimeout(() => {
      setStatusNotice((cur) => (cur === msg ? null : cur));
    }, 3000);
  };

  const commit = (next: Phase4PersistedWorkspace, message?: string) => {
    setWorkspace(next);
    savePhase4Workspace(next);
    if (message) flash(message);
  };

  const instanceList = useMemo(
    () => Object.values(workspace.instances),
    [workspace.instances],
  );

  const selectedInstance =
    workspace.instances[selectedInstanceId] ?? instanceList[0];

  // Choose an isolated reference instance paired with the selected instance
  const referenceInstanceId =
    selectedInstance.instanceId === 'instance-a'
      ? 'instance-b'
      : selectedInstance.instanceId === 'instance-b'
        ? 'instance-a'
        : selectedInstance.instanceId === 'instance-btn-a'
          ? 'instance-btn-b'
          : selectedInstance.instanceId === 'instance-btn-b'
            ? 'instance-btn-a'
            : 'instance-b';

  const referenceInstance =
    workspace.instances[referenceInstanceId] ?? instanceList[1] ?? selectedInstance;

  const activeSchema = getComponentSchema(selectedInstance.componentId);
  const supportedControls = getSupportedControlsFor(selectedInstance.componentId);
  const unsupportedControls = ALL_CONTROL_KEYS.filter((k) => !supportedControls.includes(k));

  const visibleSchemas = useMemo(() => {
    if (defaultGroup === 'all') return PHASE4_COMPONENT_SCHEMAS;
    return PHASE4_COMPONENT_SCHEMAS;
  }, [defaultGroup]);

  const handleSavePreset = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = presetName.trim();
    if (!trimmed) {
      flash('أدخل اسمًا واضحًا للنمط قبل الحفظ.');
      return;
    }
    const next = saveNamedVariantPreset(workspace, {
      name: trimmed,
      componentId: selectedInstance.componentId,
      settings: selectedInstance.settings,
      instanceId: selectedInstance.instanceId,
    });
    commit(
      next,
      `تم حفظ النمط «${trimmed}» محليًا دون تعديل الإعدادات الأصلية للمكوّن.`,
    );
    setPresetName('');
  };

  const showCardsAndTabsGallery = defaultGroup === 'tabs-cards' || defaultGroup === 'all';

  return (
    <section
      className="p4-workbench"
      aria-labelledby={`p4-wb-heading-${context}`}
      data-testid={`p4-workbench-${context}`}
    >
      <header className="p4-workbench__head">
        <div>
          <span className="p4-kicker">
            المرحلة 04 · {context === 'studio' ? 'الاستوديو (تخصيص وحفظ)' : 'المعرض (نفس المكوّنات والحالات)'}
          </span>
          <h2 id={`p4-wb-heading-${context}`}>
            {defaultGroup === 'tabs-cards'
              ? 'البطاقات الخمس والتبويبات الموحّدة وضوابط النسخ المعزولة'
              : defaultGroup === 'components'
                ? 'المكوّنات القابلة لإعادة الاستخدام وضوابط المخطط (Schema Controls)'
                : 'مخصّص المكوّنات والأنماط المحفوظة (مشترك مع المعرض)'}
          </h2>
          <p>
            يستخدم المعرض والاستوديو نفس المكوّنات والحالات تمامًا. تعديل أي خاصية على النسخة
            المحددة لا يغيّر النسخة المرجعية أو الإعدادات الأصلية للمكوّن.
          </p>
        </div>

        <div className="p4-context-badge">
          <KayanIcon name="layers" size={16} />
          <span>
            {context === 'studio' ? 'مزامنة فورية مع المعرض' : 'نفس محرك الاستوديو'}
          </span>
        </div>
      </header>

      {statusNotice && (
        <div className="p4-status-toast" role="status" aria-live="polite">
          <KayanIcon name="check" size={15} />
          <span>{statusNotice}</span>
        </div>
      )}

      {/* Main Split: Schema Controls + Isolated Instance Comparison */}
      <div className="p4-wb-grid">
        {/* Controls Column */}
        <div className="p4-controls-panel" data-testid="p4-schema-controls">
          <div className="p4-control-block">
            <label htmlFor={`p4-inst-select-${context}`} className="p4-label">
              ١. اختر النسخة المستهدفة (معزولة عن غيرها)
            </label>
            <div className="p4-instance-pills" role="group" aria-label="اختيار النسخة">
              {instanceList.map((inst) => (
                <button
                  key={inst.instanceId}
                  type="button"
                  data-testid={`p4-select-${inst.instanceId}`}
                  className={`p4-chip-btn${selectedInstance.instanceId === inst.instanceId ? ' is-active' : ''}`}
                  aria-pressed={selectedInstance.instanceId === inst.instanceId}
                  onClick={() => setSelectedInstanceId(inst.instanceId)}
                >
                  {inst.labelAr}
                </button>
              ))}
            </div>
          </div>

          <div className="p4-control-block">
            <label htmlFor={`p4-comp-select-${context}`} className="p4-label">
              ٢. المكوّن المرتبط بهذه النسخة
            </label>
            <select
              id={`p4-comp-select-${context}`}
              data-testid="p4-component-select"
              className="lab-select"
              value={selectedInstance.componentId}
              onChange={(e) =>
                commit(
                  switchInstanceComponent(
                    workspace,
                    selectedInstance.instanceId,
                    e.target.value as Phase4ComponentId,
                  ),
                )
              }
            >
              {visibleSchemas.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.titleAr}
                </option>
              ))}
            </select>
            <small className="p4-reuses-note">
              إعادة استخدام محلية: <strong>{activeSchema.reusesLocalAr}</strong>
            </small>
          </div>

          {/* Schema-Driven Controls: ONLY supported controls render */}
          <div className="p4-schema-fields">
            <div className="p4-schema-fields__head">
              <strong>٣. الضوابط المدعومة فقط ({supportedControls.length})</strong>
              <button
                type="button"
                className="p4-copy-mini"
                data-testid="p4-reset-instance"
                onClick={() =>
                  commit(
                    resetInstanceToDefaults(workspace, selectedInstance.instanceId),
                    'تمت استعادة افتراضيات هذه النسخة فقط.',
                  )
                }
              >
                استعادة الافتراضي
              </button>
            </div>

            <div className="p4-controls-2col">
              {supportedControls.includes('variant') && (
                <div className="p4-field" data-control-key="variant">
                  <label htmlFor={`p4-ctrl-variant-${context}`}>النمط (Variant)</label>
                  <select
                    id={`p4-ctrl-variant-${context}`}
                    className="lab-select"
                    value={selectedInstance.settings.variant}
                    onChange={(e) =>
                      commit(
                        updateInstanceSettings(workspace, selectedInstance.instanceId, {
                          variant: e.target.value,
                        }),
                      )
                    }
                  >
                    {activeSchema.variantOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.labelAr}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {supportedControls.includes('size') && (
                <div className="p4-field" data-control-key="size">
                  <label htmlFor={`p4-ctrl-size-${context}`}>الحجم (Size)</label>
                  <select
                    id={`p4-ctrl-size-${context}`}
                    className="lab-select"
                    value={selectedInstance.settings.size}
                    onChange={(e) =>
                      commit(
                        updateInstanceSettings(workspace, selectedInstance.instanceId, {
                          size: e.target.value as SizeToken,
                        }),
                      )
                    }
                  >
                    {SIZE_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.labelAr}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {supportedControls.includes('state') && (
                <div className="p4-field" data-control-key="state">
                  <label htmlFor={`p4-ctrl-state-${context}`}>الحالة (State)</label>
                  <select
                    id={`p4-ctrl-state-${context}`}
                    className="lab-select"
                    value={selectedInstance.settings.state}
                    onChange={(e) =>
                      commit(
                        updateInstanceSettings(workspace, selectedInstance.instanceId, {
                          state: e.target.value as ComponentStateToken,
                        }),
                      )
                    }
                  >
                    {STATE_OPTIONS.filter((o) =>
                      activeSchema.supportedStates.includes(o.value),
                    ).map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.labelAr}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {supportedControls.includes('radius') && (
                <div className="p4-field" data-control-key="radius">
                  <label htmlFor={`p4-ctrl-radius-${context}`}>نصف القطر (Radius)</label>
                  <select
                    id={`p4-ctrl-radius-${context}`}
                    data-testid="p4-ctrl-radius"
                    className="lab-select"
                    value={selectedInstance.settings.radius}
                    onChange={(e) =>
                      commit(
                        updateInstanceSettings(workspace, selectedInstance.instanceId, {
                          radius: e.target.value as RadiusToken,
                        }),
                      )
                    }
                  >
                    {RADIUS_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.labelAr}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {supportedControls.includes('border') && (
                <div className="p4-field" data-control-key="border">
                  <label htmlFor={`p4-ctrl-border-${context}`}>الحدود (Border)</label>
                  <select
                    id={`p4-ctrl-border-${context}`}
                    data-testid="p4-ctrl-border"
                    className="lab-select"
                    value={selectedInstance.settings.border}
                    onChange={(e) =>
                      commit(
                        updateInstanceSettings(workspace, selectedInstance.instanceId, {
                          border: e.target.value as BorderToken,
                        }),
                      )
                    }
                  >
                    {BORDER_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.labelAr}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {supportedControls.includes('shadow') && (
                <div className="p4-field" data-control-key="shadow">
                  <label htmlFor={`p4-ctrl-shadow-${context}`}>الظل (Shadow)</label>
                  <select
                    id={`p4-ctrl-shadow-${context}`}
                    data-testid="p4-ctrl-shadow"
                    className="lab-select"
                    value={selectedInstance.settings.shadow}
                    onChange={(e) =>
                      commit(
                        updateInstanceSettings(workspace, selectedInstance.instanceId, {
                          shadow: e.target.value as ShadowToken,
                        }),
                      )
                    }
                  >
                    {SHADOW_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.labelAr}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {supportedControls.includes('effect') && (
                <div className="p4-field" data-control-key="effect">
                  <label htmlFor={`p4-ctrl-effect-${context}`}>المؤثر (Effect)</label>
                  <select
                    id={`p4-ctrl-effect-${context}`}
                    data-testid="p4-ctrl-effect"
                    className="lab-select"
                    value={selectedInstance.settings.effect}
                    onChange={(e) =>
                      commit(
                        updateInstanceSettings(workspace, selectedInstance.instanceId, {
                          effect: e.target.value as EffectToken,
                        }),
                      )
                    }
                  >
                    {EFFECT_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.labelAr}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {supportedControls.includes('divider') && (
                <div className="p4-field" data-control-key="divider">
                  <label htmlFor={`p4-ctrl-divider-${context}`}>الفاصل (Divider)</label>
                  <select
                    id={`p4-ctrl-divider-${context}`}
                    data-testid="p4-ctrl-divider"
                    className="lab-select"
                    value={selectedInstance.settings.divider}
                    onChange={(e) =>
                      commit(
                        updateInstanceSettings(workspace, selectedInstance.instanceId, {
                          divider: e.target.value as DividerToken,
                        }),
                      )
                    }
                  >
                    {DIVIDER_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.labelAr}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            {unsupportedControls.length > 0 && (
              <p className="p4-unsupported-note" data-testid="p4-unsupported-note">
                ضوابط مخفية لعدم دعمها في «{activeSchema.titleAr}»:{' '}
                {unsupportedControls.map((k) => ALL_CONTROL_LABELS[k]).join(' · ')}
              </p>
            )}
          </div>

          {/* Save Named Variant / Preset */}
          <form className="p4-preset-form" onSubmit={handleSavePreset}>
            <label htmlFor={`p4-preset-name-${context}`} className="p4-label">
              ٤. حفظ كنمط مسمّى (دون تغيير المكوّن الأصلي)
            </label>
            <div className="p4-preset-form__row">
              <input
                id={`p4-preset-name-${context}`}
                data-testid="p4-preset-name-input"
                type="text"
                className="studio-text-input"
                value={presetName}
                onChange={(e) => setPresetName(e.target.value)}
                placeholder="مثال: بطاقة عرض بظل عميق وفاصل مائل"
              />
              <KayanButton type="submit" size="sm" data-testid="p4-save-preset-btn">
                حفظ النمط
              </KayanButton>
            </div>
          </form>

          {/* Saved Presets List */}
          <div className="p4-presets-list" data-testid="p4-saved-presets">
            <span className="p4-label">الأنماط المحفوظة محليًا ({workspace.presets.length})</span>
            <div className="p4-presets-items">
              {workspace.presets.map((preset) => (
                <div key={preset.id} className="p4-preset-row">
                  <div>
                    <strong>{preset.name}</strong>
                    <small>
                      {getComponentSchema(preset.componentId).titleAr} · radius: {preset.settings.radius} ·
                      shadow: {preset.settings.shadow}
                      {preset.settings.divider !== 'none'
                        ? ` · divider: ${preset.settings.divider}`
                        : ''}
                    </small>
                  </div>
                  <button
                    type="button"
                    className="p4-copy-mini"
                    onClick={() =>
                      commit(
                        applyPresetToInstance(workspace, selectedInstance.instanceId, preset),
                        `تم تطبيق «${preset.name}» على ${selectedInstance.labelAr} فقط.`,
                      )
                    }
                  >
                    تطبيق هنا فقط
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Live Isolated Instances Stage */}
        <div className="p4-stage-col">
          <div className="p4-stage-card is-selected">
            <div className="p4-stage-card__bar">
              <div>
                <strong>{selectedInstance.labelAr}</strong>
                {selectedInstance.activePresetName && (
                  <span className="p4-preset-pill">{selectedInstance.activePresetName}</span>
                )}
              </div>
              <code dir="ltr">
                r:{selectedInstance.settings.radius} · s:{selectedInstance.settings.shadow} · d:
                {selectedInstance.settings.divider}
              </code>
            </div>
            <div className="p4-stage-card__body">
              <Phase4ComponentRenderer
                componentId={selectedInstance.componentId}
                settings={selectedInstance.settings}
                instanceTag="selected"
                testId="p4-selected-instance"
              />
            </div>
          </div>

          <div className="p4-stage-card is-reference">
            <div className="p4-stage-card__bar">
              <div>
                <strong>{referenceInstance.labelAr}</strong>
                <span className="p4-ref-pill">معزولة — لا تتأثر بتعديلات النسخة المحددة</span>
              </div>
              <code dir="ltr">
                r:{referenceInstance.settings.radius} · s:{referenceInstance.settings.shadow} · d:
                {referenceInstance.settings.divider}
              </code>
            </div>
            <div className="p4-stage-card__body">
              <Phase4ComponentRenderer
                componentId={referenceInstance.componentId}
                settings={referenceInstance.settings}
                instanceTag="reference"
                testId="p4-reference-instance"
              />
            </div>
          </div>
        </div>
      </div>

      {/* All 5 Card Types + All 3 Shared-Keyboard Tab Variants */}
      {showCardsAndTabsGallery && (
        <div className="p4-showcase-extra">
          <div className="p4-se-block" data-testid="p4-five-cards">
            <div className="p4-se-block__head">
              <div>
                <h3>البطاقات الخمس المعتمدة (Content · Product · Feature · Comparison · Metric)</h3>
                <p>
                  مبنية مباشرة فوق <code>KayanCard</code> و<code>KayanMetricCard</code> المحلية بدون
                  تكرار للمكوّنات العاملة.
                </p>
              </div>
            </div>
            <div className="p4-five-cards-grid">
              {CARD_SHOWCASE_IDS.map((cid) => {
                const schema = getComponentSchema(cid);
                return (
                  <div key={cid} className="p4-card-showcase-cell">
                    <div className="p4-card-showcase-cell__head">
                      <span>{schema.titleAr}</span>
                      <button
                        type="button"
                        className="p4-copy-mini"
                        onClick={() => {
                          commit(switchInstanceComponent(workspace, selectedInstance.instanceId, cid));
                        }}
                      >
                        تخصيص في النسخة
                      </button>
                    </div>
                    <Phase4ComponentRenderer
                      componentId={cid}
                      settings={schema.defaults}
                      instanceTag={`card-${cid}`}
                      testId={`p4-card-type-${cid}`}
                    />
                  </div>
                );
              })}
            </div>
          </div>

          <div className="p4-se-block" data-testid="p4-tab-variants">
            <div className="p4-se-block__head">
              <div>
                <h3>التبويبات الثلاثة بسلوك لوحة مفاتيح موحّد (RTL Roving Tabindex)</h3>
                <p>
                  جرّب التنقل بلوحة المفاتيح: <strong>← (ArrowLeft)</strong> للتالي،{' '}
                  <strong>→ (ArrowRight)</strong> للسابق، <strong>Home</strong> للأول،{' '}
                  <strong>End</strong> للأخير، و<strong>Tab</strong> للانتقال إلى لوحة المحتوى.
                </p>
              </div>
            </div>
            <div className="p4-tab-variants-grid">
              {(
                [
                  { id: 'underline', title: '١. تبويبات بخط سفلي (Underline)' },
                  { id: 'pills', title: '٢. تبويبات كبسولية (Pills)' },
                  { id: 'segmented', title: '٣. تبويبات مقسّمة (Segmented)' },
                ] as Array<{ id: SharedTabVariant; title: string }>
              ).map((tv) => (
                <div key={tv.id} className="p4-subpanel">
                  <h4>{tv.title}</h4>
                  <KayanKeyboardTabs
                    variant={tv.id}
                    size="sm"
                    labelAr={tv.title}
                    testIdPrefix={`p4-kbd-${tv.id}`}
                    activeId={tabVariantShowcase[tv.id]}
                    onChange={(nextId) =>
                      setTabVariantShowcase((prev) => ({ ...prev, [tv.id]: nextId }))
                    }
                    tabs={[
                      {
                        id: 't1',
                        labelAr: 'المواصفات',
                        content: (
                          <p className="p4-tab-copy">
                            يدعم هذا النمط التركيز الظاهر وترتيب <code>Tab</code> الصحيح على الجوال
                            وسطح المكتب.
                          </p>
                        ),
                      },
                      {
                        id: 't2',
                        labelAr: 'التفاعل',
                        content: (
                          <p className="p4-tab-copy">
                            استخدم الأسهم <strong>← / →</strong> للتنقل السريع دون الحاجة للفأرة.
                          </p>
                        ),
                      },
                      {
                        id: 't3',
                        labelAr: 'معطّل',
                        disabled: true,
                        content: <p className="p4-tab-copy">عنصر معطّل يُتجاوز تلقائيًا.</p>,
                      },
                      {
                        id: 't4',
                        labelAr: 'التوثيق',
                        content: (
                          <p className="p4-tab-copy">
                            يُتجاوز التبويب المعطّل تلقائيًا عند الضغط على الأسهم أو <code>End</code>.
                          </p>
                        ),
                      },
                    ]}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
