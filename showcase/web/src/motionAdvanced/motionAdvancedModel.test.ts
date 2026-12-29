import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildBeamPathD,
  computeMagneticScale,
  computeTiltAndSpotlight,
  filterAndSortAutoItems,
  insertNextAutoItem,
  removeAutoItemById,
  splitKineticSegments,
  type AutoAnimateCardItem,
} from './motionAdvancedModel';

test('Phase 3: computeTiltAndSpotlight clamps tilt, maps spotlight, and respects reduced motion', () => {
  const bounds = { left: 100, top: 50, width: 200, height: 100 };

  const center = computeTiltAndSpotlight(200, 100, bounds, 12, false);
  assert.equal(center.rotateX, 0);
  assert.equal(center.rotateY, 0);
  assert.equal(center.spotXPercent, 50);
  assert.equal(center.spotYPercent, 50);

  const topRight = computeTiltAndSpotlight(300, 50, bounds, 12, false);
  assert.equal(topRight.rotateX, 12);
  assert.equal(topRight.rotateY, 12);
  assert.equal(topRight.spotXPercent, 100);
  assert.equal(topRight.spotYPercent, 0);

  const reduced = computeTiltAndSpotlight(300, 50, bounds, 12, true);
  assert.equal(reduced.rotateX, 0);
  assert.equal(reduced.rotateY, 0);
  assert.equal(reduced.spotXPercent, 50);
});

test('Phase 3: splitKineticSegments preserves Arabic words without breaking connected letters', () => {
  const segments = splitKineticSegments('  حركة   عربية  بمعيار 60fps  ');
  assert.deepEqual(segments, ['حركة', 'عربية', 'بمعيار', '60fps']);
  assert.deepEqual(splitKineticSegments('   '), []);
});

test('Phase 3: buildBeamPathD emits quadratic SVG path with requested curvature', () => {
  const d = buildBeamPathD({ x: 20, y: 40 }, { x: 180, y: 40 }, -24);
  assert.equal(d, 'M 20.0 40.0 Q 100.0 16.0 180.0 40.0');
});

test('Phase 3: auto-animate list filters, sorts, inserts, and removes deterministically', () => {
  const sample: AutoAnimateCardItem[] = [
    {
      id: 'a',
      titleAr: 'نبض الزر',
      subtitleAr: 'استجابة فورية',
      category: 'interaction',
      categoryLabelAr: 'تفاعل',
      priority: 2,
      createdOrder: 1,
    },
    {
      id: 'b',
      titleAr: 'بوابة زجاجية',
      subtitleAr: 'إضاءة ناعمة',
      category: 'effects',
      categoryLabelAr: 'مؤثرات',
      priority: 5,
      createdOrder: 2,
    },
  ];

  const effectsOnly = filterAndSortAutoItems(sample, 'effects', 'newest');
  assert.equal(effectsOnly.length, 1);
  assert.equal(effectsOnly[0].id, 'b');

  const byAlpha = filterAndSortAutoItems(sample, 'all', 'alpha');
  assert.equal(byAlpha[0].id, 'b');

  const byPriority = filterAndSortAutoItems(sample, 'all', 'priority');
  assert.equal(byPriority[0].id, 'b');

  const pool: AutoAnimateCardItem[] = [
    ...sample,
    {
      id: 'c',
      titleAr: 'شبكة مرنة',
      subtitleAr: 'إعادة ترتيب تلقائية',
      category: 'layout',
      categoryLabelAr: 'تخطيط',
      priority: 4,
      createdOrder: 3,
    },
  ];
  const afterAdd = insertNextAutoItem(sample, pool, 3);
  assert.equal(afterAdd.length, 3);
  assert.equal(afterAdd[0].id, 'c');

  const afterRemove = removeAutoItemById(afterAdd, 'a');
  assert.equal(afterRemove.length, 2);
  assert.equal(afterRemove.some((item) => item.id === 'a'), false);
});

test('Phase 3: computeMagneticScale peaks at center, decays to 1 outside threshold, and honors reduced motion', () => {
  assert.equal(computeMagneticScale(100, 100, 120, 1.6, false), 1.6);
  const mid = computeMagneticScale(160, 100, 120, 1.6, false);
  assert.ok(mid > 1.25 && mid < 1.35, `Expected smooth midpoint scale, got ${mid}`);
  assert.equal(computeMagneticScale(260, 100, 120, 1.6, false), 1);
  assert.equal(computeMagneticScale(null, 100, 120, 1.6, false), 1);
  assert.equal(computeMagneticScale(100, 100, 120, 1.6, true), 1);
});
