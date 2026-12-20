import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  computeCardStaggerMs,
  getGalleryMotionProfile,
  hasMeaningfulGalleryMotion,
  shouldCardAutoplay,
} from './galleryMotionModel';

test('static presentation components do not receive decorative gallery motion', () => {
  const staticIds = [
    'card',
    'metric-card',
    'adaptive-grid',
    'sheet',
    'glass',
    'gradient',
    'mesh',
    'kayan-icons',
    'rvios-hero',
    'rvios-trust-metrics',
    'rvios-service-list',
    'rvios-product-showcase',
    'rvios-testimonial',
    'rvios-whatsapp-cta',
    'fluid-morph-dialog',
  ];

  for (const id of staticIds) {
    assert.equal(
      hasMeaningfulGalleryMotion(id),
      false,
      `Expected ${id} to stay static without decorative motion`,
    );
    assert.equal(getGalleryMotionProfile(id).kind, 'static');
  }
});

test('meaningful motion components are classified with safe autoplay profiles', () => {
  const animatedIds = [
    'button',
    'field',
    'state-panel',
    'skeleton',
    'adaptive-navigation',
    'reveal',
    'stagger',
    'animated-border',
    'interactive-tilt',
    'rvios-service-rail',
    'fluid-shape-morph',
    'fluid-morph-button',
    'fluid-copy-morph',
    'fluid-spring-switch',
    'fluid-dashboard',
    'fluid-progress-ring',
    'fluid-word-cycle',
    'fluid-pet',
  ];

  for (const id of animatedIds) {
    assert.equal(
      hasMeaningfulGalleryMotion(id),
      true,
      `Expected ${id} to enable meaningful motion autoplay`,
    );
  }
});

test('shouldCardAutoplay pauses when offscreen, tab hidden, paused, or reduced motion', () => {
  const base = {
    hasMotion: true,
    globalPaused: false,
    cardPaused: false,
    prefersReducedMotion: false,
    isVisible: true,
    isDocumentVisible: true,
  };

  assert.equal(shouldCardAutoplay(base), true);
  assert.equal(shouldCardAutoplay({ ...base, hasMotion: false }), false);
  assert.equal(shouldCardAutoplay({ ...base, isVisible: false }), false);
  assert.equal(shouldCardAutoplay({ ...base, isDocumentVisible: false }), false);
  assert.equal(shouldCardAutoplay({ ...base, globalPaused: true }), false);
  assert.equal(shouldCardAutoplay({ ...base, cardPaused: true }), false);
  assert.equal(shouldCardAutoplay({ ...base, prefersReducedMotion: true }), false);
});

test('computeCardStaggerMs staggers visible cards across columns deterministically', () => {
  const offsets = [0, 1, 2, 3, 4, 5].map((i) => computeCardStaggerMs(i));
  assert.equal(new Set(offsets).size, 6);
  assert.equal(offsets[0] < offsets[1] && offsets[1] < offsets[2], true);
  assert.equal(computeCardStaggerMs(6), offsets[0]);
});

test('glass web app icon assets and manifest are wired inside showcase/web', () => {
  const publicDir = path.resolve(process.cwd(), 'showcase/web/public');
  const indexHtmlPath = path.resolve(process.cwd(), 'showcase/web/index.html');

  assert.equal(fs.existsSync(path.join(publicDir, 'favicon.svg')), true);
  assert.equal(fs.existsSync(path.join(publicDir, 'manifest.webmanifest')), true);
  assert.equal(fs.existsSync(path.join(publicDir, 'icons/favicon-32x32.png')), true);
  assert.equal(fs.existsSync(path.join(publicDir, 'icons/apple-touch-icon.png')), true);
  assert.equal(fs.existsSync(path.join(publicDir, 'icons/icon-192.png')), true);
  assert.equal(fs.existsSync(path.join(publicDir, 'icons/icon-512.png')), true);

  const manifest = JSON.parse(
    fs.readFileSync(path.join(publicDir, 'manifest.webmanifest'), 'utf8'),
  ) as { dir: string; lang: string; icons: Array<{ src: string }> };
  assert.equal(manifest.dir, 'rtl');
  assert.equal(manifest.lang, 'ar');
  assert.ok(manifest.icons.some((i) => i.src === '/icons/icon-512.png'));

  const html = fs.readFileSync(indexHtmlPath, 'utf8');
  assert.ok(html.includes('href="/favicon.svg"'));
  assert.ok(html.includes('href="/icons/apple-touch-icon.png"'));
  assert.ok(html.includes('href="/manifest.webmanifest"'));
});
