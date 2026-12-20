import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BUILTIN_DESIGN_SYSTEMS,
  COMPOSER_SCHEMA_VERSION,
  createComposerBlock,
  createInitialComposerState,
  duplicateDesignSystem,
  exportCompositionCss,
  exportCompositionReactSample,
  exportCompositionRecipe,
  reorderBlocks,
  resolveBlockScopedCssVars,
  resolvePageScopedCssVars,
  validateImportedComposition,
} from './designSystemsModel';

test('Phase 08 provides 3 reusable built-in design systems using the same components', () => {
  assert.equal(BUILTIN_DESIGN_SYSTEMS.length, 3);
  assert.deepEqual(
    BUILTIN_DESIGN_SYSTEMS.map((s) => s.id),
    ['ds-kayan-base', 'ds-commerce', 'ds-dashboard'],
  );
  for (const sys of BUILTIN_DESIGN_SYSTEMS) {
    assert.equal(sys.approved, true);
    assert.deepEqual(sys.featuredComponentIds, ['button', 'field', 'card', 'metric-card']);
  }
});

test('Phase 08 Duplicate System creates editable draft while leaving approved built-in system immutable', () => {
  const original = BUILTIN_DESIGN_SYSTEMS[0];
  const draft = duplicateDesignSystem(original, 'كيان مخصص للمشروع');
  draft.rules.radiusPx = 24;
  draft.paletteByMode.light.accent = '#E11D48';

  assert.equal(draft.approved, false);
  assert.equal(draft.isBuiltin, false);
  assert.equal(draft.sourceSystemId, original.id);
  assert.equal(original.rules.radiusPx, 14);
  assert.equal(original.paletteByMode.light.accent, '#0284C7');
});

test('Phase 08 acceptance: build 3-piece page -> switch System A to B -> override 1 card -> export -> re-import preserves order, appearance, and state', () => {
  const ws = createInitialComposerState();
  const page = ws.pages[0];
  assert.equal(page.blocks.length, 3);

  // Reorder piece 0 to index 2 and verify order
  const reordered = reorderBlocks(page.blocks, 0, 2);
  assert.equal(reordered[2].componentId, 'metric-card');
  page.blocks = reordered;

  // Switch from System A (ds-kayan-base) to System B (ds-commerce)
  const systemB = BUILTIN_DESIGN_SYSTEMS[1];
  page.designSystemId = systemB.id;

  // Override ONLY the card block (leave other 2 blocks untouched)
  const cardIdx = page.blocks.findIndex((b) => b.componentId === 'card');
  assert.ok(cardIdx >= 0);
  page.blocks[cardIdx].state = 'focus';
  page.blocks[cardIdx].scopedStyle = {
    accentOverrideHex: '#D97706',
    shadow: 'elevated',
    shape: 'rounded',
  };

  // Verify isolation: other blocks have no accentOverrideHex and System A is unchanged
  for (let i = 0; i < page.blocks.length; i++) {
    if (i !== cardIdx) {
      assert.equal(page.blocks[i].scopedStyle.accentOverrideHex, undefined);
    }
  }
  const sysAVars = resolvePageScopedCssVars(BUILTIN_DESIGN_SYSTEMS[0], 'light');
  const sysBVars = resolvePageScopedCssVars(systemB, 'light');
  assert.notEqual(sysAVars['--k-color-accent'], sysBVars['--k-color-accent']);

  // Export JSON, CSS, and React TSX sample with declared dependencies
  const recipe = exportCompositionRecipe(page, systemB);
  const css = exportCompositionCss(page, systemB);
  const tsx = exportCompositionReactSample(page, systemB);

  assert.equal(recipe.schemaVersion, COMPOSER_SCHEMA_VERSION);
  assert.ok(css.includes(`[data-kayan-page="${page.id}"]`));
  assert.ok(css.includes(`[data-kayan-instance="${page.blocks[cardIdx].instanceId}"]`));
  assert.ok(css.includes('#D97706'));
  assert.ok(tsx.declaredDependencies.includes('@kayan-ui/web'));
  assert.ok(tsx.code.includes('ComposedKayanPage'));

  // Re-import JSON and verify order, appearance, and selected component state survive
  const serialized = JSON.stringify(recipe);
  const validated = validateImportedComposition(JSON.parse(serialized));
  assert.equal(validated.ok, true);
  if (validated.ok) {
    assert.equal(validated.data.page.designSystemId, 'ds-commerce');
    assert.deepEqual(
      validated.data.page.blocks.map((b) => b.componentId),
      page.blocks.map((b) => b.componentId),
    );
    const importedCard = validated.data.page.blocks[cardIdx];
    assert.equal(importedCard.state, 'focus');
    assert.equal(importedCard.scopedStyle.accentOverrideHex, '#D97706');
    const instVars = resolveBlockScopedCssVars(validated.data.designSystem, importedCard.scopedStyle);
    assert.equal(instVars['--k-color-accent'], '#D97706');
  }
});

test('Phase 08 schema-validated import rejects raw HTML/JS payloads and unknown component IDs', () => {
  const ws = createInitialComposerState();
  const badScript = exportCompositionRecipe(ws.pages[0], BUILTIN_DESIGN_SYSTEMS[0]);
  badScript.page.nameAr = '<script>alert(1)</script>';
  const resScript = validateImportedComposition(badScript);
  assert.equal(resScript.ok, false);

  const badUnknown = exportCompositionRecipe(ws.pages[0], BUILTIN_DESIGN_SYSTEMS[0]);
  badUnknown.page.blocks.push({
    ...createComposerBlock('button', 'x')!,
    componentId: 'nonexistent-fake-widget',
  });
  const resUnknown = validateImportedComposition(badUnknown);
  assert.equal(resUnknown.ok, false);
});
