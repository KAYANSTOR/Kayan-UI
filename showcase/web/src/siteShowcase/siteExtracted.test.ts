import test from 'node:test';
import assert from 'node:assert/strict';
import { WEB_REGISTRY } from '../registry/webRegistry';
import { LOCAL_INTAKE_ENTRIES } from '../intake/localIntakeRegistry';
import { hasMeaningfulGalleryMotion } from '../components/galleryMotionModel';
import {
  APPROVED_FONTS,
  BLOCKED_FONT_REFERENCES,
  SITE_FONT_INVENTORY,
} from '../phase3/typographyConfig';
import {
  SITE_EXTRACTED_BLUEPRINTS,
  SITE_EXTRACTED_BY_ID,
  SITE_EXTRACTED_ENTRIES,
  SITE_EXTRACTED_PREVIEW_IDS,
  hasSiteExtractedPreview,
} from './siteExtractedRegistry';

test('Site-extracted components cover all 4 source websites with unique live IDs and motion profiles', () => {
  assert.equal(SITE_EXTRACTED_BLUEPRINTS.length, 16);
  assert.equal(SITE_EXTRACTED_ENTRIES.length, 16);
  assert.equal(SITE_EXTRACTED_PREVIEW_IDS.size, 16);

  const coveredSites = new Set(SITE_EXTRACTED_BLUEPRINTS.map((b) => b.sourceSite));
  assert.deepEqual(
    Array.from(coveredSites).sort(),
    ['alhanot.com', 'kayan-soft.online', 'store.rvios.com', 'www.rvios.com/ar'],
  );

  for (const bp of SITE_EXTRACTED_BLUEPRINTS) {
    assert.ok(SITE_EXTRACTED_BY_ID.has(bp.id));
    assert.equal(hasSiteExtractedPreview(bp.id), true);
    assert.equal(hasMeaningfulGalleryMotion(bp.id), true);
    assert.equal(WEB_REGISTRY.byId.get(bp.id), undefined);
  }

  assert.equal(WEB_REGISTRY.entries.length, 60);
  assert.equal(LOCAL_INTAKE_ENTRIES.length, 38);
});

test('Extracted fonts cover all 4 websites cleanly while keeping proprietary fonts blocked from unauthorized loading', () => {
  assert.equal(SITE_FONT_INVENTORY.length, 4);

  const fontIds = new Set(APPROVED_FONTS.map((f) => f.id));
  for (const required of [
    'ibm-plex-sans-arabic',
    'cairo',
    'changa',
    'zain',
    'el-messiri',
    'plus-jakarta-sans',
    'jetbrains-mono',
    'tajawal',
    'ibm-plex-mono',
  ] as const) {
    assert.ok(fontIds.has(required), `Missing extracted open-source font ${required}`);
  }

  const blockedIds = new Set(BLOCKED_FONT_REFERENCES.map((b) => b.id));
  assert.ok(blockedIds.has('thmanyah-serif'));
  assert.ok(blockedIds.has('yapari-trial'));
  assert.ok(blockedIds.has('founding-day'));
});
