import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  AGENTS_SAMPLE_DATA_DISCLAIMER_AR,
  AGENT_STATE_LIST,
  INITIAL_SHARED_OFFICE_AGENTS,
  clampFloatingPosition,
} from './agentsModel';
import {
  THREE_D_RIGHTS_LEDGER,
  THREE_D_SCENES,
  resolveKeyboardOrbitAction,
  resolveThreeDRenderMode,
} from './threeDModel';

test('Phase 06 Agents: exposes all 5 states with non-color cues and a single shared office with all agents', () => {
  const ids = AGENT_STATE_LIST.map((s) => s.id);
  assert.deepEqual(ids, ['idle', 'working', 'waiting', 'completed', 'error']);
  for (const st of AGENT_STATE_LIST) {
    assert.ok(st.labelAr.length > 0);
    assert.ok(st.symbol.length > 0);
    assert.ok(st.announcementAr.length > 0);
  }

  assert.ok(INITIAL_SHARED_OFFICE_AGENTS.length >= 4);
  for (const ag of INITIAL_SHARED_OFFICE_AGENTS) {
    assert.ok(ag.taskTitleAr.trim().length > 0, `agent ${ag.id} must have a readable task title`);
  }
  assert.ok(AGENTS_SAMPLE_DATA_DISCLAIMER_AR.includes('Paperclip'));
});

test('Phase 06 Floating Agent: clamping preserves safe clearance for sticky nav and mobile virtual keyboard', () => {
  // Attempting to drag above top header bar (y = 10) must clamp below header clearance (88 + 16 = 104)
  const topClamped = clampFloatingPosition({
    x: 120,
    y: 10,
    widgetWidth: 280,
    widgetHeight: 200,
    viewportWidth: 1280,
    viewportHeight: 800,
    topHeaderClearance: 88,
    bottomKeyboardClearance: 0,
  });
  assert.equal(topClamped.y, 104);

  // Mobile 390x844 with 300px on-screen keyboard open must keep widget above keyboard
  const mobileClamped = clampFloatingPosition({
    x: 340,
    y: 780,
    widgetWidth: 260,
    widgetHeight: 180,
    viewportWidth: 390,
    viewportHeight: 844,
    topHeaderClearance: 88,
    bottomKeyboardClearance: 300,
  });
  assert.ok(mobileClamped.x <= 390 - 260 - 16);
  assert.ok(mobileClamped.y <= 844 - 180 - 300 - 16);
});

test('Phase 06 3D: switches to static fallback on WebGL unavailable, context loss, or reduced motion', () => {
  assert.equal(
    resolveThreeDRenderMode({
      webglAvailable: false,
      simulateNoWebgl: false,
      prefersReducedMotion: false,
      simulateReducedMotion: false,
      contextLost: false,
    }).mode,
    'static-fallback',
  );

  assert.equal(
    resolveThreeDRenderMode({
      webglAvailable: true,
      simulateNoWebgl: false,
      prefersReducedMotion: true,
      simulateReducedMotion: false,
      contextLost: false,
    }).reason,
    'reduced-motion',
  );

  assert.equal(
    resolveThreeDRenderMode({
      webglAvailable: true,
      simulateNoWebgl: false,
      prefersReducedMotion: false,
      simulateReducedMotion: false,
      contextLost: true,
    }).reason,
    'context-lost',
  );

  assert.equal(
    resolveThreeDRenderMode({
      webglAvailable: true,
      simulateNoWebgl: false,
      prefersReducedMotion: false,
      simulateReducedMotion: false,
      contextLost: false,
    }).mode,
    'webgl',
  );
});

test('Phase 06 3D: documents separate engine & art rights, supports keyboard orbit, and lazy-loads Three.js outside non-3D routes', () => {
  assert.deepEqual(
    THREE_D_SCENES.map((s) => s.id),
    ['product-viewer', 'office-scene'],
  );

  const engineRights = THREE_D_RIGHTS_LEDGER.find((r) => r.category === 'engine');
  const artRights = THREE_D_RIGHTS_LEDGER.find((r) => r.category === 'models-art');
  assert.ok(engineRights && engineRights.license.includes('MIT'));
  assert.ok(artRights && artRights.verificationStatus === 'verified');

  assert.equal(resolveKeyboardOrbitAction('ArrowLeft').handled, true);
  assert.equal(resolveKeyboardOrbitAction('+').zoomFactor < 1, true);
  assert.equal(resolveKeyboardOrbitAction('r').reset, true);
  assert.equal(resolveKeyboardOrbitAction('x').handled, false);

  // Verify App.tsx lazy-loads ThreeDWorkbench and never statically imports three or threeEngine
  const appSource = fs.readFileSync(
    path.resolve(process.cwd(), 'showcase/web/src/App.tsx'),
    'utf8',
  );
  assert.ok(
    appSource.includes("React.lazy(() => import('./phase6/ThreeDWorkbench'))"),
    'App.tsx must lazy-load ThreeDWorkbench so non-3D routes never pull the 3D payload',
  );
  assert.equal(
    /from\s+['"]three['"]/.test(appSource),
    false,
    'App.tsx must never statically import three',
  );
});
