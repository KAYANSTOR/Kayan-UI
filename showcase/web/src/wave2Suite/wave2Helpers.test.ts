import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addUniqueTag,
  applyCompoundFilters,
  computeCandlestickStats,
  computeContrastRatio,
  computeTimelineProgress,
  formatBalanceTokens,
  formatHijriShort,
  generateDeterministicQrMatrix,
  hslToHex,
  normalizeHex6,
  parseCurrencyDigits,
  summarizeToolExpenses,
  type LedgerEntryRow,
} from './wave2Helpers';

test('formatBalanceTokens formats currency and splits digits with right-anchored keys', () => {
  const sar = formatBalanceTokens(12540.5, 'SAR');
  assert.equal(sar.formatted, '12,540.50');
  assert.equal(sar.tokens.filter((t) => t.isDigit).length, 7);
  assert.equal(sar.tokens[sar.tokens.length - 1].key, 'pos-0');

  const usd = formatBalanceTokens(1000, 'USD');
  assert.ok(usd.numericValue > 260 && usd.numericValue < 270);
});

test('computeCandlestickStats computes bounds, percentage delta, and moving average', () => {
  const stats = computeCandlestickStats([
    { label: 'سبت', open: 100, high: 110, low: 95, close: 108, volume: 40 },
    { label: 'أحد', open: 108, high: 120, low: 104, close: 116, volume: 65 },
    { label: 'إثنين', open: 116, high: 125, low: 112, close: 120, volume: 80 },
  ]);
  assert.equal(stats.minPrice, 95);
  assert.equal(stats.maxPrice, 125);
  assert.equal(stats.maxVolume, 80);
  assert.equal(stats.latestClose, 120);
  assert.equal(stats.changePct, 20);
  assert.equal(stats.maPoints.length, 3);
});

test('generateDeterministicQrMatrix produces stable 21x21 matrix with finder patterns', () => {
  const a = generateDeterministicQrMatrix('INV-2026-450', 21);
  const b = generateDeterministicQrMatrix('INV-2026-450', 21);
  const c = generateDeterministicQrMatrix('INV-2026-999', 21);

  assert.equal(a.length, 21);
  assert.equal(a[0].length, 21);
  assert.deepEqual(a, b);
  assert.notDeepEqual(a, c);
  assert.equal(a[3][3], true);
  assert.equal(a[0][0], true);
  assert.equal(a[7][0], false);
});

test('computeTimelineProgress clamps between 0 and 100', () => {
  assert.equal(computeTimelineProgress(0, 4), 0);
  assert.equal(computeTimelineProgress(1, 4), 33);
  assert.equal(computeTimelineProgress(3, 4), 100);
  assert.equal(computeTimelineProgress(9, 4), 100);
});

test('summarizeToolExpenses computes accurate total and percentage shares', () => {
  const summary = summarizeToolExpenses([
    { id: '1', label: 'سحابة', amount: 300 },
    { id: '2', label: 'تسويق', amount: 700 },
  ]);
  assert.equal(summary.total, 1000);
  assert.equal(summary.rows[0].pct, 30);
  assert.equal(summary.rows[1].pct, 70);
});

test('addUniqueTag and parseCurrencyDigits sanitize user input accurately', () => {
  const t1 = addUniqueTag(['عملاء'], '  موردون  ');
  assert.deepEqual(t1, ['عملاء', 'موردون']);
  const t2 = addUniqueTag(t1, 'موردون');
  assert.equal(t2.length, 2);
  assert.equal(parseCurrencyDigits('1,450.50 ر.س'), 1450.5);
  assert.equal(parseCurrencyDigits('abc'), 0);
});

test('color helpers compute valid normalized hex, HSL conversion, and WCAG contrast ratio', () => {
  assert.equal(normalizeHex6('#0f0'), '#00FF00');
  assert.equal(normalizeHex6('bad'), null);
  assert.equal(hslToHex(0, 100, 50), '#FF0000');
  const ratio = computeContrastRatio('#D0FF00', '#0F1113');
  assert.ok(ratio >= 15, `Expected high contrast for lime on charcoal, got ${ratio}`);
});

test('formatHijriShort returns a non-empty localized Arabic date string', () => {
  const text = formatHijriShort(new Date('2026-12-29T12:00:00Z'));
  assert.ok(text.length > 4);
});

test('applyCompoundFilters supports AND and OR combinators accurately', () => {
  const rows: LedgerEntryRow[] = [
    { id: '1', party: 'شركة النخبة', status: 'مكتمل', type: 'تحصيل', amount: 4500 },
    { id: '2', party: 'متجر الرواد', status: 'معلّق', type: 'تحصيل', amount: 1200 },
    { id: '3', party: 'مؤسسة السحاب', status: 'متأخر', type: 'مصروف', amount: 3000 },
  ];

  const andRes = applyCompoundFilters(
    rows,
    [
      { id: 'r1', field: 'type', op: 'equals', value: 'تحصيل' },
      { id: 'r2', field: 'amount', op: 'gte', value: '2000' },
    ],
    'AND',
  );
  assert.deepEqual(andRes.map((r) => r.id), ['1']);

  const orRes = applyCompoundFilters(
    rows,
    [
      { id: 'r1', field: 'status', op: 'equals', value: 'متأخر' },
      { id: 'r2', field: 'party', op: 'contains', value: 'الرواد' },
    ],
    'OR',
  );
  assert.deepEqual(orRes.map((r) => r.id), ['2', '3']);
});
