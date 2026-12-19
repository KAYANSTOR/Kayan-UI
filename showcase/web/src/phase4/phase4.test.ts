import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PHASE4_COMPONENT_SCHEMAS,
  PHASE4_EFFECTS,
  PHASE4_SHAPES,
  applyPresetToInstance,
  buildInstanceCssVars,
  createDefaultPhase4Workspace,
  getSupportedControlsFor,
  resetInstanceToDefaults,
  sanitizeSettingsForComponent,
  saveNamedVariantPreset,
  updateInstanceSettings,
} from './componentSchema';
import { resolveNextTabIndex } from './SharedTabs';

test('Phase 04 Schema: exposes controls only where supported by each component', () => {
  const fieldControls = getSupportedControlsFor('field');
  assert.ok(fieldControls.includes('radius'));
  assert.ok(fieldControls.includes('border'));
  assert.ok(fieldControls.includes('shadow'));
  assert.ok(!fieldControls.includes('divider'));
  assert.ok(!fieldControls.includes('effect'));

  const productControls = getSupportedControlsFor('card-product');
  assert.ok(productControls.includes('radius'));
  assert.ok(productControls.includes('shadow'));
  assert.ok(productControls.includes('divider'));
  assert.ok(productControls.includes('effect'));

  // Unsupported overrides for `field` must be ignored by sanitizer
  const sanitizedField = sanitizeSettingsForComponent('field', {
    radius: 'xl',
    divider: 'wave',
    effect: 'glass',
  });
  assert.equal(sanitizedField.radius, 'xl');
  assert.equal(sanitizedField.divider, 'none');
  assert.equal(sanitizedField.effect, 'none');
});

test('Phase 04 Instances: saving radius, shadow, divider, and preset on Instance A leaves Instance B unchanged', () => {
  let ws = createDefaultPhase4Workspace();
  const originalB = JSON.stringify(ws.instances['instance-b']);

  ws = updateInstanceSettings(ws, 'instance-a', {
    radius: 'xl',
    shadow: 'lg',
    divider: 'angle',
    border: 'accent',
    effect: 'glass',
  });

  assert.equal(ws.instances['instance-a'].settings.radius, 'xl');
  assert.equal(ws.instances['instance-a'].settings.shadow, 'lg');
  assert.equal(ws.instances['instance-a'].settings.divider, 'angle');
  assert.equal(ws.instances['instance-a'].settings.effect, 'glass');

  // Instance B must remain byte-for-byte identical
  assert.equal(JSON.stringify(ws.instances['instance-b']), originalB);

  // Scoped CSS variables differ strictly between Instance A and Instance B
  const varsA = buildInstanceCssVars(ws.instances['instance-a'].settings);
  const varsB = buildInstanceCssVars(ws.instances['instance-b'].settings);
  assert.equal(varsA['--p4-radius'], '30px');
  assert.equal(varsB['--p4-radius'], '22px');
  assert.notEqual(varsA['--p4-shadow'], varsB['--p4-shadow']);

  // Save named preset without altering original component schema defaults
  const originalSchemaDefault = JSON.stringify(
    PHASE4_COMPONENT_SCHEMAS.find((s) => s.id === 'card-product')!.defaults,
  );
  ws = saveNamedVariantPreset(ws, {
    name: 'نسخة متجر زجاجية',
    componentId: 'card-product',
    settings: ws.instances['instance-a'].settings,
    instanceId: 'instance-a',
  });
  assert.equal(ws.presets[0].name, 'نسخة متجر زجاجية');
  assert.equal(ws.instances['instance-a'].activePresetName, 'نسخة متجر زجاجية');
  assert.equal(
    JSON.stringify(PHASE4_COMPONENT_SCHEMAS.find((s) => s.id === 'card-product')!.defaults),
    originalSchemaDefault,
  );

  // Resetting Instance A and re-applying saved preset restores exact settings without touching Instance B
  const savedPreset = ws.presets[0];
  ws = resetInstanceToDefaults(ws, 'instance-a');
  assert.equal(ws.instances['instance-a'].settings.radius, 'lg');
  ws = applyPresetToInstance(ws, 'instance-a', savedPreset);
  assert.equal(ws.instances['instance-a'].settings.radius, 'xl');
  assert.equal(ws.instances['instance-a'].settings.divider, 'angle');
  assert.equal(JSON.stringify(ws.instances['instance-b']), originalB);
});

test('Phase 04 Tabs: shared keyboard navigation handles RTL, LTR, Home/End, and skips disabled tabs', () => {
  const tabs = [
    { disabled: false },
    { disabled: true },
    { disabled: false },
    { disabled: false },
  ];

  // In RTL, ArrowLeft advances and skips disabled index 1 -> lands on index 2
  assert.equal(resolveNextTabIndex(tabs, 0, 'ArrowLeft', 'rtl'), 2);
  // In RTL, ArrowRight goes backward from 0 -> wraps to 3
  assert.equal(resolveNextTabIndex(tabs, 0, 'ArrowRight', 'rtl'), 3);
  // In LTR, ArrowRight advances from 0 -> skips disabled 1 -> lands on 2
  assert.equal(resolveNextTabIndex(tabs, 0, 'ArrowRight', 'ltr'), 2);
  // Home / End
  assert.equal(resolveNextTabIndex(tabs, 2, 'Home', 'rtl'), 0);
  assert.equal(resolveNextTabIndex(tabs, 0, 'End', 'rtl'), 3);
});

test('Phase 04 Catalogs: covers all 5 card families, Shapes (4 families), and Effects (7 families)', () => {
  const cardIds = PHASE4_COMPONENT_SCHEMAS.filter((s) => s.id.startsWith('card-')).map((s) => s.id);
  assert.deepEqual(cardIds, [
    'card-content',
    'card-product',
    'card-feature',
    'card-comparison',
    'card-metric',
  ]);

  const shapeFamilies = new Set(PHASE4_SHAPES.map((s) => s.family));
  assert.deepEqual(Array.from(shapeFamilies).sort(), ['divider', 'geometric', 'mask', 'organic']);

  const effectIds = PHASE4_EFFECTS.map((e) => e.id);
  assert.deepEqual(effectIds, [
    'gradients',
    'glass',
    'glow',
    'lighting',
    'shadows',
    'borders',
    'tilt',
  ]);
});
