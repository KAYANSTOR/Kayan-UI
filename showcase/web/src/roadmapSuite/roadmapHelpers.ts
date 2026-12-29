/**
 * Pure deterministic helpers shared across Phases 5–11 of Kayan UI.
 * Decoupled from React/DOM so every helper can be unit-tested via node:test.
 */

export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export interface ProjectedPoint {
  x: number;
  y: number;
  scale: number;
  depth: number;
}

export function rotateAndProject3D(
  p: Vec3,
  yawRad: number,
  pitchRad: number,
  cx: number,
  cy: number,
  fov = 260,
  dist = 220,
): ProjectedPoint {
  const cosY = Math.cos(yawRad);
  const sinY = Math.sin(yawRad);
  const cosP = Math.cos(pitchRad);
  const sinP = Math.sin(pitchRad);

  const x1 = p.x * cosY - p.z * sinY;
  const z1 = p.x * sinY + p.z * cosY;
  const y2 = p.y * cosP - z1 * sinP;
  const z2 = p.y * sinP + z1 * cosP;

  const denom = Math.max(40, dist + z2);
  const scale = fov / denom;
  return {
    x: cx + x1 * scale,
    y: cy + y2 * scale,
    scale,
    depth: z2,
  };
}

export function latLngToVec3(latDeg: number, lngDeg: number, radius: number): Vec3 {
  const lat = (latDeg * Math.PI) / 180;
  const lng = (lngDeg * Math.PI) / 180;
  return {
    x: radius * Math.cos(lat) * Math.sin(lng),
    y: -radius * Math.sin(lat),
    z: radius * Math.cos(lat) * Math.cos(lng),
  };
}

export interface ParticleState {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
}

export function stepParticles(
  particles: ParticleState[],
  width: number,
  height: number,
  speedScale = 1,
): ParticleState[] {
  return particles.map((pt) => {
    let x = pt.x + pt.vx * speedScale;
    let y = pt.y + pt.vy * speedScale;
    let vx = pt.vx;
    let vy = pt.vy;
    if (x < 0 || x > width) {
      vx = -vx;
      x = Math.max(0, Math.min(width, x));
    }
    if (y < 0 || y > height) {
      vy = -vy;
      y = Math.max(0, Math.min(height, y));
    }
    return { ...pt, x, y, vx, vy };
  });
}

export function computePopoverPlacement(
  anchor: { x: number; y: number; width: number; height: number },
  pop: { width: number; height: number },
  viewport: { width: number; height: number },
  preferred: 'top' | 'bottom' = 'bottom',
  gap = 8,
): { side: 'top' | 'bottom'; left: number; top: number } {
  const spaceBelow = viewport.height - (anchor.y + anchor.height);
  const spaceAbove = anchor.y;
  let side: 'top' | 'bottom' = preferred;
  if (preferred === 'bottom' && spaceBelow < pop.height + gap && spaceAbove > spaceBelow) {
    side = 'top';
  } else if (preferred === 'top' && spaceAbove < pop.height + gap && spaceBelow > spaceAbove) {
    side = 'bottom';
  }
  const idealLeft = anchor.x + anchor.width / 2 - pop.width / 2;
  const left = Math.max(8, Math.min(viewport.width - pop.width - 8, idealLeft));
  const top =
    side === 'bottom'
      ? Math.min(viewport.height - pop.height - 8, anchor.y + anchor.height + gap)
      : Math.max(8, anchor.y - pop.height - gap);
  return { side, left, top };
}

export function clampSplitRatio(ratio: number, min = 0.22, max = 0.78): number {
  return Math.max(min, Math.min(max, Number.isFinite(ratio) ? ratio : 0.4));
}

export function sanitizeOtpDigits(raw: string, length = 6): string {
  return raw.replace(/\D/g, '').slice(0, length);
}

export function getMonthDaysMatrix(year: number, monthIndex0: number): Array<number | null> {
  const firstDay = new Date(year, monthIndex0, 1).getDay();
  // Saturday start for Arabic week
  const offset = (firstDay + 1) % 7;
  const daysInMonth = new Date(year, monthIndex0 + 1, 0).getDate();
  const cells: Array<number | null> = [];
  for (let i = 0; i < offset; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  return cells;
}

export function computeAnnualPrice(monthlyPrice: number, discountPct = 20): number {
  const yearly = monthlyPrice * 12 * (1 - discountPct / 100);
  return Math.round(yearly / 12);
}

export interface CartItemCalc {
  id: string;
  price: number;
  qty: number;
}

export function computeCartSummary(
  items: CartItemCalc[],
  promoCode: string,
  taxRate = 0.15,
): { subtotal: number; discount: number; tax: number; total: number; promoApplied: boolean } {
  const subtotal = items.reduce((acc, item) => acc + item.price * Math.max(0, item.qty), 0);
  const code = promoCode.trim().toUpperCase();
  const promoApplied = code === 'KAYAN10' || code === 'LIME20';
  const discountRate = code === 'LIME20' ? 0.2 : code === 'KAYAN10' ? 0.1 : 0;
  const discount = Math.round(subtotal * discountRate);
  const taxable = Math.max(0, subtotal - discount);
  const tax = Math.round(taxable * taxRate);
  const total = taxable + tax;
  return { subtotal, discount, tax, total, promoApplied };
}

export function moveItemBetweenLists<T extends { id: string }>(
  source: T[],
  target: T[],
  itemId: string,
  toIndex?: number,
): { source: T[]; target: T[] } {
  const idx = source.findIndex((i) => i.id === itemId);
  if (idx === -1) return { source, target };
  const item = source[idx];
  const nextSource = [...source.slice(0, idx), ...source.slice(idx + 1)];
  const nextTarget = [...target.filter((i) => i.id !== itemId)];
  const insertAt =
    typeof toIndex === 'number' ? Math.max(0, Math.min(nextTarget.length, toIndex)) : nextTarget.length;
  nextTarget.splice(insertAt, 0, item);
  return { source: nextSource, target: nextTarget };
}

export function reorderList<T extends { id: string }>(list: T[], fromIdx: number, toIdx: number): T[] {
  if (
    fromIdx < 0 ||
    toIdx < 0 ||
    fromIdx >= list.length ||
    toIdx >= list.length ||
    fromIdx === toIdx
  ) {
    return list;
  }
  const copy = [...list];
  const [moved] = copy.splice(fromIdx, 1);
  copy.splice(toIdx, 0, moved);
  return copy;
}

export interface KanbanCard {
  id: string;
  title: string;
  priority: 'high' | 'medium' | 'low';
  column: 'todo' | 'doing' | 'done';
}

export function moveKanbanCard(
  cards: KanbanCard[],
  cardId: string,
  targetColumn: KanbanCard['column'],
): KanbanCard[] {
  return cards.map((card) => (card.id === cardId ? { ...card, column: targetColumn } : card));
}

export interface TreeNode {
  id: string;
  label: string;
  kind: 'folder' | 'file';
  children?: TreeNode[];
}

export function flattenVisibleTree(
  nodes: TreeNode[],
  expandedIds: Set<string>,
  depth = 0,
): Array<{ id: string; label: string; kind: 'folder' | 'file'; depth: number; hasChildren: boolean }> {
  const out: Array<{
    id: string;
    label: string;
    kind: 'folder' | 'file';
    depth: number;
    hasChildren: boolean;
  }> = [];
  for (const node of nodes) {
    const hasChildren = Boolean(node.children && node.children.length > 0);
    out.push({ id: node.id, label: node.label, kind: node.kind, depth, hasChildren });
    if (hasChildren && expandedIds.has(node.id) && node.children) {
      out.push(...flattenVisibleTree(node.children, expandedIds, depth + 1));
    }
  }
  return out;
}

export function formatMoneySAR(amount: number): string {
  return `${Math.round(amount).toLocaleString('en-US')} ر.س`;
}

export function sliceStreamText(fullText: string, progressChars: number): string {
  return fullText.slice(0, Math.max(0, Math.min(fullText.length, progressChars)));
}
