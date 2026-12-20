import test from 'node:test';
import assert from 'node:assert/strict';
import { WEB_REGISTRY } from '../registry/webRegistry';
import {
  ARTIFACT_TAXONOMY,
  REUSABLE_SECTIONS,
  RVIOS_CANONICAL_RECORDS,
  STOREFRONT_PATTERNS,
  TEMPLATE_FAMILIES,
  TEMPLATE_IDENTITY_PRESETS,
  getReusableSectionCode,
  resolveTemplateIdentityStyle,
} from './templatesModel';

test('Phase 07 distinguishes Section, Screen, Page, and Template explicitly', () => {
  const ids = ARTIFACT_TAXONOMY.map((t) => t.id);
  assert.deepEqual(ids, ['section', 'screen', 'page', 'template']);
});

test('Phase 07 provides interactive examples across all 3 required template families', () => {
  const families = TEMPLATE_FAMILIES.map((f) => f.id);
  assert.deepEqual(families, ['marketing', 'dashboard', 'commerce']);
  for (const fam of TEMPLATE_FAMILIES) {
    assert.ok(fam.pages.length >= 3, `${fam.id} should include multiple pages/screens`);
  }
});

test('Phase 07 enables all 8 existing RVIOS records under their exact canonical IDs', () => {
  assert.equal(RVIOS_CANONICAL_RECORDS.length, 8);
  const expected = [
    'rvios-hero',
    'rvios-service-rail',
    'rvios-trust-metrics',
    'rvios-service-list',
    'rvios-product-showcase',
    'rvios-process-timeline',
    'rvios-testimonial',
    'rvios-whatsapp-cta',
  ];
  assert.deepEqual(
    RVIOS_CANONICAL_RECORDS.map((r) => r.id),
    expected,
  );
  for (const id of expected) {
    const entry = WEB_REGISTRY.byId.get(id);
    assert.ok(entry, `RVIOS record ${id} must exist in single WEB_REGISTRY`);
    assert.equal(entry.previewStatus, 'live', `RVIOS record ${id} must have a live preview`);
  }
});

test('Phase 07 defines 8 distinct storefront patterns with unique IDs and distinguishing behaviors', () => {
  assert.equal(STOREFRONT_PATTERNS.length, 8);
  const ids = new Set(STOREFRONT_PATTERNS.map((p) => p.id));
  const kinds = new Set(STOREFRONT_PATTERNS.map((p) => p.demoKind));
  assert.equal(ids.size, 8);
  assert.equal(kinds.size, 8);
});

test('Phase 07 switching design identity updates scoped visual tokens without altering content', () => {
  assert.ok(TEMPLATE_IDENTITY_PRESETS.length >= 3);
  const styleA = resolveTemplateIdentityStyle('kayan-base', 'light');
  const styleB = resolveTemplateIdentityStyle('commerce-emerald', 'light');
  const styleC = resolveTemplateIdentityStyle('dashboard-obsidian', 'dark');
  assert.ok(styleA['--k-color-accent']);
  assert.ok(styleB['--k-color-accent']);
  assert.notEqual(styleA['--k-color-accent'], styleB['--k-color-accent']);
  assert.notEqual(styleA['--p7-radius'], styleB['--p7-radius']);
  assert.notEqual(styleA['--k-color-background'], styleC['--k-color-background']);
});

test('Phase 07 copying a reusable section returns only that standalone section snippet', () => {
  assert.ok(REUSABLE_SECTIONS.length >= 7);
  const heroSnippet = getReusableSectionCode('sec-hero-cta');
  assert.ok(heroSnippet && heroSnippet.includes('KayanHeroSection'));
  assert.ok(!heroSnippet.includes('KayanCheckoutSummarySection'));
  assert.ok(!heroSnippet.includes('KayanMetricsSection'));
});
