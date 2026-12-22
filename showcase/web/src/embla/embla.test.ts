import assert from 'node:assert/strict';
import test from 'node:test';
import Autoplay from 'embla-carousel-autoplay';
import AutoScroll from 'embla-carousel-auto-scroll';
import AutoHeight from 'embla-carousel-auto-height';
import ClassNames from 'embla-carousel-class-names';
import Fade from 'embla-carousel-fade';
import { EMBLA_CATALOG, EMBLA_CATEGORIES } from './emblaCatalog';
import { numberWithinRange } from './emblaControls';
import {
  CIRCLE_DEGREES,
  IN_VIEW_DEGREES,
  WHEEL_RADIUS,
  isInWheelView,
} from './EmblaAdvancedCarousels';
import { buildEmblaHash, parseHashRoute } from '../routing/router';

test('EMBLA_CATALOG exposes all 23 unique unsimplified components across 4 categories', () => {
  assert.equal(EMBLA_CATALOG.length, 23);
  const uniqueIds = new Set(EMBLA_CATALOG.map((item) => item.id));
  assert.equal(uniqueIds.size, 23);

  const counts = EMBLA_CATALOG.reduce<Record<string, number>>((acc, item) => {
    acc[item.category] = (acc[item.category] ?? 0) + 1;
    return acc;
  }, {});

  assert.equal(counts.core, 8);
  assert.equal(counts.plugins, 6);
  assert.equal(counts.tweens, 3);
  assert.equal(counts.advanced, 6);
  assert.equal(EMBLA_CATEGORIES.length, 5);
});

test('all 5 official Embla plugins are installed, importable, and registered in catalog', () => {
  assert.equal(typeof Autoplay, 'function');
  assert.equal(typeof AutoScroll, 'function');
  assert.equal(typeof AutoHeight, 'function');
  assert.equal(typeof ClassNames, 'function');
  assert.equal(typeof Fade, 'function');

  const allPackages = new Set(EMBLA_CATALOG.flatMap((item) => item.packages));
  for (const pkg of [
    'embla-carousel',
    'embla-carousel-react',
    'embla-carousel-autoplay',
    'embla-carousel-auto-scroll',
    'embla-carousel-auto-height',
    'embla-carousel-class-names',
    'embla-carousel-fade',
  ]) {
    assert.ok(allPackages.has(pkg), `Missing package ${pkg} in EMBLA_CATALOG`);
  }
});

test('Embla tween and 3D iOS wheel picker math helpers compute accurate bounds', () => {
  assert.equal(numberWithinRange(-5, 0, 1), 0);
  assert.equal(numberWithinRange(0.45, 0, 1), 0.45);
  assert.equal(numberWithinRange(1.8, 0, 1), 1);

  assert.equal(CIRCLE_DEGREES, 360);
  assert.equal(IN_VIEW_DEGREES, 80);
  assert.ok(WHEEL_RADIUS > 80 && WHEEL_RADIUS < 120);
  assert.equal(isInWheelView(100, 130), true);
  assert.equal(isInWheelView(100, 220), false);
});

test('router parses and builds #/embla route without disturbing existing routes', () => {
  assert.equal(buildEmblaHash(), '#/embla');
  assert.deepEqual(parseHashRoute('#/embla'), { view: 'embla' });
  assert.deepEqual(parseHashRoute('#/studio'), { view: 'gallery', section: 'all' });
  assert.deepEqual(parseHashRoute('#/gallery'), { view: 'gallery', section: 'all' });
});
