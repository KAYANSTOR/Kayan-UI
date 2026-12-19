import React, { useMemo, useState } from 'react';
import { KayanButton, KayanField, KayanStatePanel } from '../../../../packages/web/src';
import {
  ATHEROS_CATALOG,
  ATHEROS_CATEGORIES,
  type AtherosCategoryId,
  type AtherosTemplateEntry,
} from './atherosCatalog';
import {
  AudioWaveVisualizer,
  FlipCard3D,
  LiquidToggleAnimation,
  PrivacySelectorToggle,
} from './AtherosMediaAndToggles';
import {
  AttachAiAgentContext,
  BentoGridShowcase,
  OrderTrackerTimeline,
  SidebarAstra,
} from './AtherosWorkspaceAndCommerce';

function renderAtherosTemplate(slug: string): React.ReactNode {
  switch (slug) {
    case 'audio-wave':
      return <AudioWaveVisualizer />;
    case 'privacy-selector-toggle':
      return <PrivacySelectorToggle />;
    case 'sidebar-astra':
      return <SidebarAstra />;
    case 'bento-grid':
      return <BentoGridShowcase />;
    case 'flip-card':
      return <FlipCard3D />;
    case 'liquid-toggle-animation':
      return <LiquidToggleAnimation />;
    case 'attach-ai-agent-context':
      return <AttachAiAgentContext />;
    case 'order-tracker':
      return <OrderTrackerTimeline />;
    default:
      return null;
  }
}

const CATEGORY_LABELS: Record<AtherosCategoryId, string> = {
  controls: 'المفاتيح والصوت والبطاقات',
  layout: 'القوائم وشبكات Bento',
  'ai-workflow': 'سياق الوكلاء',
  commerce: 'تتبع الطلبات',
};

function AtherosTemplateCard({
  entry,
  orderIndex,
}: {
  entry: AtherosTemplateEntry;
  orderIndex: number;
}) {
  const [showCode, setShowCode] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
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
      aria-labelledby={`ath-heading-${entry.id}`}
    >
      <header className="emb-card__head">
        <div className="emb-card__title-group">
          <div className="emb-card__eyebrow">
            <span className="emb-tabular" dir="ltr">
              {String(orderIndex + 1).padStart(2, '0')}
            </span>
            <span aria-hidden="true">·</span>
            <span>{CATEGORY_LABELS[entry.category]}</span>
            <span aria-hidden="true">·</span>
            <span dir="ltr">{entry.slug}</span>
          </div>
          <h2 id={`ath-heading-${entry.id}`}>{entry.titleAr}</h2>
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
            onClick={handleCopy}
            aria-live="polite"
          >
            {copied ? 'تم النسخ ✓' : 'نسخ الشيفرة'}
          </button>
        </div>
      </header>

      <div className="emb-card__stage">{renderAtherosTemplate(entry.slug)}</div>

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

export function AtherosShowcasePage() {
  const [category, setCategory] = useState<AtherosCategoryId | 'all'>('all');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ATHEROS_CATALOG.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (!q) return true;
      return (
        item.titleAr.toLowerCase().includes(q) ||
        item.nameEn.toLowerCase().includes(q) ||
        item.slug.toLowerCase().includes(q) ||
        item.summaryAr.toLowerCase().includes(q) ||
        item.featuresAr.some((f) => f.toLowerCase().includes(q))
      );
    });
  }, [category, search]);

  return (
    <div className="emb-page" data-testid="atheros-showcase-page">
      <header className="fl-hero emb-hero">
        <h1 className="fl-hero__title">مكوّنات وقوالب التفاعل المتقدّمة (Atheros)</h1>
        <p className="fl-hero__subtitle">
          ثمانية مكوّنات تفاعلية مصمّمة بدقّة فيزيائية وبصرية عالية ومتوافقة مع العربية وRTL
          والوضعين الفاتح والداكن: محلل الموجة الصوتية، منتقي الخصوصية، شريط Astra الجانبي،
          شبكة Bento، بطاقة الانقلاب ثلاثية الأبعاد، المفتاح السائل، محرّر سياق الوكيل، ومتتبّع
          الطلبات.
        </p>

        <div className="fl-hero__stats" aria-label="ملخص مجموعة Atheros">
          <span>
            <strong className="emb-tabular">{ATHEROS_CATALOG.length}</strong> مكوّنات تفاعلية كاملة
          </span>
          <span aria-hidden="true">·</span>
          <span>تنفيذ React + TypeScript + SVG أصيل</span>
          <span aria-hidden="true">·</span>
          <span>دعم لوحة المفاتيح وReduced Motion</span>
        </div>
      </header>

      <section className="emb-toolbar" aria-label="تصفية مكوّنات Atheros">
        <div className="emb-toolbar__search">
          <KayanField
            type="search"
            label="ابحث في المكوّنات الثمانية"
            placeholder="ابحث مثلًا: audio، astra، bento، flip، liquid، context، order…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="emb-category-bar" role="tablist" aria-label="فئات مكوّنات Atheros">
          {ATHEROS_CATEGORIES.map((cat) => (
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
            <strong className="emb-tabular">{ATHEROS_CATALOG.length}</strong> مكوّنات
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
            title="لا توجد مكوّنات مطابقة"
            description="جرّب كلمة بحث أخرى أو اختر «الكل (8)» لاستعراض جميع المكوّنات."
            action={
              <KayanButton
                variant="secondary"
                onClick={() => {
                  setCategory('all');
                  setSearch('');
                }}
              >
                عرض جميع المكوّنات الثمانية
              </KayanButton>
            }
          />
        </div>
      ) : (
        <div className="emb-showcase-list">
          {filtered.map((entry) => {
            const globalIndex = ATHEROS_CATALOG.findIndex((i) => i.id === entry.id);
            return (
              <AtherosTemplateCard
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
