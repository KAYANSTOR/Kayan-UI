import React, { useRef, useState } from 'react';

export function KayanGlass({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--k-mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--k-my', `${e.clientY - rect.top}px`);
  };

  return (
    <div
      className={`kayan-glass ${className}`.trim()}
      onPointerMove={handlePointerMove}
    >
      <span className="kayan-glass__refraction" aria-hidden="true" />
      <div className="kayan-glass__inner">{children}</div>
    </div>
  );
}

export function KayanGlow({
  children,
  className = '',
  tone = 'primary',
}: {
  children: React.ReactNode;
  className?: string;
  tone?: 'primary' | 'accent' | 'success';
}) {
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100;
    const y = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100;
    e.currentTarget.style.setProperty('--k-gx', `${x.toFixed(1)}%`);
    e.currentTarget.style.setProperty('--k-gy', `${y.toFixed(1)}%`);
  };

  return (
    <div
      className={`kayan-glow kayan-glow--${tone} ${className}`.trim()}
      onPointerMove={handlePointerMove}
    >
      {children}
    </div>
  );
}

export function KayanGradient({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`kayan-gradient ${className}`.trim()}>
      <span className="kayan-gradient__sweep" aria-hidden="true" />
      <div className="kayan-gradient__inner">{children}</div>
    </div>
  );
}

export function KayanMesh({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`kayan-mesh ${className}`.trim()}>
      <span className="kayan-mesh__orb kayan-mesh__orb--a" aria-hidden="true" />
      <span className="kayan-mesh__orb kayan-mesh__orb--b" aria-hidden="true" />
      <div className="kayan-mesh__inner">{children}</div>
    </div>
  );
}

export function KayanAnimatedBorder({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`kayan-animated-border ${className}`.trim()}>
      <div className="kayan-animated-border__content">{children}</div>
    </div>
  );
}

export function KayanTilt({
  children,
  className = '',
  maxTilt = 10,
}: {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / Math.max(1, rect.width); // 0..1
    const py = (e.clientY - rect.top) / Math.max(1, rect.height); // 0..1
    const rotY = (px - 0.5) * 2 * maxTilt;
    const rotX = (0.5 - py) * 2 * maxTilt;
    el.style.setProperty('--k-rx', `${rotX.toFixed(2)}deg`);
    el.style.setProperty('--k-ry', `${rotY.toFixed(2)}deg`);
    el.style.setProperty('--k-glare-x', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--k-glare-y', `${(py * 100).toFixed(1)}%`);
    if (!active) setActive(true);
  };

  const handlePointerLeave = () => {
    setActive(false);
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--k-rx', '0deg');
    el.style.setProperty('--k-ry', '0deg');
  };

  return (
    <div
      ref={ref}
      className={`kayan-tilt${active ? ' is-tilting' : ''} ${className}`.trim()}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="kayan-tilt__surface">
        {children}
        <span className="kayan-tilt__glare" aria-hidden="true" />
      </div>
    </div>
  );
}
