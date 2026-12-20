import test from 'node:test';
import assert from 'node:assert/strict';
import { WEB_REGISTRY } from '../registry/webRegistry';
import {
  CODE_XR_126_LEDGER,
  CODE_XR_BATCH_CHECKPOINTS,
  reconcileCodeXrLedger,
} from './codeXrLedger';
import {
  LOCAL_INTAKE_BY_ID,
  LOCAL_INTAKE_ENTRIES,
  LOCAL_INTAKE_PREVIEW_IDS,
  hasLocalIntakePreview,
} from './localIntakeRegistry';
import { hasMeaningfulGalleryMotion } from '../components/galleryMotionModel';

test('Code XR 126 ledger covers every index 1..126 in exact order across 13 batches with zero gaps', () => {
  assert.equal(CODE_XR_126_LEDGER.length, 126);
  assert.equal(CODE_XR_BATCH_CHECKPOINTS.length, 13);

  for (let i = 0; i < 126; i++) {
    const entry = CODE_XR_126_LEDGER[i];
    assert.equal(entry.index, i + 1, `Expected index ${i + 1}`);
    assert.equal(entry.batch, Math.ceil((i + 1) / 10));
    assert.ok(entry.reelUrl.startsWith('https://www.facebook.com/reel/'));
    assert.ok(entry.evidenceAr.length > 10);
  }

  for (let b = 0; b < 13; b++) {
    const cp = CODE_XR_BATCH_CHECKPOINTS[b];
    assert.equal(cp.batch, b + 1);
    assert.equal(cp.count, b === 12 ? 6 : 10);
    assert.equal(
      cp.added + cp.updated + cp.alreadyExists + cp.outOfScope + cp.blocked,
      cp.count,
    );
  }

  const totals = reconcileCodeXrLedger();
  assert.equal(totals.total, 126);
  assert.equal(totals.reconciledSum, 126);
  assert.equal(totals.matches126, true);
  assert.equal(totals.BLOCKED, 1); // #003 unavailable Facebook reel
});

test('Every ADDED and UPDATED Code XR entry maps to a unique live local preview with meaningful autoplay', () => {
  const addedEntries = CODE_XR_126_LEDGER.filter((e) => e.status === 'ADDED');
  const updatedEntries = CODE_XR_126_LEDGER.filter((e) => e.status === 'UPDATED');

  assert.equal(addedEntries.length, LOCAL_INTAKE_ENTRIES.length);
  assert.equal(LOCAL_INTAKE_ENTRIES.length, LOCAL_INTAKE_PREVIEW_IDS.size);

  const seenPreviewIds = new Set<string>();
  for (const item of addedEntries) {
    assert.ok(item.previewId, `ADDED #${item.index} must specify previewId`);
    assert.ok(!seenPreviewIds.has(item.previewId!), `Duplicate ADDED previewId ${item.previewId}`);
    seenPreviewIds.add(item.previewId!);
    assert.ok(LOCAL_INTAKE_BY_ID.has(item.previewId!), `Missing registry entry for ${item.previewId}`);
    assert.equal(hasLocalIntakePreview(item.previewId!), true);
    assert.equal(hasMeaningfulGalleryMotion(item.previewId!), true);
  }

  for (const item of updatedEntries) {
    assert.ok(item.previewId && LOCAL_INTAKE_BY_ID.has(item.previewId));
    assert.equal(hasLocalIntakePreview(item.previewId!), true);
  }
});

test('Central catalog WEB_REGISTRY remains strictly unchanged at 60 canonical web records', () => {
  assert.equal(WEB_REGISTRY.entries.length, 60);
  for (const entry of LOCAL_INTAKE_ENTRIES) {
    assert.equal(WEB_REGISTRY.byId.get(entry.record.id), undefined);
  }
});
