import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeScopeImpactDiff,
  contrastRatio,
  createInitialStudioWorkspace,
  evaluateThemeContrast,
  exportBrandDocument,
  exportThemeAsCss,
  isValidHex,
  normalizeHex,
  resolveBrandTokens,
  validateImportedBrandDocument,
} from './brandStudioModel';
import { createDefaultPersistedState, getActiveDraft } from './brandStudioStorage';

test('HEX validation and normalization accepts 3/6-digit hex and rejects malformed values', () => {
  assert.equal(isValidHex('#fff'), true);
  assert.equal(isValidHex('#1f3b22'), true);
  assert.equal(normalizeHex('#abc'), '#AABBCC');
  assert.equal(normalizeHex('  #0284c7 '), '#0284C7');

  assert.equal(isValidHex('#12345'), false);
  assert.equal(isValidHex('red'), false);
  assert.equal(isValidHex('javascript:alert(1)'), false);
  assert.equal(normalizeHex('#GGGGGG'), null);
});

test('WCAG contrast calculation flags insufficient contrast ratios accurately', () => {
  assert.equal(contrastRatio('#000000', '#FFFFFF'), 21);
  assert.equal(contrastRatio('#FFFFFF', '#FFFFFF'), 1);

  const ws = createInitialStudioWorkspace();
  const themeA = ws.themes[0];
  const resolved = resolveBrandTokens({ theme: themeA, mode: 'light' });
  const results = evaluateThemeContrast({
    ...resolved.roles,
    textMuted: '#D8E2D0',
    surface: '#FFFFFF',
  });
  const mutedCheck = results.find((r) => r.id === 'muted-surface');
  assert.ok(mutedCheck);
  assert.equal(mutedCheck.passes, false);
  assert.ok(mutedCheck.ratio < 4.5);
});

test('Cascade resolves in exact order: instance+state > page > theme > design-system defaults', () => {
  const ws = createInitialStudioWorkspace();
  const themeB = JSON.parse(JSON.stringify(ws.themes[1]));

  themeB.rawTokens.push({
    id: 'raw-custom-orange',
    labelAr: 'برتقالي تجريبي',
    hexByMode: { light: '#D9480F', dark: '#FF922B' },
  });

  themeB.pageOverrides['page-store'] = {
    light: { accent: 'raw-custom-orange' },
  };

  themeB.instanceAssignments.button.hover = {
    bgRole: 'error',
    textRole: 'surface',
    borderRole: 'error',
  };

  const analyticsRes = resolveBrandTokens({
    theme: themeB,
    mode: 'light',
    pageId: 'page-analytics',
    componentId: 'button',
    stateId: 'default',
  });
  assert.equal(analyticsRes.roles.accent, '#A78BFA');
  assert.equal(analyticsRes.componentSlots.bgRole.hex, '#6347E8');

  const storeDefaultRes = resolveBrandTokens({
    theme: themeB,
    mode: 'light',
    pageId: 'page-store',
    componentId: 'button',
    stateId: 'default',
  });
  assert.equal(storeDefaultRes.roles.accent, '#D9480F');
  assert.equal(storeDefaultRes.componentSlots.bgRole.hex, '#6347E8');

  const storeHoverRes = resolveBrandTokens({
    theme: themeB,
    mode: 'light',
    pageId: 'page-store',
    componentId: 'button',
    stateId: 'hover',
  });
  assert.equal(storeHoverRes.componentSlots.bgRole.role, 'error');
  assert.equal(storeHoverRes.componentSlots.bgRole.hex, '#D6455D');
});

test('Changing accent in Theme A leaves Theme B, unselected pages, and opposite light/dark mode intact', () => {
  const ws = createInitialStudioWorkspace();
  const themeA = ws.themes[0];
  const themeB = ws.themes[1];

  const themeBBefore = resolveBrandTokens({ theme: themeB, mode: 'light' }).roles.accent;
  const themeADarkBefore = resolveBrandTokens({ theme: themeA, mode: 'dark' }).roles.accent;

  const accentRaw = themeA.rawTokens.find((t) => t.id === themeA.rolesByMode.light.accent)!;
  accentRaw.hexByMode.light = '#0284C7';

  const themeALightAfter = resolveBrandTokens({ theme: themeA, mode: 'light' });
  const themeADarkAfter = resolveBrandTokens({ theme: themeA, mode: 'dark' }).roles.accent;
  const themeBAfter = resolveBrandTokens({ theme: themeB, mode: 'light' }).roles.accent;

  assert.equal(themeALightAfter.roles.accent, '#0284C7');
  assert.equal(themeALightAfter.roles.primary, '#1F3B22');
  assert.equal(themeALightAfter.roles.error, '#C9372C');
  assert.equal(themeADarkAfter, themeADarkBefore);
  assert.equal(themeBAfter, themeBBefore);

  const diff = computeScopeImpactDiff({
    draftTheme: themeA,
    baselineTheme: createInitialStudioWorkspace().themes[0],
    mode: 'light',
    scope: 'design-system',
    pageId: 'page-store',
    componentId: 'button',
    stateId: 'default',
  });
  assert.equal(diff.changedRoles.length, 1);
  assert.equal(diff.changedRoles[0].role, 'accent');
  assert.equal(diff.changedRoles[0].afterHex, '#0284C7');
});

test('Schema-validated JSON export and re-import round-trips cleanly and rejects invalid inputs', () => {
  const persisted = createDefaultPersistedState();
  const draft = getActiveDraft(persisted);
  draft.workspace.themes[0].rawTokens[0].hexByMode.light = '#F1F4F9';

  const exported = exportBrandDocument(draft);
  const jsonText = JSON.stringify(exported);
  const validated = validateImportedBrandDocument(JSON.parse(jsonText));

  assert.equal(validated.ok, true);
  if (validated.ok) {
    assert.equal(validated.data.draftName, draft.name);
    assert.equal(validated.data.workspace.themes[0].rawTokens[0].hexByMode.light, '#F1F4F9');
  }

  const badVersion = validateImportedBrandDocument({ ...exported, schemaVersion: 99 });
  assert.equal(badVersion.ok, false);

  const badHexDoc = JSON.parse(jsonText);
  badHexDoc.workspace.themes[0].rawTokens[0].hexByMode.light = 'not-a-color';
  const badHexRes = validateImportedBrandDocument(badHexDoc);
  assert.equal(badHexRes.ok, false);
});

test('CSS export emits valid scoped light and dark custom properties for selected theme only', () => {
  const ws = createInitialStudioWorkspace();
  const theme = ws.themes[1];
  const css = exportThemeAsCss(theme);

  assert.ok(css.includes('[data-kayan-brand="web-reference"][data-kayan-mode="light"]'));
  assert.ok(css.includes('[data-kayan-brand="web-reference"][data-kayan-mode="dark"]'));
  assert.ok(css.includes('--k-color-primary: #6347E8;'));
  assert.ok(css.includes('--k-color-primary: #7C5CFF;'));
});
