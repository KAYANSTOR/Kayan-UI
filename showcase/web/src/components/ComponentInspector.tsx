import React, { useEffect, useMemo, useState } from 'react';
import { KayanButton, KayanIcon, KayanSheet } from '../../../../packages/web/src';
import {
  getCategoryLabelAr,
  getGitHubSourceUrl,
  getKindLabelAr,
  getProvenanceTypeLabelAr,
  getSourceRecord,
  getStatusLabelAr,
  type CatalogRecord,
} from '../catalog/catalogUtils';
import { getComponentMeta, type LabValues } from '../catalog/componentMeta';
import { ComponentPreview, hasRealPreview } from '../previews/PreviewRegistry';

interface ComponentInspectorProps {
  item: CatalogRecord | null;
  onClose: () => void;
}

export function ComponentInspector({ item, onClose }: ComponentInspectorProps) {
  const meta = useMemo(() => (item ? getComponentMeta(item) : null), [item]);
  const [lab, setLab] = useState<LabValues>({});
  const [replayKey, setReplayKey] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!item || !meta) return;
    setLab({ ...(meta.defaultLab ?? {}) });
    setReplayKey(0);
    setCopied(false);
  }, [item, meta]);

  useEffect(() => {
    if (!item) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [item, onClose]);

  if (!item || !meta) return null;

  const ready = hasRealPreview(item.id);
  const sourceRecord = getSourceRecord(item.provenance.source_id);
  const code = meta.codeExample(lab);
  const controls = meta.controls ?? [];

  const updateControl = (key: string, value: string | number | boolean) => {
    setLab((prev) => ({ ...prev, [key]: value }));
  };

  const handleCopy = async () => {
    let ok = false;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(code);
        ok = true;
      } catch {
        ok = false;
      }
    }
    if (!ok) {
      try {
        const ta = document.createElement('textarea');
        ta.value = code;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand('copy');
        document.body.removeChild(ta);
      } catch {
        ok = false;
      }
    }
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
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
    <KayanSheet
      open={Boolean(item)}
      onClose={onClose}
      title={`${meta.titleAr} — ${item.name}`}
      side="end"
      className="inspector-sheet"
    >
      <div className="inspector">
        <div className="inspector__lead">
          <div className="inspector__meta-line">
            <code>{item.id}</code>
            <span aria-hidden="true">·</span>
            <span>{getKindLabelAr(item.kind)}</span>
            <span aria-hidden="true">·</span>
            <span>{getCategoryLabelAr(item.category)}</span>
            <span aria-hidden="true">·</span>
            <span className={`status-text status-text--${item.status}`}>
              حالة السجل: {getStatusLabelAr(item.status)}
            </span>
          </div>
          <p className="inspector__desc">{meta.descriptionAr}</p>
        </div>

        <section className="inspector__block" aria-labelledby="lab-stage-heading">
          <div className="inspector__block-head">
            <h3 id="lab-stage-heading">منصة المعاينة الحية</h3>
            <div className="inspector__stage-actions">
              {ready && meta.supportsReplay && (
                <KayanButton
                  variant="outline"
                  size="sm"
                  onClick={() => setReplayKey((k) => k + 1)}
                >
                  إعادة التشغيل
                </KayanButton>
              )}
              {ready && controls.length > 0 && (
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

          <div className="inspector__stage" data-testid="inspector-live-stage">
            <ComponentPreview
              id={item.id}
              mode="lab"
              lab={lab}
              replayKey={replayKey}
            />
          </div>
        </section>

        <section className="inspector__block" aria-labelledby="lab-controls-heading">
          <div className="inspector__block-head">
            <h3 id="lab-controls-heading">المختبر التفاعلي</h3>
            <span className="inspector__muted-note">
              يعرض فقط الخصائص المدعومة فعليًا في المكوّن
            </span>
          </div>

          {!ready ? (
            <p className="inspector__empty-note">
              لا تتوفر أدوات تحكم حيّة لأن تنفيذ هذا السجل غير مربوط بعد.
            </p>
          ) : controls.length === 0 ? (
            <p className="inspector__empty-note">
              هذا العنصر لا يوفّر خصائص تبديل منفصلة للحجم أو النمط؛ يمكنك التفاعل معه مباشرة في منصة المعاينة أعلاه.
            </p>
          ) : (
            <div className="lab-controls">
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

        <section className="inspector__block" aria-labelledby="lab-code-heading">
          <div className="inspector__block-head">
            <h3 id="lab-code-heading">مثال الاستخدام</h3>
            <KayanButton
              variant="secondary"
              size="sm"
              onClick={handleCopy}
              aria-live="polite"
            >
              {copied ? (
                <>
                  <KayanIcon name="check" size={14} />
                  <span>تم النسخ</span>
                </>
              ) : (
                <span>نسخ المثال</span>
              )}
            </KayanButton>
          </div>
          <pre className="code-block" dir="ltr">
            <code>{code}</code>
          </pre>
          <p className="code-disclaimer">
            مثال استخدام استرشادي مرتبط بحالة السجل الحالية ({getStatusLabelAr(item.status)})
            — لا يُعد معتمدًا للإنتاج حتى اكتمال المراجعة والاعتماد الرسمي.
          </p>
        </section>

        {meta.props.length > 0 && (
          <section className="inspector__block" aria-labelledby="lab-props-heading">
            <h3 id="lab-props-heading">الخصائص المهمة</h3>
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

        <section className="inspector__block" aria-labelledby="lab-catalog-heading">
          <h3 id="lab-catalog-heading">بيانات الكتالوج والاعتماد</h3>
          <dl className="spec-list">
            <div>
              <dt>الحالات الموثّقة</dt>
              <dd>{item.states.join(' · ')}</dd>
            </div>
            <div>
              <dt>الأنماط الموثّقة</dt>
              <dd>{item.variants.join(' · ')}</dd>
            </div>
            <div>
              <dt>التوافق والوصولية</dt>
              <dd>
                {supportItems
                  .map((s) => `${item.supports[s.key] ? '✓' : '×'} ${s.label}`)
                  .join(' · ')}
              </dd>
            </div>
            <div>
              <dt>النطاق في الكتالوج</dt>
              <dd>
                {item.platforms.includes('flutter')
                  ? 'مشترك (الويب + Flutter — يعرض المعرض تنفيذ الويب فقط)'
                  : 'الويب فقط'}
              </dd>
            </div>
            <div>
              <dt>المصدر والترخيص</dt>
              <dd>
                <span>{getProvenanceTypeLabelAr(item.provenance.type)}</span>
                <span aria-hidden="true"> · </span>
                <span>{item.provenance.license}</span>
                {item.provenance.source_id && (
                  <>
                    <span aria-hidden="true"> · </span>
                    <code>{item.provenance.source_id}</code>
                  </>
                )}
                {item.provenance.attribution_required && (
                  <span className="attribution-note"> (يتطلب الإسناد عند التوزيع)</span>
                )}
              </dd>
            </div>
            <div>
              <dt>ملف التنفيذ</dt>
              <dd className="spec-links">
                <a href={getGitHubSourceUrl(item)} target="_blank" rel="noreferrer">
                  <code>{item.implementations?.web ?? 'packages/web'}</code>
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
      </div>
    </KayanSheet>
  );
}
