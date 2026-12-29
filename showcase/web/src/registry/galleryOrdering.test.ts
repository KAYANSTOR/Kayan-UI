import assert from 'node:assert/strict';
import test from 'node:test';
import { WEB_REGISTRY } from './webRegistry';
import { CORE_ADVANCED_ENTRIES } from '../coreAdvanced/coreAdvancedRegistry';
import { MOTION_ADVANCED_ENTRIES } from '../motionAdvanced/motionAdvancedRegistry';
import { buildGalleryDisplayGroups } from './galleryOrdering';

const allCombinedEntries = [
  ...WEB_REGISTRY.entries,
  ...CORE_ADVANCED_ENTRIES,
  ...MOTION_ADVANCED_ENTRIES,
];

const newestIds = [
  ...MOTION_ADVANCED_ENTRIES.map((e) => e.record.id),
  ...CORE_ADVANCED_ENTRIES.map((e) => e.record.id),
];

test('buildGalleryDisplayGroups places newest components first at top when activeSection is all with zero duplicates', () => {
  const groups = buildGalleryDisplayGroups({
    filteredEntries: allCombinedEntries,
    activeSection: 'all',
    newestOrderedIds: newestIds,
  });

  assert.ok(groups.length > 1);
  assert.equal(groups[0].id, 'recently-added');
  assert.equal(groups[0].isRecent, true);
  assert.equal(groups[0].items.length, newestIds.length);
  assert.deepEqual(
    groups[0].items.map((e) => e.record.id),
    newestIds,
  );

  // Verify no duplicates across all groups and total item count matches
  const seen = new Set<string>();
  let total = 0;
  for (const group of groups) {
    for (const item of group.items) {
      assert.equal(
        seen.has(item.record.id),
        false,
        `Duplicate item found: ${item.record.id}`,
      );
      seen.add(item.record.id);
      total += 1;
    }
  }
  assert.equal(total, allCombinedEntries.length);
});

test('buildGalleryDisplayGroups places Phase 3 items first inside motion section without synthetic recent section', () => {
  const motionOnly = allCombinedEntries.filter((e) => e.section === 'motion');
  const groups = buildGalleryDisplayGroups({
    filteredEntries: motionOnly,
    activeSection: 'motion',
    newestOrderedIds: newestIds,
  });

  assert.equal(groups.length, 1);
  assert.equal(groups[0].id, 'motion');
  assert.equal(groups[0].isRecent, undefined);
  assert.deepEqual(
    groups[0].items.slice(0, MOTION_ADVANCED_ENTRIES.length).map((e) => e.record.id),
    MOTION_ADVANCED_ENTRIES.map((e) => e.record.id),
  );
});

test('buildGalleryDisplayGroups omits recently-added section when search matches only canonical items', () => {
  const canonicalOnly = WEB_REGISTRY.entries.slice(0, 3);
  const groups = buildGalleryDisplayGroups({
    filteredEntries: canonicalOnly,
    activeSection: 'all',
    newestOrderedIds: newestIds,
  });

  assert.ok(groups.every((g) => g.id !== 'recently-added'));
});
