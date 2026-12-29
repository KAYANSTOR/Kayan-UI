import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  ChevronLeft,
  Copy,
  Layers,
  MoreVertical,
  Pin,
  Share2,
  ShieldCheck,
  Sparkles,
  Trash2,
} from 'lucide-react';
import type { LabValues } from '../catalog/componentMeta';
import {
  computeClampedContextMenuPosition,
  computeCollisionAwareHoverPosition,
} from './coreAdvancedModel';

interface ContextMenuHoverCardProps {
  mode?: 'card' | 'lab';
  lab?: LabValues;
}

export function ContextMenuHoverCard({ mode = 'card', lab }: ContextMenuHoverCardProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const hoverAnchorRef = useRef<HTMLButtonElement>(null);
  const openTimerRef = useRef<number | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const hoverSubOpenedAtRef = useRef<number>(0);
  const subCloseTimerRef = useRef<number | null>(null);

  const openDelayMs = Math.max(0, Math.min(600, Number(lab?.openDelayMs ?? 180)));
  const preferredHoverSide = (lab?.hoverSide === 'top' ? 'top' : 'bottom') as 'top' | 'bottom';

  const [hoverOpen, setHoverOpen] = useState(false);
  const [hoverPos, setHoverPos] = useState<{
    left: number;
    top: number;
    side: 'top' | 'bottom';
    flipped: boolean;
  }>({ left: 16, top: 64, side: 'bottom', flipped: false });

  const [menuOpen, setMenuOpen] = useState(false);
  const [submenuOpen, setSubmenuOpen] = useState(false);
  const [menuPos, setMenuPos] = useState<{
    left: number;
    top: number;
    submenuSide: 'inline-end' | 'inline-start-flip';
  }>({ left: 20, top: 20, submenuSide: 'inline-end' });

  const [pinned, setPinned] = useState(false);
  const [lastActionAr, setLastActionAr] = useState('انقر بزر الفأرة الأيمن على السطح أو مرّر على شارة الهوية');

  useEffect(() => {
    return () => {
      if (openTimerRef.current) window.clearTimeout(openTimerRef.current);
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
      if (subCloseTimerRef.current) window.clearTimeout(subCloseTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (stageRef.current && e.target instanceof Node && !stageRef.current.contains(e.target)) {
        setMenuOpen(false);
        setSubmenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setSubmenuOpen(false);
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const recalcHoverCard = () => {
    const stageEl = stageRef.current;
    const anchorEl = hoverAnchorRef.current;
    if (!stageEl || !anchorEl) return;
    const stageRect = stageEl.getBoundingClientRect();
    const anchorRect = anchorEl.getBoundingClientRect();
    const cardSize = {
      width: Math.min(252, Math.max(196, stageRect.width - 24)),
      height: 132,
    };
    const next = computeCollisionAwareHoverPosition(
      {
        left: anchorRect.left - stageRect.left,
        top: anchorRect.top - stageRect.top,
        width: anchorRect.width,
        height: anchorRect.height,
      },
      cardSize,
      { width: stageRect.width, height: stageRect.height },
      preferredHoverSide,
      8,
      8,
    );
    setHoverPos(next);
  };

  const scheduleHoverOpen = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (hoverOpen) {
      recalcHoverCard();
      return;
    }
    openTimerRef.current = window.setTimeout(() => {
      recalcHoverCard();
      setHoverOpen(true);
    }, openDelayMs);
  };

  const scheduleHoverClose = () => {
    if (openTimerRef.current) {
      window.clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    closeTimerRef.current = window.setTimeout(() => {
      setHoverOpen(false);
    }, 150);
  };

  const openMenuAtPoint = (clientX: number, clientY: number) => {
    const stageEl = stageRef.current;
    if (!stageEl) return;
    const rect = stageEl.getBoundingClientRect();
    const computed = computeClampedContextMenuPosition(
      clientX - rect.left,
      clientY - rect.top,
      { width: 204, height: 184 },
      { width: rect.width, height: rect.height },
      8,
    );
    setMenuPos(computed);
    setSubmenuOpen(false);
    setMenuOpen(true);
    setHoverOpen(false);
  };

  const handleTriggerButtonMenu = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    openMenuAtPoint(rect.left + rect.width / 2, rect.bottom + 6);
  };

  const runMenuAction = (label: string) => {
    setLastActionAr(label);
    setMenuOpen(false);
    setSubmenuOpen(false);
  };

  return (
    <div
      ref={stageRef}
      className={`c2-widget c2-ctx-stage${mode === 'card' ? ' is-card' : ' is-lab'}`}
      dir="rtl"
      onContextMenu={(e) => {
        e.preventDefault();
        openMenuAtPoint(e.clientX, e.clientY);
      }}
      onClick={() => {
        if (menuOpen) {
          setMenuOpen(false);
          setSubmenuOpen(false);
        }
      }}
      data-testid="core2-ctx-hover-root"
    >
      {/* Top Row: Hover Card Anchor + Context Menu Touch Fallback */}
      <div className="c2-ctx-stage__bar">
        <button
          ref={hoverAnchorRef}
          type="button"
          className={`c2-hover-trigger${hoverOpen ? ' is-open' : ''}`}
          aria-expanded={hoverOpen}
          onMouseEnter={scheduleHoverOpen}
          onMouseLeave={scheduleHoverClose}
          onFocus={scheduleHoverOpen}
          onBlur={scheduleHoverClose}
          onClick={(e) => {
            e.stopPropagation();
            if (hoverOpen) {
              setHoverOpen(false);
            } else {
              recalcHoverCard();
              setHoverOpen(true);
            }
          }}
          data-testid="hover-card-trigger"
        >
          <span className="c2-hover-avatar" aria-hidden="true">
            K
          </span>
          <span className="c2-hover-trigger__meta">
            <strong dir="ltr">@kayan-primitives</strong>
            <small>مرّر أو اضغط للمعاينة الذكية</small>
          </span>
        </button>

        <button
          type="button"
          className="c2-ctx-fallback-btn"
          onClick={handleTriggerButtonMenu}
          aria-haspopup="menu"
          aria-expanded={menuOpen}
          data-testid="context-menu-trigger-btn"
        >
          <MoreVertical size={15} aria-hidden="true" />
          <span>خيارات</span>
        </button>
      </div>

      {/* Interactive Surface Canvas */}
      <div className="c2-ctx-canvas" data-testid="context-menu-canvas">
        <div className="c2-ctx-canvas__badge">
          <ShieldCheck size={14} aria-hidden="true" />
          <span>{pinned ? 'مكوّن مثبّت في الأعلى' : 'منطقة قائمة السياق المتداخلة'}</span>
        </div>
        <p className="c2-ctx-canvas__status" role="status" aria-live="polite" data-testid="ctx-action-status">
          {lastActionAr}
        </p>
      </div>

      {/* Collision-Aware Smart Hover Card */}
      {hoverOpen && (
        <div
          role="dialog"
          aria-label="معاينة تفاصيل الحزمة"
          className={`c2-hover-card c2-hover-card--${hoverPos.side}`}
          style={{ left: `${hoverPos.left}px`, top: `${hoverPos.top}px` }}
          onMouseEnter={scheduleHoverOpen}
          onMouseLeave={scheduleHoverClose}
          onClick={(e) => e.stopPropagation()}
          data-testid="smart-hover-card"
        >
          <div className="c2-hover-card__head">
            <span className="c2-hover-avatar c2-hover-avatar--lg" aria-hidden="true">
              <Sparkles size={15} />
            </span>
            <div>
              <strong>طبقة كيان التفاعلية</strong>
              <small dir="ltr">radix-ui/primitives · {hoverPos.flipped ? 'تم قلب الاتجاه تلقائيًا' : 'محاذاة ذكية'}</small>
            </div>
          </div>
          <p className="c2-hover-card__desc">
            بطاقة تحويم تراعي حدود الشاشة وتدعم التأخير التلقائي والفتح باللمس ولوحة المفاتيح.
          </p>
        </div>
      )}

      {/* Nested Context Menu */}
      {menuOpen && (
        <div
          role="menu"
          aria-label="قائمة السياق المتداخلة"
          className="c2-ctx-menu"
          style={{ left: `${menuPos.left}px`, top: `${menuPos.top}px` }}
          onClick={(e) => e.stopPropagation()}
          data-testid="nested-context-menu"
        >
          <button
            type="button"
            role="menuitem"
            className="c2-ctx-item"
            onClick={() => runMenuAction('تم نسخ مقطع المكوّن (⌘C)')}
            data-testid="ctx-item-copy"
          >
            <span className="c2-ctx-item__start">
              <Copy size={14} aria-hidden="true" />
              <span>نسخ المقطع البرمجي</span>
            </span>
            <kbd className="c2-kbd c2-kbd--subtle" dir="ltr">
              ⌘C
            </kbd>
          </button>

          <button
            type="button"
            role="menuitem"
            className="c2-ctx-item"
            onClick={() => {
              setPinned((p) => !p);
              runMenuAction(pinned ? 'تم إلغاء التثبيت' : 'تم تثبيت المكوّن في الأعلى');
            }}
            data-testid="ctx-item-pin"
          >
            <span className="c2-ctx-item__start">
              {pinned ? <Check size={14} aria-hidden="true" /> : <Pin size={14} aria-hidden="true" />}
              <span>{pinned ? 'إلغاء التثبيت' : 'تثبيت في المفضّلة'}</span>
            </span>
            <kbd className="c2-kbd c2-kbd--subtle" dir="ltr">
              ⌘P
            </kbd>
          </button>

          <div className="c2-ctx-sep" role="separator" />

          {/* Nested Submenu Trigger */}
          <div
            className="c2-ctx-subwrap"
            onPointerEnter={(e) => {
              if (e.pointerType === 'mouse') {
                if (subCloseTimerRef.current) {
                  window.clearTimeout(subCloseTimerRef.current);
                  subCloseTimerRef.current = null;
                }
                hoverSubOpenedAtRef.current = Date.now();
                setSubmenuOpen(true);
              }
            }}
            onPointerLeave={(e) => {
              if (e.pointerType === 'mouse') {
                hoverSubOpenedAtRef.current = 0;
                subCloseTimerRef.current = window.setTimeout(() => {
                  setSubmenuOpen(false);
                }, 120);
              }
            }}
          >
            <button
              type="button"
              role="menuitem"
              aria-haspopup="menu"
              aria-expanded={submenuOpen}
              className={`c2-ctx-item${submenuOpen ? ' is-open' : ''}`}
              onClick={(e) => {
                e.stopPropagation();
                if (Date.now() - hoverSubOpenedAtRef.current < 450) {
                  hoverSubOpenedAtRef.current = 0;
                  setSubmenuOpen(true);
                  return;
                }
                setSubmenuOpen((prev) => !prev);
              }}
              data-testid="ctx-submenu-trigger"
            >
              <span className="c2-ctx-item__start">
                <Layers size={14} aria-hidden="true" />
                <span>نقل أو مشاركة</span>
              </span>
              <ChevronLeft size={14} aria-hidden="true" />
            </button>

            {submenuOpen && (
              <div
                role="menu"
                aria-label="خيارات فرعية"
                className={`c2-ctx-submenu c2-ctx-submenu--${menuPos.submenuSide}`}
                data-testid="ctx-nested-submenu"
              >
                <button
                  type="button"
                  role="menuitem"
                  className="c2-ctx-item"
                  onClick={() => runMenuAction('تمت المشاركة كرابط مباشر')}
                  data-testid="ctx-subitem-share"
                >
                  <span className="c2-ctx-item__start">
                    <Share2 size={14} aria-hidden="true" />
                    <span>مشاركة رابط مباشر</span>
                  </span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  className="c2-ctx-item c2-ctx-item--danger"
                  onClick={() => runMenuAction('تم تفريغ السجل المؤقت')}
                >
                  <span className="c2-ctx-item__start">
                    <Trash2 size={14} aria-hidden="true" />
                    <span>تفريغ السجل</span>
                  </span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
