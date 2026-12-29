// Pure deterministic calculation & table logic for Kayan UI Phase 4 (Data & Charts)
// All functions are pure and unit-tested with node:test.

export interface AnalyticsPoint {
  label: string;
  revenue: number;
  expenses: number;
  orders: number;
}

export interface DataZoomResult<T> {
  items: T[];
  startIdx: number;
  endIdx: number;
}

export function sliceDataZoomWindow<T>(
  series: readonly T[],
  startPct: number,
  endPct: number,
  minItems = 3,
): DataZoomResult<T> {
  if (series.length === 0) return { items: [], startIdx: 0, endIdx: 0 };
  const clampedStart = Math.max(0, Math.min(100, startPct));
  const clampedEnd = Math.max(clampedStart, Math.min(100, endPct));
  const maxIdx = series.length - 1;
  let startIdx = Math.round((clampedStart / 100) * maxIdx);
  let endIdx = Math.round((clampedEnd / 100) * maxIdx);
  const targetMin = Math.min(minItems, series.length);
  if (endIdx - startIdx + 1 < targetMin) {
    endIdx = Math.min(maxIdx, startIdx + targetMin - 1);
    startIdx = Math.max(0, endIdx - targetMin + 1);
  }
  return {
    items: series.slice(startIdx, endIdx + 1),
    startIdx,
    endIdx,
  };
}

export interface GaugeArcMetrics {
  value: number;
  percent: number;
  circumference: number;
  arcLength: number;
  dashOffset: number;
  angleDeg: number;
}

export function computeGaugeArc(
  rawValue: number,
  min = 0,
  max = 100,
  radius = 62,
  sweepDeg = 240,
): GaugeArcMetrics {
  const safeSpan = max - min || 1;
  const value = Math.max(min, Math.min(max, Number.isFinite(rawValue) ? rawValue : min));
  const percent = (value - min) / safeSpan;
  const circumference = 2 * Math.PI * radius;
  const arcLength = circumference * (sweepDeg / 360);
  const dashOffset = arcLength * (1 - percent);
  const startAngle = -sweepDeg / 2;
  const angleDeg = startAngle + percent * sweepDeg;
  return { value, percent, circumference, arcLength, dashOffset, angleDeg };
}

export function buildSmoothLinePath(
  points: ReadonlyArray<{ x: number; y: number }>,
  smooth = true,
): string {
  if (points.length === 0) return '';
  if (points.length === 1) return `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  if (!smooth) {
    return points
      .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
      .join(' ');
  }
  let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i];
    const p1 = points[i + 1];
    const cx = (p0.x + p1.x) / 2;
    d += ` C ${cx.toFixed(1)} ${p0.y.toFixed(1)}, ${cx.toFixed(1)} ${p1.y.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
  }
  return d;
}

export function formatArNumber(value: number): string {
  return new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 1,
  }).format(Number.isFinite(value) ? value : 0);
}

export function formatCurrencySAR(value: number): string {
  return `${new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 0,
  }).format(Math.round(Number.isFinite(value) ? value : 0))} ر.س`;
}

// --- 2. Enterprise Data Table ---
export type InvoiceStatus = 'paid' | 'pending' | 'overdue';
export type SortDirection = 'asc' | 'desc';

export interface EnterpriseRow {
  id: string;
  account: string;
  city: string;
  category: 'عملاء' | 'موردون' | 'شركاء';
  amount: number;
  status: InvoiceStatus;
  dueDate: string;
  growthPct: number;
}

export type SortableColumn = 'account' | 'city' | 'amount' | 'dueDate' | 'growthPct';

export interface SortSpec {
  column: SortableColumn;
  direction: SortDirection;
}

export interface TableQueryParams {
  rows: readonly EnterpriseRow[];
  search: string;
  statusFilter: InvoiceStatus | 'all';
  categoryFilter: EnterpriseRow['category'] | 'all';
  sorts: readonly SortSpec[];
  page: number;
  pageSize: number;
}

export interface TableQueryResult {
  filteredTotal: number;
  totalPages: number;
  currentPage: number;
  pageRows: EnterpriseRow[];
  filteredSum: number;
}

export function queryEnterpriseRows(params: TableQueryParams): TableQueryResult {
  const q = params.search.trim().toLowerCase();
  const filtered = params.rows.filter((row) => {
    if (params.statusFilter !== 'all' && row.status !== params.statusFilter) return false;
    if (params.categoryFilter !== 'all' && row.category !== params.categoryFilter) return false;
    if (q) {
      const hay = `${row.id} ${row.account} ${row.city} ${row.category} ${row.dueDate}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const sorted = [...filtered].sort((a, b) => {
    for (const sort of params.sorts) {
      const mul = sort.direction === 'asc' ? 1 : -1;
      const av = a[sort.column];
      const bv = b[sort.column];
      if (typeof av === 'number' && typeof bv === 'number') {
        if (av !== bv) return (av - bv) * mul;
      } else {
        const cmp = String(av).localeCompare(String(bv), 'ar');
        if (cmp !== 0) return cmp * mul;
      }
    }
    return 0;
  });

  const filteredSum = sorted.reduce((acc, r) => acc + r.amount, 0);
  const safePageSize = Math.max(1, params.pageSize);
  const totalPages = Math.max(1, Math.ceil(sorted.length / safePageSize));
  const currentPage = Math.max(1, Math.min(totalPages, params.page));
  const start = (currentPage - 1) * safePageSize;

  return {
    filteredTotal: sorted.length,
    totalPages,
    currentPage,
    pageRows: sorted.slice(start, start + safePageSize),
    filteredSum,
  };
}

// --- 3. Composed Area & Bar Chart ---
export interface ComposedPoint {
  label: string;
  revenue: number;
  expenses: number;
  net: number;
}

export function computeComposedSeriesMax(
  points: readonly ComposedPoint[],
  visible: { revenue: boolean; expenses: boolean; net: boolean },
): number {
  let max = 0;
  for (const pt of points) {
    if (visible.revenue) max = Math.max(max, pt.revenue);
    if (visible.expenses) max = Math.max(max, pt.expenses);
    if (visible.net) max = Math.max(max, Math.abs(pt.net));
  }
  if (max <= 0) return 100;
  const magnitude = Math.pow(10, Math.floor(Math.log10(max)));
  return Math.ceil((max * 1.15) / (magnitude / 2)) * (magnitude / 2);
}

// --- 4. Heatmap & Brush Sparklines ---
export function computeHeatmapLevel(value: number, max: number): 0 | 1 | 2 | 3 | 4 {
  if (value <= 0 || max <= 0) return 0;
  const ratio = value / max;
  if (ratio < 0.25) return 1;
  if (ratio < 0.5) return 2;
  if (ratio < 0.75) return 3;
  return 4;
}

export interface BrushStats {
  startIdx: number;
  endIdx: number;
  count: number;
  avg: number;
  min: number;
  max: number;
  deltaPct: number;
}

export function computeBrushStats(
  values: readonly number[],
  rawStart: number,
  rawEnd: number,
): BrushStats {
  if (values.length === 0) {
    return { startIdx: 0, endIdx: 0, count: 0, avg: 0, min: 0, max: 0, deltaPct: 0 };
  }
  const s = Math.max(0, Math.min(values.length - 1, Math.min(rawStart, rawEnd)));
  const e = Math.max(0, Math.min(values.length - 1, Math.max(rawStart, rawEnd)));
  const slice = values.slice(s, e + 1);
  const sum = slice.reduce((a, b) => a + b, 0);
  const avg = sum / slice.length;
  const min = Math.min(...slice);
  const max = Math.max(...slice);
  const first = slice[0] || 0;
  const last = slice[slice.length - 1] || 0;
  const deltaPct = first === 0 ? 0 : ((last - first) / Math.abs(first)) * 100;
  return { startIdx: s, endIdx: e, count: slice.length, avg, min, max, deltaPct };
}

// --- 5. Sankey & Multi-Axis Radar ---
export interface RadarAxis {
  label: string;
  current: number;
  target: number;
}

export function computeRadarPolygonPoints(
  values: readonly number[],
  cx: number,
  cy: number,
  radius: number,
  maxVal = 100,
): string {
  const n = values.length;
  if (n < 3) return '';
  return values
    .map((val, idx) => {
      const angle = (Math.PI * 2 * idx) / n - Math.PI / 2;
      const ratio = Math.max(0, Math.min(1, val / (maxVal || 1)));
      const x = cx + Math.cos(angle) * radius * ratio;
      const y = cy + Math.sin(angle) * radius * ratio;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
}

export function buildSankeyRibbonPath(
  x0: number,
  y0Top: number,
  y0Bot: number,
  x1: number,
  y1Top: number,
  y1Bot: number,
): string {
  const midX = (x0 + x1) / 2;
  return [
    `M ${x0.toFixed(1)} ${y0Top.toFixed(1)}`,
    `C ${midX.toFixed(1)} ${y0Top.toFixed(1)}, ${midX.toFixed(1)} ${y1Top.toFixed(1)}, ${x1.toFixed(1)} ${y1Top.toFixed(1)}`,
    `L ${x1.toFixed(1)} ${y1Bot.toFixed(1)}`,
    `C ${midX.toFixed(1)} ${y1Bot.toFixed(1)}, ${midX.toFixed(1)} ${y0Bot.toFixed(1)}, ${x0.toFixed(1)} ${y0Bot.toFixed(1)}`,
    'Z',
  ].join(' ');
}

// --- 6. KPI & Uptime Tracker ---
export type UptimeDayStatus = 'operational' | 'degraded' | 'maintenance';

export interface UptimeDayEntry {
  dayIndex: number;
  dateLabel: string;
  uptimePct: number;
  latencyMs: number;
  status: UptimeDayStatus;
  noteAr: string;
}

export interface UptimeSummary {
  avgUptimePct: number;
  avgLatencyMs: number;
  incidentDays: number;
  operationalDays: number;
}

export function summarizeUptimeDays(days: readonly UptimeDayEntry[]): UptimeSummary {
  if (days.length === 0) {
    return { avgUptimePct: 100, avgLatencyMs: 0, incidentDays: 0, operationalDays: 0 };
  }
  const sumUptime = days.reduce((acc, d) => acc + d.uptimePct, 0);
  const sumLatency = days.reduce((acc, d) => acc + d.latencyMs, 0);
  const operationalDays = days.filter((d) => d.status === 'operational').length;
  const incidentDays = days.length - operationalDays;
  return {
    avgUptimePct: Number((sumUptime / days.length).toFixed(2)),
    avgLatencyMs: Math.round(sumLatency / days.length),
    incidentDays,
    operationalDays,
  };
}
