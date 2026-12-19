export type ThemeMode = 'light' | 'dark';

let isTransitioning = false;

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return true;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function applyThemeMode(mode: ThemeMode): void {
  const root = document.documentElement;
  if (!root.getAttribute('data-kayan-brand')) {
    root.setAttribute('data-kayan-brand', 'kayan-default');
  }
  root.setAttribute('data-kayan-mode', mode);
  root.style.colorScheme = mode;
  try {
    window.localStorage.setItem('kayan-showcase-mode', mode);
  } catch {
    // Ignore storage access restrictions inside embedded frames
  }
}

/**
 * Triggers the iris-collapse veil + expanding wavefront ring transition
 * originating from the theme toggle button center.
 * Drops overlapping clicks during the 620ms transition and skips animation
 * when prefers-reduced-motion is enabled.
 */
export function runThemeIrisTransition(
  nextMode: ThemeMode,
  sourceEl: HTMLElement | null,
  onApplyState: (mode: ThemeMode) => void,
): void {
  if (isTransitioning) return;

  if (prefersReducedMotion() || !sourceEl) {
    applyThemeMode(nextMode);
    onApplyState(nextMode);
    return;
  }

  isTransitioning = true;

  const rect = sourceEl.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const reach =
    Math.ceil(
      Math.hypot(
        Math.max(cx, window.innerWidth - cx),
        Math.max(cy, window.innerHeight - cy),
      ),
    ) + 10;

  // Read outgoing canvas color BEFORE flipping theme attribute
  const outgoingBg = window.getComputedStyle(document.body).backgroundColor;

  const veil = document.createElement('div');
  veil.id = 'tvl';
  veil.setAttribute('data-anim', 'true');
  veil.setAttribute('aria-hidden', 'true');
  veil.style.background = outgoingBg;
  const startClip = `circle(${reach}px at ${cx}px ${cy}px)`;
  veil.style.clipPath = startClip;
  (veil.style as CSSStyleDeclaration & { webkitClipPath?: string }).webkitClipPath =
    startClip;

  const ring = document.createElement('div');
  ring.id = 'tvr';
  ring.setAttribute('data-anim', 'true');
  ring.setAttribute('aria-hidden', 'true');
  ring.style.left = `${cx - 16}px`;
  ring.style.top = `${cy - 16}px`;

  document.body.append(veil, ring);

  // Swap palette cleanly in a single frame under the outgoing veil
  document.documentElement.classList.add('tswap');
  applyThemeMode(nextMode);
  onApplyState(nextMode);

  // Force style flush so the browser commits the starting clip-path circle before collapsing
  void veil.getBoundingClientRect();

  // Trigger iris collapse & shockwave ring on the next committed paint
  window.requestAnimationFrame(() => {
    veil.classList.add('go');
    ring.classList.add('go');
    const endClip = `circle(0px at ${cx}px ${cy}px)`;
    veil.style.clipPath = endClip;
    (veil.style as CSSStyleDeclaration & { webkitClipPath?: string }).webkitClipPath =
      endClip;
  });

  let finished = false;
  const cleanup = () => {
    if (finished) return;
    finished = true;
    veil.remove();
    ring.remove();
    document.documentElement.classList.remove('tswap');
    isTransitioning = false;
  };

  veil.addEventListener('transitionend', cleanup, { once: true });
  window.setTimeout(cleanup, 760);
}
