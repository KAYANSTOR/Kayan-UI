import { useEffect, useState, type RefObject } from 'react';

/**
 * Automatically pauses Canvas/3D/marquee animations when the component scrolls
 * outside the viewport or when the user prefers reduced motion.
 */
export function useInViewPause(ref: RefObject<HTMLElement | null>): {
  inView: boolean;
  reducedMotion: boolean;
  shouldAnimate: boolean;
} {
  const [inView, setInView] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setInView(entry.isIntersecting);
      },
      { threshold: 0.08 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);

  return {
    inView,
    reducedMotion,
    shouldAnimate: inView && !reducedMotion,
  };
}
