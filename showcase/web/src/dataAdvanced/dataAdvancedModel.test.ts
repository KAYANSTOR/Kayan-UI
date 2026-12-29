import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildSankeyRibbonPath,
  buildSmoothLinePath,
  computeBrushStats,
  computeComposedSeriesMax,
  computeGaugeArc,
  computeHeatmapLevel,
  computeRadarPolygonPoints,
  queryEnterpriseRows,
  sliceDataZoomWindow,
  summarizeUptimeDays,
  type EnterpriseRow,
  type UptimeDayEntry,
} from './dataAdvancedModel';

test('Phase 4: sliceDataZoomWindow clamps range and enforces minimum visible window', () => {
  const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  const full = sliceDataZoomWindow(arr, 0, 100, 3);
  assert.equal(full.items.length, 10);
  assert.equal(full.startIdx, 0);
  assert.equal(full.endIdx, 9);

  const clamped = sliceDataZoomWindow(arr, 50, 52, 3);
  assert.ok(clamped.items.length >= 3);
  assert.ok(clamped.endIdx <= 9);

  const empty = sliceDataZoomWindow([], 0, 100);
  assert.deepEqual(empty.items, []);
});

test('Phase 4: computeGaugeArc computes exact bounds and dash offsets', () => {
  const zero = computeGaugeArc(-10, 0, 100, 60, 240);
  assert.equal(zero.value, 0);
  assert.equal(zero.percent, 0);
  assert.equal(zero.dashOffset, zero.arcLength);

  const half = computeGaugeArc(50, 0, 100, 60, 240);
  assert.equal(half.percent, 0.5);
  assert.equal(half.angleDeg, 0);

  const full = computeGaugeArc(140, 0, 100, 60, 240);
  assert.equal(full.value, 100);
  assert.equal(full.dashOffset, 0);
});

test('Phase 4: queryEnterpriseRows supports search, filters, multi-column sort, and pagination', () => {
  const rows: EnterpriseRow[] = [
    { id: 'INV-1', account: 'شركة النخيل', city: 'الرياض', category: 'عملاء', amount: 12000, status: 'paid', dueDate: '2026-12-10', growthPct: 14 },
    { id: 'INV-2', account: 'مؤسسة أفق', city: 'جدة', category: 'موردون', amount: 8500, status: 'pending', dueDate: '2026-12-15', growthPct: -4 },
    { id: 'INV-3', account: 'متجر ريفان', city: 'الرياض', category: 'عملاء', amount: 12000, status: 'paid', dueDate: '2026-12-08', growthPct: 22 },
    { id: 'INV-4', account: 'مدار التقنية', city: 'عدن', category: 'شركاء', amount: 5000, status: 'overdue', dueDate: '2026-12-01', growthPct: 6 },
  ];

  const paid = queryEnterpriseRows({
    rows,
    search: '',
    statusFilter: 'paid',
    categoryFilter: 'all',
    sorts: [
      { column: 'amount', direction: 'desc' },
      { column: 'growthPct', direction: 'desc' },
    ],
    page: 1,
    pageSize: 10,
  });
  assert.equal(paid.filteredTotal, 2);
  assert.equal(paid.pageRows[0].id, 'INV-3');
  assert.equal(paid.filteredSum, 24000);

  const paged = queryEnterpriseRows({
    rows,
    search: '',
    statusFilter: 'all',
    categoryFilter: 'all',
    sorts: [{ column: 'amount', direction: 'asc' }],
    page: 2,
    pageSize: 2,
  });
  assert.equal(paged.totalPages, 2);
  assert.equal(paged.currentPage, 2);
  assert.equal(paged.pageRows.length, 2);
});

test('Phase 4: composed bounds, heatmap levels, brush stats, radar, sankey, and uptime summary', () => {
  const maxBound = computeComposedSeriesMax(
    [{ label: 'س1', revenue: 90, expenses: 40, net: 50 }],
    { revenue: true, expenses: false, net: true },
  );
  assert.ok(maxBound >= 90);

  assert.equal(computeHeatmapLevel(0, 100), 0);
  assert.equal(computeHeatmapLevel(10, 100), 1);
  assert.equal(computeHeatmapLevel(40, 100), 2);
  assert.equal(computeHeatmapLevel(65, 100), 3);
  assert.equal(computeHeatmapLevel(95, 100), 4);

  const stats = computeBrushStats([100, 120, 150, 200], 0, 3);
  assert.equal(stats.count, 4);
  assert.equal(stats.min, 100);
  assert.equal(stats.max, 200);
  assert.equal(stats.deltaPct, 100);

  const poly = computeRadarPolygonPoints([80, 90, 70, 85, 60, 95], 100, 100, 70);
  assert.equal(poly.split(' ').length, 6);

  const ribbon = buildSankeyRibbonPath(20, 10, 50, 180, 20, 60);
  assert.ok(ribbon.startsWith('M 20.0 10.0') && ribbon.endsWith('Z'));

  const smoothPath = buildSmoothLinePath(
    [{ x: 0, y: 10 }, { x: 50, y: 30 }],
    true,
  );
  assert.ok(smoothPath.includes('C '));

  const uptime: UptimeDayEntry[] = [
    { dayIndex: 1, dateLabel: '١ ديسمبر', uptimePct: 100, latencyMs: 110, status: 'operational', noteAr: 'مستقر' },
    { dayIndex: 2, dateLabel: '٢ ديسمبر', uptimePct: 98.4, latencyMs: 210, status: 'degraded', noteAr: 'تباطؤ مؤقت' },
  ];
  const summary = summarizeUptimeDays(uptime);
  assert.equal(summary.operationalDays, 1);
  assert.equal(summary.incidentDays, 1);
  assert.equal(summary.avgUptimePct, 99.2);
  assert.equal(summary.avgLatencyMs, 160);
});
