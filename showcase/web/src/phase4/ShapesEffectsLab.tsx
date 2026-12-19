import React, { useState } from 'react';
import {
  KayanAnimatedBorder,
  KayanButton,
  KayanGlass,
  KayanGlow,
  KayanGradient,
  KayanIcon,
  KayanMesh,
  KayanTilt,
  ShapeMorph,
} from '../../../../packages/web/src';
import { shapes } from '../../../../packages/fluid-motion/src/index.ts';
import {
  PHASE4_EFFECTS,
  PHASE4_SHAPES,
  SHADOW_OPTIONS,
  type ShadowToken,
} from './componentSchema';
import { KayanKeyboardTabs } from './SharedTabs';

async function copySafe(text: string): Promise<boolean> {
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

const SHADOW_PREVIEW_MAP: Record<ShadowToken, string> = {
  none: 'none',
  sm: '0 2px 10px rgba(15, 23, 42, 0.1)',
  md: '0 10px 28px rgba(15, 23, 42, 0.16)',
  lg: '0 22px 48px rgba(15, 23, 42, 0.24)',
  glow: '0 0 0 1px rgba(2, 132, 199, 0.4), 0 16px 36px rgba(2, 132, 199, 0.28)',
};

export function ShapesEffectsLab() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedMaskId, setSelectedMaskId] = useState('mask-arch');
  const [glowTone, setGlowTone] = useState<'primary' | 'accent' | 'success'>('primary');
  const [shadowLevel, setShadowLevel] = useState<ShadowToken>('md');
  const [lightX, setLightX] = useState(52);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const geometricShapes = PHASE4_SHAPES.filter((s) => s.family === 'geometric');
  const organicShapes = PHASE4_SHAPES.filter((s) => s.family === 'organic');
  const maskShapes = PHASE4_SHAPES.filter((s) => s.family === 'mask');
  const dividerShapes = PHASE4_SHAPES.filter((s) => s.family === 'divider');
  const activeMask = maskShapes.find((m) => m.id === selectedMaskId) ?? maskShapes[0];

  const handleCopy = async (id: string, text: string) => {
    const ok = await copySafe(text);
    if (ok) {
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((cur) => (cur === id ? null : cur)), 1600);
    }
  };

  const shapesSection = (
    <div className="p4-se-block" data-testid="p4-shapes-category">
      <div className="p4-se-block__head">
        <div>
          <h3>فئة الأشكال والأقنعة والفواصل (Shapes)</h3>
          <p>
            أشكال هندسية وعضوية وأقنعة SVG وفواصل قابلة للنسخ والاستخدام مباشرة مع احترام تقليل
            الحركة.
          </p>
        </div>
      </div>

      {/* Geometric + Organic */}
      <div className="p4-shapes-groups">
        <div className="p4-subpanel">
          <h4>١. الأشكال الهندسية + تحوّل الشكل المحلي (ShapeMorph)</h4>
          <div className="p4-shape-grid">
            {geometricShapes.map((shape) => {
              const svgCode = `<svg viewBox="${shape.viewBox}" xmlns="http://www.w3.org/2000/svg"><path d="${shape.pathD}" fill="currentColor"/></svg>`;
              return (
                <div key={shape.id} className="p4-shape-tile">
                  <svg
                    viewBox={shape.viewBox}
                    className="p4-shape-svg"
                    width="64"
                    height="64"
                    aria-hidden="true"
                  >
                    <path d={shape.pathD} fill="currentColor" />
                  </svg>
                  <strong>{shape.nameAr}</strong>
                  <button
                    type="button"
                    className="p4-copy-mini"
                    onClick={() => handleCopy(shape.id, svgCode)}
                  >
                    {copiedId === shape.id ? 'تم النسخ' : 'نسخ SVG'}
                  </button>
                </div>
              );
            })}
            <div className="p4-shape-tile p4-shape-tile--morph">
              <div className="p4-morph-box">
                <ShapeMorph logo={shapes.circle} play label="تحوّل الأشكال الهندسية" />
              </div>
              <strong>تحوّل حي (ShapeMorph)</strong>
              <span className="p4-mini-meta">مكوّن محلي</span>
            </div>
          </div>
        </div>

        <div className="p4-subpanel">
          <h4>٢. الأشكال العضوية (Organic)</h4>
          <div className="p4-shape-grid">
            {organicShapes.map((shape) => {
              const svgCode = `<svg viewBox="${shape.viewBox}" xmlns="http://www.w3.org/2000/svg"><path d="${shape.pathD}" fill="currentColor"/></svg>`;
              return (
                <div key={shape.id} className="p4-shape-tile">
                  <svg
                    viewBox={shape.viewBox}
                    className="p4-shape-svg p4-shape-svg--organic"
                    width="64"
                    height="64"
                    aria-hidden="true"
                  >
                    <path d={shape.pathD} fill="currentColor" />
                  </svg>
                  <strong>{shape.nameAr}</strong>
                  <button
                    type="button"
                    className="p4-copy-mini"
                    onClick={() => handleCopy(shape.id, svgCode)}
                  >
                    {copiedId === shape.id ? 'تم النسخ' : 'نسخ SVG'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* SVG Masks + Dividers */}
      <div className="p4-shapes-groups">
        <div className="p4-subpanel">
          <h4>٣. أقنعة SVG (SVG Masks)</h4>
          <div className="p4-mask-picker" role="group" aria-label="اختيار قناع SVG">
            {maskShapes.map((m) => (
              <button
                key={m.id}
                type="button"
                className={`p4-chip-btn${selectedMaskId === m.id ? ' is-active' : ''}`}
                aria-pressed={selectedMaskId === m.id}
                onClick={() => setSelectedMaskId(m.id)}
              >
                {m.nameAr}
              </button>
            ))}
          </div>
          <div className="p4-mask-stage">
            <div
              className="p4-mask-preview"
              style={{ clipPath: activeMask.clipPathCss }}
              data-testid="p4-mask-preview"
            >
              <KayanIcon name="spark" size={24} />
              <strong>{activeMask.nameAr}</strong>
              <small dir="ltr">{activeMask.clipPathCss}</small>
            </div>
            <button
              type="button"
              className="p4-copy-mini"
              onClick={() =>
                handleCopy(activeMask.id, `clip-path: ${activeMask.clipPathCss ?? 'none'};`)
              }
            >
              {copiedId === activeMask.id ? 'تم النسخ' : 'نسخ clip-path'}
            </button>
          </div>
        </div>

        <div className="p4-subpanel">
          <h4>٤. الفواصل (Dividers)</h4>
          <div className="p4-dividers-list">
            {dividerShapes.map((div) => {
              const svgCode = `<svg viewBox="${div.viewBox}" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg"><path d="${div.pathD}" fill="none" stroke="currentColor" stroke-width="2.5"/></svg>`;
              return (
                <div key={div.id} className="p4-divider-card">
                  <div className="p4-divider-card__head">
                    <strong>{div.nameAr}</strong>
                    <button
                      type="button"
                      className="p4-copy-mini"
                      onClick={() => handleCopy(div.id, svgCode)}
                    >
                      {copiedId === div.id ? 'تم النسخ' : 'نسخ SVG'}
                    </button>
                  </div>
                  <svg
                    viewBox={div.viewBox}
                    preserveAspectRatio="none"
                    width="100%"
                    height="24"
                    className="p4-divider-preview-svg"
                    aria-hidden="true"
                  >
                    <path
                      d={div.pathD}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );

  const effectsSection = (
    <div className="p4-se-block" data-testid="p4-effects-category">
      <div className="p4-se-block__head">
        <div>
          <h3>فئة المؤثرات البصرية (Effects — ٧ عائلات)</h3>
          <p>
            التدرجات، الزجاج، التوهج، الإضاءة السطحية، الظلال، الحدود، والميلان ثلاثي الأبعاد —
            تعيد استخدام مكوّنات <code>@kayan-ui/web</code> المحلية أولًا.
          </p>
        </div>
      </div>

      <div className="p4-effects-grid">
        {PHASE4_EFFECTS.map((eff) => (
          <article key={eff.id} className="p4-effect-card" data-effect-family={eff.id}>
            <div className="p4-effect-card__head">
              <div>
                <h4>{eff.nameAr}</h4>
                <small>{eff.reusesLocalAr}</small>
              </div>
              <button
                type="button"
                className="p4-copy-mini"
                onClick={() => handleCopy(`eff-${eff.id}`, eff.cssSnippet)}
              >
                {copiedId === `eff-${eff.id}` ? 'تم النسخ' : 'نسخ CSS'}
              </button>
            </div>

            <div className="p4-effect-card__stage">
              {eff.id === 'gradients' && (
                <div className="p4-dual-mini">
                  <KayanGradient>
                    <span className="p4-eff-sample">KayanGradient</span>
                  </KayanGradient>
                  <KayanMesh>
                    <span className="p4-eff-sample">KayanMesh</span>
                  </KayanMesh>
                </div>
              )}

              {eff.id === 'glass' && (
                <div className="p4-glass-backdrop">
                  <KayanGlass>
                    <div className="p4-eff-sample">
                      <strong>سطح زجاجي متكيّف</strong>
                      <small>تضبيب خلفي مع انعكاس خفيف</small>
                    </div>
                  </KayanGlass>
                </div>
              )}

              {eff.id === 'glow' && (
                <div className="p4-eff-stack">
                  <KayanGlow tone={glowTone}>
                    <div className="p4-eff-sample">هالة {glowTone} متتبّعة للمؤشر</div>
                  </KayanGlow>
                  <div className="p4-mini-toggle-row" role="group" aria-label="لون التوهج">
                    {(['primary', 'accent', 'success'] as const).map((t) => (
                      <button
                        key={t}
                        type="button"
                        className={`p4-chip-btn${glowTone === t ? ' is-active' : ''}`}
                        onClick={() => setGlowTone(t)}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {eff.id === 'lighting' && (
                <div className="p4-eff-stack">
                  <div
                    className="p4-lighting-surface"
                    style={{ '--light-x': `${lightX}%` } as React.CSSProperties}
                    onPointerMove={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      const pct = Math.round(((e.clientX - rect.left) / Math.max(1, rect.width)) * 100);
                      setLightX(Math.max(5, Math.min(95, pct)));
                    }}
                  >
                    <strong>إضاءة علوية موجّهة ({lightX}%)</strong>
                    <small>حرّك المؤشر أو شريط التمرير لتوجيه البؤرة</small>
                  </div>
                  <label className="p4-light-slider">
                    <span>زاوية الضوء</span>
                    <input
                      type="range"
                      min={5}
                      max={95}
                      value={lightX}
                      onChange={(e) => setLightX(Number(e.target.value))}
                    />
                  </label>
                </div>
              )}

              {eff.id === 'shadows' && (
                <div className="p4-eff-stack">
                  <div
                    className="p4-shadow-sample"
                    style={{ boxShadow: SHADOW_PREVIEW_MAP[shadowLevel] }}
                  >
                    <strong>ارتفاع: {shadowLevel.toUpperCase()}</strong>
                  </div>
                  <div className="p4-mini-toggle-row" role="group" aria-label="مستوى الظل">
                    {SHADOW_OPTIONS.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        className={`p4-chip-btn${shadowLevel === opt.value ? ' is-active' : ''}`}
                        onClick={() => setShadowLevel(opt.value)}
                      >
                        {opt.value}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {eff.id === 'borders' && (
                <KayanAnimatedBorder>
                  <div className="p4-eff-sample">
                    <strong>إطار متدفق (KayanAnimatedBorder)</strong>
                    <small>يسكن تلقائيًا عند تفعيل تقليل الحركة</small>
                  </div>
                </KayanAnimatedBorder>
              )}

              {eff.id === 'tilt' && (
                <KayanTilt maxTilt={10}>
                  <div className="p4-tilt-sample">
                    <KayanIcon name="layers" size={20} />
                    <strong>بطاقة مائلة ثلاثية الأبعاد</strong>
                    <small>KayanTilt مع لمعة سطحية</small>
                  </div>
                </KayanTilt>
              )}
            </div>

            <p className="p4-effect-card__desc">{eff.descriptionAr}</p>
          </article>
        ))}
      </div>
    </div>
  );

  return (
    <section
      className="p4-workbench"
      aria-labelledby="p4-shapes-effects-title"
      data-testid="p4-shapes-effects-lab"
    >
      <header className="p4-workbench__head">
        <div>
          <span className="p4-kicker">المرحلة 04 · الأشكال والمؤثرات</span>
          <h2 id="p4-shapes-effects-title">مختبر الأشكال والأقنعة والمؤثرات البصرية</h2>
          <p>
            فئتان مخصّصتان للأشكال (هندسية، عضوية، أقنعة SVG، فواصل) والمؤثرات (تدرجات، زجاج، توهج،
            إضاءة، ظلال، حدود، ميلان) مع نسخ مباشر ومكوّنات محلية.
          </p>
        </div>
        <KayanButton
          variant="outline"
          size="sm"
          onClick={() => setActiveCategory((c) => (c === 'shapes' ? 'effects' : 'shapes'))}
        >
          {activeCategory === 'shapes' ? 'عرض المؤثرات' : 'عرض الأشكال'}
        </KayanButton>
      </header>

      <KayanKeyboardTabs
        variant="segmented"
        size="md"
        labelAr="تصفية مختبر الأشكال والمؤثرات"
        testIdPrefix="se-cat"
        activeId={activeCategory}
        onChange={setActiveCategory}
        tabs={[
          {
            id: 'all',
            labelAr: 'الكل (الأشكال + المؤثرات)',
            badge: '١١',
            content: (
              <div className="p4-se-stack">
                {shapesSection}
                {effectsSection}
              </div>
            ),
          },
          {
            id: 'shapes',
            labelAr: 'الأشكال والأقنعة والفواصل',
            badge: '٤',
            content: shapesSection,
          },
          {
            id: 'effects',
            labelAr: 'المؤثرات والسطوح والإضاءة',
            badge: '٧',
            content: effectsSection,
          },
        ]}
      />
    </section>
  );
}
