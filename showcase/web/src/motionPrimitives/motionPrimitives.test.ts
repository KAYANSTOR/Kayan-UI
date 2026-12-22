import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { WEB_REGISTRY } from '../registry/webRegistry';
import { LOCAL_INTAKE_BY_ID } from '../intake/localIntakeRegistry';
import { SITE_EXTRACTED_BY_ID } from '../siteShowcase/siteExtractedRegistry';
import { getGalleryMotionProfile } from '../components/galleryMotionModel';
import {
  MOTION_PRIMITIVES_BY_ID,
  MOTION_PRIMITIVES_ENTRIES,
  MOTION_PRIMITIVES_LICENSE,
  MOTION_PRIMITIVES_PINNED_SHA,
  MOTION_PRIMITIVES_UPSTREAM_REPO,
} from './motionPrimitivesRegistry';

test('KAYAN-UI-MP01 registers exactly 3 distinct motion-primitives items without duplicates', () => {
  const expectedIds = ['mp-morphing-dialog', 'mp-text-morph', 'mp-spotlight'];
  assert.deepEqual(
    MOTION_PRIMITIVES_ENTRIES.map((e) => e.record.id),
    expectedIds,
  );

  for (const id of expectedIds) {
    assert.ok(MOTION_PRIMITIVES_BY_ID.has(id));
    assert.equal(WEB_REGISTRY.byId.has(id), false, `duplicate id in WEB_REGISTRY: ${id}`);
    assert.equal(LOCAL_INTAKE_BY_ID.has(id), false, `duplicate id in LOCAL_INTAKE: ${id}`);
    assert.equal(SITE_EXTRACTED_BY_ID.has(id), false, `duplicate id in SITE_EXTRACTED: ${id}`);
  }
});

test('KAYAN-UI-MP01 preserves MIT license, copyright notice, pinned SHA, and concise usage snippets', () => {
  assert.match(MOTION_PRIMITIVES_PINNED_SHA, /^[a-f0-9]{40}$/);
  assert.equal(MOTION_PRIMITIVES_UPSTREAM_REPO, 'https://github.com/ibelick/motion-primitives');
  assert.match(MOTION_PRIMITIVES_LICENSE, /MIT License/);
  assert.match(MOTION_PRIMITIVES_LICENSE, /2024 ibelick/);

  const licensePath = path.resolve(
    process.cwd(),
    'showcase/web/src/motionPrimitives/vendor/UPSTREAM_LICENSE.md',
  );
  const licenseText = fs.readFileSync(licensePath, 'utf8');
  assert.match(licenseText, /MIT License/);
  assert.match(licenseText, /Copyright \(c\) 2024 ibelick/);
  assert.match(licenseText, new RegExp(MOTION_PRIMITIVES_PINNED_SHA));

  for (const entry of MOTION_PRIMITIVES_ENTRIES) {
    assert.equal(entry.previewStatus, 'live');
    assert.equal(entry.canCopyCode, true);
    assert.equal(entry.record.provenance.attribution_required, true);
    assert.ok(entry.githubSourceUrl.includes(MOTION_PRIMITIVES_PINNED_SHA));
    const snippet = entry.meta.codeExample(entry.meta.defaultLab ?? {});
    assert.ok(snippet.includes(entry.meta.exportName));
    assert.ok(snippet.includes(MOTION_PRIMITIVES_PINNED_SHA.slice(0, 7)));
  }
});

test('KAYAN-UI-MP01 configures safe gallery motion profiles (modal stays manual)', () => {
  assert.equal(getGalleryMotionProfile('mp-morphing-dialog').kind, 'static');
  assert.equal(getGalleryMotionProfile('mp-text-morph').kind, 'state-cycle');
  assert.equal(getGalleryMotionProfile('mp-spotlight').kind, 'interactive-demo');
});
