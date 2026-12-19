import React, { forwardRef, useId } from 'react';
import '../../../tokens/generated/kayan.css';
import './styles.css';

export type KayanButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
export type KayanButtonSize = 'sm' | 'md' | 'lg';

export interface KayanButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: KayanButtonVariant;
  size?: KayanButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
}

export const KayanButton = forwardRef<HTMLButtonElement, KayanButtonProps>(function KayanButton(
  { variant = 'primary', size = 'md', loading = false, fullWidth = false, disabled, children, ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      className={`kayan-button kayan-button--${variant} kayan-button--${size}${fullWidth ? ' kayan-button--full' : ''}`}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading && <span className="kayan-spinner" aria-hidden="true" />}
      <span>{loading ? 'Loading…' : children}</span>
    </button>
  );
});

export interface KayanCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'standard' | 'outlined' | 'elevated' | 'interactive';
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

export function KayanCard({ variant = 'standard', padding = 'md', className = '', ...props }: KayanCardProps) {
  return <div className={`kayan-card kayan-card--${variant} kayan-card--padding-${padding} ${className}`} {...props} />;
}

export interface KayanFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  hint?: string;
  error?: string;
  success?: string;
  fieldSize?: 'sm' | 'md' | 'lg';
}

export const KayanField = forwardRef<HTMLInputElement, KayanFieldProps>(function KayanField(
  { label, hint, error, success, id, fieldSize = 'md', ...props },
  ref,
) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const message = error ?? success ?? hint;
  return (
    <div className={`kayan-field kayan-field--${fieldSize}`}>
      {label && <label htmlFor={inputId}>{label}</label>}
      <input ref={ref} id={inputId} aria-invalid={Boolean(error)} aria-describedby={message ? `${inputId}-message` : undefined} {...props} />
      {message && <span id={`${inputId}-message`} className={`kayan-field__message${error ? ' is-error' : success ? ' is-success' : ''}`}>{message}</span>}
    </div>
  );
});

export type KayanState = 'loading' | 'empty' | 'error' | 'success' | 'offline';
export function KayanStatePanel({ state, title, description, action }: { state: KayanState; title?: string; description?: string; action?: React.ReactNode }) {
  const defaults: Record<KayanState, [string, string]> = {
    loading: ['Loading', 'Please wait while we prepare your content.'],
    empty: ['Nothing here yet', 'New content will appear here when it is available.'],
    error: ['Something went wrong', 'Try again or contact support if the problem continues.'],
    success: ['All set', 'The operation completed successfully.'],
    offline: ['You are offline', 'Check your connection and try again.'],
  };
  const [defaultTitle, defaultDescription] = defaults[state];
  return <section className={`kayan-state-panel kayan-state-panel--${state}`} role={state === 'error' ? 'alert' : 'status'} aria-live="polite"><span className="kayan-state-panel__icon" aria-hidden="true">{state === 'success' ? '✓' : state === 'error' ? '!' : state === 'offline' ? '⌁' : state === 'loading' ? '…' : '○'}</span><h3>{title ?? defaultTitle}</h3><p>{description ?? defaultDescription}</p>{action}</section>;
}

export function KayanSkeleton({ variant = 'text', width, height }: { variant?: 'text' | 'avatar' | 'card' | 'list'; width?: string | number; height?: string | number }) {
  return <span className={`kayan-skeleton kayan-skeleton--${variant}`} style={{ width, height }} aria-label="Loading" role="status" />;
}


export interface KayanAdaptiveNavigationProps extends Omit<React.HTMLAttributes<HTMLElement>, 'onChange'> {
  items: Array<{ id: string; label: string; icon?: React.ReactNode }>;
  activeId: string;
  onChange?: (id: string) => void;
  mode?: 'auto' | 'rail' | 'bottom';
}
export function KayanAdaptiveNavigation({ items, activeId, onChange, mode = 'auto', className = '', ...props }: KayanAdaptiveNavigationProps) {
  return <nav aria-label="Primary navigation" className={`kayan-adaptive-navigation kayan-adaptive-navigation--${mode} ${className}`} {...props}>
    {items.map(item => <button key={item.id} type="button" className={item.id === activeId ? 'is-active' : ''} aria-current={item.id === activeId ? 'page' : undefined} onClick={() => onChange?.(item.id)}>
      {item.icon && <span aria-hidden="true">{item.icon}</span>}<span>{item.label}</span>
    </button>)}
  </nav>;
}

export interface KayanSheetProps extends React.HTMLAttributes<HTMLDivElement> {
  open: boolean;
  title?: string;
  onClose?: () => void;
  side?: 'start' | 'end' | 'bottom';
}
export function KayanSheet({ open, title, onClose, side = 'end', children, className = '', ...props }: KayanSheetProps) {
  if (!open) return null;
  return <div className="kayan-sheet__backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) onClose?.(); }}>
    <section className={`kayan-sheet kayan-sheet--${side} ${className}`} role="dialog" aria-modal="true" aria-label={title} {...props}>
      <header className="kayan-sheet__header">{title && <h2>{title}</h2>}<button type="button" aria-label="Close" onClick={onClose}>×</button></header>
      <div className="kayan-sheet__content">{children}</div>
    </section>
  </div>;
}

export interface KayanMetricCardProps extends React.HTMLAttributes<HTMLDivElement> {
  label: string;
  value: React.ReactNode;
  change?: React.ReactNode;
  trend?: 'positive' | 'negative' | 'neutral';
  icon?: React.ReactNode;
}
export function KayanMetricCard({ label, value, change, trend = 'neutral', icon, className = '', ...props }: KayanMetricCardProps) {
  return <div className={`kayan-metric-card kayan-metric-card--${trend} ${className}`} {...props}><div className="kayan-metric-card__top"><span>{label}</span>{icon && <span aria-hidden="true">{icon}</span>}</div><strong>{value}</strong>{change && <span className="kayan-metric-card__change">{trend === 'positive' ? '↑' : trend === 'negative' ? '↓' : '•'} {change}</span>}</div>;
}

export interface KayanSwipeConfirmProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
  label?: string;
  confirmLabel?: string;
  onConfirm?: () => void;
  disabled?: boolean;
}
export function KayanSwipeConfirm({ label = 'Slide to confirm', confirmLabel = 'Confirmed', onConfirm, disabled = false, className = '', ...props }: KayanSwipeConfirmProps) {
  const [confirmed, setConfirmed] = React.useState(false);
  return <div className={`kayan-swipe-confirm${confirmed ? ' is-confirmed' : ''} ${className}`} {...props}><span>{confirmed ? confirmLabel : label}</span><button type="button" disabled={disabled || confirmed} aria-label={confirmed ? confirmLabel : label} onClick={() => { setConfirmed(true); onConfirm?.(); }}>→</button></div>;
}

export interface KayanAdaptiveGridProps extends React.HTMLAttributes<HTMLDivElement> { minItemWidth?: string; gap?: 'sm' | 'md' | 'lg'; }
export function KayanAdaptiveGrid({ minItemWidth = '220px', gap = 'md', className = '', style, ...props }: KayanAdaptiveGridProps) {
  return <div className={`kayan-adaptive-grid kayan-adaptive-grid--${gap} ${className}`} style={{ '--k-grid-min': minItemWidth, ...style } as React.CSSProperties} {...props} />;
}
