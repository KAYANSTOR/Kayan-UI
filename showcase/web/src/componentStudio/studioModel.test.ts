import test from 'node:test';
import assert from 'node:assert/strict';
import { WEB_REGISTRY } from '../registry/webRegistry';
import { MOTION_PRIMITIVES_BY_ID } from '../motionPrimitives/motionPrimitivesRegistry';
import {
  STUDIO_BRAND_PRESETS,
  STUDIO_SCHEMA_VERSION,
  clampNumber,
  createDefaultStudioConfig,
  getItemStudioSchema,
  migrateStudioConfig,
  normalizeHexColor,
  normalizeStudioValues,
  sanitizeSafeUrl,
} from './studioSchema';
import {
  deleteNamedPreset,
  getPresetsForItem,
  parsePresetsStore,
  renameNamedPreset,
  restoreSavedPreset,
  saveNamedPreset,
} from './studioStorage';
import {
  buildLicenseHeader,
  escapeCssValue,
  escapeHtml,
  escapeJsxText,
  exportHtmlCss,
  exportReactTsx,
} from './studioExporters';

test('STUDIO_BRAND_PRESETS only contains real registered repo presets (no Mandab)', () => {
  const ids = STUDIO_BRAND_PRESETS.map((p) => p.id);
  assert.ok(ids.includes('kayan-default'));
  assert.ok(ids.includes('web-reference'));
  assert.ok(ids.includes('ds-kayan-base'));
  assert.ok(ids.includes('ds-commerce'));
  assert.ok(ids.includes('ds-dashboard'));
  assert.equal(ids.some((id) => id.includes('mandab')), false);
});

test('sanitizeSafeUrl strictly blocks javascript:, data:, vbscript:, and protocol-relative URLs', () => {
  assert.equal(sanitizeSafeUrl('javascript:alert(1)'), '');
  assert.equal(sanitizeSafeUrl('JAVASCRIPT:alert(1)'), '');
  assert.equal(sanitizeSafeUrl('data:image/svg+xml,<svg/>'), '');
  assert.equal(sanitizeSafeUrl('vbscript:msgbox(1)'), '');
  assert.equal(sanitizeSafeUrl('//evil.example/a.png'), '');
  assert.equal(sanitizeSafeUrl('https://example.com/photo.png'), 'https://example.com/photo.png');
  assert.equal(sanitizeSafeUrl('/assets/preview.png'), '/assets/preview.png');
  assert.equal(sanitizeSafeUrl(''), '');
});

test('normalizeHexColor and clampNumber validate bounds safely', () => {
  assert.equal(normalizeHexColor('#abc'), '#AABBCC');
  assert.equal(normalizeHexColor('#1f3b22'), '#1F3B22');
  assert.equal(normalizeHexColor('red'), undefined);
  assert.equal(normalizeHexColor('url(javascript:alert(1))'), undefined);
  assert.equal(clampNumber(9999, 0, 800, 0), 800);
  assert.equal(clampNumber(-50, 0, 800, 0), 0);
  assert.equal(clampNumber('not-a-number', 0, 800, 120), 120);
});

test('escapers neutralize HTML/JSX/CSS special characters', () => {
  assert.equal(escapeJsxText('<script>{alert(1)}</script>'), '&lt;script&gt;&#123;alert(1)&#125;&lt;/script&gt;');
  assert.equal(escapeHtml('"<img src=x onerror=alert(1)>"'), '&quot;&lt;img src=x onerror=alert(1)&gt;&quot;');
  assert.equal(escapeCssValue('red; background:url(x) {}'), 'red background:url(x)');
});

test('button schema, preview values, and TSX/HTML exports stay in parity', () => {
  const entry = WEB_REGISTRY.byId.get('button');
  assert.ok(entry);
  const schema = getItemStudioSchema(entry);
  assert.deepEqual(schema.availableTabs, ['content', 'design', 'states', 'code']);
  assert.ok(schema.supportedExportFormats.includes('tsx'));
  assert.ok(schema.supportedExportFormats.includes('html-css'));

  const cfg = createDefaultStudioConfig(entry, schema);
  cfg.values = normalizeStudioValues(
    {
      label: 'تأكيد الطلب <الآن>',
      loadingText: 'جارٍ التأكيد...',
      icon: 'check',
      variant: 'danger',
      size: 'lg',
      loading: true,
      disabled: false,
      fullWidth: true,
    },
    schema,
  );
  cfg.design = { primaryColor: '#1D4ED8', radiusPx: 20 };

  const tsx = exportReactTsx(entry, cfg, schema);
  assert.match(tsx.code, /KayanButton/);
  assert.match(tsx.code, /KayanIcon/);
  assert.match(tsx.code, /variant="danger"/);
  assert.match(tsx.code, /size="lg"/);
  assert.match(tsx.code, /loading/);
  assert.match(tsx.code, /loadingText="جارٍ التأكيد\.\.\."/);
  assert.match(tsx.code, /fullWidth/);
  assert.match(tsx.code, /&lt;الآن&gt;/);
  assert.match(tsx.code, /--k-color-primary": "#1D4ED8"/);
  assert.match(tsx.code, /PROPRIETARY_NOTICE\.md/);
  // Transient flags must never leak into export
  assert.equal(tsx.code.includes('hoverPreview'), false);
  assert.equal(tsx.code.includes('replayKey'), false);

  const html = exportHtmlCss(entry, cfg, false);
  assert.match(html.code, /kayan-btn--danger/);
  assert.match(html.code, /aria-busy="true"/);
  assert.match(html.code, /#1D4ED8/);
  assert.match(html.code, /--k-radius-md: 20px/);
});

test('card export strips unsafe image URLs and preserves real metadata', () => {
  const entry = WEB_REGISTRY.byId.get('card');
  assert.ok(entry);
  const schema = getItemStudioSchema(entry);
  const cfg = createDefaultStudioConfig(entry, schema);
  cfg.values = normalizeStudioValues(
    {
      badge: 'جديد',
      title: 'بطاقة منتج "كيان"',
      description: 'وصف\nمتعدد الأسطر',
      price: '240 ر.س',
      actionLabel: 'اشترِ الآن',
      imageUrl: 'javascript:alert(1)',
      variant: 'elevated',
      padding: 'lg',
    },
    schema,
  );
  assert.equal(cfg.values.imageUrl, '');

  const tsx = exportReactTsx(entry, cfg, schema);
  assert.equal(tsx.code.includes('javascript:'), false);
  assert.match(tsx.code, /variant="elevated"/);
  assert.match(tsx.code, /padding="lg"/);
  assert.match(tsx.code, /240 ر\.س/);
  assert.match(tsx.code, /اشترِ الآن/);

  const html = exportHtmlCss(entry, cfg, false);
  assert.equal(html.code.includes('<img'), false);
  assert.match(html.code, /&quot;كيان&quot;/);
});

test('reveal motion item exposes motion tab and exports reduced-motion-safe HTML/CSS/JS', () => {
  const entry = WEB_REGISTRY.byId.get('reveal');
  assert.ok(entry);
  const schema = getItemStudioSchema(entry);
  assert.ok(schema.availableTabs.includes('motion'));
  assert.ok(schema.supportedExportFormats.includes('html-css-js'));

  const cfg = createDefaultStudioConfig(entry, schema);
  cfg.values = normalizeStudioValues({ title: 'عنوان متحرك', direction: 'scale', delay: 250 }, schema);
  cfg.motion.reducedMotion = true;

  const tsx = exportReactTsx(entry, cfg, schema);
  assert.match(tsx.code, /direction="scale"/);
  assert.match(tsx.code, /delay=\{250\}/);
  assert.match(tsx.code, /prefers-reduced-motion/);

  const htmlJs = exportHtmlCss(entry, cfg, true);
  assert.match(htmlJs.code, /IntersectionObserver/);
  assert.match(htmlJs.code, /250ms/);
  assert.match(htmlJs.code, /prefers-reduced-motion/);
});

test('multi-preset save, isolate per item, rename, delete, and migrate cleanly', () => {
  const btnEntry = WEB_REGISTRY.byId.get('button');
  const cardEntry = WEB_REGISTRY.byId.get('card');
  assert.ok(btnEntry && cardEntry);

  const btnCfg = createDefaultStudioConfig(btnEntry);
  btnCfg.values.label = 'نسخة أ';
  const cardCfg = createDefaultStudioConfig(cardEntry);
  cardCfg.values.title = 'بطاقة محفوظة';

  let store = {};
  const saved1 = saveNamedPreset(store, 'button', 'إعداد رئيسي', btnCfg, '2026-01-01T00:00:00.000Z', 'p1');
  store = saved1.store;
  btnCfg.values.label = 'نسخة ب';
  const saved2 = saveNamedPreset(store, 'button', 'إعداد ثانوي', btnCfg, '2026-01-02T00:00:00.000Z', 'p2');
  store = saved2.store;
  const savedCard = saveNamedPreset(store, 'card', 'بطاقة خاصة', cardCfg, '2026-01-03T00:00:00.000Z', 'c1');
  store = savedCard.store;

  assert.equal(getPresetsForItem(store, 'button').length, 2);
  assert.equal(getPresetsForItem(store, 'card').length, 1);

  store = renameNamedPreset(store, 'button', 'p1', 'إعداد معتمد');
  assert.equal(getPresetsForItem(store, 'button').find((p) => p.id === 'p1')?.name, 'إعداد معتمد');

  const restored = restoreSavedPreset(
    getPresetsForItem(store, 'button').find((p) => p.id === 'p1')!,
    btnEntry,
  );
  assert.equal(restored.schemaVersion, STUDIO_SCHEMA_VERSION);
  assert.equal(restored.values.label, 'نسخة أ');

  // Corrupt JSON recovers safely
  assert.deepEqual(parsePresetsStore('{bad json'), {});

  // Cross-item mismatch falls back safely to defaults
  const mismatched = migrateStudioConfig(
    { itemId: 'card', values: { label: 'تسريب' } },
    btnEntry,
  );
  assert.equal(mismatched.itemId, 'button');
  assert.notEqual(mismatched.values.label, 'تسريب');

  store = deleteNamedPreset(store, 'button', 'p1');
  assert.equal(getPresetsForItem(store, 'button').length, 1);
  assert.equal(getPresetsForItem(store, 'card').length, 1);
});

test('license header distinguishes proprietary Kayan assets from external upstream items', () => {
  const internalEntry = WEB_REGISTRY.byId.get('button');
  const externalEntry = MOTION_PRIMITIVES_BY_ID.get('mp-morphing-dialog');
  assert.ok(internalEntry);
  assert.ok(externalEntry);

  const internalHeader = buildLicenseHeader(internalEntry, 'tsx');
  assert.match(internalHeader, /Kayan Soft/);
  assert.match(internalHeader, /PROPRIETARY_NOTICE\.md/);

  const externalHeader = buildLicenseHeader(externalEntry, 'tsx');
  assert.match(externalHeader, /External \/ Upstream Material/);
  assert.match(externalHeader, /MIT/i);
});
