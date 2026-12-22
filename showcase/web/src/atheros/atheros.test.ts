import assert from 'node:assert/strict';
import test from 'node:test';
import { ATHEROS_CATALOG, ATHEROS_CATEGORIES } from './atherosCatalog';
import { computeSpectrumHeights } from './AtherosMediaAndToggles';
import {
  AGENT_CONTEXT_POOL,
  ORDER_STAGES,
  computeOrderProgress,
  computeTokenBudget,
} from './AtherosWorkspaceAndCommerce';
import { buildAtherosHash, buildUiMomentsHash, parseHashRoute } from '../routing/router';

test('ATHEROS_CATALOG exposes all 8 requested template slugs with unique IDs', () => {
  assert.equal(ATHEROS_CATALOG.length, 8);
  assert.equal(ATHEROS_CATEGORIES.length, 5);

  const expectedSlugs = [
    'audio-wave',
    'privacy-selector-toggle',
    'sidebar-astra',
    'bento-grid',
    'flip-card',
    'liquid-toggle-animation',
    'attach-ai-agent-context',
    'order-tracker',
  ];
  assert.deepEqual(
    ATHEROS_CATALOG.map((item) => item.slug),
    expectedSlugs,
  );
});

test('AudioWaveVisualizer spectrum math computes bounded 32-band heights', () => {
  const active = computeSpectrumHeights(1.5, 'synth', true, 0.9);
  const paused = computeSpectrumHeights(1.5, 'synth', false, 0.9);
  assert.equal(active.length, 32);
  assert.equal(paused.length, 32);
  assert.ok(active.every((h) => h >= 8 && h <= 98));
  assert.ok(paused.every((h) => h >= 6 && h <= 40));
});

test('AttachAiAgentContext token budget and OrderTracker progress helpers compute accurately', () => {
  const budget = computeTokenBudget(AGENT_CONTEXT_POOL.slice(0, 2), 'اختبار سياق الوكيل');
  assert.equal(budget.contextTokens, 1840 + 920);
  assert.ok(budget.total > budget.contextTokens);
  assert.ok(budget.percent > 0 && budget.percent <= 100);

  assert.equal(ORDER_STAGES.length, 5);
  assert.equal(computeOrderProgress(0), 0);
  assert.equal(computeOrderProgress(2), 50);
  assert.equal(computeOrderProgress(4), 100);
});

test('router parses and builds #/atheros route cleanly alongside existing routes', () => {
  assert.equal(buildAtherosHash(), '#/atheros');
  assert.deepEqual(parseHashRoute('#/atheros'), { view: 'atheros' });
  assert.deepEqual(parseHashRoute('#/embla'), { view: 'embla' });
  assert.deepEqual(parseHashRoute('#/studio'), { view: 'gallery', section: 'all' });
});

test('router exposes UI Moments as a reference section within the shared gallery', () => {
  assert.equal(buildUiMomentsHash(), '#/gallery?section=ui-moments');
  assert.deepEqual(parseHashRoute('#/ui-moments'), { view: 'gallery', section: 'ui-moments' });
  assert.deepEqual(parseHashRoute('#/ui-moments/'), { view: 'gallery', section: 'ui-moments' });
});
