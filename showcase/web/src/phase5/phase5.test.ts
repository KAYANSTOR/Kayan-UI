import assert from 'node:assert/strict';
import test from 'node:test';
import {
  PHASE5_MOTION_ITEMS,
  REEL_BACKLOG_126,
  resolveEffectiveDuration,
  summarizeReelBacklog,
} from './motionCatalog';

test('Phase 05 Motion Lab exposes all required items in exact specification order', () => {
  const orderedIds = PHASE5_MOTION_ITEMS.map((item) => item.id);
  assert.deepEqual(orderedIds, [
    'local-fluid-morphs',
    'g02-g03-liquid-edge',
    'v07-radial-theme-reveal',
    'v01-fixed-frame-auth',
    'v02-button-to-tracker',
    'v03-glass-action-bubbles',
    'v08-button-shimmer-sweep',
    'v05-v06-selected-effects',
  ]);

  for (const item of PHASE5_MOTION_ITEMS) {
    assert.ok(item.sourceUrl.length > 0, `Missing source URL for ${item.id}`);
    assert.ok(item.codeTsx.trim().length > 20, `Missing code snippet for ${item.id}`);
    assert.ok(item.keyframesAr.length >= 3, `Missing keyframes description for ${item.id}`);
  }
});

test('Phase 05 reduced-motion simulation clamps duration to 0ms cleanly', () => {
  const activeMs = resolveEffectiveDuration({
    playing: true,
    durationMs: 520,
    intensity: 1,
    easing: 'spring',
    reducedMotionSim: false,
    replayNonce: 0,
  });
  assert.equal(activeMs, 520);

  const reducedMs = resolveEffectiveDuration({
    playing: true,
    durationMs: 520,
    intensity: 1,
    easing: 'spring',
    reducedMotionSim: true,
    replayNonce: 0,
  });
  assert.equal(reducedMs, 0);
});

test('Phase 05 126-reel backlog maintains 126 unique stable IDs and marks missing evidence BLOCKED', () => {
  assert.equal(REEL_BACKLOG_126.length, 126);
  const uniqueIds = new Set(REEL_BACKLOG_126.map((entry) => entry.id));
  assert.equal(uniqueIds.size, 126);
  assert.equal(REEL_BACKLOG_126[0].id, 'R-001');
  assert.equal(REEL_BACKLOG_126[125].id, 'R-126');

  const summary = summarizeReelBacklog(REEL_BACKLOG_126);
  assert.equal(summary.total, 126);
  assert.ok(summary['already-implemented'] >= 6);
  assert.ok(summary['permitted-code'] >= 3);
  assert.ok(summary['visual-reference'] >= 6);
  assert.ok(summary['insufficient-evidence'] >= 90);
});
