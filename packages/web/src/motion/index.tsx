import React, { useEffect, useRef, useState } from 'react';

export interface KayanRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'down' | 'scale';
}

export function KayanReveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}: KayanRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: '40px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`kayan-reveal kayan-reveal--${direction}${visible ? ' is-visible' : ''} ${className}`.trim()}
      style={{ '--k-reveal-delay': `${delay}ms` } as React.CSSProperties}
    >
      {children}
    </div>
  );
}

export interface KayanPressProps {
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
  magnetic?: boolean;
}

export function KayanPress({
  children,
  className = '',
  disabled = false,
  magnetic = true,
}: KayanPressProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [pressed, setPressed] = useState(false);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled || !magnetic || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
    ref.current.style.setProperty('--k-mag-x', `${(nx * 4).toFixed(2)}px`);
    ref.current.style.setProperty('--k-mag-y', `${(ny * 3.5).toFixed(2)}px`);
    ref.current.style.setProperty('--k-mx', `${e.clientX - rect.left}px`);
    ref.current.style.setProperty('--k-my', `${e.clientY - rect.top}px`);
  };

  const handlePointerLeave = () => {
    setPressed(false);
    if (!ref.current) return;
    ref.current.style.setProperty('--k-mag-x', '0px');
    ref.current.style.setProperty('--k-mag-y', '0px');
  };

  return (
    <div
      ref={ref}
      className={`kayan-press${disabled ? ' is-disabled' : ''}${
        pressed ? ' is-pressed' : ''
      } ${className}`.trim()}
      onPointerMove={handlePointerMove}
      onPointerDown={() => !disabled && setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onPointerCancel={() => setPressed(false)}
      onPointerLeave={handlePointerLeave}
    >
      {children}
    </div>
  );
}

export interface KayanStaggerProps {
  children: React.ReactNode;
  className?: string;
  stepMs?: number;
}

export function KayanStagger({ children, className = '', stepMs = 70 }: KayanStaggerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '40px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`kayan-stagger${visible ? ' is-visible' : ''} ${className}`.trim()}
      style={{ '--k-stagger-step': `${stepMs}ms` } as React.CSSProperties}
    >
      {React.Children.map(children, (child, i) => (
        <div
          className="kayan-stagger__item"
          style={{ '--k-stagger-index': i } as React.CSSProperties}
        >
          {child}
        </div>
      ))}
    </div>
  );
}
