import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  ICON_CATEGORIES,
  PHASE3_ICONS,
  THIRD_PARTY_TRADEMARK_REFS,
  buildIconReactSnippet,
  buildIconSvgMarkup,
  getAvailableVariants,
} from './iconCatalog';
import {
  APPROVED_FONTS,
  BLOCKED_FONT_REFERENCES,
  DEFAULT_TYPOGRAPHY_STATE,
  buildTypographyCssSnippet,
  clampWeightToFont,
} from './typographyConfig';
import {
  ALL_UI_STATES,
  createInitialSimulationState,
  simulationReducer,
} from './stateMachine';

test('Phase 03 Icons: reuses all 24 real packages/web KayanIcons without inventing missing solid variants', () => {
  const iconsSourcePath = path.resolve(process.cwd(), 'packages/web/src/icons/index.tsx');
  const sourceText = fs.readFileSync(iconsSourcePath, 'utf8');
  const pathBlockMatch = sourceText.match(/const paths: Record<KayanIconName, string> = \{([\s\S]*?)\};/);
  assert.ok(pathBlockMatch, 'Could not read KayanIcon names from packages/web/src/icons/index.tsx');
  const realNames = Array.from(pathBlockMatch![1].matchAll(/['"]?([a-z0-9-]+)['"]?\s*:/g)).map((m) => m[1]);
  assert.equal(realNames.length, 24);

  const webIcons = PHASE3_ICONS.filter((i) => i.source === 'packages-web');
  assert.equal(webIcons.length, 24);
  for (const name of realNames) {
    const found = webIcons.find((i) => i.kayanIconName === name);
    assert.ok(found, `Missing real KayanIcon: ${name}`);
    // Real KayanIcon only exports outline stroke paths — must not fabricate solid variants
    assert.deepEqual(getAvailableVariants(found!), ['outline']);
  }
});

test('Phase 03 Icons: covers all 8 categories, keeps Codava (G08) isolated, and mirrors only directional icons in RTL', () => {
  const coveredCategories = new Set(PHASE3_ICONS.map((i) => i.category));
  assert.equal(ICON_CATEGORIES.length, 8);
  for (const cat of ICON_CATEGORIES) {
    assert.ok(coveredCategories.has(cat.id), `Icon category empty: ${cat.id}`);
  }

  // Codava G08 strictly separated and disallowed from live icon grid
  const codava = THIRD_PARTY_TRADEMARK_REFS.find((r) => r.refId === 'G08');
  assert.ok(codava);
  assert.equal(codava!.liveUsageAllowed, false);
  assert.equal(codava!.status, 'reference-only');
  assert.ok(!PHASE3_ICONS.some((i) => i.id.toLowerCase().includes('codava')));

  // Directional icon mirrors in RTL; non-directional icon does NOT mirror
  const forward = PHASE3_ICONS.find((i) => i.id === 'arrow-forward')!;
  const check = PHASE3_ICONS.find((i) => i.id === 'check')!;
  const forwardSvg = buildIconSvgMarkup(forward, {
    variant: 'outline',
    size: 24,
    color: '#0284c7',
    strokeWidth: 1.8,
    mirrorRtl: true,
  });
  const checkSvg = buildIconSvgMarkup(check, {
    variant: 'outline',
    size: 24,
    color: '#0284c7',
    strokeWidth: 1.8,
    mirrorRtl: true,
  });
  assert.ok(forwardSvg.includes('scaleX(-1)'));
  assert.ok(!checkSvg.includes('scaleX(-1)'));

  // Valid React snippet reuses KayanIcon for packages-web outline icons
  const checkReact = buildIconReactSnippet(check, {
    variant: 'outline',
    size: 20,
    color: '#1f3b22',
    strokeWidth: 2,
    mirrorRtl: true,
  });
  assert.ok(checkReact.includes("from '@kayan-ui/web'"));
  assert.ok(checkReact.includes('<KayanIcon name="check"'));
});

test('Phase 03 Typography: uses approved fonts, blocks FoundingDay, and clamps weights to available faces', () => {
  const tajawal = APPROVED_FONTS.find((f) => f.id === 'tajawal')!;
  const mono = APPROVED_FONTS.find((f) => f.id === 'ibm-plex-mono')!;
  assert.equal(tajawal.status, 'approved-loaded');
  assert.equal(mono.status, 'approved-loaded');

  // FoundingDay and unidentified font must stay blocked
  assert.ok(!APPROVED_FONTS.some((f) => f.familyLabel.toLowerCase().includes('founding')));
  assert.ok(BLOCKED_FONT_REFERENCES.some((b) => b.name === 'FoundingDay' && b.status === 'blocked'));
  assert.ok(BLOCKED_FONT_REFERENCES.some((b) => b.id === 'unidentified-ref-font' && b.status === 'blocked'));

  // Clamping prevents requesting unavailable faux weights
  assert.equal(clampWeightToFont(mono, 800), 500);
  assert.equal(clampWeightToFont(tajawal, 700), 700);

  const css = buildTypographyCssSnippet({
    ...DEFAULT_TYPOGRAPHY_STATE,
    fontId: 'ibm-plex-mono',
    weight: 800,
    sizePx: 18,
  });
  assert.ok(css.includes('[data-typography-preview="ibm-plex-mono"]'));
  assert.ok(css.includes('font-weight: 500;'));
  assert.ok(css.includes('tabular-nums'));
});

test('Phase 03 UI States: all 15 required states have non-color cues and live announcements', () => {
  const required = [
    'default',
    'hover',
    'focus',
    'pressed',
    'disabled',
    'loading-determinate',
    'loading-indeterminate',
    'skeleton',
    'empty',
    'offline',
    'success',
    'error',
    'canceled',
    'timeout',
    'retry',
  ];
  assert.equal(ALL_UI_STATES.length, 15);
  for (const id of required) {
    const meta = ALL_UI_STATES.find((s) => s.id === id);
    assert.ok(meta, `Missing UI state: ${id}`);
    assert.ok(meta!.statusCode.length > 0);
    assert.ok(meta!.announcementAr.length > 0);
    assert.ok(meta!.iconKey.length > 0);
  }
});

test('Phase 03 UI States: start -> cancel -> late result -> retry ignores stale results and separates dialog close', () => {
  let state = createInitialSimulationState();

  // Start run #1
  state = simulationReducer(state, { type: 'START' });
  assert.equal(state.phase, 'running');
  assert.equal(state.runId, 1);
  assert.equal(state.activeRunId, 1);

  // Closing the dialog MUST NOT cancel or fail the active run #1
  state = simulationReducer(state, { type: 'OPEN_DIALOG' });
  assert.equal(state.dialogOpen, true);
  state = simulationReducer(state, { type: 'CLOSE_DIALOG' });
  assert.equal(state.dialogOpen, false);
  assert.equal(state.phase, 'running');
  assert.equal(state.activeRunId, 1);

  // Cancel run #1 explicitly
  state = simulationReducer(state, { type: 'CANCEL' });
  assert.equal(state.phase, 'canceled');
  assert.equal(state.activeRunId, null);

  // Late response from run #1 MUST be dropped without changing state from canceled to success
  state = simulationReducer(state, { type: 'LATE_RESULT_PROBE', staleRunId: 1 });
  assert.equal(state.phase, 'canceled');
  assert.equal(state.droppedLateResults, 1);

  // Retry starts run #2 independently
  state = simulationReducer(state, { type: 'START', isRetry: true });
  assert.equal(state.phase, 'running');
  assert.equal(state.runId, 2);
  assert.equal(state.activeRunId, 2);

  // Stale result from run #1 arriving during run #2 MUST also be dropped
  state = simulationReducer(state, { type: 'RESOLVE', runId: 1, outcome: 'error' });
  assert.equal(state.phase, 'running');
  assert.equal(state.activeRunId, 2);
  assert.equal(state.droppedLateResults, 2);

  // Real result for run #2 resolves cleanly
  state = simulationReducer(state, { type: 'RESOLVE', runId: 2, outcome: 'success' });
  assert.equal(state.phase, 'success');
  assert.equal(state.progress, 100);
});
