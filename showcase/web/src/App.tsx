import React, { useEffect, useMemo, useState } from 'react';
import {
  KayanButton,
  KayanField,
  KayanIcon,
  KayanMetricCard,
  KayanStatePanel,
} from '../../../packages/web/src';
import {
  SHOWCASE_SECTIONS,
  WEB_CATALOG_RECORDS,
  extractUniqueCategories,
  extractUniqueStatuses,
  filterCatalogRecords,
  groupCatalogBySection,
  resolveShowcaseSection,
  type CatalogRecord,
  type ShowcaseSectionId,
} from './catalog/catalogUtils';
import { getExtraSearchText } from './catalog/componentMeta';
import { hasRealPreview } from './previews/PreviewRegistry';
import { CatalogCard } from './components/CatalogCard';
import { ComponentInspector } from './components/ComponentInspector';

export function App() {
  const [query, setQuery] = useState('');
  const [section, setSection] = useState<ShowcaseSectionId | 'all'>('all');
  const [category, setCategory] = useState<string>('all');
  const [status, setStatus] = useState<string>('all');
  const [dark, setDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.localStorage.getItem('kayan-showcase-mode') === 'dark';
  });
  const [selectedItem, setSelectedItem] = useState<CatalogRecord | null>(null);

  useEffect(() => {
    const mode = dark ? 'dark' : 'light';
    document.documentElement.setAttribute('data-kayan-brand', 'kayan-default');
    document.documentElement.setAttribute('data-kayan-mode', mode);
    document.documentElement.style.colorScheme = mode;
    try {
      window.localStorage.setItem('kayan-showcase-mode', mode);
    } catch {
      // Ignore storage access errors in restricted frames
    }
  }, [dark]);

  const sectionCounts = useMemo(() => {
    const counts = new Map<ShowcaseSectionId, number>();
    for (const item of WEB_CATALOG_RECORDS) {
      const sec = resolveShowcaseSection(item);
      counts.set(sec, (counts.get(sec) ?? 0) + 1);
    }
    return counts;
  }, []);

  const availableSections = useMemo(
    () => SHOWCASE_SECTIONS.filter((s) => (sectionCounts.get(s.id) ?? 0) > 0),
    [sectionCounts],
  );

  const categories = useMemo(
    () => extractUniqueCategories(WEB_CATALOG_RECORDS),
    [],
  );

  const statuses = useMemo(
    () => extractUniqueStatuses(WEB_CATALOG_RECORDS),
    [],
  );

  const readyPreviewCount = useMemo(
    () => WEB_CATALOG_RECORDS.filter((item) => hasRealPreview(item.id)).length,
    [],
  );

  const fluidCount = sectionCounts.get('fluid') ?? 0;

  const filteredItems = useMemo(
    () =>
      filterCatalogRecords(
        WEB_CATALOG_RECORDS,
        { query, section, category, status },
        getExtraSearchText,
      ),
    [query, section, category, status],
  );

  const groupedSections = useMemo(
    () => groupCatalogBySection(filteredItems),
    [filteredItems],
  );

  const hasActiveFilters =
    query.trim() !== '' || section !== 'all' || category !== 'all' || status !== 'all';

  const resetFilters = () => {
    setQuery('');
    setSection('all');
    setCategory('all');
    setStatus('all');
  };

  const jumpToSection = (secId: ShowcaseSectionId) => {
    setSection(secId);
    const catalogEl = document.getElementById('catalog');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="showcase-shell">
      <a className="skip-link" href="#catalog">
        تخطي إلى كتالوج المكوّنات
      </a>

      <header className="topbar">
        <div className="topbar__inner">
          <a className="brand" href="#top">
            <span className="brand__mark" aria-hidden="true">
              K
            </span>
            <span className="brand__name">
              Kayan <em>UI</em>
            </span>
          </a>

          <nav className="topbar__nav" aria-label="أقسام المعرض">
            <a href="#catalog" onClick={() => setSection('all')}>
              الكتالوج
            </a>
            <a
              href="#catalog"
              onClick={(e) => {
                e.preventDefault();
                jumpToSection('core');
              }}
            >
              الأساسية
            </a>
            <a
              href="#catalog"
              onClick={(e) => {
                e.preventDefault();
                jumpToSection('effects-icons');
              }}
            >
              التأثيرات
            </a>
            <a
              href="#catalog"
              onClick={(e) => {
                e.preventDefault();
                jumpToSection('fluid');
              }}
            >
              الحركة السائلة
            </a>
          </nav>

          <div className="topbar__actions">
            <KayanButton
              variant="outline"
              size="sm"
              onClick={() => setDark((prev) => !prev)}
              aria-pressed={dark}
              aria-label={dark ? 'التبديل إلى الوضع الفاتح' : 'التبديل إلى الوضع الداكن'}
            >
              <span>{dark ? 'الوضع الفاتح' : 'الوضع الداكن'}</span>
            </KayanButton>
          </div>
        </div>
      </header>

      <main id="top" className="showcase-main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero__content">
            <p className="hero__kicker">نظام تصميم كيان · معرض الويب</p>
            <h1 id="hero-title">
              واجهة متماسكة.
              <br />
              <span>مكوّنات حقيقية قابلة للاختبار.</span>
            </h1>
            <p className="hero__subtitle">
              معرض Kayan UI للويب المبني مباشرة على الكتالوج المركزي — استعرض المكوّنات
              الأساسية، الحركة، التأثيرات البصرية، أنماط RVIOS، ومحرك Fluid Motion في
              مكان واحد مع مختبر خصائص حي.
            </p>
            <div className="hero__actions">
              <KayanButton
                size="lg"
                onClick={() => {
                  const el = document.getElementById('catalog');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <span>استكشف المكوّنات</span>
                <KayanIcon name="arrow-up-right" size={18} />
              </KayanButton>
              <span className="hero__count">
                {WEB_CATALOG_RECORDS.length} سجلًا للويب · قراءة مباشرة من الكتالوج
              </span>
            </div>
          </div>

          <div className="hero__summary" aria-label="ملخص الكتالوج">
            <KayanMetricCard
              label="سجلات الويب في الكتالوج"
              value={WEB_CATALOG_RECORDS.length}
              change="مصدر البيانات الوحيد"
              trend="neutral"
              icon={<KayanIcon name="layers" size={18} />}
            />
            <KayanMetricCard
              label="معاينات React الحقيقية"
              value={`${readyPreviewCount} / ${WEB_CATALOG_RECORDS.length}`}
              change="مربوطة بالتنفيذ الفعلي"
              trend="positive"
              icon={<KayanIcon name="check" size={18} />}
            />
            <KayanMetricCard
              label="عناصر Fluid Motion"
              value={fluidCount}
              change="تفاعلية بالكامل · RTL"
              trend="positive"
              icon={<KayanIcon name="spark" size={18} />}
            />
          </div>
        </section>

        <section id="catalog" className="catalog" aria-labelledby="catalog-title">
          <div className="catalog__head">
            <div>
              <p className="catalog__kicker">الكتالوج التفاعلي</p>
              <h2 id="catalog-title">المكوّنات مرتّبة حسب الأقسام</h2>
            </div>
            <p className="catalog__lead">
              افتح أي عنصر لعرض التوثيق والمختبر التفاعلي ومثال الاستخدام القابل للنسخ،
              مع بيانات المصدر والترخيص كما هي في الكتالوج.
            </p>
          </div>

          <div className="toolbar" role="region" aria-label="أدوات البحث والتصفية">
            <div className="section-tabs" role="tablist" aria-label="أقسام المعرض">
              <button
                type="button"
                role="tab"
                aria-selected={section === 'all'}
                className={`section-tab${section === 'all' ? ' is-active' : ''}`}
                onClick={() => setSection('all')}
              >
                <span>الكل</span>
                <span className="section-tab__count">{WEB_CATALOG_RECORDS.length}</span>
              </button>
              {availableSections.map((sec) => (
                <button
                  key={sec.id}
                  type="button"
                  role="tab"
                  aria-selected={section === sec.id}
                  className={`section-tab${section === sec.id ? ' is-active' : ''}`}
                  onClick={() => setSection(sec.id)}
                >
                  <span>{sec.titleAr}</span>
                  <span className="section-tab__count">
                    {sectionCounts.get(sec.id) ?? 0}
                  </span>
                </button>
              ))}
            </div>

            <div className="toolbar__controls">
              <div className="toolbar__search">
                <KayanField
                  type="search"
                  label="بحث في الكتالوج"
                  placeholder="ابحث بالاسم، المعرّف، الفئة، أو الترخيص…"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>

              <div className="toolbar__select">
                <label htmlFor="category-filter">الفئة</label>
                <select
                  id="category-filter"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="all">جميع الفئات ({WEB_CATALOG_RECORDS.length})</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.labelAr} ({cat.count})
                    </option>
                  ))}
                </select>
              </div>

              <div className="toolbar__select">
                <label htmlFor="status-filter">حالة الاعتماد</label>
                <select
                  id="status-filter"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  <option value="all">جميع الحالات ({WEB_CATALOG_RECORDS.length})</option>
                  {statuses.map((st) => (
                    <option key={st.id} value={st.id}>
                      {st.labelAr} ({st.count})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="toolbar__status-bar" aria-live="polite">
              <span>
                عرض <strong>{filteredItems.length}</strong> من أصل{' '}
                <strong>{WEB_CATALOG_RECORDS.length}</strong> سجلًا ضمن{' '}
                <strong>{groupedSections.length}</strong>{' '}
                {groupedSections.length === 1 ? 'قسم' : 'أقسام'}
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  className="reset-filters-btn"
                  onClick={resetFilters}
                >
                  إعادة ضبط التصفية
                </button>
              )}
            </div>
          </div>

          {groupedSections.length === 0 ? (
            <div className="catalog__empty">
              <KayanStatePanel
                state="empty"
                title="لا توجد نتائج مطابقة"
                description="جرّب تعديل كلمة البحث أو اختيار فئة أو حالة اعتماد أخرى."
                action={
                  <KayanButton variant="secondary" onClick={resetFilters}>
                    إعادة ضبط التصفية
                  </KayanButton>
                }
              />
            </div>
          ) : (
            <div className="sections-stack">
              {groupedSections.map((group, idx) => (
                <section
                  key={group.meta.id}
                  id={`section-${group.meta.id}`}
                  className="catalog-group"
                  aria-labelledby={`group-heading-${group.meta.id}`}
                >
                  <header className="catalog-group__header">
                    <div className="catalog-group__title-wrap">
                      <span className="catalog-group__index" dir="ltr">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      <div>
                        <h3 id={`group-heading-${group.meta.id}`}>
                          {group.meta.titleAr}
                        </h3>
                        <p>{group.meta.subtitleAr}</p>
                      </div>
                    </div>
                    <span className="catalog-group__count">
                      {group.items.length} عنصر
                    </span>
                  </header>

                  <div className="catalog-grid">
                    {group.items.map((item) => (
                      <CatalogCard
                        key={item.id}
                        item={item}
                        onInspect={setSelectedItem}
                      />
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}
        </section>
      </main>

      <footer className="showcase-footer">
        <div className="showcase-footer__inner">
          <span>© 2026 Kayan UI — معرض الويب المبني على الكتالوج المركزي</span>
          <span>البيانات من catalog/components.json · جميع السجلات خاضعة لحالة المراجعة</span>
        </div>
      </footer>

      <ComponentInspector
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
      />
    </div>
  );
}
