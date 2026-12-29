import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, ChevronLeft, FileCode2, Folder, FolderOpen, Search, X } from 'lucide-react';
import type { LabValues } from '../catalog/componentMeta';
import {
  findTreeNodeById,
  flattenVisibleTreeNodes,
  moveHighlightIndex,
  type ComboboxTreeNode,
} from './coreAdvancedModel';

const HIERARCHY_DATA: ComboboxTreeNode[] = [
  {
    id: 'cat-primitives',
    labelAr: 'العناصر الأولية والتخطيط',
    code: 'PRM',
    children: [
      {
        id: 'grp-inputs',
        labelAr: 'حقول الإدخال والاختيار',
        code: 'INP',
        children: [
          { id: 'node-combo', labelAr: 'قائمة بحث شجرية', code: 'CMB-01', badge: 'WCAG AA' },
          { id: 'node-otp', labelAr: 'خانات رمز التحقق', code: 'OTP-04', badge: 'RTL' },
        ],
      },
      {
        id: 'grp-overlays',
        labelAr: 'النوافذ والطبقات العائمة',
        code: 'OVL',
        children: [
          { id: 'node-cmd', labelAr: 'لوحة الأوامر ⌘K', code: 'CMD-02', badge: 'اختصارات' },
          { id: 'node-sheet', labelAr: 'اللوحة المنزلقة', code: 'SHT-01', badge: 'Focus Trap' },
        ],
      },
    ],
  },
  {
    id: 'cat-tokens',
    labelAr: 'التوكنز والهوية البصرية',
    code: 'TKN',
    children: [
      { id: 'node-color', labelAr: 'لوحة الألوان الدلالية', code: 'CLR-09', badge: 'Light/Dark' },
      { id: 'node-motion', labelAr: 'منحنيات النابض القياسية', code: 'MOT-03', badge: '60fps' },
    ],
  },
];

interface MultiLevelComboboxProps {
  mode?: 'card' | 'lab';
  lab?: LabValues;
}

export function MultiLevelCombobox({ mode = 'card', lab }: MultiLevelComboboxProps) {
  const uid = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const [open, setOpen] = useState(mode === 'lab');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>('node-combo');
  const [expandedIds, setExpandedIds] = useState<Set<string>>(
    () => new Set(['cat-primitives', 'grp-inputs']),
  );
  const [activeIndex, setActiveIndex] = useState(0);

  const placeholder = String(lab?.placeholder ?? 'ابحث داخل الشجرة (مثال: لوحة، ألوان، WCAG)…');
  const allowParentSelect = lab?.allowParentSelect === true;

  const rows = useMemo(
    () => flattenVisibleTreeNodes(HIERARCHY_DATA, query, expandedIds),
    [query, expandedIds],
  );

  const selectedMatch = useMemo(
    () => (selectedId ? findTreeNodeById(HIERARCHY_DATA, selectedId) : null),
    [selectedId],
  );

  useEffect(() => {
    if (activeIndex >= rows.length) {
      setActiveIndex(rows.length > 0 ? 0 : -1);
    }
  }, [rows.length, activeIndex]);

  useEffect(() => {
    if (!open || mode === 'lab') return;
    const onPointerDown = (event: PointerEvent) => {
      if (rootRef.current && event.target instanceof Node && !rootRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open, mode]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleRowActivate = (idx: number) => {
    const row = rows[idx];
    if (!row) return;
    setActiveIndex(idx);

    if (row.hasChildren && !allowParentSelect) {
      toggleExpand(row.node.id);
      return;
    }

    if (row.hasChildren && allowParentSelect) {
      toggleExpand(row.node.id);
    }
    setSelectedId(row.node.id);
    if (mode === 'card') {
      setOpen(false);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (!open && (event.key === 'ArrowDown' || event.key === 'Enter')) {
      event.preventDefault();
      setOpen(true);
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((prev) => moveHighlightIndex(prev, 1, rows.length));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((prev) => moveHighlightIndex(prev, -1, rows.length));
    } else if (event.key === 'ArrowLeft') {
      // RTL: ArrowLeft expands branch
      const row = rows[activeIndex];
      if (row?.hasChildren && !row.isExpanded) {
        event.preventDefault();
        toggleExpand(row.node.id);
      }
    } else if (event.key === 'ArrowRight') {
      // RTL: ArrowRight collapses branch or moves to parent
      const row = rows[activeIndex];
      if (row?.hasChildren && row.isExpanded) {
        event.preventDefault();
        toggleExpand(row.node.id);
      } else if (row?.parentId) {
        event.preventDefault();
        const pIdx = rows.findIndex((r) => r.node.id === row.parentId);
        if (pIdx >= 0) setActiveIndex(pIdx);
      }
    } else if (event.key === 'Enter') {
      event.preventDefault();
      handleRowActivate(activeIndex);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      setOpen(false);
    }
  };

  const activeDescendantId = rows[activeIndex] ? `${uid}-opt-${rows[activeIndex].node.id}` : undefined;

  return (
    <div
      ref={rootRef}
      className={`c2-widget c2-tree-combo${mode === 'card' ? ' is-card' : ' is-lab'}`}
      dir="rtl"
      data-testid="core2-tree-combo-root"
    >
      {/* Selected path breadcrumb */}
      <div className="c2-tree-combo__crumb" data-testid="tree-combo-breadcrumb">
        {selectedMatch ? (
          <>
            <span className="c2-tree-combo__path">
              {selectedMatch.pathLabels.map((segment, i) => (
                <React.Fragment key={`${segment}-${i}`}>
                  {i > 0 && <ChevronLeft size={12} className="c2-crumb-sep" aria-hidden="true" />}
                  <span className={i === selectedMatch.pathLabels.length - 1 ? 'is-leaf' : ''}>
                    {segment}
                  </span>
                </React.Fragment>
              ))}
            </span>
            <button
              type="button"
              className="c2-mini-clear"
              aria-label="مسح التحديد"
              onClick={() => setSelectedId(null)}
            >
              <X size={13} aria-hidden="true" />
            </button>
          </>
        ) : (
          <span className="c2-muted-inline">اختر عنصرًا من التصنيف المتعدّد المستويات</span>
        )}
      </div>

      {/* Combobox Input */}
      <div className={`c2-tree-combo__input-wrap${open ? ' is-open' : ''}`}>
        <Search size={15} className="c2-tree-combo__search-icon" aria-hidden="true" />
        <input
          ref={inputRef}
          id={`${uid}-input`}
          type="text"
          role="combobox"
          aria-expanded={open}
          aria-controls={`${uid}-tree-listbox`}
          aria-activedescendant={open ? activeDescendantId : undefined}
          aria-autocomplete="list"
          className="c2-tree-combo__input"
          placeholder={placeholder}
          value={query}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
            setActiveIndex(0);
          }}
          onKeyDown={handleKeyDown}
          data-testid="tree-combo-input"
        />
        <button
          type="button"
          className="c2-combo__chevron"
          aria-label={open ? 'إغلاق القائمة الشجرية' : 'فتح القائمة الشجرية'}
          onClick={() => setOpen((prev) => !prev)}
          data-testid="tree-combo-toggle"
        >
          <ChevronDown size={16} className={open ? 'is-rotated' : ''} aria-hidden="true" />
        </button>
      </div>

      {/* Multi-Level Tree Listbox */}
      {open && (
        <div
          id={`${uid}-tree-listbox`}
          role="listbox"
          aria-label="خيارات متعددة المستويات"
          className="c2-tree-combo__menu"
          data-testid="tree-combo-listbox"
        >
          {rows.length === 0 ? (
            <div className="c2-empty-row">لا توجد نتائج مطابقة في الشجرة.</div>
          ) : (
            rows.map((row, idx) => {
              const isSelected = selectedId === row.node.id;
              const isHighlighted = idx === activeIndex;
              return (
                <button
                  key={row.node.id}
                  id={`${uid}-opt-${row.node.id}`}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  className={`c2-tree-row${isHighlighted ? ' is-highlighted' : ''}${
                    isSelected ? ' is-selected' : ''
                  }${row.hasChildren ? ' is-branch' : ' is-leaf'}`}
                  style={{ paddingInlineStart: `${12 + row.depth * 18}px` }}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => handleRowActivate(idx)}
                  data-testid={`tree-row-${row.node.id}`}
                >
                  <span className="c2-tree-row__lead" aria-hidden="true">
                    {row.hasChildren ? (
                      row.isExpanded ? (
                        <FolderOpen size={15} />
                      ) : (
                        <Folder size={15} />
                      )
                    ) : (
                      <FileCode2 size={14} />
                    )}
                  </span>

                  <span className="c2-tree-row__label">{row.node.labelAr}</span>

                  <span className="c2-tree-row__meta">
                    {row.node.badge && <span className="c2-tree-badge">{row.node.badge}</span>}
                    <code className="c2-tree-code" dir="ltr">
                      {row.node.code}
                    </code>
                    {row.hasChildren ? (
                      <ChevronLeft
                        size={14}
                        className={`c2-tree-arrow${row.isExpanded ? ' is-expanded' : ''}`}
                        aria-hidden="true"
                      />
                    ) : (
                      isSelected && <Check size={14} className="c2-tree-check" aria-hidden="true" />
                    )}
                  </span>
                </button>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}
