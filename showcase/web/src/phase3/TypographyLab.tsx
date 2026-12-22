import React, { useState } from 'react';
import { KayanButton } from '../../../../packages/web/src';
import {
  APPROVED_FONTS,
  ARABIC_SAMPLE_PRESETS,
  BLOCKED_FONT_REFERENCES,
  DEFAULT_TYPOGRAPHY_STATE,
  NUMERAL_SPECIMEN_ROWS,
  SITE_FONT_INVENTORY,
  buildTypographyCssSnippet,
  clampWeightToFont,
  type ApprovedFontId,
  type TypographyControlsState,
} from './typographyConfig';

async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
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
  }
}

export function TypographyLab() {
  const [state, setState] = useState<TypographyControlsState>(DEFAULT_TYPOGRAPHY_STATE);
  const [copiedCss, setCopiedCss] = useState(false);

  const activeFont =
    APPROVED_FONTS.find((f) => f.id === state.fontId) ?? APPROVED_FONTS[0];
  const safeWeight = clampWeightToFont(activeFont, state.weight);

  const handleSelectFont = (fontId: ApprovedFontId) => {
    const nextFont = APPROVED_FONTS.find((f) => f.id === fontId) ?? APPROVED_FONTS[0];
    setState((prev) => ({
      ...prev,
      fontId: nextFont.id,
      weight: clampWeightToFont(nextFont, prev.weight),
    }));
  };

  const cssSnippet = buildTypographyCssSnippet({ ...state, weight: safeWeight });

  const previewStyle: React.CSSProperties = {
    fontFamily: activeFont.cssFamily,
    fontWeight: safeWeight,
    fontSize: `${state.sizePx}px`,
    lineHeight: state.lineHeight,
    letterSpacing: `${state.letterSpacingEm}em`,
    wordSpacing: `${state.wordSpacingEm}em`,
    direction: state.direction,
    fontVariantNumeric: state.tabularNums ? 'tabular-nums' : 'normal',
  };

  const handleCopyCss = async () => {
    const ok = await copyToClipboard(cssSnippet);
    if (ok) {
      setCopiedCss(true);
      window.setTimeout(() => setCopiedCss(false), 2000);
    }
  };

  return (
    <section
      className="p3-workbench"
      data-testid="typography-lab"
      aria-labelledby="typo-lab-heading"
    >
      <header className="p3-wb-header">
        <div>
          <span className="p3-eyebrow">المرحلة 03 · مختبر الخطوط والطباعة</span>
          <h2 id="typo-lab-heading">معاينة الخطوط المعتمدة والقياس العربي</h2>
          <p>
            يعرض هذا المختبر الخطوط المعتمدة في المشروع و<code>G14</code> فقط داخل نطاق المعاينة
            الخاص به. لا يُغيّر اختيار الخط هنا أي مشروع مستهلك أو ملف{' '}
            <code>tokens/generated/kayan.css</code>، كما لا يثبّت أي خط غير موثّق الترخيص.
          </p>
        </div>
        <span className="p3-scope-note" role="note">
          ملاحظة الكتالوج: لا توجد سجلات خطوط مستقلة في <code>catalog/components.json</code> بعد —
          هذا المختبر محلي للمعاينة فقط.
        </span>
      </header>

      {/* Approved Font Selector */}
      <div className="p3-font-cards" role="radiogroup" aria-label="الخطوط المعتمدة">
        {APPROVED_FONTS.map((font) => {
          const selected = font.id === activeFont.id;
          return (
            <button
              key={font.id}
              type="button"
              role="radio"
              aria-checked={selected}
              data-testid={`font-option-${font.id}`}
              className={`p3-font-card${selected ? ' is-active' : ''}`}
              onClick={() => handleSelectFont(font.id)}
            >
              <div className="p3-font-card__top">
                <strong style={{ fontFamily: font.cssFamily }}>{font.familyLabel}</strong>
                <span className="p3-font-badge">
                  {font.status === 'approved-loaded' ? 'محمّل ومعتمد' : 'بديل نظام'}
                </span>
              </div>
              <p>{font.nameAr}</p>
              <small>
                الأوزان المتاحة: {font.availableWeights.join(' / ')} · {font.license}
              </small>
            </button>
          );
        })}
      </div>

      {/* Main Split: Controls + Specimens */}
      <div className="p3-typo-layout">
        <div className="p3-controls-card p3-typo-controls" aria-label="ضوابط الخط والنص">
          <div className="p3-control">
            <label htmlFor="typo-sample-input">النص العربي القابل للتعديل</label>
            <textarea
              id="typo-sample-input"
              data-testid="typo-sample-input"
              rows={3}
              dir={state.direction}
              value={state.sampleText}
              onChange={(e) => setState((prev) => ({ ...prev, sampleText: e.target.value }))}
            />
            <div className="p3-chip-strip">
              {ARABIC_SAMPLE_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  className="p3-chip"
                  onClick={() => setState((prev) => ({ ...prev, sampleText: preset.text }))}
                >
                  {preset.labelAr}
                </button>
              ))}
            </div>
          </div>

          <div className="p3-control">
            <span>الوزن المتاح فقط ({activeFont.familyLabel})</span>
            <div className="p3-chip-strip" role="group" aria-label="أوزان الخط المتاحة">
              {activeFont.availableWeights.map((w) => (
                <button
                  key={w}
                  type="button"
                  data-testid={`font-weight-${w}`}
                  className={`p3-chip${safeWeight === w ? ' is-active' : ''}`}
                  onClick={() => setState((prev) => ({ ...prev, weight: w }))}
                >
                  {w}
                </button>
              ))}
            </div>
          </div>

          <div className="p3-control">
            <div className="lab-range-head">
              <label htmlFor="typo-size-range">حجم النص</label>
              <output htmlFor="typo-size-range" dir="ltr">
                {state.sizePx}px
              </output>
            </div>
            <input
              id="typo-size-range"
              type="range"
              min={14}
              max={64}
              step={1}
              value={state.sizePx}
              onChange={(e) => setState((prev) => ({ ...prev, sizePx: Number(e.target.value) }))}
            />
          </div>

          <div className="p3-control">
            <div className="lab-range-head">
              <label htmlFor="typo-lh-range">ارتفاع السطر</label>
              <output htmlFor="typo-lh-range" dir="ltr">
                {state.lineHeight.toFixed(2)}
              </output>
            </div>
            <input
              id="typo-lh-range"
              type="range"
              min={1.0}
              max={2.4}
              step={0.05}
              value={state.lineHeight}
              onChange={(e) =>
                setState((prev) => ({ ...prev, lineHeight: Number(e.target.value) }))
              }
            />
          </div>

          <div className="p3-control">
            <div className="lab-range-head">
              <label htmlFor="typo-ls-range">تباعد الحروف</label>
              <output htmlFor="typo-ls-range" dir="ltr">
                {state.letterSpacingEm.toFixed(2)}em
              </output>
            </div>
            <input
              id="typo-ls-range"
              type="range"
              min={-0.04}
              max={0.16}
              step={0.01}
              value={state.letterSpacingEm}
              onChange={(e) =>
                setState((prev) => ({ ...prev, letterSpacingEm: Number(e.target.value) }))
              }
            />
          </div>

          <div className="p3-control">
            <div className="lab-range-head">
              <label htmlFor="typo-ws-range">تباعد الكلمات</label>
              <output htmlFor="typo-ws-range" dir="ltr">
                {state.wordSpacingEm.toFixed(2)}em
              </output>
            </div>
            <input
              id="typo-ws-range"
              type="range"
              min={-0.05}
              max={0.4}
              step={0.02}
              value={state.wordSpacingEm}
              onChange={(e) =>
                setState((prev) => ({ ...prev, wordSpacingEm: Number(e.target.value) }))
              }
            />
          </div>

          <div className="p3-inline-toggles">
            <div className="p3-chip-strip" role="group" aria-label="اتجاه النص">
              <button
                type="button"
                className={`p3-chip${state.direction === 'rtl' ? ' is-active' : ''}`}
                onClick={() => setState((prev) => ({ ...prev, direction: 'rtl' }))}
              >
                RTL
              </button>
              <button
                type="button"
                className={`p3-chip${state.direction === 'ltr' ? ' is-active' : ''}`}
                onClick={() => setState((prev) => ({ ...prev, direction: 'ltr' }))}
              >
                LTR
              </button>
            </div>

            <label className="lab-checkbox">
              <input
                type="checkbox"
                checked={state.tabularNums}
                onChange={(e) => setState((prev) => ({ ...prev, tabularNums: e.target.checked }))}
              />
              <span>أرقام متساوية العرض (tabular-nums)</span>
            </label>
          </div>

          <div className="p3-copy-actions">
            <KayanButton size="sm" variant="secondary" onClick={handleCopyCss}>
              {copiedCss ? 'تم نسخ CSS' : 'نسخ CSS لنطاق المعاينة'}
            </KayanButton>
            <KayanButton
              size="sm"
              variant="outline"
              onClick={() => setState(DEFAULT_TYPOGRAPHY_STATE)}
            >
              إعادة الضبط
            </KayanButton>
          </div>
        </div>

        {/* Live Scoped Specimen Stage */}
        <div
          className="p3-typo-specimens"
          data-testid="typography-preview-stage"
          data-active-font={activeFont.id}
          data-typography-preview={activeFont.id}
        >
          <div className="p3-specimen-block">
            <span className="p3-specimen-label">النص الحي القابل للتعديل</span>
            <p className="p3-live-sample" style={previewStyle}>
              {state.sampleText || 'اكتب نصًا عربيًا للمعاينة الفورية…'}
            </p>
            {!activeFont.supportsArabicNative && (
              <p className="p3-fallback-warning" role="note">
                تنبيه: خط <strong>{activeFont.familyLabel}</strong> مخصّص للأحرف اللاتينية والأرقام،
                لذلك تعرض الحروف العربية عبر الخط الاحتياطي المعتمد دون تشويه.
              </p>
            )}
          </div>

          <div className="p3-specimen-block">
            <span className="p3-specimen-label">العناوين (Headings)</span>
            <div className="p3-headings-scale" style={{ fontFamily: activeFont.cssFamily, direction: state.direction }}>
              <div style={{ fontWeight: clampWeightToFont(activeFont, 800), fontSize: 'clamp(1.7rem, 3vw, 2.3rem)' }}>
                عنوان رئيسي H1 — تجربة عربية متقنة
              </div>
              <div style={{ fontWeight: clampWeightToFont(activeFont, 700), fontSize: '1.35rem' }}>
                عنوان فرعي H2 — بناء أنظمة تصميم مرنة
              </div>
              <div style={{ fontWeight: clampWeightToFont(activeFont, 700), fontSize: '1.08rem' }}>
                عنوان قسم H3 — توثيق قابل للتنفيذ
              </div>
            </div>
          </div>

          <div className="p3-specimen-block">
            <span className="p3-specimen-label">التسميات والفقرات والأرقام (Body · Labels · Numerals)</span>
            <p
              className="p3-body-sample"
              style={{
                fontFamily: activeFont.cssFamily,
                fontWeight: clampWeightToFont(activeFont, 400),
                direction: state.direction,
              }}
            >
              تسمح مقاييس القراءة الموحّدة بالحفاظ على توازن بصري واضح بين العنوان والفقرة والتسميات
              الصغيرة عبر شاشات الجوال والكمبيوتر.
            </p>
            <div className="p3-label-row">
              <span className="p3-micro-label" style={{ fontFamily: activeFont.cssFamily }}>
                حالة الطلب · مكتمل
              </span>
              <span className="p3-micro-label" style={{ fontFamily: activeFont.cssFamily }}>
                معدل التحويل · 4.82%
              </span>
              <span className="p3-micro-label" style={{ fontFamily: activeFont.cssFamily }}>
                رمز التحقق · #KY-03
              </span>
            </div>
            <div
              className="p3-numerals-grid"
              style={{
                fontFamily: activeFont.cssFamily,
                fontVariantNumeric: state.tabularNums ? 'tabular-nums' : 'normal',
              }}
            >
              {NUMERAL_SPECIMEN_ROWS.map((row) => (
                <div key={row.labelAr} className="p3-numeral-row">
                  <small>{row.labelAr}</small>
                  <span dir="ltr">{row.sample}</span>
                </div>
              ))}
            </div>
          </div>

          <pre className="code-block p3-snippet" dir="ltr">
            <code>{cssSnippet}</code>
          </pre>
        </div>
      </div>

      {/* Extracted Project Font Stacks Matrix */}
      <div className="p3-site-fonts-box" data-testid="extracted-site-fonts-matrix">
        <div className="p3-site-fonts-box__head">
          <div>
            <h3>الخطوط المستخرجة من المشاريع المرجعية (4 مواقع)</h3>
            <p>
              توثيق فعلي لخطوط العناوين والمتن والبيانات من المشاريع الأربعة؛ اضغط «تجربة» لتطبيق خط
              المشروع المفتوح المصدر مباشرة على منصة المعاينة أعلاه.
            </p>
          </div>
        </div>
        <div className="p3-site-fonts-grid">
          {SITE_FONT_INVENTORY.map((site) => (
            <div key={site.siteId} className="p3-site-font-card">
              <div className="p3-site-font-card__top">
                <div>
                  <strong>{site.projectNameAr}</strong>
                  <small dir="ltr">{site.domain}</small>
                </div>
                <button
                  type="button"
                  className={`p3-chip${state.fontId === site.tryFontId ? ' is-active' : ''}`}
                  onClick={() => handleSelectFont(site.tryFontId)}
                >
                  تجربة ({APPROVED_FONTS.find((f) => f.id === site.tryFontId)?.familyLabel})
                </button>
              </div>
              <dl className="p3-site-font-card__specs">
                <div>
                  <dt>العناوين</dt>
                  <dd dir="ltr">{site.displayFont}</dd>
                </div>
                <div>
                  <dt>المتن</dt>
                  <dd dir="ltr">{site.bodyFont}</dd>
                </div>
                <div>
                  <dt>الأرقام والمساند</dt>
                  <dd dir="ltr">{site.monoOrAccentFont}</dd>
                </div>
              </dl>
              <p className="p3-site-font-card__note">{site.weightsNoteAr}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Blocked / Unverified Fonts Notice */}
      <div className="p3-trademark-box" role="note" aria-label="خطوط محجوبة غير مثبّتة">
        <h3>خطوط محجوبة بانتظار توثيق الحقوق (لم تُثبّت)</h3>
        <div className="p3-blocked-grid">
          {BLOCKED_FONT_REFERENCES.map((font) => (
            <div key={font.id} className="p3-trademark-row">
              <span className="p3-badge-blocked" dir="ltr">
                {font.refKey} · BLOCKED
              </span>
              <div>
                <strong>{font.name}</strong>
                <p>{font.reasonAr}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
