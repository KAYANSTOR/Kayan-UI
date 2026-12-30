import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import {
  KayanButton,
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
import { buildGalleryDisplayGroups } from './registry/galleryOrdering';
import {
  buildAtherosHash,
  buildEmblaHash,
  buildGalleryHash,
  buildItemHash,
  buildUiMomentsHash,
  useHashRoute,
} from './routing/router';
import { CatalogCard } from './components/CatalogCard';
import {
  GalleryMotionProvider,
  useGalleryMotionControls,
} from './components/GalleryMotionContext';
import { ThemeToggle } from './components/ThemeToggle';
import { applyThemeMode, type ThemeMode } from './utils/themeTransition';
import { ItemDetailPage } from './pages/ItemDetailPage';
import { UiMomentsGalleryPage } from './pages/UiMomentsGalleryPage';
import { EmblaShowcasePage } from './embla';
import { AtherosShowcasePage } from './atheros';
import { IconsWorkbench } from './phase3/IconsWorkbench';
import { TypographyLab } from './phase3/TypographyLab';
import { UiStatesLab } from './phase3/UiStatesLab';
import { Phase4Workbench } from './phase4/Phase4Workbench';
import { ShapesEffectsLab } from './phase4/ShapesEffectsLab';
import { MotionLabWorkbench } from './phase5';
import { AgentsWorkbench } from './phase6/AgentsWorkbench';
import { TemplatesWorkbench } from './phase7/TemplatesWorkbench';
import { DesignSystemsGallery } from './phase8/DesignSystemsGallery';
import { LOCAL_INTAKE_BY_SECTION } from './intake/localIntakeRegistry';
import { SITE_EXTRACTED_BY_SECTION } from './siteShowcase/siteExtractedRegistry';
import { MOTION_PRIMITIVES_BY_SECTION } from './motionPrimitives/motionPrimitivesRegistry';
import { CORE_ADVANCED_ENTRIES } from './coreAdvanced/coreAdvancedRegistry';
import { MOTION_ADVANCED_ENTRIES } from './motionAdvanced/motionAdvancedRegistry';
import { DATA_ADVANCED_ENTRIES } from './dataAdvanced/dataAdvancedRegistry';
import { ROADMAP_ENTRIES } from './roadmapSuite/roadmapRegistry';
import { WAVE2_ENTRIES } from './wave2Suite/wave2Registry';
import { WAVE3_ENTRIES } from './wave3Suite/wave3Registry';
import { Phase12SummaryBar } from './roadmapSuite/Phase12SummaryBar';
import { KayanBottomTabBar } from './components/KayanBottomTabBar';
import {
  loadApprovalOverrides,
  setItemApprovalStatus,
  subscribeApprovalOverrides,
  toggleApprovedStatus,
  withApprovalOverrides,
  type ApprovalOverridesMap,
} from './catalog/approvalStore';
import { RepoImporterCard } from './repoImporter/RepoImporterCard';
import {
  importedRecordToResolvedEntry,
  loadImportedComponents,
  removeImportedComponentById,
  saveImportedComponents,
  subscribeImportedComponents,
  type ImportedComponentRecord,
} from './repoImporter/repoImporterModel';

const LazyThreeDWorkbench = React.lazy(() => import('./phase6/ThreeDWorkbench'));

function GalleryMotionToolbar() {
  const { globalPaused, prefersReducedMotion, toggleGlobalPaused, replayAll } =
    useGalleryMotionControls();
  const effectivePaused = globalPaused || prefersReducedMotion;

  return (
    <div
      className="exp-motion-bar"
      role="group"
      aria-label="التحكم في التشغيل التلقائي لمعاينات المعرض"
    >
      <button
        type="button"
        className={`exp-chip-btn${effectivePaused ? ' is-paused' : ''}`}
        onClick={toggleGlobalPaused}
        aria-pressed={effectivePaused}
        disabled={prefersReducedMotion}
        title={
          prefersReducedMotion
            ? 'تقليل الحركة مفعّل على مستوى النظام'
            : globalPaused
              ? 'تشغيل الحركات التلقائية في البطاقات'
              : 'إيقاف الحركات التلقائية مؤقتًا'
        }
        data-testid="gallery-motion-toggle"
      >
        {effectivePaused ? (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
            <path d="M3 1.9L10.2 6L3 10.1V1.9Z" />
          </svg>
        ) : (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
            <rect x="2.2" y="1.8" width="2.6" height="8.4" rx="0.8" />
            <rect x="7.2" y="1.8" width="2.6" height="8.4" rx="0.8" />
          </svg>
        )}
        <span>
          {prefersReducedMotion
            ? 'تقليل الحركة'
            : globalPaused
              ? 'تشغيل الحركات'
              : 'إيقاف الحركات'}
        </span>
      </button>

      <button
        type="button"
        className="exp-chip-btn exp-chip-btn--icon"
        onClick={replayAll}
        aria-label="إعادة تشغيل جميع معاينات الحركة المرئية"
        title="إعادة تشغيل المعاينات المرئية"
        data-testid="gallery-motion-replay"
      >
        <svg
          width="13"
          height="13"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M13 8a5 5 0 1 1-1.35-3.4" />
          <path d="M13 2.5v3h-3" />
        </svg>
        <span>إعادة</span>
      </button>
    </div>
  );
}

export function App() {
  const { route, navigate } = useHashRoute();
  const [query, setQuery] = useState('');
  const [kind, setKind] = useState<string>('all');
  const [status, setStatus] = useState<string>('all');
  const [readiness, setReadiness] = useState<'all' | 'live' | 'no-preview'>('all');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedCmd, setCopiedCmd] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [dark, setDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.localStorage.getItem('kayan-showcase-mode') === 'dark';
  });

  const [approvals, setApprovals] = useState<ApprovalOverridesMap>(() =>
    loadApprovalOverrides(),
  );
  const [importedItems, setImportedItems] = useState<ImportedComponentRecord[]>(() =>
    loadImportedComponents(),
  );

  const activeSection: GallerySectionId | 'all' =
    route.view === 'gallery' ? route.section : 'all';
  const activeItemId = route.view === 'item' ? route.itemId : null;

  useEffect(() => subscribeApprovalOverrides(setApprovals), []);
  useEffect(() => subscribeImportedComponents(setImportedItems), []);

  useEffect(() => {
    applyThemeMode(dark ? 'dark' : 'light');
  }, [dark]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }
  }, [route.view, activeItemId]);

  const handleToggleApprove = (
    itemId: string,
    baseStatus: string,
    currentStatus: string,
  ) => {
    const nextStatus = toggleApprovedStatus(currentStatus);
    const updated = setItemApprovalStatus(itemId, nextStatus, baseStatus);
    setApprovals(updated);
  };

  const handleRemoveImported = (itemId: string) => {
    const updated = removeImportedComponentById(importedItems, itemId);
    saveImportedComponents(updated);
    setImportedItems(updated);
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

  useEffect(() => {
    if (route.view !== 'gallery') return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target?.isContentEditable) {
        return;
      }
      if (searchInputRef.current) {
        event.preventDefault();
        searchInputRef.current.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [route.view]);

  const handleChangeMode = (nextMode: ThemeMode) => {
    setDark(nextMode === 'dark');
  };

  const importedIdSet = useMemo(
    () => new Set(importedItems.map((item) => item.id)),
    [importedItems],
  );

  const importedEntries = useMemo(
    () => importedItems.map((item) => importedRecordToResolvedEntry(item)),
    [importedItems],
  );

  const baseStatusById = useMemo(() => {
    const map = new Map<string, string>();
    for (const entry of WEB_REGISTRY.entries) {
      map.set(entry.record.id, entry.record.status);
    }
    for (const entry of CORE_ADVANCED_ENTRIES) {
      map.set(entry.record.id, entry.record.status);
    }
    for (const entry of MOTION_ADVANCED_ENTRIES) {
      map.set(entry.record.id, entry.record.status);
    }
    for (const entry of DATA_ADVANCED_ENTRIES) {
      map.set(entry.record.id, entry.record.status);
    }
    for (const entry of ROADMAP_ENTRIES) {
      map.set(entry.record.id, entry.record.status);
    }
    for (const entry of WAVE2_ENTRIES) {
      map.set(entry.record.id, entry.record.status);
    }
    for (const entry of WAVE3_ENTRIES) {
      map.set(entry.record.id, entry.record.status);
    }
    for (const entry of importedEntries) {
      map.set(entry.record.id, entry.record.status);
    }
    return map;
  }, [importedEntries]);

  const effectiveEntries = useMemo(
    () =>
      withApprovalOverrides(
        [
          ...WEB_REGISTRY.entries,
          ...CORE_ADVANCED_ENTRIES,
          ...MOTION_ADVANCED_ENTRIES,
          ...DATA_ADVANCED_ENTRIES,
          ...ROADMAP_ENTRIES,
          ...WAVE2_ENTRIES,
          ...WAVE3_ENTRIES,
          ...importedEntries,
        ],
        approvals,
      ),
    [importedEntries, approvals],
  );

  const totalEffectiveRecords = effectiveEntries.length;
  const effectiveLiveCount = useMemo(
    () => effectiveEntries.filter((e) => e.previewStatus === 'live').length,
    [effectiveEntries],
  );

  const kindOptions = useMemo(() => {
    const counts = new Map<string, number>();
    for (const entry of effectiveEntries) {
      counts.set(entry.record.kind, (counts.get(entry.record.kind) ?? 0) + 1);
    }
    return Array.from(counts.entries()).map(([id, count]) => ({
      id,
      labelAr: getKindLabelAr(id),
      count,
    }));
  }, [effectiveEntries]);

  const statusOptions = useMemo(() => {
    const counts = new Map<string, number>();
    for (const entry of effectiveEntries) {
      counts.set(entry.record.status, (counts.get(entry.record.status) ?? 0) + 1);
    }
    return Array.from(counts.entries()).map(([id, count]) => ({
      id,
      labelAr: getStatusLabelAr(id),
      count,
    }));
  }, [effectiveEntries]);

  const filteredEntries = useMemo(
    () =>
      filterWebEntries(effectiveEntries, {
        query,
        section: activeSection,
        kind,
        status,
        readiness,
      }),
    [effectiveEntries, query, activeSection, kind, status, readiness],
  );

  const hasSearchOrAttributeFilter =
    query.trim() !== '' || kind !== 'all' || status !== 'all' || readiness !== 'all';

  const hasAnyFilter = hasSearchOrAttributeFilter || activeSection !== 'all';

  const newestOrderedIds = useMemo(
    () => [
      ...importedEntries.map((e) => e.record.id),
      'goey-toast-notifications',
      'sileo-morphing-notifications',
      ...WAVE3_ENTRIES.map((e) => e.record.id),
      ...WAVE2_ENTRIES.map((e) => e.record.id),
      ...[...ROADMAP_ENTRIES].reverse().map((e) => e.record.id),
      ...DATA_ADVANCED_ENTRIES.map((e) => e.record.id),
      ...MOTION_ADVANCED_ENTRIES.map((e) => e.record.id),
      ...CORE_ADVANCED_ENTRIES.map((e) => e.record.id),
    ],
    [importedEntries],
  );

  const groupedSections = useMemo(
    () =>
      buildGalleryDisplayGroups({
        filteredEntries,
        activeSection,
        newestOrderedIds,
      }),
    [filteredEntries, activeSection, newestOrderedIds],
  );

  const sidebarGroups = useMemo(
    () => groupEntriesByGallerySection(effectiveEntries, false),
    [effectiveEntries],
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
    const sectionCounts = new Map<GallerySectionId, number>();
    for (const entry of effectiveEntries) {
      sectionCounts.set(entry.section, (sectionCounts.get(entry.section) ?? 0) + 1);
    }
    const items: Array<{ id: GallerySectionId | 'all'; labelAr: string; badge: string }> = [
      {
        id: 'all',
        labelAr: 'الكل',
        badge: String(totalEffectiveRecords),
      },
    ];
    for (const sec of WEB_REGISTRY.sections) {
      const liveSectionCount = sectionCounts.get(sec.id) ?? sec.count;
      const isImpl = sec.implemented || liveSectionCount > 0;
      if (
        !isImpl &&
        sec.id !== 'fonts' &&
        sec.id !== 'three-d' &&
        sec.id !== 'design-systems'
      ) {
        continue;
      }
      items.push({
        id: sec.id,
        labelAr: shortTitles[sec.id] ?? sec.titleAr,
        badge: isImpl
          ? String(liveSectionCount).padStart(2, '0')
          : sec.id === 'three-d'
            ? '3D'
            : sec.id === 'design-systems'
              ? '03'
              : 'مختبر',
      });
    }
    return items;
  }, [effectiveEntries, totalEffectiveRecords]);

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
  const isEmblaRoute = route.view === 'embla';
  const isAtherosRoute = route.view === 'atheros';
  const isUiMomentsRoute = route.view === 'ui-moments';

  const pageHeadingTitle = selectedSectionInfo
    ? selectedSectionInfo.titleAr
    : 'مكوّنات كيان';
  const pageHeadingSub = selectedSectionInfo
    ? selectedSectionInfo.subtitleAr
    : `${totalEffectiveRecords} عنصرًا تفاعليًا على مصدر بيانات واحد. افتح «عرض ↗» على أي عنصر لمعاينة المختبر والخصائص والشيفرة.`;

  return (
    <div className="showcase-shell">
      <a className="skip-link" href="#main-content">
        تخطي إلى المحتوى الرئيسي
      </a>

      {/* Floating Translucent Pill Header (Explore rhythm on Gallery, Kayan branded) */}
      <header className={`fl-header${isGalleryRoute ? ' fl-header--explore' : ''}`}>
        <div className="fl-header__wrap">
          <div className={`fl-bar${isGalleryRoute ? ' fl-bar--explore' : ''}`}>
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
                href={buildUiMomentsHash()}
                className={`fl-nav__link${isUiMomentsRoute ? ' is-active' : ''}`}
                aria-current={isUiMomentsRoute ? 'page' : undefined}
              >
                UI Moments · 325
              </a>
              <a href="/react-bits/" className="fl-nav__link">React Bits</a>
            </nav>

            <div className="fl-bar__actions">
              <ThemeToggle dark={dark} onChangeMode={handleChangeMode} />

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

      {/* Main Shell: Full-Width Explore Canvas on Gallery route; Two-Column Docs Shell elsewhere */}
      <main id="main-content" className={`fl-shell${isGalleryRoute ? ' fl-shell--explore' : ''}`}>
        {!isGalleryRoute && (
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
                href={buildUiMomentsHash()}
                className={`fl-sidebar__item${isUiMomentsRoute ? ' is-active' : ''}`}
                aria-current={isUiMomentsRoute ? 'page' : undefined}
              >
                <span>معرض UI Moments الأصلي</span>
                <span className="fl-sidebar__meta">325</span>
              </a>
              <a className="fl-sidebar__item" href="/react-bits/"><span>مكتبة React Bits</span><span className="fl-sidebar__meta">242</span></a>
            </div>

            <div className="fl-sidebar__group">
              <p className="fl-sidebar__heading">الأقسام ({GALLERY_SECTIONS.length})</p>
              {WEB_REGISTRY.sections.map((sec) => {
                const isStandaloneLab =
                  sec.id === 'fonts' || sec.id === 'three-d' || sec.id === 'design-systems';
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
                          : sec.id === 'design-systems'
                            ? '03 أنظمة'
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
                {totalEffectiveRecords}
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
        )}

        <div className="fl-content" id="catalog-content" key={route.view + (route.view === 'item' ? route.itemId : '')}>
          {route.view === 'embla' ? (
            <EmblaShowcasePage />
          ) : route.view === 'atheros' ? (
            <AtherosShowcasePage />
          ) : route.view === 'ui-moments' ? (
            <UiMomentsGalleryPage />
          ) : route.view === 'item' ? (
            <ItemDetailPage itemId={route.itemId} />
          ) : (
            <GalleryMotionProvider>
              <div className="exp-gallery-shell">
                {/* Explore Controls Hierarchy (Row 1: Filter chips + motion controls + count) */}
                <div className="exp-controls-row" role="region" aria-label="تصفية المعرض والتحكم بالحركة">
                  <div className="exp-controls-row__start">
                    {selectedSectionInfo?.id !== 'fonts' &&
                      selectedSectionInfo?.id !== 'three-d' &&
                      selectedSectionInfo?.id !== 'design-systems' && (
                        <>
                          <div className="exp-filter-chip">
                            <label htmlFor="kind-filter" className="exp-filter-chip__label">
                              النوع
                            </label>
                            <select
                              id="kind-filter"
                              value={kind}
                              onChange={(e) => setKind(e.target.value)}
                              aria-label="النوع"
                            >
                              <option value="all">الكل ({totalEffectiveRecords})</option>
                              {kindOptions.map((opt) => (
                                <option key={opt.id} value={opt.id}>
                                  {opt.labelAr} ({opt.count})
                                </option>
                              ))}
                            </select>
                          </div>

                          <div className="exp-filter-chip">
                            <label htmlFor="status-filter" className="exp-filter-chip__label">
                              الاعتماد
                            </label>
                            <select
                              id="status-filter"
                              value={status}
                              onChange={(e) => setStatus(e.target.value)}
                              aria-label="الاعتماد"
                            >
                              <option value="all">الكل ({totalEffectiveRecords})</option>
                              {statusOptions.map((opt) => (
                                <option key={opt.id} value={opt.id}>
                                  {opt.labelAr} ({opt.count})
                                </option>
                              ))}
                            </select>
                          </div>

                          <div className="exp-filter-chip">
                            <label htmlFor="readiness-filter" className="exp-filter-chip__label">
                              المعاينة
                            </label>
                            <select
                              id="readiness-filter"
                              value={readiness}
                              onChange={(e) =>
                                setReadiness(e.target.value as 'all' | 'live' | 'no-preview')
                              }
                              aria-label="المعاينة"
                            >
                              <option value="all">الكل ({totalEffectiveRecords})</option>
                              <option value="live">
                                معاينة حية ({effectiveLiveCount})
                              </option>
                              <option value="no-preview">
                                بلا معاينة (
                                {WEB_REGISTRY.stats.aliasReexportCount +
                                  WEB_REGISTRY.stats.registeredNoPreviewCount}
                                )
                              </option>
                            </select>
                          </div>
                        </>
                      )}

                    <span className="exp-controls-divider" aria-hidden="true" />
                    <GalleryMotionToolbar />
                  </div>

                  <div className="exp-controls-row__end" aria-live="polite">
                    <h1 className="exp-inline-title">{pageHeadingTitle}</h1>
                    <span className="exp-inline-sep" aria-hidden="true">·</span>
                    <span className="exp-count-text">
                      <strong className="emb-tabular">{filteredEntries.length}</strong> من{' '}
                      <span className="emb-tabular">{totalEffectiveRecords}</span> عنصر
                    </span>
                    {hasAnyFilter && (
                      <button
                        type="button"
                        className="exp-reset-link"
                        onClick={resetFilters}
                      >
                        إعادة ضبط
                      </button>
                    )}
                  </div>
                </div>

                {/* Row 2: Clean Category Tabs Strip */}
                <div className="exp-cat-bar" role="region" aria-label="تبويبات فئات المعرض">
                  <div
                    className="exp-cat-tabs"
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
                          className={`exp-cat-tab${isSelected ? ' is-active' : ''}`}
                          onClick={() => selectSection(tab.id)}
                          onKeyDown={(e) => handleCategoryTabKeyDown(e, idx)}
                          data-testid={`gallery-tab-${tab.id}`}
                        >
                          <span>{tab.labelAr}</span>
                          <span className="exp-cat-tab__count emb-tabular" dir="ltr">
                            {tab.badge}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Row 3: Full-Width Sleek Search Bar (hidden only on standalone Labs) */}
                {selectedSectionInfo?.id !== 'fonts' &&
                  selectedSectionInfo?.id !== 'three-d' &&
                  selectedSectionInfo?.id !== 'design-systems' && (
                    <div className="exp-search-wrap" role="search" aria-label="البحث في المعرض">
                      <label htmlFor="gallery-search-input" className="exp-sr-only">
                        بحث عربي موحّد
                      </label>
                      <span className="exp-search-icon" aria-hidden="true">
                        <KayanIcon name="search" size={17} strokeWidth={2} />
                      </span>
                      <input
                        ref={searchInputRef}
                        id="gallery-search-input"
                        type="search"
                        className="exp-search-input"
                        placeholder="ابحث بالاسم أو المعرّف أو الوظيفة: أزرار، زجاج، تبويبات، انتظار…"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                      />
                      {query.trim() !== '' ? (
                        <button
                          type="button"
                          className="exp-search-clear"
                          onClick={() => {
                            setQuery('');
                            searchInputRef.current?.focus();
                          }}
                          aria-label="مسح البحث"
                        >
                          مسح
                        </button>
                      ) : (
                        <span className="exp-search-hint" aria-hidden="true">
                          اضغط <kbd>/</kbd> للبحث
                        </span>
                      )}
                    </div>
                  )}

                {selectedSectionInfo && (
                  <p className="exp-section-lead">{pageHeadingSub}</p>
                )}

                {activeSection === 'all' && !hasSearchOrAttributeFilter && (
                  <>
                    <Phase12SummaryBar
                      totalLive={effectiveLiveCount}
                      onSelectSection={selectSection}
                    />
                    <RepoImporterCard
                      importedItems={importedItems}
                      onImportedChange={setImportedItems}
                      onRemoveImported={handleRemoveImported}
                    />
                  </>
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
                ) : selectedSectionInfo?.id === 'design-systems' ? (
                  <DesignSystemsGallery />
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
                  <div className="exp-sections-stack">
                    {(() => {
                      let runningCardIndex = 0;
                      return groupedSections.map((group) => {
                        const secId = group.sectionId;
                        const hasFullWorkbench =
                          secId === 'icons' ||
                          secId === 'states-loading' ||
                          secId === 'components' ||
                          secId === 'tabs-cards' ||
                          secId === 'motion' ||
                          secId === 'shapes-effects' ||
                          secId === 'agents' ||
                          secId === 'sections-templates';

                        return (
                          <section
                            key={group.id}
                            id={`section-${group.id}`}
                            className={`exp-section${group.isRecent ? ' exp-section--recent' : ''}`}
                            aria-labelledby={`group-heading-${group.id}`}
                            data-testid={group.isRecent ? 'recently-added-section' : undefined}
                          >
                            <header className="exp-section__header">
                              <div className="exp-section__title-wrap">
                                <h2 id={`group-heading-${group.id}`}>
                                  <span>{group.titleAr}</span>
                                  {group.isRecent && (
                                    <span className="exp-section__fresh-badge">جديد</span>
                                  )}
                                  <span className="exp-section__count emb-tabular" dir="ltr">
                                    {String(group.items.length).padStart(2, '0')}
                                  </span>
                                </h2>
                                <p>{group.subtitleAr}</p>
                              </div>

                              {activeSection === 'all' &&
                                !hasSearchOrAttributeFilter &&
                                secId &&
                                hasFullWorkbench && (
                                  <button
                                    type="button"
                                    className="exp-section__lab-link"
                                    onClick={() => selectSection(secId)}
                                  >
                                    <span>فتح المختبر الكامل</span>
                                    <KayanIcon name="arrow-up-right" size={14} />
                                  </button>
                                )}
                            </header>

                            {activeSection === 'icons' && secId === 'icons' && (
                              <IconsWorkbench />
                            )}

                            {activeSection === 'states-loading' &&
                              secId === 'states-loading' && <UiStatesLab />}

                            {activeSection === 'components' &&
                              secId === 'components' && (
                                <Phase4Workbench context="gallery" defaultGroup="components" />
                              )}

                            {activeSection === 'tabs-cards' &&
                              secId === 'tabs-cards' && (
                                <Phase4Workbench context="gallery" defaultGroup="tabs-cards" />
                              )}

                            {activeSection === 'motion' && secId === 'motion' && (
                              <MotionLabWorkbench />
                            )}

                            {activeSection === 'shapes-effects' &&
                              secId === 'shapes-effects' && <ShapesEffectsLab />}

                            {activeSection === 'agents' && secId === 'agents' && (
                              <AgentsWorkbench />
                            )}

                            {activeSection === 'sections-templates' &&
                              secId === 'sections-templates' && <TemplatesWorkbench />}

                            <div className="exp-grid">
                              {group.items.map((entry) => {
                                const currentIndex = runningCardIndex++;
                                return (
                                  <CatalogCard
                                    key={entry.record.id}
                                    entry={entry}
                                    cardIndex={currentIndex}
                                    baseStatus={baseStatusById.get(entry.record.id)}
                                    onToggleApprove={handleToggleApprove}
                                    isImported={importedIdSet.has(entry.record.id)}
                                  />
                                );
                              })}
                              {secId &&
                                !hasSearchOrAttributeFilter &&
                                (LOCAL_INTAKE_BY_SECTION.get(secId) ?? []).map((rawEntry) => {
                                  const currentIndex = runningCardIndex++;
                                  const [entry] = withApprovalOverrides([rawEntry], approvals);
                                  return (
                                    <CatalogCard
                                      key={entry.record.id}
                                      entry={entry}
                                      cardIndex={currentIndex}
                                      baseStatus={rawEntry.record.status}
                                      onToggleApprove={handleToggleApprove}
                                    />
                                  );
                                })}
                              {secId &&
                                !hasSearchOrAttributeFilter &&
                                (SITE_EXTRACTED_BY_SECTION.get(secId) ?? []).map((rawEntry) => {
                                  const currentIndex = runningCardIndex++;
                                  const [entry] = withApprovalOverrides([rawEntry], approvals);
                                  return (
                                    <CatalogCard
                                      key={entry.record.id}
                                      entry={entry}
                                      cardIndex={currentIndex}
                                      baseStatus={rawEntry.record.status}
                                      onToggleApprove={handleToggleApprove}
                                    />
                                  );
                                })}
                              {secId &&
                                !hasSearchOrAttributeFilter &&
                                (MOTION_PRIMITIVES_BY_SECTION.get(secId) ?? []).map((rawEntry) => {
                                  const currentIndex = runningCardIndex++;
                                  const [entry] = withApprovalOverrides([rawEntry], approvals);
                                  return (
                                    <CatalogCard
                                      key={entry.record.id}
                                      entry={entry}
                                      cardIndex={currentIndex}
                                      baseStatus={rawEntry.record.status}
                                      onToggleApprove={handleToggleApprove}
                                    />
                                  );
                                })}
                            </div>
                          </section>
                        );
                      });
                    })()}

                  {activeSection === 'all' &&
                    !hasSearchOrAttributeFilter &&
                    unimplementedSections.length > 0 && (
                      <section
                        className="unimplemented-banner"
                        aria-labelledby="unimplemented-sections-heading"
                      >
                        <div className="unimplemented-banner__head">
                          <h3 id="unimplemented-sections-heading">
                            مختبرات المعرض المستقلة ({unimplementedSections.length} من ١١)
                          </h3>
                          <p>
                            مختبر الخطوط (المرحلة 03)، ومختبر ثلاثي الأبعاد بالتحميل الكسول
                            (المرحلة 06)، وأنظمة التصميم الجاهزة الثلاثة (المرحلة 08) متاحة جميعًا
                            للمعاينة المباشرة مع الحفاظ على سجل الكتالوج المركزي دون تعديل.
                          </p>
                        </div>
                        <div className="unimplemented-grid">
                          {unimplementedSections.map((sec) => {
                            const isFontsLab = sec.id === 'fonts';
                            const isThreeDLab = sec.id === 'three-d';
                            const isDesignSystemsLab = sec.id === 'design-systems';
                            const hasStandaloneLab =
                              isFontsLab || isThreeDLab || isDesignSystemsLab;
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
                                    ? 'مختبر خطوط Tajawal وIBM Plex Sans Arabic وCairo وChanga وZain وEl Messiri والخطوط البرمجية من المشاريع الأربعة.'
                                    : isThreeDLab
                                      ? 'مختبر المشاهد ثلاثية الأبعاد (عارض المنتج الدوّار + مشهد المكتب المشترك) يُحمّل بشكل كسول عند الفتح فقط مع بديل ثابت لغياب WebGL وتقليل الحركة.'
                                      : isDesignSystemsLab
                                        ? 'ثلاثة أنظمة تصميم قابلة لإعادة الاستخدام (كيان الأساسي، التجارة، لوحات البيانات) على نفس المكوّنات مع خيار «نسخ النظام» قبل التعديل.'
                                        : sec.emptyNoticeAr}
                                </p>
                                {hasStandaloneLab && (
                                  <button
                                    type="button"
                                    className="p3-launch-btn"
                                    onClick={() => selectSection(sec.id)}
                                  >
                                    {isThreeDLab
                                      ? 'فتح مختبر ثلاثي الأبعاد ↗'
                                      : isDesignSystemsLab
                                        ? 'فتح أنظمة التصميم ↗'
                                        : 'فتح مختبر الخطوط ↗'}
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
              </div>
            </GalleryMotionProvider>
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
                {totalEffectiveRecords} سجل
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
              href={buildUiMomentsHash()}
              className={`mobile-drawer__link${isUiMomentsRoute ? ' is-active' : ''}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              <span>معرض UI Moments الأصلي</span>
              <span className="mobile-drawer__meta">325 مثالًا</span>
            </a>
            <a className="mobile-drawer__link" href="/react-bits/"><span>مكتبة React Bits</span><span className="mobile-drawer__meta">242 مكونًا</span></a>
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
                {totalEffectiveRecords}
              </span>
            </button>
            {WEB_REGISTRY.sections.map((sec) => {
              const isStandaloneLab =
                sec.id === 'fonts' || sec.id === 'three-d' || sec.id === 'design-systems';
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
                        : sec.id === 'design-systems'
                          ? '03 أنظمة'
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

      <KayanBottomTabBar
        route={route}
        dark={dark}
        onToggleTheme={() => setDark((d) => !d)}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
        onNavigate={navigate}
      />
    </div>
  );
}
