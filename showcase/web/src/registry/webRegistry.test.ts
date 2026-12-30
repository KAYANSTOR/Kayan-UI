import test from 'node:test';
import assert from 'node:assert/strict';
import {
  GALLERY_SECTIONS,
  WEB_REGISTRY,
  buildWebRegistry,
  filterWebEntries,
  groupEntriesByGallerySection,
  normalizeSearchText,
  type WebShowcaseExtension,
} from './webRegistry';
import {
  buildGalleryHash,
  buildItemHash,
  parseHashRoute,
} from '../routing/router';

test('unified web registry reads only canonical web records from catalog/components.json', () => {
  assert.equal(WEB_REGISTRY.entries.length, 62);
  for (const entry of WEB_REGISTRY.entries) {
    assert.ok(entry.record.platforms.includes('web'));
  }
  // Flutter-only records must never appear in web showcase
  assert.equal(WEB_REGISTRY.byId.get('agent-orb'), undefined);
  assert.equal(WEB_REGISTRY.byId.get('fade-scale'), undefined);
  // Duplicate barrel re-export records have been cleaned from the catalog
  assert.equal(WEB_REGISTRY.byId.get('kayan-glass'), undefined);
  assert.equal(WEB_REGISTRY.byId.get('kayan-icons-web'), undefined);
});

test('live previews never duplicate across different catalog IDs', () => {
  const liveEntries = WEB_REGISTRY.entries.filter((e) => e.previewStatus === 'live');
  const uniqueKeys = new Set(liveEntries.map((e) => e.componentKey));

  assert.equal(liveEntries.length, 62);
  assert.equal(uniqueKeys.size, 62);
  assert.equal(WEB_REGISTRY.stats.aliasReexportCount, 0);
  assert.equal(WEB_REGISTRY.stats.registeredNoPreviewCount, 0);

  // Attempting to register an extension reusing an already-bound componentKey must never duplicate a live preview
  const duplicateKeyProbe: WebShowcaseExtension = {
    isTrial: true,
    section: 'components',
    preview: {
      componentKey: 'KayanButton',
      render: () => null,
    },
    record: {
      id: 'duplicate-key-probe',
      name: 'Duplicate Key Probe',
      kind: 'component',
      category: 'primitives',
      platforms: ['web'],
      status: 'review',
      states: ['default'],
      variants: ['standard'],
      supports: { rtl: true, dark: true, light: true, reduced_motion: true, keyboard: true },
      provenance: {
        type: 'kayan-original',
        source_id: null,
        license: 'Kayan proprietary',
        attribution_required: false,
      },
    },
  };
  const guarded = buildWebRegistry([duplicateKeyProbe]);
  const probe = guarded.byId.get('duplicate-key-probe');
  assert.ok(probe);
  assert.equal(probe!.previewStatus, 'registered-no-preview');
  assert.equal(probe!.canCopyCode, false);
});

test('all 11 Phase-01 gallery sections exist in order and unimplemented sections have zero fake items', () => {
  assert.equal(GALLERY_SECTIONS.length, 11);
  assert.deepEqual(
    WEB_REGISTRY.sections.map((s) => s.titleAr),
    [
      'المكونات',
      'التبويبات والبطاقات',
      'الحالات والتحميل',
      'الأيقونات',
      'الخطوط',
      'الحركات والتفاعلات',
      'الأشكال والمؤثرات',
      'ثلاثي الأبعاد',
      'الوكلاء',
      'الأقسام والقوالب والصفحات والشاشات',
      'أنظمة التصميم',
    ],
  );

  const unimplementedIds = WEB_REGISTRY.sections
    .filter((s) => !s.implemented)
    .map((s) => s.id);
  assert.deepEqual(unimplementedIds, ['fonts', 'three-d', 'design-systems']);

  // Every web record maps into exactly one section
  const sumCounts = WEB_REGISTRY.sections.reduce((acc, s) => acc + s.count, 0);
  assert.equal(sumCounts, WEB_REGISTRY.entries.length);
});

test('unified Arabic search normalizes text and matches Arabic synonyms', () => {
  assert.equal(normalizeSearchText('أَزْرَارٌ   تفاعلية'), 'ازرار تفاعليه');

  const buttonHits = filterWebEntries(WEB_REGISTRY.entries, {
    query: 'ازرار',
    section: 'all',
    kind: 'all',
    status: 'all',
    readiness: 'all',
  });
  assert.ok(buttonHits.some((e) => e.record.id === 'button'));

  const loadingHits = filterWebEntries(WEB_REGISTRY.entries, {
    query: 'انتظار',
    section: 'all',
    kind: 'all',
    status: 'all',
    readiness: 'all',
  });
  assert.ok(loadingHits.some((e) => e.record.id === 'skeleton'));
  assert.ok(loadingHits.some((e) => e.record.id === 'fluid-morph-loader'));

  const agentHits = filterWebEntries(WEB_REGISTRY.entries, {
    query: 'وكيل',
    section: 'all',
    kind: 'all',
    status: 'all',
    readiness: 'all',
  });
  assert.ok(agentHits.some((e) => e.record.id === 'fluid-bot'));

  const glassHits = filterWebEntries(WEB_REGISTRY.entries, {
    query: 'زجاج',
    section: 'all',
    kind: 'effect',
    status: 'review',
    readiness: 'live',
  });
  assert.deepEqual(
    glassHits.map((e) => e.record.id),
    ['glass'],
  );
});

test('single extension registration hook automatically surfaces a trial web record without editing gallery lists', () => {
  const trialExtension: WebShowcaseExtension = {
    isTrial: true,
    section: 'components',
    synonymsAr: ['وسم تجريبي', 'شارة اختبار'],
    record: {
      id: 'trial-registration-probe',
      name: 'Kayan Trial Probe',
      kind: 'component',
      category: 'primitives',
      platforms: ['web'],
      status: 'review',
      states: ['default'],
      variants: ['standard'],
      supports: {
        rtl: true,
        dark: true,
        light: true,
        reduced_motion: true,
        keyboard: true,
      },
      implementations: {
        web: 'showcase/web/src/registry/extensionHook.ts',
      },
      provenance: {
        type: 'kayan-original',
        source_id: null,
        license: 'Kayan proprietary',
        attribution_required: false,
      },
    },
  };

  const extended = buildWebRegistry([trialExtension]);
  assert.equal(extended.entries.length, WEB_REGISTRY.entries.length + 1);

  const probe = extended.byId.get('trial-registration-probe');
  assert.ok(probe);
  assert.equal(probe!.isTrial, true);
  assert.equal(probe!.section, 'components');
  assert.equal(probe!.previewStatus, 'registered-no-preview');
  assert.equal(probe!.canCopyCode, false);

  // Automatically searchable via Arabic synonyms and grouped into its section
  const hits = filterWebEntries(extended.entries, {
    query: 'وسم تجريبي',
    section: 'components',
    kind: 'component',
    status: 'review',
    readiness: 'no-preview',
  });
  assert.deepEqual(
    hits.map((e) => e.record.id),
    ['trial-registration-probe'],
  );

  const grouped = groupEntriesByGallerySection(hits, false);
  assert.equal(grouped.length, 1);
  assert.equal(grouped[0].section.id, 'components');
});

test('hash router parses and builds stable direct URLs for gallery and items, redirecting legacy #/studio', () => {
  assert.deepEqual(parseHashRoute(''), { view: 'gallery', section: 'all' });
  assert.deepEqual(parseHashRoute(buildGalleryHash('agents')), {
    view: 'gallery',
    section: 'agents',
  });
  assert.deepEqual(parseHashRoute('#/studio'), { view: 'gallery', section: 'all' });
  assert.deepEqual(parseHashRoute(buildItemHash('rvios-hero')), {
    view: 'item',
    itemId: 'rvios-hero',
  });
  assert.deepEqual(parseHashRoute('#/gallery?section=fonts'), {
    view: 'gallery',
    section: 'fonts',
  });
});

test('Sileo has a single native live gallery entry with every original state', () => {
  const entry = WEB_REGISTRY.byId.get('sileo-morphing-notifications');
  assert.ok(entry);
  assert.equal(entry.section, 'states-loading');
  assert.equal(entry.previewStatus, 'live');
  assert.ok(entry.extensionRender);
  assert.deepEqual(entry.record.states.slice(0, 6), ['success', 'loading', 'error', 'warning', 'info', 'action']);
  assert.equal(WEB_REGISTRY.entries.filter(e => e.record.provenance.source_id === 'hiaaryan/sileo').length, 1);
  assert.ok(entry.meta.codeExample({}).includes('@kayan-ui/web/sileo'));
});

test('Goey Toast has a single native live gallery entry with all core states', () => {
  const entry = WEB_REGISTRY.byId.get('goey-toast-notifications');
  assert.ok(entry);
  assert.equal(entry.section, 'states-loading');
  assert.equal(entry.previewStatus, 'live');
  assert.ok(entry.extensionRender);
  assert.deepEqual(entry.record.states.slice(0, 6), ['default', 'success', 'error', 'warning', 'info', 'loading']);
  assert.equal(WEB_REGISTRY.entries.filter(e => e.record.provenance.source_id === 'anl331/goey-toast').length, 1);
  assert.ok(entry.meta.codeExample({}).includes('@kayan-ui/web/goey-toast'));
});
