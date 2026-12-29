import assert from 'node:assert/strict';
import test from 'node:test';
import {
  clampSplitRatio,
  computeAnnualPrice,
  computeCartSummary,
  computePopoverPlacement,
  flattenVisibleTree,
  getMonthDaysMatrix,
  latLngToVec3,
  moveItemBetweenLists,
  moveKanbanCard,
  reorderList,
  rotateAndProject3D,
  sanitizeOtpDigits,
  sliceStreamText,
  stepParticles,
} from './roadmapHelpers';

test('3D projection and globe coordinate conversion return finite bounded coordinates', () => {
  const p = rotateAndProject3D({ x: 40, y: 10, z: 20 }, 0.6, 0.3, 150, 100);
  assert.ok(Number.isFinite(p.x) && Number.isFinite(p.y) && p.scale > 0);
  const v = latLngToVec3(24.7, 46.7, 70);
  const mag = Math.hypot(v.x, v.y, v.z);
  assert.ok(Math.abs(mag - 70) < 0.001);
});

test('stepParticles bounces particles cleanly inside canvas boundaries', () => {
  const next = stepParticles([{ x: 99, y: 5, vx: 4, vy: -8, r: 2 }], 100, 100, 1);
  assert.equal(next[0].x, 100);
  assert.equal(next[0].vx, -4);
  assert.equal(next[0].y, 0);
  assert.equal(next[0].vy, 8);
});

test('computePopoverPlacement flips to top when bottom space is insufficient', () => {
  const pos = computePopoverPlacement(
    { x: 100, y: 540, width: 80, height: 36 },
    { width: 180, height: 120 },
    { width: 400, height: 600 },
    'bottom',
    8,
  );
  assert.equal(pos.side, 'top');
  assert.ok(pos.top < 540);
});

test('forms helpers handle split clamping, OTP digits, and calendar matrix', () => {
  assert.equal(clampSplitRatio(0.05), 0.22);
  assert.equal(clampSplitRatio(0.95), 0.78);
  assert.equal(sanitizeOtpDigits('12a3-4b5678', 6), '123456');
  const days = getMonthDaysMatrix(2026, 11);
  assert.ok(days.includes(1) && days.includes(31));
});

test('marketing pricing and ecommerce cart summary compute accurate totals and promo', () => {
  assert.equal(computeAnnualPrice(100, 20), 80);
  const noPromo = computeCartSummary([{ id: 'p1', price: 200, qty: 2 }], '');
  assert.equal(noPromo.subtotal, 400);
  assert.equal(noPromo.promoApplied, false);
  const withPromo = computeCartSummary([{ id: 'p1', price: 200, qty: 2 }], 'kayan10');
  assert.equal(withPromo.promoApplied, true);
  assert.equal(withPromo.discount, 40);
  assert.equal(withPromo.tax, 54);
  assert.equal(withPromo.total, 414);
});

test('flows helpers transfer items, reorder, move kanban cards, and flatten visible tree', () => {
  const moved = moveItemBetweenLists([{ id: 'a' }, { id: 'b' }], [{ id: 'c' }], 'a', 0);
  assert.deepEqual(moved.source.map((x) => x.id), ['b']);
  assert.deepEqual(moved.target.map((x) => x.id), ['a', 'c']);

  const reordered = reorderList([{ id: '1' }, { id: '2' }, { id: '3' }], 0, 2);
  assert.deepEqual(reordered.map((x) => x.id), ['2', '3', '1']);

  const board = moveKanbanCard(
    [{ id: 'k1', title: 'مهمة', priority: 'high', column: 'todo' }],
    'k1',
    'done',
  );
  assert.equal(board[0].column, 'done');

  const tree = [
    { id: 'f1', label: 'المشروع', kind: 'folder' as const, children: [{ id: 'c1', label: 'ملف', kind: 'file' as const }] },
  ];
  assert.equal(flattenVisibleTree(tree, new Set()).length, 1);
  assert.equal(flattenVisibleTree(tree, new Set(['f1'])).length, 2);
  assert.equal(sliceStreamText('مرحبا كيان', 5), 'مرحبا');
});
