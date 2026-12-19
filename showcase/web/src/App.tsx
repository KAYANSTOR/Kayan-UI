import React, { Suspense, useEffect, useMemo, useState } from 'react';
import {
  KayanButton,
  KayanField,
  KayanIcon,
  KayanSheet,
  KayanStatePanel,
} from '../../../packages/web/src';
import { getKindLabelAr, getStatusLabelAr } from './catalog/catalogUtils';
import {
  GALLERY_SECTIONS,
  WEB_REGISTRY,
  filterWebEntries,
  groupEntriesByGallerySection,
  type GallerySectionId,
} from './registry/webRegistry';
import {
  buildAtherosHash,
  buildEmblaHash,
  buildGalleryHash,
  buildItemHash,
  buildStudioHash,
  useHashRoute,
} from './routing/router';
import { CatalogCard } from './components/CatalogCard';
import { ThemeToggle } from './components/ThemeToggle';
import { applyThemeMode, type ThemeMode } from './utils/themeTransition';
import { ItemDetailPage } from './pages/ItemDetailPage';
import { BrandStudioPage } from './pages/BrandStudioPage';
import { EmblaShowcasePage } from './embla';
import { AtherosShowcasePage } from './atheros';
import { IconsWorkbench } from './phase3/IconsWorkbench';
import { TypographyLab } from './phase3/TypographyLab';
import { UiStatesLab } from './phase3/UiStatesLab';
import { Phase4Workbench } from './phase4/Phase4Workbench';
import { ShapesEffectsLab } from './phase4/ShapesEffectsLab';
import { MotionLabWorkbench } from './phase5';
import { AgentsWorkbench } from './phase6/AgentsWorkbench';

const LazyThreeDWorkbench = React.lazy(() => import('./phase6/ThreeDWorkbench'));
import {
  buildScopedCssVariables,
  resolveBrandTokens,
  type AppliedScopeSnapshot,
} from './studio/brandStudioModel';
import {
  loadStudioPersistedState,
  saveStudioPersistedState,
  type PersistedStudioState,
} from './studio/brandStudioStorage';

export function App() {
  const { route, navigate } = useHashRoute();
  const [query, setQuery] = useState('');
  const [kind, setKind] = useState<string>('all');
  const [status, setStatus] = useState<string>('all');
  const [readiness, setReadiness] = useState<'all' | 'live' | 'no-preview'>('all');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedCmd, setCopiedCmd] = useState(false);
  const [dark, setDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.localStorage.getItem('kayan-showcase-mode') === 'dark';
  });

  const [studioPersisted, setStudioPersisted] = useState<PersistedStudioState>(() =>
    loadStudioPersistedState(),
  );

  const activeSection: GallerySectionId | 'all' =
    route.view === 'gallery' ? route.section : 'all';
  const activeItemId = route.view === 'item' ? route.itemId : null;

  useEffect(() => {
    applyThemeMode(dark ? 'dark' : 'light');
  }, [dark]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }
  }, [route.view, activeItemId]);

  const appliedGalleryTheme =
    studioPersisted.appliedScope?.scope === 'gallery'
      ? studioPersisted.appliedScope
      : null;

  const galleryRootStyle = useMemo(() => {
    if (!appliedGalleryTheme) return undefined;
    const resolved = resolveBrandTokens({
      theme: appliedGalleryTheme.theme,
      mode: dark ? 'dark' : 'light',
      pageId: 'gallery-root',
    });
    return buildScopedCssVariables(resolved) as unknown as React.CSSProperties;
  }, [appliedGalleryTheme, dark]);

  const handleApplyScope = (snapshot: AppliedScopeSnapshot | null) => {
    const next: PersistedStudioState = {
      ...studioPersisted,
      appliedScope: snapshot,
    };
    saveStudioPersistedState(next);
    setStudioPersisted(next);
  };

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const handleChangeMode = (nextMode: ThemeMode) => {
    setDark(nextMode === 'dark');
  };

  const kindOptions = useMemo(() => {
    const counts = new Map<string, number>();
    for (const entry of WEB_REGISTRY.entries) {
      counts.set(entry.record.kind, (counts.get(entry.record.kind) ?? 0) + 1);
    }
    return Array.from(counts.entries()).map(([id, count]) => ({
      id,
      labelAr: getKindLabelAr(id),
      count,
    }));
  }, []);

  const statusOptions = useMemo(() => {
    const counts = new Map<string, number>();
    for (const entry of WEB_REGISTRY.entries) {
      counts.set(entry.record.status, (counts.get(entry.record.status) ?? 0) + 1);
    }
    return Array.from(counts.entries()).map(([id, count]) => ({
      id,
      labelAr: getStatusLabelAr(id),
      count,
    }));
  }, []);

  const filteredEntries = useMemo(
    () =>
      filterWebEntries(WEB_REGISTRY.entries, {
        query,
        section: activeSection,
        kind,
        status,
        readiness,
      }),
    [query, activeSection, kind, status, readiness],
  );

  const hasSearchOrAttributeFilter =
    query.trim() !== '' || kind !== 'all' || status !== 'all' || readiness !== 'all';

  const hasAnyFilter = hasSearchOrAttributeFilter || activeSection !== 'all';

  const groupedSections = useMemo(
    () => groupEntriesByGallerySection(filteredEntries, false),
    [filteredEntries],
  );

  const sidebarGroups = useMemo(
    () => groupEntriesByGallerySection(WEB_REGISTRY.entries, false),
    [],
  );

  const selectedSectionInfo = useMemo(
    () =>
      activeSection === 'all'
        ? null
        : WEB_REGISTRY.sections.find((s) => s.id === activeSection) ?? null,
    [activeSection],
  );

  const unimplementedSections = useMemo(
    () => WEB_REGISTRY.sections.filter((s) => !s.implemented),
    [],
  );

  const categoryTabs = useMemo(() => {
    const shortTitles: Partial<Record<GallerySectionId, string>> = {
      'sections-templates': 'الأقسام والقوالب',
    };
    const items: Array<{ id: GallerySectionId | 'all'; labelAr: string; badge: string }> = [
      {
        id: 'all',
        labelAr: 'الكل',
        badge: String(WEB_REGISTRY.stats.totalWebRecords),
      },
    ];
    for (const sec of WEB_REGISTRY.sections) {
      if (!sec.implemented && sec.id !== 'fonts' && sec.id !== 'three-d') continue;
      items.push({
        id: sec.id,
        labelAr: shortTitles[sec.id] ?? sec.titleAr,
        badge: sec.implemented
          ? String(sec.count).padStart(2, '0')
          : sec.id === 'three-d'
            ? '3D'
            : 'مختبر',
      });
    }
    return items;
  }, []);

  const selectSection = (sectionId: GallerySectionId | 'all') => {
    navigate(buildGalleryHash(sectionId));
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategoryTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    currentIndex: number,
  ) => {
    const total = categoryTabs.length;
    let nextIndex: number | null = null;
    // RTL-aware arrow movement: ArrowLeft moves forward, ArrowRight moves backward
    if (event.key === 'ArrowLeft') nextIndex = (currentIndex + 1) % total;
    else if (event.key === 'ArrowRight') nextIndex = (currentIndex - 1 + total) % total;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = total - 1;

    if (nextIndex !== null) {
      event.preventDefault();
      const target = categoryTabs[nextIndex];
      selectSection(target.id);
      const tablist = event.currentTarget.closest('[role="tablist"]');
      const buttons = tablist?.querySelectorAll<HTMLButtonElement>('[role="tab"]');
      buttons?.[nextIndex]?.focus();
    }
  };

  const resetFilters = () => {
    setQuery('');
    setKind('all');
    setStatus('all');
    setReadiness('all');
    if (activeSection !== 'all') {
      navigate(buildGalleryHash('all'));
    }
  };

  const copyInstallCommand = async () => {
    const cmd = 'import { KayanButton } from "@kayan-ui/web";';
    try {
      await navigator.clipboard.writeText(cmd);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = cmd;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedCmd(true);
    window.setTimeout(() => setCopiedCmd(false), 1800);
  };

  const isGalleryRoute = route.view === 'gallery';
  const isItemRoute = route.view === 'item';
  const isStudioRoute = route.view === 'studio';
  const isEmblaRoute = route.view === 'embla';
  const isAtherosRoute = route.view === 'atheros';

  const pageHeadingTitle = selectedSectionInfo
    ? selectedSectionInfo.titleAr
    : 'مكوّنات كيان';
  const pageHeadingSub = selectedSectionInfo
    ? selectedSectionInfo.subtitleAr
    : `${WEB_REGISTRY.stats.totalWebRecords} عنصرًا تفاعليًا على مصدر بيانات واحد. افتح «عرض ↗» على أي عنصر لمعاينة المختبر والخصائص والشيفرة.`;

  return (
    <div
      className="showcase-shell"
      data-gallery-custom-theme={appliedGalleryTheme ? appliedGalleryTheme.theme.slug : undefined}
      style={galleryRootStyle}
    >
      <a className="skip-link" href="#main-content">
        تخطي إلى المحتوى الرئيسي
      </a>

      {/* Floating Glass Pill Header (Fluid UI inspired, Kayan branded) */}
      <header className="fl-header">
        <div className="fl-header__wrap">
          <div className="fl-bar">
            <a className="fl-brand" href={buildGalleryHash('all')}>
              <span className="fl-brand__mark" aria-hidden="true">
                K
              </span>
              <span className="fl-brand__name">
                Kayan <em>UI</em>
              </span>
            </a>

            <nav className="fl-nav" aria-label="المسارات الرئيسية">
              <a
                href={buildGalleryHash('all')}
                className={`fl-nav__link${isGalleryRoute && activeSection === 'all' ? ' is-active' : ''}`}
                aria-current={isGalleryRoute && activeSection === 'all' ? 'page' : undefined}
              >
                المكوّنات
              </a>
              <a
                href={buildGalleryHash('shapes-effects')}
                className={`fl-nav__link${activeSection === 'shapes-effects' ? ' is-active' : ''}`}
                aria-current={activeSection === 'shapes-effects' ? 'page' : undefined}
              >
                المؤثرات
              </a>
              <a
                href={buildEmblaHash()}
                className={`fl-nav__link${isEmblaRoute ? ' is-active' : ''}`}
                aria-current={isEmblaRoute ? 'page' : undefined}
              >
                Embla
              </a>
              <a
                href={buildAtherosHash()}
                className={`fl-nav__link${isAtherosRoute ? ' is-active' : ''}`}
                aria-current={isAtherosRoute ? 'page' : undefined}
              >
                Atheros
              </a>
              <a
                href={buildStudioHash()}
                className={`fl-nav__link${isStudioRoute ? ' is-active' : ''}`}
                aria-current={isStudioRoute ? 'page' : undefined}
              >
                الاستوديو
              </a>
            </nav>

            <div className="fl-bar__actions">
              <ThemeToggle dark={dark} onChangeMode={handleChangeMode} />

              <a
                href={buildGalleryHash('all')}
                className="fl-cta"
                onClick={(e) => {
                  if (route.view === 'gallery') {
                    e.preventDefault();
                    document.getElementById('catalog-content')?.scrollIntoView({
                      behavior: 'smooth',
                    });
                  }
                }}
              >
                ابدأ الاستكشاف
              </a>

              <button
                type="button"
                className="mobile-menu-trigger"
                onClick={() => setMobileMenuOpen(true)}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-nav-drawer"
                aria-label="فتح قائمة التنقل"
              >
                <KayanIcon name="menu" size={18} />
                <span>القائمة</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Docs/Components Shell with Sticky Sidebar */}
      <main id="main-content" className="fl-shell">
        <aside className="fl-sidebar" aria-label="أقسام المعرض وقائمة العناصر">
          <nav className="fl-sidebar__nav">
            <div className="fl-sidebar__group">
              <p className="fl-sidebar__heading">التنقّل العام</p>
              <a
                href={buildGalleryHash('all')}
                className={`fl-sidebar__item${isGalleryRoute && activeSection === 'all' && !isItemRoute ? ' is-active' : ''}`}
              >
                <span>نظرة عامة</span>
              </a>
              <a
                href={buildEmblaHash()}
                className={`fl-sidebar__item${isEmblaRoute ? ' is-active' : ''}`}
                aria-current={isEmblaRoute ? 'page' : undefined}
              >
                <span>مكتبة Embla Carousel</span>
                <span className="fl-sidebar__meta">23</span>
              </a>
              <a
                href={buildAtherosHash()}
                className={`fl-sidebar__item${isAtherosRoute ? ' is-active' : ''}`}
                aria-current={isAtherosRoute ? 'page' : undefined}
              >
                <span>قوالب Atheros التفاعلية</span>
                <span className="fl-sidebar__meta">08</span>
              </a>
              <a
                href={buildStudioHash()}
                className={`fl-sidebar__item${isStudioRoute ? ' is-active' : ''}`}
              >
                <span>الاستوديو</span>
                <span className="fl-sidebar__meta">المرحلة 02</span>
              </a>
            </div>

            <div className="fl-sidebar__group">
              <p className="fl-sidebar__heading">الأقسام ({GALLERY_SECTIONS.length})</p>
              {WEB_REGISTRY.sections.map((sec) => {
                const isStandaloneLab = sec.id === 'fonts' || sec.id === 'three-d';
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => selectSection(sec.id)}
                    className={`fl-sidebar__item${activeSection === sec.id ? ' is-active' : ''}${
                      !sec.implemented && !isStandaloneLab ? ' is-muted' : ''
                    }`}
                  >
                    <span>{sec.titleAr}</span>
                    <span className="fl-sidebar__meta">
                      {sec.implemented
                        ? String(sec.count).padStart(2, '0')
                        : sec.id === 'three-d'
                          ? 'مختبر 3D'
                          : isStandaloneLab
                            ? 'مختبر'
                            : 'قريبًا'}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => selectSection('all')}
              className={`fl-sidebar__all-pill${
                isGalleryRoute && activeSection === 'all' ? ' is-active' : ''
              }`}
            >
              <span>جميع العناصر</span>
              <span className="fl-sidebar__pill-count">
                {WEB_REGISTRY.stats.totalWebRecords}
              </span>
            </button>

            {sidebarGroups.map((group) => (
              <div className="fl-sidebar__group" key={group.section.id}>
                <p className="fl-sidebar__heading">{group.section.titleAr}</p>
                <ul className="fl-sidebar__list">
                  {group.items.map((entry) => (
                    <li key={entry.record.id}>
                      <a
                        href={buildItemHash(entry.record.id)}
                        className={`fl-sidebar__item fl-sidebar__item--compact${
                          activeItemId === entry.record.id ? ' is-active' : ''
                        }`}
                        aria-current={activeItemId === entry.record.id ? 'page' : undefined}
                      >
                        <span>{entry.meta.titleAr}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </aside>

        <div className="fl-content" id="catalog-content" key={route.view + (route.view === 'item' ? route.itemId : '')}>
          {appliedGalleryTheme && route.view !== 'studio' && (
            <div className="studio-gallery-banner" role="status">
              <span>
                يُعرض المعرض الآن بسمة مطبّقة صراحةً من الاستوديو:{' '}
                <strong>{appliedGalleryTheme.themeNameAr}</strong>
              </span>
              <button
                type="button"
                className="reset-filters-btn"
                onClick={() => handleApplyScope(null)}
              >
                العودة للهوية الافتراضية
              </button>
            </div>
          )}
          {route.view === 'studio' ? (
            <BrandStudioPage
              persisted={studioPersisted}
              globalDark={dark}
              onPersistedChange={setStudioPersisted}
              onApplyScope={handleApplyScope}
            />
          ) : route.view === 'embla' ? (
            <EmblaShowcasePage />
          ) : route.view === 'atheros' ? (
            <AtherosShowcasePage />
          ) : route.view === 'item' ? (
            <ItemDetailPage itemId={route.itemId} />
          ) : (
            <>
              {/* Organized Category Tabs Bar directly beneath top header bar */}
              <div className="fl-cat-tabs-dock" role="region" aria-label="تبويبات فئات المعرض">
                <div
                  className="fl-cat-tabs"
                  role="tablist"
                  aria-label="تصفية المعرض حسب الفئة"
                  data-testid="gallery-category-tabs"
                >
                  {categoryTabs.map((tab, idx) => {
                    const isSelected = activeSection === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        tabIndex={isSelected ? 0 : -1}
                        className={`fl-cat-tab${isSelected ? ' is-active' : ''}`}
                        onClick={() => selectSection(tab.id)}
                        onKeyDown={(e) => handleCategoryTabKeyDown(e, idx)}
                        data-testid={`gallery-tab-${tab.id}`}
                      >
                        <span>{tab.labelAr}</span>
                        <span className="fl-cat-tab__count emb-tabular" dir="ltr">
                          {tab.badge}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <header className="fl-hero">
                <h1 className="fl-hero__title">{pageHeadingTitle}</h1>
                <p className="fl-hero__subtitle">{pageHeadingSub}</p>

                <div className="fl-hero__stats" aria-label="إحصائيات المعرض">
                  <span>
                    <strong className="emb-tabular">{WEB_REGISTRY.stats.totalWebRecords}</strong> سجل ويب حقيقي
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    <strong className="emb-tabular">{WEB_REGISTRY.stats.livePreviewCount}</strong> معاينة حية فريدة
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    <strong className="emb-tabular">
                      {WEB_REGISTRY.stats.implementedSectionCount}/{GALLERY_SECTIONS.length}
                    </strong>{' '}
                    قسم منفّذ
                  </span>
                </div>
              </header>

              {/* Compact Frosted Search & Filter Dock (hidden on standalone Typography / 3D Labs) */}
              {selectedSectionInfo?.id !== 'fonts' && selectedSectionInfo?.id !== 'three-d' && (
              <div className="fl-filter-dock" role="region" aria-label="أدوات البحث والتصفية">
                <div className="fl-filter-dock__search">
                  <KayanField
                    type="search"
                    label="بحث عربي موحّد"
                    placeholder="ابحث بالاسم أو المعرّف أو كلمات بديلة: أزرار، زجاج، انتظار…"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                </div>

                <div className="fl-filter-dock__selects">
                  <div className="toolbar__select">
                    <label htmlFor="kind-filter">النوع</label>
                    <select
                      id="kind-filter"
                      value={kind}
                      onChange={(e) => setKind(e.target.value)}
                    >
                      <option value="all">
                        الكل ({WEB_REGISTRY.stats.totalWebRecords})
                      </option>
                      {kindOptions.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.labelAr} ({opt.count})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="toolbar__select">
                    <label htmlFor="status-filter">الاعتماد</label>
                    <select
                      id="status-filter"
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                    >
                      <option value="all">
                        الكل ({WEB_REGISTRY.stats.totalWebRecords})
                      </option>
                      {statusOptions.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.labelAr} ({opt.count})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="toolbar__select">
                    <label htmlFor="readiness-filter">المعاينة</label>
                    <select
                      id="readiness-filter"
                      value={readiness}
                      onChange={(e) =>
                        setReadiness(e.target.value as 'all' | 'live' | 'no-preview')
                      }
                    >
                      <option value="all">الكل ({WEB_REGISTRY.stats.totalWebRecords})</option>
                      <option value="live">
                        معاينة حية ({WEB_REGISTRY.stats.livePreviewCount})
                      </option>
                      <option value="no-preview">
                        بلا معاينة (
                        {WEB_REGISTRY.stats.aliasReexportCount +
                          WEB_REGISTRY.stats.registeredNoPreviewCount}
                        )
                      </option>
                    </select>
                  </div>
                </div>

                <div className="fl-filter-dock__status" aria-live="polite">
                  <span>
                    عرض <strong>{filteredEntries.length}</strong> من{' '}
                    <strong>{WEB_REGISTRY.stats.totalWebRecords}</strong> عنصر ضمن{' '}
                    <strong>{groupedSections.length}</strong>{' '}
                    {groupedSections.length === 1 ? 'قسم' : 'أقسام'}
                  </span>
                  {hasAnyFilter && (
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
              )}

              {selectedSectionInfo?.id === 'fonts' ? (
                <TypographyLab />
              ) : selectedSectionInfo?.id === 'three-d' ? (
                <Suspense
                  fallback={
                    <div className="p6-3d-lazy-fallback" role="status" aria-live="polite">
                      جارٍ تحميل مختبر ثلاثي الأبعاد عند الطلب فقط…
                    </div>
                  }
                >
                  <LazyThreeDWorkbench />
                </Suspense>
              ) : selectedSectionInfo && !selectedSectionInfo.implemented ? (
                <div className="catalog__empty" data-testid="unimplemented-section-panel">
                  <KayanStatePanel
                    state="empty"
                    title={`${selectedSectionInfo.titleAr} — قسم غير منفّذ حاليًا`}
                    description={selectedSectionInfo.emptyNoticeAr}
                    action={
                      <KayanButton
                        variant="secondary"
                        onClick={() => selectSection('all')}
                      >
                        استعراض جميع الأقسام المنفّذة
                      </KayanButton>
                    }
                  />
                </div>
              ) : groupedSections.length === 0 ? (
                <div className="catalog__empty">
                  <KayanStatePanel
                    state="empty"
                    title="لا توجد نتائج مطابقة"
                    description="جرّب كلمة بحث أخرى أو أعد ضبط فلاتر النوع والحالة."
                    action={
                      <KayanButton variant="secondary" onClick={resetFilters}>
                        إعادة ضبط التصفية
                      </KayanButton>
                    }
                  />
                </div>
              ) : (
                <div className="sections-stack">
                  {groupedSections.map((group) => {
                    const useTwoCol =
                      group.section.id === 'sections-templates' ||
                      group.section.id === 'agents' ||
                      group.section.id === 'icons' ||
                      group.items.length <= 2;

                    return (
                      <section
                        key={group.section.id}
                        id={`section-${group.section.id}`}
                        className="fl-section"
                        aria-labelledby={`group-heading-${group.section.id}`}
                      >
                        <header className="fl-section__header">
                          <h2 id={`group-heading-${group.section.id}`}>
                            <span>{group.section.titleAr}</span>
                            <sup className="fl-section__count" dir="ltr">
                              {String(group.items.length).padStart(2, '0')}
                            </sup>
                          </h2>
                          <p>{group.section.subtitleAr}</p>
                        </header>

                        {activeSection === 'icons' && group.section.id === 'icons' && (
                          <IconsWorkbench />
                        )}

                        {activeSection === 'states-loading' &&
                          group.section.id === 'states-loading' && <UiStatesLab />}

                        {activeSection === 'components' &&
                          group.section.id === 'components' && (
                            <Phase4Workbench context="gallery" defaultGroup="components" />
                          )}

                        {activeSection === 'tabs-cards' &&
                          group.section.id === 'tabs-cards' && (
                            <Phase4Workbench context="gallery" defaultGroup="tabs-cards" />
                          )}

                        {activeSection === 'motion' && group.section.id === 'motion' && (
                          <MotionLabWorkbench />
                        )}

                        {activeSection === 'shapes-effects' &&
                          group.section.id === 'shapes-effects' && <ShapesEffectsLab />}

                        {activeSection === 'agents' && group.section.id === 'agents' && (
                          <AgentsWorkbench />
                        )}

                        {activeSection === 'all' &&
                          !hasSearchOrAttributeFilter &&
                          (group.section.id === 'icons' ||
                            group.section.id === 'states-loading' ||
                            group.section.id === 'components' ||
                            group.section.id === 'tabs-cards' ||
                            group.section.id === 'motion' ||
                            group.section.id === 'shapes-effects' ||
                            group.section.id === 'agents') && (
                            <div className="p3-section-launch">
                              <span>
                                {group.section.id === 'icons'
                                  ? 'مختبر المرحلة 03: مكتبة الأيقونات (8 تصنيفات + نسخ SVG/React + عكس RTL الاتجاهي)'
                                  : group.section.id === 'states-loading'
                                    ? 'مختبر المرحلة 03: حالات الواجهة الـ 15 ومحاكي الإلغاء وإعادة المحاولة'
                                    : group.section.id === 'components'
                                      ? 'مختبر المرحلة 04: المكوّنات المشتركة وضوابط المخطط ومنظومة الجدول والفلاتر والتأكيد بالسحب'
                                      : group.section.id === 'tabs-cards'
                                        ? 'مختبر المرحلة 04: البطاقات الخمس والتبويبات الموحّدة بلوحة المفاتيح وحفظ الأنماط'
                                        : group.section.id === 'motion'
                                          ? 'مختبر المرحلة 05: الحركات والتفاعلات (Fluid / G02-G03 / V07-V08 / سجل الـ 126 مقطعًا)'
                                          : group.section.id === 'agents'
                                            ? 'مختبر المرحلة 06: الوكيل العائم، بطاقة الوكيل المضمّنة بالحالات الخمس، والمكتب المشترك الواحد'
                                            : 'مختبر المرحلة 04: الأشكال الهندسية والعضوية وأقنعة SVG والفواصل والمؤثرات السبعة'}
                              </span>
                              <button
                                type="button"
                                className="p3-launch-btn"
                                onClick={() => selectSection(group.section.id)}
                              >
                                فتح المختبر الكامل ↗
                              </button>
                            </div>
                          )}

                        <div
                          className={`catalog-grid${useTwoCol ? ' catalog-grid--two' : ''}`}
                        >
                          {group.items.map((entry) => (
                            <CatalogCard key={entry.record.id} entry={entry} />
                          ))}
                        </div>
                      </section>
                    );
                  })}

                  {activeSection === 'all' &&
                    !hasSearchOrAttributeFilter &&
                    unimplementedSections.length > 0 && (
                      <section
                        className="unimplemented-banner"
                        aria-labelledby="unimplemented-sections-heading"
                      >
                        <div className="unimplemented-banner__head">
                          <h3 id="unimplemented-sections-heading">
                            أقسام الكتالوج المحجوزة ({unimplementedSections.length} من ١١)
                          </h3>
                          <p>
                            مختبر الخطوط (المرحلة 03) ومختبر ثلاثي الأبعاد بالتحميل الكسول (المرحلة
                            06) متاحان محليًا للمعاينة الآن؛ بينما يبقى قسم أنظمة التصميم محجوزًا
                            للمرحلة 08.
                          </p>
                        </div>
                        <div className="unimplemented-grid">
                          {unimplementedSections.map((sec) => {
                            const isFontsLab = sec.id === 'fonts';
                            const isThreeDLab = sec.id === 'three-d';
                            const hasStandaloneLab = isFontsLab || isThreeDLab;
                            return (
                              <div key={sec.id} className="unimplemented-card">
                                <div className="unimplemented-card__top">
                                  <span className="catalog-group__index" dir="ltr">
                                    {String(sec.order).padStart(2, '0')}.
                                  </span>
                                  <span
                                    className={
                                      hasStandaloneLab ? 'p3-ready-tag' : 'unimplemented-tag'
                                    }
                                  >
                                    {hasStandaloneLab ? 'مختبر متاح' : 'غير منفّذ'}
                                  </span>
                                </div>
                                <h4>{sec.titleAr}</h4>
                                <p>
                                  {isFontsLab
                                    ? 'مختبر خطوط Tajawal وIBM Plex Mono والبدائل المعتمدة متاح للمعاينة الآن (دون سجلات خطوط مستقلة في الكتالوج المركزي بعد).'
                                    : isThreeDLab
                                      ? 'مختبر المشاهد ثلاثية الأبعاد (عارض المنتج الدوّار + مشهد المكتب المشترك) يُحمّل بشكل كسول عند الفتح فقط مع بديل ثابت لغياب WebGL وتقليل الحركة.'
                                      : sec.emptyNoticeAr}
                                </p>
                                {hasStandaloneLab && (
                                  <button
                                    type="button"
                                    className="p3-launch-btn"
                                    onClick={() => selectSection(sec.id)}
                                  >
                                    {isThreeDLab ? 'فتح مختبر ثلاثي الأبعاد ↗' : 'فتح مختبر الخطوط ↗'}
                                  </button>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </section>
                    )}
                </div>
              )}
            </>
          )}
        </div>
      </main>

      {/* Editorial Footer (Fluid UI rhythm) */}
      <footer className="fl-footer">
        <div className="fl-footer__top">
          <div className="fl-footer__lead">
            <h2>ابدأ البناء بسلاسة.</h2>
            <p>استعرض أي عنصر وانسخ شيفرته الموثّقة مباشرة من مصدر بيانات واحد.</p>
            <div className="fl-footer__actions">
              <a
                href={buildGalleryHash('all')}
                className="fl-footer__cta"
                onClick={(e) => {
                  e.preventDefault();
                  selectSection('all');
                }}
              >
                عرض جميع المكوّنات
              </a>
              <div className="fl-footer__install" dir="ltr">
                <code>import &#123; KayanButton &#125; from &quot;@kayan-ui/web&quot;</code>
                <button
                  type="button"
                  onClick={copyInstallCommand}
                  aria-live="polite"
                >
                  {copiedCmd ? 'تم النسخ' : 'نسخ'}
                </button>
              </div>
            </div>
          </div>

          <nav className="fl-footer__cols" aria-label="روابط التذييل">
            <div>
              <p className="fl-footer__col-title">المكتبة</p>
              <ul>
                <li>
                  <a href={buildGalleryHash('all')}>المكوّنات</a>
                </li>
                <li>
                  <a href={buildGalleryHash('motion')}>الحركات</a>
                </li>
                <li>
                  <a href={buildGalleryHash('shapes-effects')}>المؤثرات</a>
                </li>
                <li>
                  <a href={buildEmblaHash()}>مكتبة Embla Carousel (23)</a>
                </li>
                <li>
                  <a href={buildAtherosHash()}>قوالب Atheros التفاعلية (08)</a>
                </li>
                <li>
                  <a href={buildStudioHash()}>الاستوديو (المرحلة 02)</a>
                </li>
              </ul>
            </div>
            <div>
              <p className="fl-footer__col-title">عناصر مميّزة</p>
              <ul>
                <li>
                  <a href={buildItemHash('fluid-shape-morph')}>تحوّل الأشكال</a>
                </li>
                <li>
                  <a href={buildItemHash('fluid-menu-morph')}>القائمة المتحوّلة</a>
                </li>
                <li>
                  <a href={buildItemHash('swipe-confirm')}>تأكيد بالسحب</a>
                </li>
                <li>
                  <a href={buildItemHash('rvios-hero')}>واجهة الافتتاح</a>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <div className="fl-footer__wordmark" aria-hidden="true">
          Kayan UI
        </div>

        <div className="fl-footer__bottom">
          <span>
            © 2026 Kayan Soft — المصدر الوحيد: ⁦catalog/components.json⁩ ({GALLERY_SECTIONS.length} قسمًا)
          </span>
          <button
            type="button"
            className="fl-footer__top-btn"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            العودة للأعلى ↑
          </button>
        </div>
      </footer>

      <KayanSheet
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        title="التنقل في Kayan‑UI"
        side="start"
        className="mobile-nav-sheet"
      >
        <div id="mobile-nav-drawer" className="mobile-drawer">
          <div className="mobile-drawer__group">
            <p className="mobile-drawer__label">المسارات الرئيسية</p>
            <a
              href={buildGalleryHash('all')}
              className={`mobile-drawer__link${isGalleryRoute ? ' is-active' : ''}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              <span>المعرض</span>
              <span className="mobile-drawer__meta">
                {WEB_REGISTRY.stats.totalWebRecords} سجل
              </span>
            </a>
            <a
              href={buildEmblaHash()}
              className={`mobile-drawer__link${isEmblaRoute ? ' is-active' : ''}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              <span>مكتبة Embla Carousel</span>
              <span className="mobile-drawer__meta">23 مكوّنًا</span>
            </a>
            <a
              href={buildAtherosHash()}
              className={`mobile-drawer__link${isAtherosRoute ? ' is-active' : ''}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              <span>قوالب Atheros التفاعلية</span>
              <span className="mobile-drawer__meta">08 قوالب</span>
            </a>
            <a
              href={buildStudioHash()}
              className={`mobile-drawer__link${isStudioRoute ? ' is-active' : ''}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              <span>الاستوديو</span>
              <span className="mobile-drawer__meta">المرحلة 02</span>
            </a>
          </div>

          <div className="mobile-drawer__group">
            <p className="mobile-drawer__label">أقسام المعرض (١١)</p>
            <button
              type="button"
              className={`mobile-drawer__link${
                route.view === 'gallery' && activeSection === 'all' ? ' is-active' : ''
              }`}
              onClick={() => selectSection('all')}
            >
              <span>جميع العناصر</span>
              <span className="mobile-drawer__meta">
                {WEB_REGISTRY.stats.totalWebRecords}
              </span>
            </button>
            {WEB_REGISTRY.sections.map((sec) => {
              const isStandaloneLab = sec.id === 'fonts' || sec.id === 'three-d';
              return (
                <button
                  key={sec.id}
                  type="button"
                  className={`mobile-drawer__link${
                    route.view === 'gallery' && activeSection === sec.id ? ' is-active' : ''
                  }`}
                  onClick={() => selectSection(sec.id)}
                >
                  <span>{sec.titleAr}</span>
                  <span className="mobile-drawer__meta">
                    {sec.implemented
                      ? sec.count
                      : sec.id === 'three-d'
                        ? 'مختبر 3D'
                        : isStandaloneLab
                          ? 'مختبر'
                          : 'غير منفّذ'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </KayanSheet>
    </div>
  );
}
