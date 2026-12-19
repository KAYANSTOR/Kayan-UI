import React, { useMemo, useState } from 'react';
import { KayanButton, KayanField } from '../../../../packages/web/src';
import { normalizeSearchText } from '../registry/webRegistry';
import { isValidHex, normalizeHex } from '../studio/brandStudioModel';
import {
  ICON_CATEGORIES,
  PHASE3_ICONS,
  THIRD_PARTY_TRADEMARK_REFS,
  buildIconReactSnippet,
  buildIconSvgMarkup,
  getAvailableVariants,
  type IconCategoryId,
  type IconVariant,
  type Phase3IconEntry,
} from './iconCatalog';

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

export function IconsWorkbench() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<IconCategoryId | 'all'>('all');
  const [variantFilter, setVariantFilter] = useState<'all' | IconVariant>('all');
  const [previewVariant, setPreviewVariant] = useState<IconVariant>('outline');
  const [size, setSize] = useState(28);
  const [strokeWidth, setStrokeWidth] = useState(1.8);
  const [colorHex, setColorHex] = useState('#0284C7');
  const [colorInput, setColorInput] = useState('#0284C7');
  const [mirrorRtl, setMirrorRtl] = useState(true);
  const [selectedId, setSelectedId] = useState<string>('arrow-forward');
  const [copyFeedback, setCopyFeedback] = useState<string | null>(null);

  const normalizedHexOrNull = isValidHex(colorInput) ? normalizeHex(colorInput) : null;
  const normalizedColor: string = normalizedHexOrNull ?? colorHex;
  const colorInvalid = colorInput.trim() !== '' && !isValidHex(colorInput);

  const filteredIcons = useMemo(() => {
    const q = normalizeSearchText(search);
    return PHASE3_ICONS.filter((icon) => {
      if (category !== 'all' && icon.category !== category) return false;
      const variants = getAvailableVariants(icon);
      if (variantFilter !== 'all' && !variants.includes(variantFilter)) return false;
      if (q) {
        const hay = normalizeSearchText(
          [icon.id, icon.nameAr, icon.source, ...icon.keywordsAr].join(' '),
        );
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [search, category, variantFilter]);

  const selectedIcon: Phase3IconEntry = useMemo(
    () =>
      PHASE3_ICONS.find((i) => i.id === selectedId) ??
      filteredIcons[0] ??
      PHASE3_ICONS[0],
    [selectedId, filteredIcons],
  );

  const selectedVariants = getAvailableVariants(selectedIcon);
  const activeVariant: IconVariant =
    previewVariant === 'solid' && selectedVariants.includes('solid')
      ? 'solid'
      : 'outline';

  const svgMarkup = buildIconSvgMarkup(selectedIcon, {
    variant: activeVariant,
    size,
    color: normalizedColor,
    strokeWidth,
    mirrorRtl,
  });

  const reactSnippet = buildIconReactSnippet(selectedIcon, {
    variant: activeVariant,
    size,
    color: normalizedColor,
    strokeWidth,
    mirrorRtl,
  });

  const announceCopy = (msg: string) => {
    setCopyFeedback(msg);
    window.setTimeout(() => setCopyFeedback(null), 2200);
  };

  const handleCopy = async (text: string, label: string) => {
    const ok = await copyToClipboard(text);
    announceCopy(ok ? `تم نسخ ${label} للأيقونة «${selectedIcon.nameAr}».` : 'تعذّر النسخ تلقائيًا.');
  };

  const handleColorInput = (val: string) => {
    setColorInput(val);
    const parsed = normalizeHex(val);
    if (parsed) {
      setColorHex(parsed);
    }
  };

  const realWebCount = PHASE3_ICONS.filter((i) => i.source === 'packages-web').length;
  const solidCount = PHASE3_ICONS.filter((i) => Boolean(i.solidD)).length;
  const directionalCount = PHASE3_ICONS.filter((i) => i.directional).length;

  return (
    <section
      className="p3-workbench"
      data-testid="icons-workbench"
      aria-labelledby="icons-wb-heading"
    >
      <header className="p3-wb-header">
        <div>
          <span className="p3-eyebrow">المرحلة 03 · مختبر الأيقونات</span>
          <h2 id="icons-wb-heading">مكتبة الأيقونات الموحّدة (8 تصنيفات)</h2>
          <p>
            تعيد استخدام جميع أيقونات <code>KayanIcon</code> الـ <strong>{realWebCount}</strong>{' '}
            الموجودة محليًا دون اختلاق أنماط ممتلئة غير متوفرة، وتضيف أيقونات فجوات أصلية داخل{' '}
            <code>showcase/web</code> ({solidCount} أيقونة يتوفر لها نمط ممتلئ فعلي، و
            {directionalCount} أيقونة اتجاهية تنعكس تلقائيًا في RTL).
          </p>
        </div>
        <div className="p3-stat-row" aria-label="ملخص الأيقونات">
          <span>
            <strong>{PHASE3_ICONS.length}</strong> أيقونة
          </span>
          <span>
            <strong>{realWebCount}</strong> من @kayan-ui/web
          </span>
          <span>
            <strong>{solidCount}</strong> بنمط ممتلئ فعلي
          </span>
        </div>
      </header>

      {/* Controls Bar */}
      <div className="p3-controls-card" role="region" aria-label="أدوات تخصيص الأيقونات والبحث">
        <div className="p3-controls-grid">
          <div className="p3-control-search">
            <KayanField
              type="search"
              label="بحث في الأيقونات"
              placeholder="ابحث بالعربية أو المعرّف: سهم، سلة، فاتورة، قفل…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="p3-control">
            <label htmlFor="icon-variant-filter">النمط المتاح</label>
            <select
              id="icon-variant-filter"
              value={variantFilter}
              onChange={(e) => setVariantFilter(e.target.value as 'all' | IconVariant)}
            >
              <option value="all">الكل ({PHASE3_ICONS.length})</option>
              <option value="outline">خطي (Outline — {PHASE3_ICONS.length})</option>
              <option value="solid">ممتلئ فعلي فقط (Solid — {solidCount})</option>
            </select>
          </div>

          <div className="p3-control">
            <div className="lab-range-head">
              <label htmlFor="icon-size-range">الحجم</label>
              <output htmlFor="icon-size-range" dir="ltr">
                {size}px
              </output>
            </div>
            <input
              id="icon-size-range"
              type="range"
              min={16}
              max={64}
              step={2}
              value={size}
              onChange={(e) => setSize(Number(e.target.value))}
            />
          </div>

          <div className="p3-control">
            <div className="lab-range-head">
              <label htmlFor="icon-stroke-range">
                سُمك الخط {activeVariant === 'solid' ? '(غير مدعوم بالممتلئ)' : ''}
              </label>
              <output htmlFor="icon-stroke-range" dir="ltr">
                {strokeWidth.toFixed(1)}
              </output>
            </div>
            <input
              id="icon-stroke-range"
              type="range"
              min={1.2}
              max={2.8}
              step={0.1}
              value={strokeWidth}
              disabled={activeVariant === 'solid'}
              onChange={(e) => setStrokeWidth(Number(e.target.value))}
            />
          </div>

          <div className="p3-control">
            <label htmlFor="icon-color-hex">لون الأيقونة (HEX)</label>
            <div className="p3-color-row">
              <input
                type="color"
                aria-label="منتقي لون الأيقونة"
                value={normalizedColor}
                onChange={(e) => handleColorInput(e.target.value.toUpperCase())}
              />
              <input
                id="icon-color-hex"
                data-testid="icon-color-hex"
                dir="ltr"
                type="text"
                className={`studio-hex-input${colorInvalid ? ' is-invalid' : ''}`}
                value={colorInput}
                onChange={(e) => handleColorInput(e.target.value)}
                aria-invalid={colorInvalid || undefined}
              />
            </div>
            {colorInvalid && (
              <span className="studio-field-error" role="alert">
                صيغة HEX غير صالحة (مثال: #0284C7).
              </span>
            )}
          </div>

          <label className="lab-checkbox p3-mirror-check">
            <input
              type="checkbox"
              data-testid="icon-mirror-rtl"
              checked={mirrorRtl}
              onChange={(e) => setMirrorRtl(e.target.checked)}
            />
            <span>عكس الاتجاهية فقط في RTL ({directionalCount})</span>
          </label>
        </div>

        {/* Category Filter Tabs */}
        <div className="p3-chip-strip" role="tablist" aria-label="تصنيفات الأيقونات">
          <button
            type="button"
            role="tab"
            aria-selected={category === 'all'}
            className={`p3-chip${category === 'all' ? ' is-active' : ''}`}
            onClick={() => setCategory('all')}
          >
            الكل ({PHASE3_ICONS.length})
          </button>
          {ICON_CATEGORIES.map((cat) => {
            const count = PHASE3_ICONS.filter((i) => i.category === cat.id).length;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={category === cat.id}
                className={`p3-chip${category === cat.id ? ' is-active' : ''}`}
                onClick={() => setCategory(cat.id)}
              >
                {cat.labelAr} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split: Grid + Inspector */}
      <div className="p3-icons-layout">
        <div className="p3-icons-grid" role="list" aria-label="قائمة الأيقونات">
          {filteredIcons.map((icon) => {
            const variants = getAvailableVariants(icon);
            const showSolid = previewVariant === 'solid' && variants.includes('solid');
            const isSelected = icon.id === selectedIcon.id;
            const flip = mirrorRtl && icon.directional;
            return (
              <button
                key={icon.id}
                type="button"
                role="listitem"
                data-testid={`icon-tile-${icon.id}`}
                data-mirrored={flip ? 'true' : 'false'}
                className={`p3-icon-tile${isSelected ? ' is-active' : ''}`}
                onClick={() => setSelectedId(icon.id)}
                aria-pressed={isSelected}
              >
                <span className="p3-icon-tile__glyph" style={{ color: normalizedColor }}>
                  <svg
                    width={Math.min(size, 36)}
                    height={Math.min(size, 36)}
                    viewBox="0 0 24 24"
                    fill={showSolid ? 'currentColor' : 'none'}
                    stroke={showSolid ? 'none' : 'currentColor'}
                    strokeWidth={showSolid ? undefined : strokeWidth}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={flip ? { transform: 'scaleX(-1)' } : undefined}
                    aria-hidden="true"
                  >
                    <path
                      d={showSolid ? icon.solidD : icon.outlineD}
                      fillRule={showSolid ? 'evenodd' : undefined}
                      clipRule={showSolid ? 'evenodd' : undefined}
                    />
                  </svg>
                </span>
                <span className="p3-icon-tile__name">{icon.nameAr}</span>
                <span className="p3-icon-tile__meta">
                  {icon.directional ? 'اتجاهية ⇄' : 'ثابتة'} ·{' '}
                  {variants.includes('solid') ? 'خطي/ممتلئ' : 'خطي فقط'}
                </span>
              </button>
            );
          })}
          {filteredIcons.length === 0 && (
            <p className="p3-empty-note">لا توجد أيقونات مطابقة للبحث أو التصفية الحالية.</p>
          )}
        </div>

        <aside className="p3-icon-inspector" aria-label="معاينة ونسخ الأيقونة المحددة">
          <div className="p3-icon-inspector__stage">
            <svg
              width={size}
              height={size}
              viewBox="0 0 24 24"
              fill={activeVariant === 'solid' ? normalizedColor : 'none'}
              stroke={activeVariant === 'solid' ? 'none' : normalizedColor}
              strokeWidth={activeVariant === 'solid' ? undefined : strokeWidth}
              strokeLinecap="round"
              strokeLinejoin="round"
              style={mirrorRtl && selectedIcon.directional ? { transform: 'scaleX(-1)' } : undefined}
              role="img"
              aria-label={selectedIcon.nameAr}
            >
              <path
                d={activeVariant === 'solid' ? selectedIcon.solidD : selectedIcon.outlineD}
                fillRule={activeVariant === 'solid' ? 'evenodd' : undefined}
                clipRule={activeVariant === 'solid' ? 'evenodd' : undefined}
              />
            </svg>
          </div>

          <div className="p3-icon-inspector__head">
            <h3>{selectedIcon.nameAr}</h3>
            <code dir="ltr">{selectedIcon.id}</code>
          </div>

          <div className="p3-variant-toggle" role="group" aria-label="تبديل نمط الأيقونة">
            <button
              type="button"
              className={`p3-chip${activeVariant === 'outline' ? ' is-active' : ''}`}
              onClick={() => setPreviewVariant('outline')}
            >
              خطي (Outline)
            </button>
            <button
              type="button"
              className={`p3-chip${activeVariant === 'solid' ? ' is-active' : ''}`}
              disabled={!selectedVariants.includes('solid')}
              onClick={() => setPreviewVariant('solid')}
              title={
                selectedVariants.includes('solid')
                  ? 'عرض النمط الممتلئ'
                  : 'غير متاح لهذه الأيقونة (لم يُصنّع نمط ممتلئ لها)'
              }
            >
              {selectedVariants.includes('solid') ? 'ممتلئ (Solid)' : 'ممتلئ غير متاح'}
            </button>
          </div>

          <dl className="p3-meta-list">
            <div>
              <dt>المصدر</dt>
              <dd>
                {selectedIcon.source === 'packages-web'
                  ? 'packages/web (KayanIcon)'
                  : 'أصلية داخل showcase/web'}
              </dd>
            </div>
            <div>
              <dt>السلوك في RTL</dt>
              <dd>
                {selectedIcon.directional
                  ? mirrorRtl
                    ? 'تنعكس تلقائيًا (أيقونة اتجاهية)'
                    : 'بدون عكس حاليًا'
                  : 'لا تنعكس أبدًا (غير اتجاهية)'}
              </dd>
            </div>
            <div>
              <dt>الترخيص</dt>
              <dd>{selectedIcon.license}</dd>
            </div>
          </dl>

          <div className="p3-copy-actions">
            <KayanButton
              size="sm"
              data-testid="copy-icon-svg"
              onClick={() => handleCopy(svgMarkup, 'SVG')}
            >
              نسخ SVG
            </KayanButton>
            <KayanButton
              size="sm"
              variant="secondary"
              data-testid="copy-icon-react"
              onClick={() => handleCopy(reactSnippet, 'كود React')}
            >
              نسخ React
            </KayanButton>
          </div>

          {copyFeedback && (
            <p className="p3-copy-status" role="status" aria-live="polite" data-testid="icon-copy-status">
              {copyFeedback}
            </p>
          )}

          <pre className="code-block p3-snippet" dir="ltr">
            <code>{reactSnippet}</code>
          </pre>
        </aside>
      </div>

      {/* Strictly Separated Third-Party Trademark Notice (Codava G08) */}
      <div className="p3-trademark-box" role="note" aria-label="مرجع العلامات التجارية لطرف ثالث">
        <h3>فصل العلامات التجارية لطرف ثالث (ليست ضمن الأيقونات العامة)</h3>
        {THIRD_PARTY_TRADEMARK_REFS.map((ref) => (
          <div key={ref.refId} className="p3-trademark-row">
            <span className="p3-badge-blocked" dir="ltr">
              {ref.refId} · Reference Only
            </span>
            <div>
              <strong>{ref.nameAr}</strong>
              <p>{ref.rightsNoteAr}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
