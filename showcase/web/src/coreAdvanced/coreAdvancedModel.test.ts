import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeClampedContextMenuPosition,
  computeCollisionAwareHoverPosition,
  computeStepStatuses,
  filterGroupedCommands,
  findTreeNodeById,
  flattenVisibleTreeNodes,
  moveHighlightIndex,
  removeLastSelectedTag,
  toggleMultiSelectTag,
  validateStepperStep,
  type ComboboxTreeNode,
  type CommandPaletteItem,
  type StepperFormState,
} from './coreAdvancedModel';

test('Command Palette filters grouped Arabic/Latin commands and manages multi-select tags cleanly', () => {
  const sampleItems: CommandPaletteItem[] = [
    {
      id: 'nav-analytics',
      labelAr: 'لوحة المؤشرات التحليلية',
      descriptionAr: 'الانتقال المباشر لتقارير الأداء',
      groupId: 'navigation',
      groupLabelAr: 'التنقّل السريع',
      shortcut: 'G A',
      keywords: ['analytics', 'تقارير', 'أداء'],
      selectableTag: true,
    },
    {
      id: 'act-export',
      labelAr: 'تصدير حزمة التوكنز',
      descriptionAr: 'تنزيل ملف JSON للتصميم',
      groupId: 'actions',
      groupLabelAr: 'إجراءات سريعة',
      shortcut: '⌘ E',
      keywords: ['export', 'tokens'],
      selectableTag: true,
    },
  ];

  // Normalized Arabic matching (أداء -> اداء)
  const arHits = filterGroupedCommands(sampleItems, 'اداء');
  assert.equal(arHits.length, 1);
  assert.equal(arHits[0].items[0].id, 'nav-analytics');

  const enHits = filterGroupedCommands(sampleItems, 'TOKENS');
  assert.equal(enHits.length, 1);
  assert.equal(enHits[0].items[0].id, 'act-export');

  let tags = toggleMultiSelectTag([], 'nav-analytics');
  tags = toggleMultiSelectTag(tags, 'act-export');
  assert.deepEqual(tags, ['nav-analytics', 'act-export']);
  tags = toggleMultiSelectTag(tags, 'nav-analytics');
  assert.deepEqual(tags, ['act-export']);
  tags = removeLastSelectedTag(tags);
  assert.deepEqual(tags, []);

  assert.equal(moveHighlightIndex(0, -1, 3), 2);
  assert.equal(moveHighlightIndex(2, 1, 3), 0);
});

test('Multi-Step Stepper validates fields before advancing and computes step statuses', () => {
  const invalidState: StepperFormState = {
    fullName: 'أ',
    email: 'invalid-mail',
    workspaceName: '',
    planTier: 'growth',
    agreeTerms: false,
  };

  const step0Err = validateStepperStep(0, invalidState);
  assert.equal(step0Err.valid, false);
  assert.ok(step0Err.errors.fullName);
  assert.ok(step0Err.errors.email);

  const validState: StepperFormState = {
    fullName: 'سارة العتيبي',
    email: 'sara@kayan.sa',
    workspaceName: 'منصة كيان',
    planTier: 'enterprise',
    agreeTerms: true,
  };

  assert.equal(validateStepperStep(0, validState).valid, true);
  assert.equal(validateStepperStep(1, validState).valid, true);
  assert.equal(validateStepperStep(2, validState).valid, true);

  const statuses = computeStepStatuses(3, 1, new Set([0]), new Set([2]));
  assert.deepEqual(statuses, ['completed', 'active', 'error']);
});

test('Multi-Level Combobox flattens nested branches, reveals matches on search, and resolves breadcrumbs', () => {
  const tree: ComboboxTreeNode[] = [
    {
      id: 'ui',
      labelAr: 'واجهات المستخدم',
      code: 'UI',
      children: [
        {
          id: 'overlays',
          labelAr: 'النوافذ والطبقات',
          code: 'OVL',
          children: [
            { id: 'cmd', labelAr: 'لوحة الأوامر', code: 'CMD', badge: 'أساسي' },
            { id: 'hover', labelAr: 'بطاقة التحويم', code: 'HVR' },
          ],
        },
      ],
    },
  ];

  // Collapsed root shows only root row
  const collapsed = flattenVisibleTreeNodes(tree, '', new Set());
  assert.equal(collapsed.length, 1);

  // Expanding parent + child exposes nested leaf nodes
  const expanded = flattenVisibleTreeNodes(tree, '', new Set(['ui', 'overlays']));
  assert.equal(expanded.length, 4);
  assert.equal(expanded[2].depth, 2);

  // Search query auto-reveals deep matching leaf node
  const searchHits = flattenVisibleTreeNodes(tree, 'الأوامر', new Set());
  assert.ok(searchHits.some((r) => r.node.id === 'cmd'));

  const found = findTreeNodeById(tree, 'cmd');
  assert.ok(found);
  assert.deepEqual(found?.pathLabels, ['واجهات المستخدم', 'النوافذ والطبقات', 'لوحة الأوامر']);
});

test('Collision-aware floating positioning flips when cramped and clamps cleanly inside container bounds', () => {
  // Bottom anchor near bottom edge -> flips to top
  const flipped = computeCollisionAwareHoverPosition(
    { left: 260, top: 280, width: 120, height: 36 },
    { width: 220, height: 140 },
    { width: 340, height: 330 },
    'bottom',
  );
  assert.equal(flipped.side, 'top');
  assert.equal(flipped.flipped, true);
  assert.ok(flipped.left >= 8 && flipped.left + 220 <= 340 - 8);
  assert.ok(flipped.top >= 8);

  // Context menu near left edge in RTL -> flips submenu side inward
  const menuPos = computeClampedContextMenuPosition(
    18,
    290,
    { width: 190, height: 180 },
    { width: 360, height: 340 },
  );
  assert.ok(menuPos.left >= 8);
  assert.ok(menuPos.top + 180 <= 340 - 8);
  assert.equal(menuPos.submenuSide, 'inline-start-flip');
});
