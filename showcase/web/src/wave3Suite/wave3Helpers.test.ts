import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampSplitRatio,
  computeRingMetrics,
  computeSplitAmounts,
  computeToastTransform,
  nextSnapPoint,
  snapHeightPct,
  stepTerminalIndex,
} from './wave3Helpers';

test('computeRingMetrics calculates progress, dashOffset, remaining, and exceeded flag', () => {
  const m = computeRingMetrics(7500, 10000, 40);
  assert.equal(m.pct, 75);
  assert.equal(m.clampedPct, 75);
  assert.equal(m.remaining, 2500);
  assert.equal(m.isExceeded, false);
  assert.ok(m.dashOffset > 0 && m.dashOffset < m.circumference);

  const over = computeRingMetrics(12000, 10000, 40);
  assert.equal(over.pct, 120);
  assert.equal(over.clampedPct, 100);
  assert.equal(over.remaining, 0);
  assert.equal(over.isExceeded, true);
  assert.equal(over.dashOffset, 0);
});

test('clampSplitRatio and computeSplitAmounts keep ratios bounded and balanced', () => {
  assert.equal(clampSplitRatio(5), 22);
  assert.equal(clampSplitRatio(99), 78);
  assert.equal(clampSplitRatio(60), 60);

  const s = computeSplitAmounts(10000, 65);
  assert.equal(s.income, 6500);
  assert.equal(s.expense, 3500);
  assert.equal(s.net, 3000);
});

test('nextSnapPoint and snapHeightPct transition Vaul snap states safely', () => {
  assert.equal(nextSnapPoint('closed', 1), 'half');
  assert.equal(nextSnapPoint('half', 1), 'full');
  assert.equal(nextSnapPoint('full', 1), 'full');
  assert.equal(nextSnapPoint('closed', -1), 'closed');
  assert.equal(snapHeightPct('closed'), 0);
  assert.equal(snapHeightPct('half'), 56);
  assert.equal(snapHeightPct('full'), 88);
});

test('computeToastTransform stacks collapsed cards and expands evenly', () => {
  const collapsedTop = computeToastTransform(0, false);
  const collapsedBack = computeToastTransform(2, false);
  assert.equal(collapsedTop.scale, 1);
  assert.ok(collapsedBack.scale < collapsedTop.scale);
  assert.ok(collapsedBack.translateY > collapsedTop.translateY);

  const expanded2 = computeToastTransform(2, true);
  assert.equal(expanded2.scale, 1);
  assert.equal(expanded2.translateY, 108);
});

test('stepTerminalIndex clamps cleanly to total lines', () => {
  assert.equal(stepTerminalIndex(0, 5), 1);
  assert.equal(stepTerminalIndex(5, 5), 5);
  assert.equal(stepTerminalIndex(2, 0), 0);
});
