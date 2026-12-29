/**
 * Pure domain models for Phase 02 Advanced Core UI components:
 * 1. Command Palette & Multi-Select Combobox (shadcn/ui inspired)
 * 2. Interactive Multi-Step Stepper (Mantine inspired)
 * 3. Animated Glass Pill Tabs (HeroUI inspired)
 * 4. Accessible Multi-Level Combobox (Headless UI inspired)
 * 5. Nested Context Menu & Smart Hover Card (Radix UI Primitives inspired)
 */

export function normalizeArabicQuery(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/\s+/g, ' ');
}

/* -------------------------------------------------------------------------- */
/*  1. Command Palette & Multi-Select Combobox                                */
/* -------------------------------------------------------------------------- */

export interface CommandPaletteItem {
  id: string;
  labelAr: string;
  descriptionAr: string;
  groupId: 'navigation' | 'actions' | 'settings';
  groupLabelAr: string;
  shortcut?: string;
  keywords: string[];
  selectableTag?: boolean;
}

export interface CommandGroupResult {
  groupId: CommandPaletteItem['groupId'];
  groupLabelAr: string;
  items: CommandPaletteItem[];
}

export function filterGroupedCommands(
  items: CommandPaletteItem[],
  query: string,
): CommandGroupResult[] {
  const q = normalizeArabicQuery(query);
  const matched =
    q === ''
      ? items
      : items.filter((item) => {
          const hay = normalizeArabicQuery(
            `${item.labelAr} ${item.descriptionAr} ${item.groupLabelAr} ${item.keywords.join(' ')} ${item.shortcut ?? ''}`,
          );
          return hay.includes(q);
        });

  const order: Array<CommandPaletteItem['groupId']> = ['navigation', 'actions', 'settings'];
  const groups: CommandGroupResult[] = [];
  for (const gid of order) {
    const groupItems = matched.filter((i) => i.groupId === gid);
    if (groupItems.length > 0) {
      groups.push({
        groupId: gid,
        groupLabelAr: groupItems[0].groupLabelAr,
        items: groupItems,
      });
    }
  }
  return groups;
}

export function toggleMultiSelectTag(selectedIds: string[], id: string, maxItems = 6): string[] {
  if (selectedIds.includes(id)) {
    return selectedIds.filter((item) => item !== id);
  }
  if (selectedIds.length >= maxItems) {
    return selectedIds;
  }
  return [...selectedIds, id];
}

export function removeLastSelectedTag(selectedIds: string[]): string[] {
  if (selectedIds.length === 0) return selectedIds;
  return selectedIds.slice(0, -1);
}

export function moveHighlightIndex(currentIndex: number, delta: number, total: number): number {
  if (total <= 0) return -1;
  if (currentIndex < 0 || currentIndex >= total) {
    return delta >= 0 ? 0 : total - 1;
  }
  return (currentIndex + delta + total) % total;
}

/* -------------------------------------------------------------------------- */
/*  2. Interactive Multi-Step Stepper                                         */
/* -------------------------------------------------------------------------- */

export interface StepperFormState {
  fullName: string;
  email: string;
  workspaceName: string;
  planTier: 'starter' | 'growth' | 'enterprise';
  agreeTerms: boolean;
}

export type StepVisualStatus = 'completed' | 'active' | 'error' | 'upcoming';

export interface StepValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof StepperFormState, string>>;
}

const SIMPLE_EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateStepperStep(
  stepIndex: number,
  state: StepperFormState,
): StepValidationResult {
  const errors: Partial<Record<keyof StepperFormState, string>> = {};

  if (stepIndex === 0) {
    if (state.fullName.trim().length < 3) {
      errors.fullName = 'أدخل الاسم الكامل (٣ أحرف على الأقل).';
    }
    if (!SIMPLE_EMAIL_RE.test(state.email.trim())) {
      errors.email = 'أدخل بريدًا إلكترونيًا صحيحًا.';
    }
  } else if (stepIndex === 1) {
    if (state.workspaceName.trim().length < 2) {
      errors.workspaceName = 'أدخل اسم مساحة العمل (حرفان على الأقل).';
    }
  } else if (stepIndex === 2) {
    if (!state.agreeTerms) {
      errors.agreeTerms = 'يرجى تأكيد الموافقة قبل إتمام الإنشاء.';
    }
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function computeStepStatuses(
  totalSteps: number,
  activeStep: number,
  completedSteps: ReadonlySet<number>,
  errorSteps: ReadonlySet<number>,
): StepVisualStatus[] {
  const out: StepVisualStatus[] = [];
  for (let i = 0; i < totalSteps; i++) {
    if (errorSteps.has(i)) {
      out.push('error');
    } else if (i === activeStep) {
      out.push('active');
    } else if (completedSteps.has(i)) {
      out.push('completed');
    } else {
      out.push('upcoming');
    }
  }
  return out;
}

/* -------------------------------------------------------------------------- */
/*  4. Accessible Multi-Level Combobox                                        */
/* -------------------------------------------------------------------------- */

export interface ComboboxTreeNode {
  id: string;
  labelAr: string;
  code: string;
  badge?: string;
  children?: ComboboxTreeNode[];
}

export interface FlattenedTreeRow {
  node: ComboboxTreeNode;
  depth: number;
  parentId: string | null;
  hasChildren: boolean;
  isExpanded: boolean;
  pathLabels: string[];
}

export function flattenVisibleTreeNodes(
  nodes: ComboboxTreeNode[],
  query: string,
  expandedIds: ReadonlySet<string>,
  depth = 0,
  parentId: string | null = null,
  ancestors: string[] = [],
): FlattenedTreeRow[] {
  const q = normalizeArabicQuery(query);
  const rows: FlattenedTreeRow[] = [];

  for (const node of nodes) {
    const pathLabels = [...ancestors, node.labelAr];
    const hasChildren = Boolean(node.children && node.children.length > 0);
    const selfMatches =
      q === '' ||
      normalizeArabicQuery(`${node.labelAr} ${node.code} ${node.badge ?? ''}`).includes(q);

    if (hasChildren && node.children) {
      const childRows = flattenVisibleTreeNodes(
        node.children,
        query,
        expandedIds,
        depth + 1,
        node.id,
        pathLabels,
      );
      // When searching, auto-reveal branches that have matching descendants
      const isExpanded = q !== '' ? childRows.length > 0 : expandedIds.has(node.id);
      if (q === '' || selfMatches || childRows.length > 0) {
        rows.push({
          node,
          depth,
          parentId,
          hasChildren: true,
          isExpanded,
          pathLabels,
        });
        if (isExpanded) {
          if (q !== '' && selfMatches && childRows.length === 0) {
            // If parent matched by name and children didn't, still show immediate children
            for (const child of node.children) {
              rows.push({
                node: child,
                depth: depth + 1,
                parentId: node.id,
                hasChildren: Boolean(child.children && child.children.length > 0),
                isExpanded: false,
                pathLabels: [...pathLabels, child.labelAr],
              });
            }
          } else {
            rows.push(...childRows);
          }
        }
      }
    } else if (selfMatches) {
      rows.push({
        node,
        depth,
        parentId,
        hasChildren: false,
        isExpanded: false,
        pathLabels,
      });
    }
  }

  return rows;
}

export function findTreeNodeById(
  nodes: ComboboxTreeNode[],
  id: string,
  ancestors: string[] = [],
): { node: ComboboxTreeNode; pathLabels: string[] } | null {
  for (const node of nodes) {
    const pathLabels = [...ancestors, node.labelAr];
    if (node.id === id) {
      return { node, pathLabels };
    }
    if (node.children) {
      const found = findTreeNodeById(node.children, id, pathLabels);
      if (found) return found;
    }
  }
  return null;
}

/* -------------------------------------------------------------------------- */
/*  5. Collision-Aware Context Menu & Smart Hover Card Positioning            */
/* -------------------------------------------------------------------------- */

export interface BoxRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface Size2D {
  width: number;
  height: number;
}

export interface FloatingPlacementResult {
  left: number;
  top: number;
  side: 'top' | 'bottom';
  flipped: boolean;
}

export function computeCollisionAwareHoverPosition(
  anchor: BoxRect,
  floating: Size2D,
  container: Size2D,
  preferredSide: 'top' | 'bottom' = 'bottom',
  gap = 10,
  margin = 8,
): FloatingPlacementResult {
  const spaceAbove = anchor.top - margin;
  const spaceBelow = container.height - (anchor.top + anchor.height) - margin;

  let side: 'top' | 'bottom' = preferredSide;
  let flipped = false;

  if (preferredSide === 'bottom' && spaceBelow < floating.height + gap && spaceAbove >= floating.height + gap) {
    side = 'top';
    flipped = true;
  } else if (preferredSide === 'top' && spaceAbove < floating.height + gap && spaceBelow >= floating.height + gap) {
    side = 'bottom';
    flipped = true;
  } else if (preferredSide === 'bottom' && spaceBelow < floating.height + gap && spaceAbove > spaceBelow) {
    side = 'top';
    flipped = true;
  }

  let top =
    side === 'bottom'
      ? anchor.top + anchor.height + gap
      : anchor.top - floating.height - gap;

  const maxTop = Math.max(margin, container.height - floating.height - margin);
  top = Math.min(Math.max(margin, top), maxTop);

  // Center align horizontally relative to anchor, then clamp inside container bounds
  const desiredLeft = anchor.left + anchor.width / 2 - floating.width / 2;
  const maxLeft = Math.max(margin, container.width - floating.width - margin);
  const left = Math.min(Math.max(margin, desiredLeft), maxLeft);

  return { left, top, side, flipped };
}

export function computeClampedContextMenuPosition(
  pointerX: number,
  pointerY: number,
  menuSize: Size2D,
  container: Size2D,
  margin = 8,
): { left: number; top: number; submenuSide: 'inline-end' | 'inline-start-flip' } {
  const maxLeft = Math.max(margin, container.width - menuSize.width - margin);
  const maxTop = Math.max(margin, container.height - menuSize.height - margin);
  const left = Math.min(Math.max(margin, pointerX), maxLeft);
  const top = Math.min(Math.max(margin, pointerY), maxTop);

  // In RTL, inline-end opens toward the left edge (smaller X). Check if enough room exists there.
  const spaceTowardLeftEdge = left - margin;
  const estimatedSubmenuWidth = 176;
  const submenuSide =
    spaceTowardLeftEdge >= estimatedSubmenuWidth ? 'inline-end' : 'inline-start-flip';

  return { left, top, submenuSide };
}
