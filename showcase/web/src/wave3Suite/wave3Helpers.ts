/* -------------------------------------------------------------------------- */
/* Wave 3 — Batch 1 Pure Deterministic Helpers                                */
/* -------------------------------------------------------------------------- */

export interface RingMetrics {
  pct: number;
  clampedPct: number;
  remaining: number;
  circumference: number;
  dashOffset: number;
  isExceeded: boolean;
}

export function computeRingMetrics(
  achieved: number,
  target: number,
  radius = 40,
): RingMetrics {
  const safeTarget = Math.max(1, target);
  const safeAchieved = Math.max(0, achieved);
  const pct = Math.round((safeAchieved / safeTarget) * 100);
  const clampedPct = Math.max(0, Math.min(100, pct));
  const circumference = Math.round(2 * Math.PI * radius * 100) / 100;
  const dashOffset = Math.round(circumference * (1 - clampedPct / 100) * 100) / 100;
  return {
    pct,
    clampedPct,
    remaining: Math.max(0, safeTarget - safeAchieved),
    circumference,
    dashOffset,
    isExceeded: safeAchieved >= safeTarget,
  };
}

export function clampSplitRatio(ratio: number, min = 22, max = 78): number {
  if (!Number.isFinite(ratio)) return 50;
  return Math.max(min, Math.min(max, Math.round(ratio)));
}

export function computeSplitAmounts(
  total: number,
  incomeRatioPct: number,
): { income: number; expense: number; net: number } {
  const safeTotal = Math.max(0, total);
  const r = clampSplitRatio(incomeRatioPct);
  const income = Math.round((safeTotal * r) / 100);
  const expense = safeTotal - income;
  return { income, expense, net: income - expense };
}

export type SheetSnap = 'closed' | 'half' | 'full';

const SNAP_ORDER: readonly SheetSnap[] = ['closed', 'half', 'full'];

export function nextSnapPoint(current: SheetSnap, delta: 1 | -1): SheetSnap {
  const idx = SNAP_ORDER.indexOf(current);
  const next = Math.max(0, Math.min(SNAP_ORDER.length - 1, idx + delta));
  return SNAP_ORDER[next];
}

export function snapHeightPct(snap: SheetSnap): number {
  if (snap === 'full') return 88;
  if (snap === 'half') return 56;
  return 0;
}

export interface ToastTransform {
  translateY: number;
  scale: number;
  opacity: number;
  zIndex: number;
}

export function computeToastTransform(
  stackIndex: number,
  expanded: boolean,
  maxVisible = 3,
): ToastTransform {
  const idx = Math.max(0, stackIndex);
  if (idx >= maxVisible && !expanded) {
    return { translateY: idx * 8, scale: 0.88, opacity: 0, zIndex: 1 };
  }
  if (expanded) {
    return {
      translateY: idx * 54,
      scale: 1,
      opacity: 1,
      zIndex: 20 - idx,
    };
  }
  return {
    translateY: idx * 10,
    scale: Math.round((1 - idx * 0.05) * 100) / 100,
    opacity: Math.max(0.55, Math.round((1 - idx * 0.16) * 100) / 100),
    zIndex: 20 - idx,
  };
}

export function stepTerminalIndex(current: number, total: number): number {
  if (total <= 0) return 0;
  return Math.min(total, Math.max(0, current + 1));
}
