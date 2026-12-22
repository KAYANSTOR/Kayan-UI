import assert from 'node:assert/strict';
import test from 'node:test';
import {
  applyApprovalOverride,
  getEffectiveStatus,
  isApprovalStatus,
  normalizeApprovalStatus,
  parseApprovalOverrides,
  toggleApprovedStatus,
} from './approvalStore';

test('parseApprovalOverrides validates entries and rejects invalid statuses or malformed JSON', () => {
  assert.deepEqual(parseApprovalOverrides(null), {});
  assert.deepEqual(parseApprovalOverrides('{bad json'), {});
  assert.deepEqual(parseApprovalOverrides('["approved"]'), {});
  assert.deepEqual(
    parseApprovalOverrides(
      JSON.stringify({
        button: 'approved',
        card: 'draft',
        bad: 'hacked',
        '': 'approved',
      }),
    ),
    { button: 'approved', card: 'draft' },
  );
});

test('applyApprovalOverride stores overrides and removes redundant defaults', () => {
  const step1 = applyApprovalOverride({}, 'button', 'approved', 'review');
  assert.deepEqual(step1, { button: 'approved' });
  assert.equal(getEffectiveStatus('button', 'review', step1), 'approved');

  const step2 = applyApprovalOverride(step1, 'button', 'review', 'review');
  assert.deepEqual(step2, {});
  assert.equal(getEffectiveStatus('button', 'review', step2), 'review');
});

test('toggleApprovedStatus switches cleanly between approved and review', () => {
  assert.equal(toggleApprovedStatus('review'), 'approved');
  assert.equal(toggleApprovedStatus('draft'), 'approved');
  assert.equal(toggleApprovedStatus('approved'), 'review');
});

test('isApprovalStatus and normalizeApprovalStatus restrict values to allowlist', () => {
  assert.equal(isApprovalStatus('approved'), true);
  assert.equal(isApprovalStatus('review'), true);
  assert.equal(isApprovalStatus('draft'), true);
  assert.equal(isApprovalStatus('unknown'), false);
  assert.equal(normalizeApprovalStatus('unknown'), 'review');
  assert.equal(normalizeApprovalStatus('draft'), 'draft');
});
