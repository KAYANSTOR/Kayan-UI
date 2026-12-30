import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ALL_CATALOG_RECORDS,
  WEB_CATALOG_RECORDS,
  extractUniqueCategories,
  extractUniqueStatuses,
  filterCatalogRecords,
  groupCatalogBySection,
  resolveShowcaseSection,
  type CatalogRecord,
} from './catalogUtils';
import { COMPONENT_META, getComponentMeta, getExtraSearchText } from './componentMeta';

test('catalog reader exposes only canonical web records from catalog/components.json', () => {
  assert.ok(ALL_CATALOG_RECORDS.length > WEB_CATALOG_RECORDS.length);
  assert.equal(WEB_CATALOG_RECORDS.length, 61);
  for (const record of WEB_CATALOG_RECORDS) {
    assert.ok(record.platforms.includes('web'), `${record.id} must include web platform`);
    assert.notEqual(
      record.implementations?.web,
      'packages/web/src/rvios.ts',
      `${record.id} must not be a duplicate rvios.ts barrel record`,
    );
    assert.notEqual(
      record.showcase,
      'showcase/web/src/rvios.stories.tsx',
      `${record.id} must not reference removed Storybook file`,
    );
  }
});

test('all 61 current web catalog records have documented metadata and real code generators', () => {
  const missing = WEB_CATALOG_RECORDS.filter((r) => !COMPONENT_META[r.id]).map((r) => r.id);
  assert.deepEqual(missing, []);
});

test('dynamic category and status extraction matches catalog data', () => {
  const categories = extractUniqueCategories(WEB_CATALOG_RECORDS);
  const statuses = extractUniqueStatuses(WEB_CATALOG_RECORDS);
  assert.ok(categories.some((c) => c.id === 'primitives' && c.labelAr === 'العناصر الأولية'));
  assert.ok(categories.some((c) => c.id === 'metamorph' && c.labelAr === 'تحوّل الأشكال'));
  assert.equal(statuses.length, 1);
  assert.equal(statuses[0].id, 'review');
  assert.equal(statuses[0].count, 61);
});

test('search and multi-filter combinations work accurately', () => {
  const byButton = filterCatalogRecords(
    WEB_CATALOG_RECORDS,
    { query: 'button', section: 'all', category: 'all', status: 'all' },
    getExtraSearchText,
  );
  assert.ok(byButton.some((i) => i.id === 'button'));
  assert.ok(byButton.some((i) => i.id === 'fluid-morph-button'));
  assert.ok(byButton.some((i) => i.id === 'fluid-spring-button'));

  const byArabic = filterCatalogRecords(
    WEB_CATALOG_RECORDS,
    { query: 'التنقّل', section: 'core', category: 'navigation', status: 'review' },
    getExtraSearchText,
  );
  assert.deepEqual(
    byArabic.map((i) => i.id),
    ['adaptive-navigation'],
  );

  const empty = filterCatalogRecords(
    WEB_CATALOG_RECORDS,
    { query: 'zzzz-not-found', section: 'all', category: 'all', status: 'all' },
    getExtraSearchText,
  );
  assert.equal(empty.length, 0);
});

test('grouping organizes all web items into ordered sections and handles new unknown catalog items automatically', () => {
  const groups = groupCatalogBySection(WEB_CATALOG_RECORDS);
  assert.deepEqual(
    groups.map((g) => g.meta.id),
    ['core', 'motion', 'effects-icons', 'rvios', 'fluid'],
  );
  const totalGrouped = groups.reduce((acc, g) => acc + g.items.length, 0);
  assert.equal(totalGrouped, WEB_CATALOG_RECORDS.length);

  const futureRecord: CatalogRecord = {
    id: 'future-experimental-widget',
    name: 'Kayan Future Widget',
    kind: 'component',
    category: 'future-cat',
    platforms: ['web'],
    status: 'approved',
    states: ['default'],
    variants: ['standard'],
    supports: { rtl: true, dark: true, light: true, reduced_motion: true, keyboard: true },
    provenance: {
      type: 'kayan-original',
      source_id: null,
      license: 'Kayan proprietary',
      attribution_required: false,
    },
  };

  assert.equal(resolveShowcaseSection(futureRecord), 'other');
  const withFuture = groupCatalogBySection([...WEB_CATALOG_RECORDS, futureRecord]);
  assert.ok(withFuture.some((g) => g.meta.id === 'other' && g.items[0].id === 'future-experimental-widget'));
  assert.equal(COMPONENT_META[futureRecord.id], undefined);
  assert.ok(getComponentMeta(futureRecord).descriptionAr.includes('لا توجد له معاينة'));
});

test('code generator reflects real lab props without injecting unsupported props', () => {
  const btnMeta = COMPONENT_META.button;
  const code = btnMeta.codeExample({
    variant: 'danger',
    size: 'lg',
    loading: true,
    disabled: false,
    fullWidth: true,
  });
  assert.ok(code.includes('variant="danger"'));
  assert.ok(code.includes('size="lg"'));
  assert.ok(code.includes('loading'));
  assert.ok(code.includes('fullWidth'));
  assert.ok(!code.includes('disabled'));
});
