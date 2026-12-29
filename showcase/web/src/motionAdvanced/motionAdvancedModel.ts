/**
 * Pure domain logic and math utilities for Phase 3:
 * Motion & Micro-interactions (الحركات والتفاعلات الدقيقة).
 * Decoupled from React/DOM for deterministic unit testing and 60fps performance.
 */

export interface BoxBounds {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface TiltSpotlightResult {
  rotateX: number;
  rotateY: number;
  spotXPercent: number;
  spotYPercent: number;
}

/**
 * Computes 3D perspective tilt angles and normalized radial spotlight coordinates
 * from pointer coordinates inside a card box. Respects reduced motion.
 */
export function computeTiltAndSpotlight(
  clientX: number,
  clientY: number,
  bounds: BoxBounds,
  maxTiltDeg = 12,
  reducedMotion = false,
): TiltSpotlightResult {
  if (reducedMotion || bounds.width <= 0 || bounds.height <= 0) {
    return {
      rotateX: 0,
      rotateY: 0,
      spotXPercent: 50,
      spotYPercent: 50,
    };
  }

  const clampedMaxTilt = Math.max(0, Math.min(24, maxTiltDeg));
  const relX = Math.max(0, Math.min(1, (clientX - bounds.left) / bounds.width));
  const relY = Math.max(0, Math.min(1, (clientY - bounds.top) / bounds.height));

  // Centered [-1, 1]
  const normX = (relX - 0.5) * 2;
  const normY = (relY - 0.5) * 2;

  // Tilt towards cursor naturally: top edge pitches positive X, right edge yaws positive Y
  const rotateX = Number((-normY * clampedMaxTilt).toFixed(2));
  const rotateY = Number((normX * clampedMaxTilt).toFixed(2));

  return {
    rotateX,
    rotateY,
    spotXPercent: Number((relX * 100).toFixed(2)),
    spotYPercent: Number((relY * 100).toFixed(2)),
  };
}

/**
 * Splits kinetic text into animated segments while keeping Arabic cursive ligatures intact
 * (word-level segmentation for Arabic script; word-level for clean bilingual rhythm).
 */
export function splitKineticSegments(text: string): string[] {
  const cleaned = text.trim().replace(/\s+/g, ' ');
  if (!cleaned) return [];
  return cleaned.split(' ');
}

export interface Point2D {
  x: number;
  y: number;
}

/**
 * Generates a smooth SVG quadratic Bezier path between two nodes for Animated Beam connectors.
 */
export function buildBeamPathD(from: Point2D, to: Point2D, curvature = 0): string {
  const midX = (from.x + to.x) / 2;
  const midY = (from.y + to.y) / 2 + curvature;
  return `M ${from.x.toFixed(1)} ${from.y.toFixed(1)} Q ${midX.toFixed(1)} ${midY.toFixed(1)} ${to.x.toFixed(1)} ${to.y.toFixed(1)}`;
}

export type AutoItemCategory = 'all' | 'interaction' | 'layout' | 'effects';
export type AutoItemSort = 'newest' | 'alpha' | 'priority';

export interface AutoAnimateCardItem {
  id: string;
  titleAr: string;
  subtitleAr: string;
  category: Exclude<AutoItemCategory, 'all'>;
  categoryLabelAr: string;
  priority: number;
  createdOrder: number;
}

export function filterAndSortAutoItems(
  items: AutoAnimateCardItem[],
  category: AutoItemCategory,
  sortMode: AutoItemSort,
): AutoAnimateCardItem[] {
  const filtered =
    category === 'all' ? [...items] : items.filter((item) => item.category === category);

  if (sortMode === 'alpha') {
    filtered.sort((a, b) => a.titleAr.localeCompare(b.titleAr, 'ar'));
  } else if (sortMode === 'priority') {
    filtered.sort((a, b) => b.priority - a.priority || b.createdOrder - a.createdOrder);
  } else {
    filtered.sort((a, b) => b.createdOrder - a.createdOrder);
  }
  return filtered;
}

export function insertNextAutoItem(
  current: AutoAnimateCardItem[],
  templatePool: AutoAnimateCardItem[],
  nextOrder: number,
): AutoAnimateCardItem[] {
  if (templatePool.length === 0) return current;
  const existingIds = new Set(current.map((item) => item.id));
  const unused = templatePool.find((tpl) => !existingIds.has(tpl.id));
  if (unused) {
    return [{ ...unused, createdOrder: nextOrder }, ...current];
  }
  const base = templatePool[nextOrder % templatePool.length];
  return [
    {
      ...base,
      id: `${base.id}-${nextOrder}`,
      titleAr: `${base.titleAr} #${nextOrder}`,
      createdOrder: nextOrder,
    },
    ...current,
  ];
}

export function removeAutoItemById(
  current: AutoAnimateCardItem[],
  id: string,
): AutoAnimateCardItem[] {
  return current.filter((item) => item.id !== id);
}

/**
 * Computes physical magnetic dock scale factor based on pointer proximity to an icon center.
 * Uses a smooth raised-cosine falloff matching macOS/motion-primitives dock feel.
 */
export function computeMagneticScale(
  pointerX: number | null,
  itemCenterX: number,
  distanceThreshold = 130,
  maxScale = 1.55,
  reducedMotion = false,
): number {
  if (reducedMotion || pointerX === null || distanceThreshold <= 0) {
    return 1;
  }
  const clampedMax = Math.max(1, Math.min(2, maxScale));
  const dist = Math.abs(pointerX - itemCenterX);
  if (dist >= distanceThreshold) return 1;

  // Smooth cosine falloff: 1 at dist=0, 0 at dist=threshold
  const factor = 0.5 * (1 + Math.cos((Math.PI * dist) / distanceThreshold));
  return Number((1 + (clampedMax - 1) * factor).toFixed(3));
}
