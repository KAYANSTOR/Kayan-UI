/**
 * Pure, testable scheduling & classification model for Gallery live preview autoplay.
 *
 * Strictly distinguishes components with genuine motion/state transitions from
 * static presentation components so decorative motion is NEVER imposed on static content.
 */

export type GalleryMotionKind =
  | 'state-cycle'
  | 'replay-entrance'
  | 'continuous-native'
  | 'interactive-demo'
  | 'static';

export interface GalleryMotionProfile {
  kind: GalleryMotionKind;
  /** Interval in ms between demo state steps (0 for continuous CSS/RAF or static). */
  intervalMs: number;
  /** Number of discrete states in the demo cycle (1 for replay-only or static). */
  steps: number;
}

const MOTION_PROFILES: Record<string, GalleryMotionProfile> = {
  // Core UI — genuine state/motion demos only (card, metric-card, adaptive-grid, sheet remain static)
  button: { kind: 'state-cycle', intervalMs: 2800, steps: 2 },
  field: { kind: 'state-cycle', intervalMs: 3000, steps: 3 },
  'state-panel': { kind: 'state-cycle', intervalMs: 2700, steps: 4 },
  skeleton: { kind: 'continuous-native', intervalMs: 0, steps: 1 },
  'adaptive-navigation': { kind: 'state-cycle', intervalMs: 2400, steps: 3 },
  'swipe-confirm': { kind: 'replay-entrance', intervalMs: 3600, steps: 2 },

  // Canonical Motion & Effects (glass, gradient, mesh, kayan-icons remain static)
  reveal: { kind: 'replay-entrance', intervalMs: 3200, steps: 1 },
  press: { kind: 'interactive-demo', intervalMs: 2400, steps: 2 },
  stagger: { kind: 'replay-entrance', intervalMs: 3400, steps: 1 },
  glow: { kind: 'state-cycle', intervalMs: 2800, steps: 3 },
  'animated-border': { kind: 'continuous-native', intervalMs: 0, steps: 1 },
  'interactive-tilt': { kind: 'interactive-demo', intervalMs: 2600, steps: 4 },

  // RVIOS — only the stateful interactive rail & process timeline; static editorial sections stay still
  'rvios-service-rail': { kind: 'state-cycle', intervalMs: 2500, steps: 4 },

  // Fluid Motion — spring/morph/physics components (fluid-morph-dialog stays manual to avoid modal takeover)
  'fluid-shape-morph': { kind: 'continuous-native', intervalMs: 0, steps: 1 },
  'fluid-icon-morph': { kind: 'state-cycle', intervalMs: 2200, steps: 2 },
  'fluid-menu-morph': { kind: 'state-cycle', intervalMs: 3200, steps: 2 },
  'fluid-morph-button': { kind: 'state-cycle', intervalMs: 2000, steps: 3 },
  'fluid-copy-morph': { kind: 'state-cycle', intervalMs: 2600, steps: 2 },
  'fluid-morph-loader': { kind: 'state-cycle', intervalMs: 2800, steps: 2 },
  'fluid-pet': { kind: 'state-cycle', intervalMs: 2600, steps: 4 },
  'fluid-bot': { kind: 'state-cycle', intervalMs: 2400, steps: 4 },
  'fluid-mascot': { kind: 'state-cycle', intervalMs: 2800, steps: 4 },
  'fluid-segmented-picker': { kind: 'state-cycle', intervalMs: 2200, steps: 3 },
  'fluid-pill-tabs': { kind: 'state-cycle', intervalMs: 2400, steps: 2 },
  'fluid-spring-switch': { kind: 'state-cycle', intervalMs: 2300, steps: 2 },
  'fluid-spring-button': { kind: 'state-cycle', intervalMs: 2400, steps: 2 },
  'fluid-morph-island': { kind: 'state-cycle', intervalMs: 3200, steps: 2 },
  'fluid-stat-counter': { kind: 'state-cycle', intervalMs: 2600, steps: 3 },
  'fluid-spring-bars': { kind: 'state-cycle', intervalMs: 2700, steps: 3 },
  'fluid-area-morph': { kind: 'state-cycle', intervalMs: 2800, steps: 3 },
  'fluid-spring-calendar': { kind: 'state-cycle', intervalMs: 2400, steps: 3 },
  'fluid-progress-ring': { kind: 'state-cycle', intervalMs: 2500, steps: 4 },
  'fluid-rank-list': { kind: 'state-cycle', intervalMs: 2900, steps: 3 },
  'fluid-dashboard': { kind: 'state-cycle', intervalMs: 3200, steps: 2 },
  'fluid-line-dots': { kind: 'state-cycle', intervalMs: 2700, steps: 3 },
  'fluid-donut-morph': { kind: 'state-cycle', intervalMs: 2800, steps: 3 },
  'fluid-dot-grid': { kind: 'state-cycle', intervalMs: 2600, steps: 3 },
  'fluid-word-cycle': { kind: 'continuous-native', intervalMs: 0, steps: 1 },
  'fluid-text-reveal': { kind: 'replay-entrance', intervalMs: 3400, steps: 1 },
  'fluid-logo-wipe': { kind: 'state-cycle', intervalMs: 3000, steps: 2 },
  'fluid-island-toast': { kind: 'state-cycle', intervalMs: 2800, steps: 2 },
  'fluid-splash-choice': { kind: 'replay-entrance', intervalMs: 4200, steps: 2 },
  'fluid-splash-shapes': { kind: 'replay-entrance', intervalMs: 4400, steps: 1 },
  'fluid-splash-dots': { kind: 'replay-entrance', intervalMs: 4400, steps: 1 },
};

const STATIC_PROFILE: GalleryMotionProfile = {
  kind: 'static',
  intervalMs: 0,
  steps: 1,
};

const XR_INTAKE_INTERVALS: Record<string, { intervalMs: number; steps: number }> = {
  'xr-dotmatrix-theme-switch': { intervalMs: 2400, steps: 2 },
  'xr-pixel-otp-verify': { intervalMs: 1700, steps: 5 },
  'xr-payment-checkout-morph': { intervalMs: 2600, steps: 3 },
  'xr-file-drop-upload': { intervalMs: 2300, steps: 3 },
  'xr-curved-glass-sidebar': { intervalMs: 2500, steps: 4 },
  'xr-glass-nav-radial-dial': { intervalMs: 2400, steps: 4 },
  'xr-glass-otp-portal': { intervalMs: 2500, steps: 3 },
  'xr-glass-navbar-pill': { intervalMs: 2100, steps: 4 },
  'xr-glass-editorial-menu': { intervalMs: 2200, steps: 4 },
  'xr-glass-card-checkout': { intervalMs: 2500, steps: 3 },
  'xr-organic-fluid-buttons': { intervalMs: 2200, steps: 2 },
  'xr-glass-login-portal': { intervalMs: 2700, steps: 2 },
  'xr-magnifying-floating-dock': { intervalMs: 2000, steps: 5 },
  'xr-particle-card-carousel': { intervalMs: 2500, steps: 3 },
  'xr-multi-dock-nav-tabs': { intervalMs: 2200, steps: 4 },
  'xr-wardrobe-rail-selector': { intervalMs: 2300, steps: 4 },
  'xr-glass-coverflow-carousel': { intervalMs: 2400, steps: 3 },
  'xr-interactive-pricing-cards': { intervalMs: 2600, steps: 2 },
  'xr-fly-to-cart-card': { intervalMs: 2500, steps: 2 },
  'xr-hoop-shot-upload': { intervalMs: 2300, steps: 2 },
  'xr-thermal-receipt-printer': { intervalMs: 2400, steps: 3 },
  'xr-hanging-lanyard-badge': { intervalMs: 2100, steps: 3 },
  'xr-tactile-leather-panel': { intervalMs: 2600, steps: 3 },
  'xr-claymorphism-cards': { intervalMs: 2600, steps: 2 },
  'xr-particle-sphere-effect': { intervalMs: 2500, steps: 2 },
  'xr-ai-orb-dashboard': { intervalMs: 2800, steps: 2 },
  'xr-mascot-peek-login': { intervalMs: 2500, steps: 2 },
  'xr-analytics-dashboard-shell': { intervalMs: 2600, steps: 2 },
  'xr-interactive-footer': { intervalMs: 2300, steps: 3 },
  'xr-glass-pipeline-dashboard': { intervalMs: 2700, steps: 2 },
  'xr-spatial-shelf-commerce': { intervalMs: 2800, steps: 2 },
  'xr-finance-aperture-dashboard': { intervalMs: 2800, steps: 2 },
  'xr-lamp-pull-login': { intervalMs: 2800, steps: 2 },
  'xr-liquid-glass-hero': { intervalMs: 2700, steps: 2 },
  'xr-editorial-portfolio-switcher': { intervalMs: 2400, steps: 3 },
  'xr-split-auth-otp-flow': { intervalMs: 2700, steps: 2 },
  'xr-glass-chat-workspace': { intervalMs: 2600, steps: 2 },
  'xr-culinary-glide-hero': { intervalMs: 2600, steps: 2 },
};

const SITE_EXTRACTED_INTERVALS: Record<string, { intervalMs: number; steps: number }> = {
  'ks-3d-pedestal-stage': { intervalMs: 2800, steps: 3 },
  'ks-sliding-pill-header': { intervalMs: 2200, steps: 4 },
  'ks-service-panel-explorer': { intervalMs: 2500, steps: 3 },
  'ks-project-collection-viewer': { intervalMs: 2600, steps: 3 },
  'ks-quiet-ai-beacon': { intervalMs: 2700, steps: 2 },
  'alh-live-order-sync': { intervalMs: 2400, steps: 3 },
  'alh-ai-product-autofill': { intervalMs: 2500, steps: 3 },
  'alh-triple-feature-marquee': { intervalMs: 2800, steps: 2 },
  'alh-market-growth-chart': { intervalMs: 2200, steps: 6 },
  'rvs-organic-marble-canvas': { intervalMs: 2900, steps: 3 },
  'rvs-floating-proof-hero': { intervalMs: 2400, steps: 3 },
  'rvs-live-stores-marquee': { intervalMs: 2200, steps: 4 },
  'rvs-template-shelf-grid': { intervalMs: 2300, steps: 4 },
  'rvx-spatial-cube-hero': { intervalMs: 2600, steps: 3 },
  'rvx-word-scroll-reveal': { intervalMs: 2200, steps: 5 },
  'rvx-services-uptime-accordion': { intervalMs: 2600, steps: 3 },
};

const MOTION_PRIMITIVES_INTERVALS: Record<string, GalleryMotionProfile> = {
  'mp-text-morph': { kind: 'state-cycle', intervalMs: 2600, steps: 2 },
  'mp-spotlight': { kind: 'interactive-demo', intervalMs: 2200, steps: 4 },
};

export function getGalleryMotionProfile(id: string): GalleryMotionProfile {
  if (MOTION_PROFILES[id]) return MOTION_PROFILES[id];
  const xr = XR_INTAKE_INTERVALS[id];
  if (xr) {
    return { kind: 'state-cycle', intervalMs: xr.intervalMs, steps: xr.steps };
  }
  const sx = SITE_EXTRACTED_INTERVALS[id];
  if (sx) {
    return { kind: 'state-cycle', intervalMs: sx.intervalMs, steps: sx.steps };
  }
  const mp = MOTION_PRIMITIVES_INTERVALS[id];
  if (mp) {
    return mp;
  }
  return STATIC_PROFILE;
}

export function hasMeaningfulGalleryMotion(id: string): boolean {
  return getGalleryMotionProfile(id).kind !== 'static';
}

export interface PlaybackGateInput {
  hasMotion: boolean;
  globalPaused: boolean;
  cardPaused: boolean;
  prefersReducedMotion: boolean;
  isVisible: boolean;
  isDocumentVisible: boolean;
}

/**
 * Resolves whether a specific gallery card should currently run autoplay motion.
 * Automatically pauses when offscreen, when the browser tab is hidden, when
 * prefers-reduced-motion is enabled, or when paused globally/per-card.
 */
export function shouldCardAutoplay(input: PlaybackGateInput): boolean {
  if (!input.hasMotion) return false;
  if (input.prefersReducedMotion) return false;
  if (input.globalPaused || input.cardPaused) return false;
  if (!input.isDocumentVisible) return false;
  if (!input.isVisible) return false;
  return true;
}

/**
 * Deterministic stagger delay so visible cards across a 3-column grid
 * animate in a choreographed wave instead of ticking in lockstep.
 */
export function computeCardStaggerMs(cardIndex: number): number {
  const safeIndex = Math.max(0, Math.floor(cardIndex));
  return (safeIndex % 6) * 420 + 280;
}

export interface PreviewDemoState {
  /** True when the card is actively autoplaying motion. */
  active: boolean;
  /** Increments on each staggered step (used to cycle component states). */
  tick: number;
  /** Increments on explicit replay or entrance-replay cycles. */
  replayNonce: number;
  /** True when the user prefers reduced motion. */
  reducedMotion: boolean;
}
