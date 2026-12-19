import React, { useMemo, useState } from 'react';
import { KayanButton, KayanField, KayanStatePanel } from '../../../../packages/web/src';
import {
  EMBLA_CATALOG,
  EMBLA_CATEGORIES,
  type EmblaCategoryId,
  type EmblaComponentEntry,
} from './emblaCatalog';
import {
  EmblaAlignCarousel,
  EmblaDefaultCarousel,
  EmblaDragFreeCarousel,
  EmblaLoopCarousel,
  EmblaRtlCarousel,
  EmblaSlidesToScrollCarousel,
  EmblaVariableWidthsCarousel,
  EmblaYAxisCarousel,
} from './EmblaCoreCarousels';
import {
  EmblaAccessibilityCarousel,
  EmblaAutoHeightCarousel,
  EmblaAutoScrollCarousel,
  EmblaAutoplayCarousel,
  EmblaClassNamesCarousel,
  EmblaFadeCarousel,
} from './EmblaPluginCarousels';
import {
  EmblaOpacityCarousel,
  EmblaParallaxCarousel,
  EmblaScaleCarousel,
} from './EmblaTweenCarousels';
import {
  EmblaInfiniteScrollCarousel,
  EmblaIosPickerCarousel,
  EmblaLazyLoadCarousel,
  EmblaProgressCarousel,
  EmblaScrollbarCarousel,
  EmblaThumbsCarousel,
} from './EmblaAdvancedCarousels';

function renderEmblaComponent(id: string): React.ReactNode {
  switch (id) {
    case 'embla-default':
      return <EmblaDefaultCarousel />;
    case 'embla-loop':
      return <EmblaLoopCarousel />;
    case 'embla-rtl':
      return <EmblaRtlCarousel />;
    case 'embla-slides-to-scroll':
      return <EmblaSlidesToScrollCarousel />;
    case 'embla-drag-free':
      return <EmblaDragFreeCarousel />;
    case 'embla-align':
      return <EmblaAlignCarousel />;
    case 'embla-variable-widths':
      return <EmblaVariableWidthsCarousel />;
    case 'embla-y-axis':
      return <EmblaYAxisCarousel />;
    case 'embla-autoplay':
      return <EmblaAutoplayCarousel />;
    case 'embla-auto-scroll':
      return <EmblaAutoScrollCarousel />;
    case 'embla-auto-height':
      return <EmblaAutoHeightCarousel />;
    case 'embla-fade':
      return <EmblaFadeCarousel />;
    case 'embla-class-names':
      return <EmblaClassNamesCarousel />;
    case 'embla-accessibility':
      return <EmblaAccessibilityCarousel />;
    case 'embla-parallax':
      return <EmblaParallaxCarousel />;
    case 'embla-scale':
      return <EmblaScaleCarousel />;
    case 'embla-opacity':
      return <EmblaOpacityCarousel />;
    case 'embla-thumbs':
      return <EmblaThumbsCarousel />;
    case 'embla-progress':
      return <EmblaProgressCarousel />;
    case 'embla-scrollbar':
      return <EmblaScrollbarCarousel />;
    case 'embla-lazy-load':
      return <EmblaLazyLoadCarousel />;
    case 'embla-infinite-scroll':
      return <EmblaInfiniteScrollCarousel />;
    case 'embla-ios-picker':
      return <EmblaIosPickerCarousel />;
    default:
      return null;
  }
}

const CATEGORY_LABEL_MAP: Record<EmblaCategoryId, string> = {
  core: 'الأساسية والتخطيط',
  plugins: 'الإضافات الرسمية',
  tweens: 'فيزياء Tween',
  advanced: 'المتقدمة والتفاعلية',
};

function EmblaComponentCard({
  entry,
  orderIndex,
}: {
  entry: EmblaComponentEntry;
  orderIndex: number;
}) {
  const [showCode, setShowCode] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(entry.codeTsx);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = entry.codeTsx;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <article
      className="emb-card"
      id={entry.id}
      aria-labelledby={`emb-heading-${entry.id}`}
      data-embla-category={entry.category}
    >
      <header className="emb-card__head">
        <div className="emb-card__title-group">
          <div className="emb-card__eyebrow">
            <span className="emb-tabular" dir="ltr">
              {String(orderIndex + 1).padStart(2, '0')}
            </span>
            <span aria-hidden="true">·</span>
            <span>{CATEGORY_LABEL_MAP[entry.category]}</span>
            <span aria-hidden="true">·</span>
            <span dir="ltr">{entry.packages.join(' · ')}</span>
          </div>
          <h2 id={`emb-heading-${entry.id}`}>{entry.titleAr}</h2>
          <p className="emb-card__summary">{entry.summaryAr}</p>
        </div>

        <div className="emb-card__actions">
          <button
            type="button"
            className={`emb-seg-btn${showCode ? ' is-active' : ''}`}
            aria-expanded={showCode}
            onClick={() => setShowCode((v) => !v)}
          >
            {showCode ? 'إخفاء الشيفرة' : 'عرض الشيفرة (TSX)'}
          </button>
          <button
            type="button"
            className="emb-seg-btn"
            onClick={handleCopyCode}
            aria-live="polite"
          >
            {copied ? 'تم النسخ ✓' : 'نسخ الشيفرة'}
          </button>
        </div>
      </header>

      <div className="emb-card__stage">{renderEmblaComponent(entry.id)}</div>

      <footer className="emb-card__footer">
        <div className="emb-card__features" aria-label="المزايا المضمّنة">
          {entry.featuresAr.map((feat, idx) => (
            <React.Fragment key={feat}>
              {idx > 0 && <span aria-hidden="true">·</span>}
              <span>{feat}</span>
            </React.Fragment>
          ))}
        </div>

        {showCode && (
          <pre className="emb-code-block" dir="ltr">
            <code>{entry.codeTsx}</code>
          </pre>
        )}
      </footer>
    </article>
  );
}

export function EmblaShowcasePage() {
  const [category, setCategory] = useState<EmblaCategoryId | 'all'>('all');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return EMBLA_CATALOG.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (!q) return true;
      return (
        item.titleAr.toLowerCase().includes(q) ||
        item.nameEn.toLowerCase().includes(q) ||
        item.summaryAr.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q) ||
        item.packages.some((p) => p.toLowerCase().includes(q)) ||
        item.featuresAr.some((f) => f.toLowerCase().includes(q))
      );
    });
  }, [category, search]);

  return (
    <div className="emb-page" data-testid="embla-showcase-page">
      <header className="fl-hero emb-hero">
        <h1 className="fl-hero__title">مكتبة Embla Carousel الكاملة</h1>
        <p className="fl-hero__subtitle">
          جميع مكوّنات وإضافات مستودع{' '}
          <a
            href="https://github.com/davidjerleke/embla-carousel"
            target="_blank"
            rel="noreferrer"
            className="fl-hero__studio-link"
            dir="ltr"
          >
            davidjerleke/embla-carousel
          </a>{' '}
          الـ 23 بتطبيقها الكامل غير المبسّط: المحرك الأساسي، الإضافات الرسمية الخمس، فيزياء
          Tween، والمكوّنات المتقدمة ومنتقي عجلة iOS ثلاثي الأبعاد.
        </p>

        <div className="fl-hero__stats" aria-label="ملخص مكتبة Embla">
          <span>
            <strong className="emb-tabular">{EMBLA_CATALOG.length}</strong> مكوّنًا حيًا كاملًا
          </span>
          <span aria-hidden="true">·</span>
          <span>
            <strong className="emb-tabular">5</strong> إضافات رسمية{' '}
            <span dir="ltr">(v8.6.0)</span>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            <strong className="emb-tabular">3</strong> محركات فيزياء Tween
          </span>
          <span aria-hidden="true">·</span>
          <span>ترخيص MIT مفتوح المصدر</span>
        </div>
      </header>

      <section className="emb-toolbar" aria-label="تصفية مكوّنات Embla">
        <div className="emb-toolbar__search">
          <KayanField
            type="search"
            label="ابحث في مكوّنات Embla"
            placeholder="ابحث مثلًا: parallax، autoplay، thumbs، ios، fade، rtl…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="emb-category-bar" role="tablist" aria-label="فئات مكوّنات Embla">
          {EMBLA_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={category === cat.id}
              className={`emb-cat-tab${category === cat.id ? ' is-active' : ''}`}
              onClick={() => setCategory(cat.id)}
            >
              {cat.labelAr}
            </button>
          ))}
        </div>

        <div className="emb-toolbar__status" aria-live="polite">
          <span>
            عرض <strong className="emb-tabular">{filtered.length}</strong> من{' '}
            <strong className="emb-tabular">{EMBLA_CATALOG.length}</strong> مكوّنًا
          </span>
          {(category !== 'all' || search.trim() !== '') && (
            <button
              type="button"
              className="reset-filters-btn"
              onClick={() => {
                setCategory('all');
                setSearch('');
              }}
            >
              إعادة ضبط التصفية
            </button>
          )}
        </div>
      </section>

      {filtered.length === 0 ? (
        <div className="catalog__empty">
          <KayanStatePanel
            state="empty"
            title="لا توجد مكوّنات Embla مطابقة"
            description="جرّب كلمة بحث أخرى أو اختر «الكل (23)» لاستعراض جميع مكوّنات Embla."
            action={
              <KayanButton
                variant="secondary"
                onClick={() => {
                  setCategory('all');
                  setSearch('');
                }}
              >
                عرض جميع المكوّنات الـ 23
              </KayanButton>
            }
          />
        </div>
      ) : (
        <div className="emb-showcase-list">
          {filtered.map((entry) => {
            const globalIndex = EMBLA_CATALOG.findIndex((item) => item.id === entry.id);
            return (
              <EmblaComponentCard
                key={entry.id}
                entry={entry}
                orderIndex={globalIndex}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
