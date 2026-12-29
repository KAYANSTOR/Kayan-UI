import React, { useMemo, useState } from 'react';
import {
  Bell,
  CheckCircle2,
  ChevronLeft,
  Columns2,
  Command,
  GripVertical,
  Info,
  Loader2,
  PanelBottomOpen,
  RotateCcw,
  X,
} from 'lucide-react';
import type { RoadmapPreviewProps } from './Phase5Shaders3D';
import { clampSplitRatio, computePopoverPlacement } from './roadmapHelpers';

/* -------------------------------------------------------------------------- */
/* 6.1 Collision-Aware Smart Popover (inspired by floating-ui/floating-ui)    */
/* -------------------------------------------------------------------------- */
export function SmartPopoverTooltip({ mode = 'card' }: RoadmapPreviewProps) {
  const isLab = mode === 'lab';
  const [open, setOpen] = useState(true);
  const [edge, setEdge] = useState<'center' | 'bottom'>('bottom');

  const placement = useMemo(
    () =>
      computePopoverPlacement(
        { x: 110, y: edge === 'bottom' ? 140 : 40, width: 90, height: 32 },
        { width: 170, height: 68 },
        { width: 320, height: 190 },
        'bottom',
      ),
    [edge],
  );

  return (
    <div
      className={`rm-shell rm-popover-lab${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="nav6-smart-popover-tooltip-root"
    >
      <div className="rm-head">
        <strong>قائمة عائمة ذكية الاتجاه</strong>
        <button
          type="button"
          className="rm-pill"
          onClick={() => setEdge((e) => (e === 'bottom' ? 'center' : 'bottom'))}
        >
          موضع الزر: {edge === 'bottom' ? 'سفلي' : 'علوي'}
        </button>
      </div>

      <div className={`rm-popover-stage edge-${edge}`}>
        <button
          type="button"
          className="rm-btn-ink"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
        >
          <Info size={13} aria-hidden="true" />
          <span>{open ? 'إخفاء التلميح' : 'عرض التلميح'}</span>
        </button>

        {open && (
          <div className={`rm-smart-pop side-${placement.side}`} role="tooltip">
            <strong>تموضع تلقائي ({placement.side === 'top' ? 'أعلى' : 'أسفل'})</strong>
            <span>ينقلب الاتجاه تلقائيًا لتفادي حافة الشاشة.</span>
          </div>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 6.2 Stacked Expandable Toast System (inspired by emilkowalski/sonner)      */
/* -------------------------------------------------------------------------- */
interface ToastItem {
  id: number;
  kind: 'success' | 'error' | 'loading';
  text: string;
}

export function StackedToastSystem({ mode = 'card' }: RoadmapPreviewProps) {
  const isLab = mode === 'lab';
  const [expanded, setExpanded] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([
    { id: 1, kind: 'success', text: 'تم حفظ الفاتورة بنجاح' },
    { id: 2, kind: 'loading', text: 'جاري مزامنة دفتر العملاء...' },
  ]);

  const pushToast = (kind: ToastItem['kind'], text: string) => {
    setToasts((prev) => [{ id: Date.now(), kind, text }, ...prev].slice(0, 3));
  };

  return (
    <div
      className={`rm-shell rm-toast-shell${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="nav6-stacked-toast-system-root"
    >
      <div className="rm-pills">
        <button
          type="button"
          className="rm-pill is-active"
          onClick={() => pushToast('success', 'تم اعتماد السند وإرساله')}
        >
          + نجاح
        </button>
        <button
          type="button"
          className="rm-pill"
          onClick={() => pushToast('error', 'فشل الاتصال بالخادم، أعد المحاولة')}
        >
          + خطأ
        </button>
        <button type="button" className="rm-pill" onClick={() => setExpanded((e) => !e)}>
          {expanded ? 'طيّ' : 'تمديد'}
        </button>
      </div>

      <div className={`rm-toast-stack${expanded ? ' is-expanded' : ''}`}>
        {toasts.map((t, idx) => (
          <div
            key={t.id}
            className={`rm-toast-item kind-${t.kind}`}
            style={{
              zIndex: 10 - idx,
              transform: expanded ? undefined : `translateY(${idx * 7}px) scale(${1 - idx * 0.05})`,
            }}
          >
            <span className="rm-toast-text">
              {t.kind === 'loading' ? (
                <Loader2 size={13} className="rm-spin" aria-hidden="true" />
              ) : (
                <CheckCircle2 size={13} aria-hidden="true" />
              )}
              <span>{t.text}</span>
            </span>
            <button
              type="button"
              className="rm-icon-btn"
              aria-label="إغلاق الإشعار"
              onClick={() => setToasts((prev) => prev.filter((item) => item.id !== t.id))}
            >
              <X size={12} aria-hidden="true" />
            </button>
          </div>
        ))}
        {toasts.length === 0 && (
          <button
            type="button"
            className="rm-pill"
            onClick={() => pushToast('success', 'تم استعادة الإشعار')}
          >
            <RotateCcw size={12} aria-hidden="true" /> استعادة
          </button>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 6.3 Multi-Page Raycast-Style Action Launcher (inspired by pacocoursey/cmdk)*/
/* -------------------------------------------------------------------------- */
export function RaycastActionLauncher({ mode = 'card' }: RoadmapPreviewProps) {
  const isLab = mode === 'lab';
  const [page, setPage] = useState<'root' | 'theme'>('root');
  const [query, setQuery] = useState('');
  const [statusMsg, setStatusMsg] = useState('اختر أمرًا أو افتح قائمة فرعية');

  const rootItems = [
    { id: 'new', label: 'إنشاء فاتورة جديدة', shortcut: 'N', action: () => setStatusMsg('فتح نموذج فاتورة جديدة') },
    { id: 'theme', label: 'تغيير المظهر ←', shortcut: 'T', action: () => setPage('theme') },
    { id: 'export', label: 'تصدير تقرير PDF', shortcut: 'E', action: () => setStatusMsg('تم تجهيز تقرير PDF') },
  ];
  const themeItems = [
    { id: 'light', label: 'الوضع الفاتح الناصع', shortcut: '1', action: () => setStatusMsg('تحديد الوضع الفاتح') },
    { id: 'dark', label: 'الوضع الداكن الليلي', shortcut: '2', action: () => setStatusMsg('تحديد الوضع الداكن') },
  ];

  const list = (page === 'root' ? rootItems : themeItems).filter((i) =>
    i.label.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <div
      className={`rm-shell rm-cmdk${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="nav6-raycast-action-launcher-root"
    >
      <div className="rm-cmdk-input">
        <Command size={14} aria-hidden="true" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={page === 'root' ? 'ابحث عن أمر...' : 'اختر المظهر...'}
          onKeyDown={(e) => {
            if (e.key === 'Backspace' && !query && page !== 'root') setPage('root');
          }}
        />
        {page !== 'root' && (
          <button type="button" className="rm-pill" onClick={() => setPage('root')}>
            <ChevronLeft size={12} aria-hidden="true" /> رجوع
          </button>
        )}
      </div>
      <div className="rm-cmdk-list">
        {list.map((item) => (
          <button key={item.id} type="button" className="rm-cmdk-row" onClick={item.action}>
            <span>{item.label}</span>
            <kbd>{item.shortcut}</kbd>
          </button>
        ))}
      </div>
      <span className="rm-muted">{statusMsg}</span>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 6.4 Dynamic Island Async Status Pill (inspired by react-hot-toast)         */
/* -------------------------------------------------------------------------- */
export function DynamicIslandPill({ mode = 'card' }: RoadmapPreviewProps) {
  const isLab = mode === 'lab';
  const [state, setState] = useState<'idle' | 'loading' | 'success' | 'error'>('success');

  return (
    <div
      className={`rm-shell rm-island-shell${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="nav6-dynamic-island-pill-root"
    >
      <div className={`rm-island state-${state}`} role="status">
        {state === 'loading' && <Loader2 size={14} className="rm-spin" aria-hidden="true" />}
        {state === 'success' && <CheckCircle2 size={14} aria-hidden="true" />}
        {state === 'error' && <Bell size={14} aria-hidden="true" />}
        <span>
          {state === 'idle' && 'جاهز للمزامنة'}
          {state === 'loading' && 'جاري الحفظ السحابي...'}
          {state === 'success' && 'تمت المزامنة بنجاح'}
          {state === 'error' && 'تعذّر الحفظ — أعد المحاولة'}
        </span>
      </div>

      <div className="rm-pills">
        {([
          ['idle', 'خامل'],
          ['loading', 'تحميل'],
          ['success', 'نجاح'],
          ['error', 'تنبيه'],
        ] as const).map(([id, label]) => (
          <button
            key={id}
            type="button"
            className={`rm-pill${state === id ? ' is-active' : ''}`}
            onClick={() => setState(id)}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 6.5 Snap-Point Bottom Sheet Drawer (inspired by emilkowalski/vaul)         */
/* -------------------------------------------------------------------------- */
export function SnapBottomSheet({ mode = 'card' }: RoadmapPreviewProps) {
  const isLab = mode === 'lab';
  const [snap, setSnap] = useState<40 | 75 | 95>(75);

  return (
    <div
      className={`rm-shell rm-vaul-shell${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="nav6-snap-bottom-sheet-root"
    >
      <div className="rm-head">
        <span className="rm-title">
          <PanelBottomOpen size={14} aria-hidden="true" />
          <strong>درج سفلي بنقاط توقف</strong>
        </span>
        <div className="rm-pills">
          {([40, 75, 95] as const).map((pct) => (
            <button
              key={pct}
              type="button"
              className={`rm-pill${snap === pct ? ' is-active' : ''}`}
              onClick={() => setSnap(pct)}
            >
              {pct}%
            </button>
          ))}
        </div>
      </div>

      <div className="rm-vaul-viewport">
        <div className="rm-vaul-bg" style={{ transform: `scale(${1 - snap * 0.0007})` }}>
          <span>المحتوى الخلفي</span>
        </div>
        <div className="rm-vaul-sheet" style={{ height: `${snap}%` }}>
          <span className="rm-vaul-handle" aria-hidden="true" />
          <strong>ارتفاع الدرج: {snap}%</strong>
          <small>تبديل سلس بين نقاط التوقف للجوال وسطح المكتب.</small>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 6.6 Resizable Split-Pane Shell (inspired by react-resizable-panels)        */
/* -------------------------------------------------------------------------- */
export function ResizableSplitShell({ mode = 'card' }: RoadmapPreviewProps) {
  const isLab = mode === 'lab';
  const [ratio, setRatio] = useState(0.4);
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div
      className={`rm-shell rm-split-shell${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="nav6-resizable-split-shell-root"
    >
      <div className="rm-head">
        <span className="rm-title">
          <Columns2 size={14} aria-hidden="true" />
          <strong>ألواح قابلة لتغيير العرض</strong>
        </span>
        <button type="button" className="rm-pill" onClick={() => setCollapsed((c) => !c)}>
          {collapsed ? 'إظهار الجانبي' : 'طيّ الجانبي'}
        </button>
      </div>

      <div className="rm-split-frame">
        {!collapsed && (
          <div className="rm-split-pane is-start" style={{ flexBasis: `${Math.round(ratio * 100)}%` }}>
            <strong>القائمة</strong>
            <span>{Math.round(ratio * 100)}%</span>
          </div>
        )}
        <div className="rm-split-handle" aria-hidden="true">
          <GripVertical size={12} />
        </div>
        <div className="rm-split-pane is-end">
          <strong>مساحة العمل</strong>
          <span>{collapsed ? '100%' : `${100 - Math.round(ratio * 100)}%`}</span>
        </div>
      </div>

      {!collapsed && (
        <input
          type="range"
          min={22}
          max={72}
          value={Math.round(ratio * 100)}
          aria-label="تعديل عرض اللوح الجانبي"
          onChange={(e) => setRatio(clampSplitRatio(Number(e.target.value) / 100))}
          className="rm-range"
        />
      )}
    </div>
  );
}
