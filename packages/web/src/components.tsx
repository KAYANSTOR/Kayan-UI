import React, { forwardRef, useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import '../../../tokens/generated/kayan.css';
import './styles.css';

/* -------------------------------------------------------------------------- */
/*  KayanButton — Tactile specular sheen + spring curve + SVG spinner         */
/* -------------------------------------------------------------------------- */

export type KayanButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
export type KayanButtonSize = 'sm' | 'md' | 'lg';

export interface KayanButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: KayanButtonVariant;
  size?: KayanButtonSize;
  loading?: boolean;
  loadingText?: string;
  fullWidth?: boolean;
}

export const KayanButton = forwardRef<HTMLButtonElement, KayanButtonProps>(function KayanButton(
  {
    variant = 'primary',
    size = 'md',
    loading = false,
    loadingText = 'جارٍ التنفيذ…',
    fullWidth = false,
    disabled,
    children,
    className = '',
    onPointerMove,
    ...props
  },
  ref,
) {
  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--k-mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--k-my', `${e.clientY - rect.top}px`);
    onPointerMove?.(e);
  };

  return (
    <button
      ref={ref}
      className={`kayan-button kayan-button--${variant} kayan-button--${size}${
        fullWidth ? ' kayan-button--full' : ''
      }${loading ? ' is-loading' : ''} ${className}`.trim()}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      onPointerMove={handlePointerMove}
      {...props}
    >
      <span className="kayan-button__sheen" aria-hidden="true" />
      {loading && (
        <svg
          className="kayan-spinner-svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.24" strokeWidth="2.4" />
          <path
            d="M21 12a9 9 0 0 0-9-9"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      )}
      <span className="kayan-button__label">{loading ? loadingText : children}</span>
    </button>
  );
});

/* -------------------------------------------------------------------------- */
/*  KayanCard — Specular pointer-tracked interactive surface                  */
/* -------------------------------------------------------------------------- */

export interface KayanCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'standard' | 'outlined' | 'elevated' | 'interactive';
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

export function KayanCard({
  variant = 'standard',
  padding = 'md',
  className = '',
  onPointerMove,
  children,
  ...props
}: KayanCardProps) {
  const tracksPointer = variant === 'interactive' || variant === 'elevated';

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (tracksPointer) {
      const rect = e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty('--k-mx', `${e.clientX - rect.left}px`);
      e.currentTarget.style.setProperty('--k-my', `${e.clientY - rect.top}px`);
    }
    onPointerMove?.(e);
  };

  return (
    <div
      className={`kayan-card kayan-card--${variant} kayan-card--padding-${padding} ${className}`.trim()}
      onPointerMove={handlePointerMove}
      {...props}
    >
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  KayanField — Precision input with focus rail & semantic SVG feedback      */
/* -------------------------------------------------------------------------- */

export interface KayanFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  hint?: string;
  error?: string;
  success?: string;
  fieldSize?: 'sm' | 'md' | 'lg';
}

export const KayanField = forwardRef<HTMLInputElement, KayanFieldProps>(function KayanField(
  { label, hint, error, success, id, fieldSize = 'md', className = '', ...props },
  ref,
) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const message = error ?? success ?? hint;
  const statusKind = error ? 'error' : success ? 'success' : 'neutral';

  return (
    <div className={`kayan-field kayan-field--${fieldSize} kayan-field--${statusKind} ${className}`.trim()}>
      {label && <label htmlFor={inputId}>{label}</label>}
      <div className="kayan-field__control">
        <input
          ref={ref}
          id={inputId}
          aria-invalid={Boolean(error)}
          aria-describedby={message ? `${inputId}-message` : undefined}
          {...props}
        />
        {statusKind !== 'neutral' && (
          <span className={`kayan-field__status-icon is-${statusKind}`} aria-hidden="true">
            {statusKind === 'error' ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 8v4m0 4h.01" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9" />
                <path d="m8.5 12.5 2.5 2.5 4.5-5" />
              </svg>
            )}
          </span>
        )}
      </div>
      {message && (
        <span
          id={`${inputId}-message`}
          className={`kayan-field__message${error ? ' is-error' : success ? ' is-success' : ''}`}
        >
          {message}
        </span>
      )}
    </div>
  );
});

/* -------------------------------------------------------------------------- */
/*  KayanStatePanel — Custom vector emblems & structured state architecture   */
/* -------------------------------------------------------------------------- */

export type KayanState = 'loading' | 'empty' | 'error' | 'success' | 'offline';

function StateEmblem({ state }: { state: KayanState }) {
  if (state === 'loading') {
    return (
      <svg className="kayan-state-svg kayan-state-svg--spin" width="26" height="26" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.2" strokeWidth="2.2" />
        <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    );
  }
  if (state === 'success') {
    return (
      <svg className="kayan-state-svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" strokeOpacity="0.28" />
        <path d="m8 12.5 2.8 2.8L16.5 9.5" />
      </svg>
    );
  }
  if (state === 'error') {
    return (
      <svg className="kayan-state-svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3 21 19H3L12 3Z" />
        <path d="M12 9.5v4m0 3h.01" />
      </svg>
    );
  }
  if (state === 'offline') {
    return (
      <svg className="kayan-state-svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 8.82a15 15 0 0 1 20 0M5 12.86a10 10 0 0 1 14 0M8.5 16.43a5 5 0 0 1 7 0" strokeOpacity="0.45" />
        <path d="M4 4l16 16" />
      </svg>
    );
  }
  return (
    <svg className="kayan-state-svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="5" width="16" height="14" rx="3" />
      <path d="M8 10h8M8 14h5" />
    </svg>
  );
}

export function KayanStatePanel({
  state,
  title,
  description,
  action,
}: {
  state: KayanState;
  title?: string;
  description?: string;
  action?: React.ReactNode;
}) {
  const defaults: Record<KayanState, [string, string]> = {
    loading: ['جارٍ تجهيز المحتوى', 'نحضّر البيانات الآن، يرجى الانتظار لحظة.'],
    empty: ['لا توجد عناصر بعد', 'ستظهر السجلات هنا بمجرد إضافتها.'],
    error: ['تعذّر إتمام الطلب', 'تحقّق من الإعدادات وحاول مجددًا.'],
    success: ['اكتمل بنجاح', 'تم تنفيذ الإجراء وتحديث الحالة.'],
    offline: ['الاتصال غير متاح', 'تحقّق من الشبكة وأعد المحاولة.'],
  };
  const [defaultTitle, defaultDescription] = defaults[state];
  return (
    <section
      className={`kayan-state-panel kayan-state-panel--${state}`}
      role={state === 'error' ? 'alert' : 'status'}
      aria-live="polite"
    >
      <span className="kayan-state-panel__icon" aria-hidden="true">
        <StateEmblem state={state} />
      </span>
      <h3>{title ?? defaultTitle}</h3>
      <p>{description ?? defaultDescription}</p>
      {action && <div className="kayan-state-panel__action">{action}</div>}
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  KayanSkeleton — Architectural multi-part shimmer compositions             */
/* -------------------------------------------------------------------------- */

export function KayanSkeleton({
  variant = 'text',
  width,
  height,
}: {
  variant?: 'text' | 'avatar' | 'card' | 'list';
  width?: string | number;
  height?: string | number;
}) {
  if (variant === 'card') {
    return (
      <div
        className="kayan-skeleton-card"
        style={{ width, height }}
        aria-label="جارٍ التحميل"
        role="status"
      >
        <div className="kayan-skeleton-card__head">
          <span className="kayan-skeleton kayan-skeleton--avatar-sm" />
          <div className="kayan-skeleton-card__meta">
            <span className="kayan-skeleton kayan-skeleton--line-md" />
            <span className="kayan-skeleton kayan-skeleton--line-sm" />
          </div>
        </div>
        <span className="kayan-skeleton kayan-skeleton--media" />
        <div className="kayan-skeleton-card__lines">
          <span className="kayan-skeleton kayan-skeleton--line-lg" />
          <span className="kayan-skeleton kayan-skeleton--line-md" />
        </div>
      </div>
    );
  }

  if (variant === 'list') {
    return (
      <div
        className="kayan-skeleton-list"
        style={{ width, height }}
        aria-label="جارٍ التحميل"
        role="status"
      >
        {[0, 1, 2].map((row) => (
          <div className="kayan-skeleton-list__row" key={row}>
            <span className="kayan-skeleton kayan-skeleton--avatar-sm" />
            <div className="kayan-skeleton-card__meta">
              <span className="kayan-skeleton kayan-skeleton--line-lg" />
              <span className="kayan-skeleton kayan-skeleton--line-sm" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (variant === 'text') {
    return (
      <div
        className="kayan-skeleton-text-group"
        style={{ width, height }}
        aria-label="جارٍ التحميل"
        role="status"
      >
        <span className="kayan-skeleton kayan-skeleton--line-lg" />
        <span className="kayan-skeleton kayan-skeleton--line-md" />
        <span className="kayan-skeleton kayan-skeleton--line-sm" />
      </div>
    );
  }

  return (
    <span
      className="kayan-skeleton kayan-skeleton--avatar"
      style={{ width, height }}
      aria-label="جارٍ التحميل"
      role="status"
    />
  );
}

/* -------------------------------------------------------------------------- */
/*  KayanAdaptiveNavigation — Fluid gliding active indicator + arrow keys     */
/* -------------------------------------------------------------------------- */

export interface KayanAdaptiveNavigationProps extends Omit<React.HTMLAttributes<HTMLElement>, 'onChange'> {
  items: Array<{ id: string; label: string; icon?: React.ReactNode }>;
  activeId: string;
  onChange?: (id: string) => void;
  mode?: 'auto' | 'rail' | 'bottom';
}

export function KayanAdaptiveNavigation({
  items,
  activeId,
  onChange,
  mode = 'auto',
  className = '',
  ...props
}: KayanAdaptiveNavigationProps) {
  const navRef = useRef<HTMLElement>(null);
  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [indicator, setIndicator] = useState<{ x: number; y: number; w: number; h: number } | null>(
    null,
  );

  const measure = useCallback(() => {
    const nav = navRef.current;
    const btn = btnRefs.current[activeId];
    if (!nav || !btn) return;
    setIndicator({
      x: btn.offsetLeft,
      y: btn.offsetTop,
      w: btn.offsetWidth,
      h: btn.offsetHeight,
    });
  }, [activeId]);

  useLayoutEffect(() => {
    measure();
    const nav = navRef.current;
    if (!nav || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(measure);
    ro.observe(nav);
    return () => ro.disconnect();
  }, [measure, items.length, mode]);

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    const isRail = mode === 'rail';
    const isRtl = navRef.current ? getComputedStyle(navRef.current).direction === 'rtl' : false;
    let delta = 0;
    if (isRail) {
      if (e.key === 'ArrowDown') delta = 1;
      if (e.key === 'ArrowUp') delta = -1;
    } else {
      if (e.key === 'ArrowRight') delta = isRtl ? -1 : 1;
      if (e.key === 'ArrowLeft') delta = isRtl ? 1 : -1;
    }
    if (delta === 0) return;
    e.preventDefault();
    const nextIdx = (idx + delta + items.length) % items.length;
    const next = items[nextIdx];
    if (next) {
      onChange?.(next.id);
      btnRefs.current[next.id]?.focus();
    }
  };

  return (
    <nav
      ref={navRef}
      aria-label="التنقّل الرئيسي"
      className={`kayan-adaptive-navigation kayan-adaptive-navigation--${mode} ${className}`.trim()}
      {...props}
    >
      {indicator && (
        <span
          className="kayan-adaptive-navigation__indicator"
          aria-hidden="true"
          style={{
            width: `${indicator.w}px`,
            height: `${indicator.h}px`,
            transform: `translate3d(${indicator.x}px, ${indicator.y}px, 0)`,
          }}
        />
      )}
      {items.map((item, idx) => (
        <button
          key={item.id}
          ref={(el) => {
            btnRefs.current[item.id] = el;
          }}
          type="button"
          className={item.id === activeId ? 'is-active' : ''}
          aria-current={item.id === activeId ? 'page' : undefined}
          onClick={() => onChange?.(item.id)}
          onKeyDown={(e) => handleKeyDown(e, idx)}
        >
          {item.icon && <span aria-hidden="true">{item.icon}</span>}
          <span>{item.label}</span>
        </button>
      ))}
    </nav>
  );
}

/* -------------------------------------------------------------------------- */
/*  KayanSheet — Smooth animated drawer + built-in Escape + drag handle       */
/* -------------------------------------------------------------------------- */

export interface KayanSheetProps extends React.HTMLAttributes<HTMLDivElement> {
  open: boolean;
  title?: string;
  onClose?: () => void;
  side?: 'start' | 'end' | 'bottom';
}

export function KayanSheet({
  open,
  title,
  onClose,
  side = 'end',
  children,
  className = '',
  ...props
}: KayanSheetProps) {
  useEffect(() => {
    if (!open || !onClose) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div
      className="kayan-sheet__backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose?.();
      }}
    >
      <section
        className={`kayan-sheet kayan-sheet--${side} ${className}`.trim()}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        {...props}
      >
        {side === 'bottom' && <span className="kayan-sheet__handle" aria-hidden="true" />}
        <header className="kayan-sheet__header">
          {title && <h2>{title}</h2>}
          <button type="button" className="kayan-sheet__close" aria-label="إغلاق" onClick={onClose}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </header>
        <div className="kayan-sheet__content">{children}</div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  KayanMetricCard — Tabular KPI display with crisp inline trend vector      */
/* -------------------------------------------------------------------------- */

export interface KayanMetricCardProps extends React.HTMLAttributes<HTMLDivElement> {
  label: string;
  value: React.ReactNode;
  change?: React.ReactNode;
  trend?: 'positive' | 'negative' | 'neutral';
  icon?: React.ReactNode;
}

function TrendSpark({ trend }: { trend: 'positive' | 'negative' | 'neutral' }) {
  const path =
    trend === 'positive'
      ? 'M2 14 L8 11 L13 12 L20 5 L26 7 L34 2'
      : trend === 'negative'
        ? 'M2 3 L9 6 L15 5 L22 11 L28 10 L34 14'
        : 'M2 9 L10 8 L18 9.5 L26 8.5 L34 9';
  return (
    <svg className="kayan-metric-card__spark" width="36" height="16" viewBox="0 0 36 16" fill="none" aria-hidden="true">
      <path d={path} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function KayanMetricCard({
  label,
  value,
  change,
  trend = 'neutral',
  icon,
  className = '',
  ...props
}: KayanMetricCardProps) {
  return (
    <div className={`kayan-metric-card kayan-metric-card--${trend} ${className}`.trim()} {...props}>
      <div className="kayan-metric-card__top">
        <span>{label}</span>
        {icon && <span className="kayan-metric-card__icon" aria-hidden="true">{icon}</span>}
      </div>
      <div className="kayan-metric-card__value-row">
        <strong>{value}</strong>
        <TrendSpark trend={trend} />
      </div>
      {change && (
        <span className="kayan-metric-card__change">
          {trend === 'positive' ? '↑' : trend === 'negative' ? '↓' : '•'} {change}
        </span>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  KayanSwipeConfirm — Real RTL-aware pointer drag + spring snap-back        */
/* -------------------------------------------------------------------------- */

export interface KayanSwipeConfirmProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
  label?: string;
  confirmLabel?: string;
  onConfirm?: () => void;
  disabled?: boolean;
}

export function KayanSwipeConfirm({
  label = 'اسحب للتأكيد',
  confirmLabel = 'تم التأكيد',
  onConfirm,
  disabled = false,
  className = '',
  ...props
}: KayanSwipeConfirmProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [progress, setProgress] = useState(0); // 0..1
  const dragOrigin = useRef<{ x: number; maxPx: number; dir: 1 | -1 } | null>(null);

  const commitConfirm = useCallback(() => {
    setProgress(1);
    setConfirmed(true);
    setDragging(false);
    onConfirm?.();
  }, [onConfirm]);

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (disabled || confirmed) return;
    const track = trackRef.current;
    if (!track) return;
    const thumbWidth = e.currentTarget.offsetWidth || 44;
    const maxPx = Math.max(40, track.clientWidth - thumbWidth - 10);
    const isRtl = getComputedStyle(track).direction === 'rtl';
    dragOrigin.current = { x: e.clientX, maxPx, dir: isRtl ? -1 : 1 };
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!dragging || !dragOrigin.current || disabled || confirmed) return;
    const { x, maxPx, dir } = dragOrigin.current;
    const rawDelta = (e.clientX - x) * dir;
    const next = Math.min(1, Math.max(0, rawDelta / maxPx));
    setProgress(next);
    if (next >= 0.88) {
      dragOrigin.current = null;
      commitConfirm();
    }
  };

  const handlePointerUp = () => {
    if (!dragging) return;
    setDragging(false);
    dragOrigin.current = null;
    if (progress >= 0.72) {
      commitConfirm();
    } else {
      setProgress(0);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (disabled || confirmed) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      commitConfirm();
    }
  };

  const thumbOffsetPct = progress * 100;

  return (
    <div
      ref={trackRef}
      className={`kayan-swipe-confirm${confirmed ? ' is-confirmed' : ''}${
        dragging ? ' is-dragging' : ''
      }${disabled ? ' is-disabled' : ''} ${className}`.trim()}
      style={{ '--k-swipe-p': String(progress) } as React.CSSProperties}
      {...props}
    >
      <div className="kayan-swipe-confirm__fill" aria-hidden="true" />
      <span className="kayan-swipe-confirm__label">{confirmed ? confirmLabel : label}</span>
      <div className="kayan-swipe-confirm__rail">
        <button
          type="button"
          className="kayan-swipe-confirm__thumb"
          disabled={disabled || confirmed}
          aria-label={confirmed ? confirmLabel : label}
          aria-pressed={confirmed}
          style={{ '--k-thumb-pct': `${thumbOffsetPct}%` } as React.CSSProperties}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onKeyDown={handleKeyDown}
        >
          {confirmed ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="m5 12 4.5 4.5L19 7" />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14m-6-6 6 6-6 6" />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  KayanAdaptiveGrid — Fluid auto-fit responsive surface layout              */
/* -------------------------------------------------------------------------- */

export interface KayanAdaptiveGridProps extends React.HTMLAttributes<HTMLDivElement> {
  minItemWidth?: string;
  gap?: 'sm' | 'md' | 'lg';
}

export function KayanAdaptiveGrid({
  minItemWidth = '220px',
  gap = 'md',
  className = '',
  style,
  ...props
}: KayanAdaptiveGridProps) {
  return (
    <div
      className={`kayan-adaptive-grid kayan-adaptive-grid--${gap} ${className}`.trim()}
      style={{ '--k-grid-min': minItemWidth, ...style } as React.CSSProperties}
      {...props}
    />
  );
}
