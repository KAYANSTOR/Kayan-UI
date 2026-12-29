import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowLeftRight,
  ChevronDown,
  ChevronLeft,
  Eraser,
  FileText,
  Folder,
  LayoutGrid,
  Plus,
  RotateCcw,
  Workflow,
} from 'lucide-react';
import type { RoadmapPreviewProps } from './Phase5Shaders3D';
import {
  flattenVisibleTree,
  moveItemBetweenLists,
  moveKanbanCard,
  type KanbanCard,
  type TreeNode,
} from './roadmapHelpers';

/* -------------------------------------------------------------------------- */
/* 11.1 Interactive Sketch Whiteboard Canvas (inspired by excalidraw)         */
/* -------------------------------------------------------------------------- */
export function SketchWhiteboardCanvas({ mode = 'card' }: RoadmapPreviewProps) {
  const isLab = mode === 'lab';
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawingRef = useRef(false);
  const [tool, setTool] = useState<'pen' | 'rect'>('pen');

  const getPt = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left) / r.width) * e.currentTarget.width,
      y: ((e.clientY - r.top) / r.height) * e.currentTarget.height,
    };
  };

  const clear = () => {
    const ctx = canvasRef.current?.getContext('2d');
    if (ctx && canvasRef.current) ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
  };

  return (
    <div
      className={`rm-shell rm-board${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="flow11-sketch-whiteboard-canvas-root"
    >
      <div className="rm-head">
        <div className="rm-pills">
          <button type="button" className={`rm-pill${tool === 'pen' ? ' is-active' : ''}`} onClick={() => setTool('pen')}>
            رسم حر
          </button>
          <button type="button" className={`rm-pill${tool === 'rect' ? ' is-active' : ''}`} onClick={() => setTool('rect')}>
            مربع
          </button>
        </div>
        <button type="button" className="rm-pill" onClick={clear}>
          <Eraser size={12} aria-hidden="true" /> مسح
        </button>
      </div>
      <canvas
        ref={canvasRef}
        width={300}
        height={isLab ? 160 : 120}
        className="rm-whiteboard-el"
        onPointerDown={(e) => {
          const ctx = canvasRef.current?.getContext('2d');
          if (!ctx) return;
          const pt = getPt(e);
          const dark = document.documentElement.getAttribute('data-kayan-mode') === 'dark';
          ctx.strokeStyle = dark ? '#d0ff00' : '#0f1113';
          ctx.lineWidth = 2.4;
          ctx.lineCap = 'round';
          if (tool === 'rect') {
            ctx.strokeRect(pt.x - 16, pt.y - 12, 32, 24);
          } else {
            drawingRef.current = true;
            ctx.beginPath();
            ctx.moveTo(pt.x, pt.y);
          }
        }}
        onPointerMove={(e) => {
          if (!drawingRef.current || tool !== 'pen') return;
          const ctx = canvasRef.current?.getContext('2d');
          if (!ctx) return;
          const pt = getPt(e);
          ctx.lineTo(pt.x, pt.y);
          ctx.stroke();
        }}
        onPointerUp={() => {
          drawingRef.current = false;
        }}
        onPointerLeave={() => {
          drawingRef.current = false;
        }}
      />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 11.2 Node-Based Workflow Builder (inspired by xyflow/xyflow)               */
/* -------------------------------------------------------------------------- */
export function NodeWorkflowBuilder({ mode = 'card' }: RoadmapPreviewProps) {
  const isLab = mode === 'lab';
  const [selected, setSelected] = useState<'trigger' | 'ai' | 'notify'>('ai');

  return (
    <div
      className={`rm-shell rm-flow${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="flow11-node-workflow-builder-root"
    >
      <div className="rm-head">
        <span className="rm-title">
          <Workflow size={14} aria-hidden="true" />
          <strong>مسار أتمتة تفاعلي</strong>
        </span>
        <span className="rm-muted">العقدة: {selected === 'trigger' ? 'محفّز' : selected === 'ai' ? 'تحليل AI' : 'إشعار'}</span>
      </div>
      <div className="rm-flow-canvas">
        <button type="button" className={`rm-node${selected === 'trigger' ? ' is-active' : ''}`} onClick={() => setSelected('trigger')}>
          محفّز
        </button>
        <span className="rm-flow-edge" aria-hidden="true" />
        <button type="button" className={`rm-node${selected === 'ai' ? ' is-active' : ''}`} onClick={() => setSelected('ai')}>
          معالجة AI
        </button>
        <span className="rm-flow-edge" aria-hidden="true" />
        <button type="button" className={`rm-node${selected === 'notify' ? ' is-active' : ''}`} onClick={() => setSelected('notify')}>
          إشعار
        </button>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 11.3 Dual-List Sortable Transfer (inspired by SortableJS/Sortable)         */
/* -------------------------------------------------------------------------- */
export function DualListSortable({ mode = 'card' }: RoadmapPreviewProps) {
  const isLab = mode === 'lab';
  const [left, setLeft] = useState([
    { id: 'i1', label: 'التحقق من الهوية' },
    { id: 'i2', label: 'تفعيل الإشعارات' },
  ]);
  const [right, setRight] = useState([{ id: 'i3', label: 'ربط المتجر' }]);

  const moveToRight = (id: string) => {
    const res = moveItemBetweenLists(left, right, id);
    setLeft(res.source);
    setRight(res.target);
  };
  const moveToLeft = (id: string) => {
    const res = moveItemBetweenLists(right, left, id);
    setRight(res.source);
    setLeft(res.target);
  };

  return (
    <div
      className={`rm-shell rm-dual${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="flow11-dual-list-sortable-root"
    >
      <div className="rm-dual-grid">
        <div className="rm-dual-col">
          <strong>متاحة ({left.length})</strong>
          {left.map((item) => (
            <button key={item.id} type="button" className="rm-dual-item" onClick={() => moveToRight(item.id)}>
              <span>{item.label}</span>
              <ArrowLeftRight size={12} aria-hidden="true" />
            </button>
          ))}
        </div>
        <div className="rm-dual-col">
          <strong>مفعّلة ({right.length})</strong>
          {right.map((item) => (
            <button key={item.id} type="button" className="rm-dual-item is-on" onClick={() => moveToLeft(item.id)}>
              <span>{item.label}</span>
              <ArrowLeftRight size={12} aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 11.4 Draggable & Resizable Widget Grid (react-grid-layout)                 */
/* -------------------------------------------------------------------------- */
export function ResizableWidgetGrid({ mode = 'card' }: RoadmapPreviewProps) {
  const isLab = mode === 'lab';
  const [wideId, setWideId] = useState<string>('w1');

  const widgets = [
    { id: 'w1', label: 'المبيعات اليومية' },
    { id: 'w2', label: 'التحويلات' },
    { id: 'w3', label: 'حالة الخدمة' },
  ];

  return (
    <div
      className={`rm-shell rm-wgrid${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="flow11-resizable-widget-grid-root"
    >
      <div className="rm-head">
        <span className="rm-title">
          <LayoutGrid size={14} aria-hidden="true" />
          <strong>شبكة بطاقات مرنة</strong>
        </span>
        <button type="button" className="rm-pill" onClick={() => setWideId('w1')}>
          <RotateCcw size={11} aria-hidden="true" /> استعادة
        </button>
      </div>
      <div className="rm-widget-grid">
        {widgets.map((w) => (
          <button
            key={w.id}
            type="button"
            className={`rm-widget-tile${wideId === w.id ? ' is-wide' : ''}`}
            onClick={() => setWideId(w.id)}
          >
            <strong>{w.label}</strong>
            <span>{wideId === w.id ? 'عرض موسّع (2×)' : 'اضغط للتوسيع'}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 11.5 Interactive Multi-Column Kanban Board (inspired by dnd-kit)           */
/* -------------------------------------------------------------------------- */
const INITIAL_CARDS: KanbanCard[] = [
  { id: 'k1', title: 'تصميم صفحة التسعير', priority: 'high', column: 'todo' },
  { id: 'k2', title: 'مراجعة ألوان الوضع الداكن', priority: 'medium', column: 'doing' },
  { id: 'k3', title: 'اعتماد خط Tajawal', priority: 'low', column: 'done' },
];

export function InteractiveKanbanBoard({ mode = 'card' }: RoadmapPreviewProps) {
  const isLab = mode === 'lab';
  const [cards, setCards] = useState<KanbanCard[]>(INITIAL_CARDS);

  const cycle = (card: KanbanCard) => {
    const nextCol: KanbanCard['column'] =
      card.column === 'todo' ? 'doing' : card.column === 'doing' ? 'done' : 'todo';
    setCards((prev) => moveKanbanCard(prev, card.id, nextCol));
  };

  const addTask = () => {
    setCards((prev) => [
      ...prev,
      { id: `k-${Date.now()}`, title: 'مهمة مراجعة سريعة', priority: 'medium', column: 'todo' },
    ]);
  };

  const columns: Array<{ id: KanbanCard['column']; label: string }> = [
    { id: 'todo', label: 'انتظار' },
    { id: 'doing', label: 'تنفيذ' },
    { id: 'done', label: 'مكتمل' },
  ];

  return (
    <div
      className={`rm-shell rm-kanban${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="flow11-kanban-board-root"
    >
      <div className="rm-head">
        <strong>لوحة كانبان</strong>
        <button type="button" className="rm-pill is-active" onClick={addTask}>
          <Plus size={12} aria-hidden="true" /> مهمة
        </button>
      </div>
      <div className="rm-kanban-cols">
        {columns.map((col) => {
          const colCards = cards.filter((c) => c.column === col.id);
          return (
            <div key={col.id} className="rm-kanban-col">
              <div className="rm-kanban-head">
                <span>{col.label}</span>
                <b className="rm-tabular">{colCards.length}</b>
              </div>
              {colCards.map((card) => (
                <button key={card.id} type="button" className={`rm-kanban-card prio-${card.priority}`} onClick={() => cycle(card)}>
                  {card.title}
                </button>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 11.6 Nested Tree-View File Explorer (pragmatic-drag-and-drop)              */
/* -------------------------------------------------------------------------- */
const TREE_DATA: TreeNode[] = [
  {
    id: 'src',
    label: 'showcase',
    kind: 'folder',
    children: [
      { id: 'comp', label: 'KayanButton.tsx', kind: 'file' },
      { id: 'theme', label: 'tokens.css', kind: 'file' },
    ],
  },
  { id: 'pkg', label: 'package.json', kind: 'file' },
];

export function NestedTreeExplorer({ mode = 'card' }: RoadmapPreviewProps) {
  const isLab = mode === 'lab';
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set(['src']));
  const [selectedId, setSelectedId] = useState('comp');

  const rows = useMemo(() => flattenVisibleTree(TREE_DATA, expanded), [expanded]);

  const toggle = (id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div
      className={`rm-shell rm-tree${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="flow11-nested-tree-explorer-root"
    >
      <strong>شجرة الملفات والمهام</strong>
      <div className="rm-tree-list">
        {rows.map((row) => {
          const isOpen = expanded.has(row.id);
          return (
            <button
              key={row.id}
              type="button"
              className={`rm-tree-row${selectedId === row.id ? ' is-active' : ''}`}
              style={{ paddingInlineStart: `${8 + row.depth * 14}px` }}
              onClick={() => {
                setSelectedId(row.id);
                if (row.kind === 'folder') toggle(row.id);
              }}
            >
              {row.kind === 'folder' ? (
                <>
                  {isOpen ? <ChevronDown size={12} /> : <ChevronLeft size={12} />}
                  <Folder size={13} aria-hidden="true" />
                </>
              ) : (
                <FileText size={13} aria-hidden="true" />
              )}
              <span>{row.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
