export type CurrencyCode = 'SAR' | 'USD' | 'AED';

export interface BalanceToken {
  key: string;
  char: string;
  isDigit: boolean;
  digit: number;
}

export interface CurrencyMeta {
  code: CurrencyCode;
  symbolAr: string;
  rateFromSar: number;
}

export const CURRENCIES: Record<CurrencyCode, CurrencyMeta> = {
  SAR: { code: 'SAR', symbolAr: 'ر.س', rateFromSar: 1 },
  USD: { code: 'USD', symbolAr: '$', rateFromSar: 0.2666 },
  AED: { code: 'AED', symbolAr: 'د.إ', rateFromSar: 0.9793 },
};

/**
 * Formats a SAR base amount into the requested currency and splits it into
 * stable digit/separator tokens so each digit drum can animate independently.
 */
export function formatBalanceTokens(
  amountSar: number,
  currency: CurrencyCode,
): { formatted: string; numericValue: number; tokens: BalanceToken[] } {
  const meta = CURRENCIES[currency];
  const converted = Math.max(0, Math.round(amountSar * meta.rateFromSar * 100) / 100);
  const formatted = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(converted);

  const chars = formatted.split('');
  const tokens: BalanceToken[] = chars.map((ch, idx) => {
    const isDigit = ch >= '0' && ch <= '9';
    return {
      key: `pos-${chars.length - 1 - idx}`,
      char: ch,
      isDigit,
      digit: isDigit ? Number(ch) : -1,
    };
  });

  return { formatted, numericValue: converted, tokens };
}

export interface CandlePoint {
  label: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface CandlestickStats {
  minPrice: number;
  maxPrice: number;
  maxVolume: number;
  latestClose: number;
  changePct: number;
  maPoints: number[];
}

export function computeCandlestickStats(candles: readonly CandlePoint[]): CandlestickStats {
  if (candles.length === 0) {
    return {
      minPrice: 0,
      maxPrice: 1,
      maxVolume: 1,
      latestClose: 0,
      changePct: 0,
      maPoints: [],
    };
  }

  let minPrice = Infinity;
  let maxPrice = -Infinity;
  let maxVolume = 1;

  for (const c of candles) {
    if (c.low < minPrice) minPrice = c.low;
    if (c.high > maxPrice) maxPrice = c.high;
    if (c.volume > maxVolume) maxVolume = c.volume;
  }

  if (maxPrice === minPrice) {
    maxPrice = minPrice + 1;
  }

  const firstOpen = candles[0].open || 1;
  const latestClose = candles[candles.length - 1].close;
  const changePct = Math.round(((latestClose - firstOpen) / firstOpen) * 1000) / 10;

  const maPoints = candles.map((_, idx) => {
    const start = Math.max(0, idx - 2);
    const slice = candles.slice(start, idx + 1);
    const avg = slice.reduce((sum, item) => sum + item.close, 0) / slice.length;
    return Math.round(avg * 100) / 100;
  });

  return {
    minPrice,
    maxPrice,
    maxVolume,
    latestClose,
    changePct,
    maPoints,
  };
}

/**
 * Generates a deterministic QR-like 21x21 boolean matrix with authentic
 * 7x7 finder patterns in three corners and hash-seeded data modules.
 */
export function generateDeterministicQrMatrix(payload: string, size = 21): boolean[][] {
  const n = Math.max(15, Math.min(29, size));
  const grid: boolean[][] = Array.from({ length: n }, () => Array<boolean>(n).fill(false));
  const reserved: boolean[][] = Array.from({ length: n }, () => Array<boolean>(n).fill(false));

  const placeFinder = (row0: number, col0: number) => {
    for (let r = -1; r <= 7; r++) {
      for (let c = -1; c <= 7; c++) {
        const rr = row0 + r;
        const cc = col0 + c;
        if (rr < 0 || rr >= n || cc < 0 || cc >= n) continue;
        reserved[rr][cc] = true;
        const inside = r >= 0 && r <= 6 && c >= 0 && c <= 6;
        if (!inside) {
          grid[rr][cc] = false;
        } else {
          const onOuter = r === 0 || r === 6 || c === 0 || c === 6;
          const onCore = r >= 2 && r <= 4 && c >= 2 && c <= 4;
          grid[rr][cc] = onOuter || onCore;
        }
      }
    }
  };

  placeFinder(0, 0);
  placeFinder(0, n - 7);
  placeFinder(n - 7, 0);

  for (let i = 8; i < n - 8; i++) {
    reserved[6][i] = true;
    grid[6][i] = i % 2 === 0;
    reserved[i][6] = true;
    grid[i][6] = i % 2 === 0;
  }

  let hash = 2166136261;
  const text = payload.trim() || 'KAYAN-PAY';
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619) >>> 0;
  }

  let state = hash || 0x9e3779b9;
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (reserved[r][c]) continue;
      state = (Math.imul(state ^ (r * 31 + c * 17), 1664525) + 1013904223) >>> 0;
      grid[r][c] = (state & 3) === 0 || (state & 7) === 5;
    }
  }

  return grid;
}

export function computeTimelineProgress(activeIndex: number, totalSteps: number): number {
  if (totalSteps <= 1) return 100;
  const clamped = Math.max(0, Math.min(totalSteps - 1, activeIndex));
  return Math.round((clamped / (totalSteps - 1)) * 100);
}

export interface ExpenseSlice {
  id: string;
  label: string;
  amount: number;
}

export function summarizeToolExpenses(items: readonly ExpenseSlice[]): {
  total: number;
  rows: Array<ExpenseSlice & { pct: number }>;
} {
  const total = items.reduce((sum, item) => sum + Math.max(0, item.amount), 0);
  const safeTotal = total || 1;
  return {
    total,
    rows: items.map((item) => ({
      ...item,
      pct: Math.round((Math.max(0, item.amount) / safeTotal) * 100),
    })),
  };
}

/* -------------------------------------------------------------------------- */
/* Wave 2 — Batches 2 & 3 Pure Helpers                                        */
/* -------------------------------------------------------------------------- */

export function sanitizeTagLabel(raw: string): string {
  return raw.replace(/\s+/g, ' ').trim().slice(0, 24);
}

export function addUniqueTag(tags: readonly string[], raw: string, max = 6): string[] {
  const clean = sanitizeTagLabel(raw);
  if (!clean || tags.length >= max) return [...tags];
  if (tags.some((t) => t.toLowerCase() === clean.toLowerCase())) return [...tags];
  return [...tags, clean];
}

export function parseCurrencyDigits(raw: string): number {
  const cleaned = raw.replace(/[^\d.]/g, '');
  const num = Number.parseFloat(cleaned);
  return Number.isFinite(num) && num >= 0 ? Math.round(num * 100) / 100 : 0;
}

export function formatHijriShort(date: Date): string {
  try {
    return new Intl.DateTimeFormat('ar-SA-u-ca-islamic', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(date);
  } catch {
    return date.toISOString().slice(0, 10);
  }
}

export function formatGregorianShort(date: Date): string {
  try {
    return new Intl.DateTimeFormat('ar-SA', {
      day: 'numeric',
      month: 'short',
    }).format(date);
  } catch {
    return date.toISOString().slice(5, 10);
  }
}

export function isValidHexColor(hex: string): boolean {
  return /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(hex.trim());
}

export function normalizeHex6(hex: string): string | null {
  const t = hex.trim();
  if (!isValidHexColor(t)) return null;
  if (t.length === 4) {
    return `#${t[1]}${t[1]}${t[2]}${t[2]}${t[3]}${t[3]}`.toUpperCase();
  }
  return t.toUpperCase();
}

export function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const norm = normalizeHex6(hex);
  if (!norm) return null;
  return {
    r: Number.parseInt(norm.slice(1, 3), 16),
    g: Number.parseInt(norm.slice(3, 5), 16),
    b: Number.parseInt(norm.slice(5, 7), 16),
  };
}

function relativeLuminance({ r, g, b }: { r: number; g: number; b: number }): number {
  const chan = (v: number) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * chan(r) + 0.7152 * chan(g) + 0.0722 * chan(b);
}

export function computeContrastRatio(hexA: string, hexB: string): number {
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  if (!a || !b) return 1;
  const la = relativeLuminance(a);
  const lb = relativeLuminance(b);
  const lighter = Math.max(la, lb);
  const darker = Math.min(la, lb);
  return Math.round(((lighter + 0.05) / (darker + 0.05)) * 100) / 100;
}

export function hslToHex(h: number, s: number, l: number): string {
  const hh = ((h % 360) + 360) % 360;
  const ss = Math.max(0, Math.min(100, s)) / 100;
  const ll = Math.max(0, Math.min(100, l)) / 100;
  const c = (1 - Math.abs(2 * ll - 1)) * ss;
  const x = c * (1 - Math.abs(((hh / 60) % 2) - 1));
  const m = ll - c / 2;
  let r = 0;
  let g = 0;
  let b = 0;
  if (hh < 60) [r, g, b] = [c, x, 0];
  else if (hh < 120) [r, g, b] = [x, c, 0];
  else if (hh < 180) [r, g, b] = [0, c, x];
  else if (hh < 240) [r, g, b] = [0, x, c];
  else if (hh < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  const toHex = (n: number) => Math.round((n + m) * 255).toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}

export type FilterField = 'party' | 'status' | 'type' | 'amount';
export type FilterOp = 'contains' | 'equals' | 'gte' | 'lte';
export type FilterCombinator = 'AND' | 'OR';

export interface CompoundFilterRule {
  id: string;
  field: FilterField;
  op: FilterOp;
  value: string;
}

export interface LedgerEntryRow {
  id: string;
  party: string;
  status: 'مكتمل' | 'معلّق' | 'متأخر';
  type: 'تحصيل' | 'مصروف';
  amount: number;
}

export function evaluateFilterRule(row: LedgerEntryRow, rule: CompoundFilterRule): boolean {
  const val = rule.value.trim();
  if (!val) return true;

  if (rule.field === 'amount') {
    const threshold = Number.parseFloat(val);
    if (!Number.isFinite(threshold)) return true;
    if (rule.op === 'gte') return row.amount >= threshold;
    if (rule.op === 'lte') return row.amount <= threshold;
    return row.amount === threshold;
  }

  const target = String(row[rule.field]).toLowerCase();
  const needle = val.toLowerCase();
  if (rule.op === 'equals') return target === needle;
  return target.includes(needle);
}

export function applyCompoundFilters(
  rows: readonly LedgerEntryRow[],
  rules: readonly CompoundFilterRule[],
  combinator: FilterCombinator,
): LedgerEntryRow[] {
  const activeRules = rules.filter((r) => r.value.trim() !== '');
  if (activeRules.length === 0) return [...rows];

  return rows.filter((row) =>
    combinator === 'AND'
      ? activeRules.every((rule) => evaluateFilterRule(row, rule))
      : activeRules.some((rule) => evaluateFilterRule(row, rule)),
  );
}
