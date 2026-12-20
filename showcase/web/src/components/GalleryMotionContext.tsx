import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  computeCardStaggerMs,
  getGalleryMotionProfile,
  shouldCardAutoplay,
  type PreviewDemoState,
} from './galleryMotionModel';

interface GalleryMotionContextValue {
  globalPaused: boolean;
  prefersReducedMotion: boolean;
  isDocumentVisible: boolean;
  globalReplayNonce: number;
  toggleGlobalPaused: () => void;
  replayAll: () => void;
}

const GalleryMotionContext = createContext<GalleryMotionContextValue>({
  globalPaused: false,
  prefersReducedMotion: false,
  isDocumentVisible: true,
  globalReplayNonce: 0,
  toggleGlobalPaused: () => undefined,
  replayAll: () => undefined,
});

function readPrefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function readDocumentVisible(): boolean {
  if (typeof document === 'undefined') return true;
  return document.visibilityState !== 'hidden';
}

export function GalleryMotionProvider({ children }: { children: React.ReactNode }) {
  const [globalPaused, setGlobalPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(
    readPrefersReducedMotion,
  );
  const [isDocumentVisible, setIsDocumentVisible] = useState<boolean>(readDocumentVisible);
  const [globalReplayNonce, setGlobalReplayNonce] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };
    setPrefersReducedMotion(mq.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const onVisChange = () => {
      setIsDocumentVisible(document.visibilityState !== 'hidden');
    };
    document.addEventListener('visibilitychange', onVisChange);
    return () => document.removeEventListener('visibilitychange', onVisChange);
  }, []);

  const toggleGlobalPaused = useCallback(() => {
    setGlobalPaused((prev) => !prev);
  }, []);

  const replayAll = useCallback(() => {
    setGlobalPaused(false);
    setGlobalReplayNonce((n) => n + 1);
  }, []);

  const value = useMemo<GalleryMotionContextValue>(
    () => ({
      globalPaused,
      prefersReducedMotion,
      isDocumentVisible,
      globalReplayNonce,
      toggleGlobalPaused,
      replayAll,
    }),
    [
      globalPaused,
      prefersReducedMotion,
      isDocumentVisible,
      globalReplayNonce,
      toggleGlobalPaused,
      replayAll,
    ],
  );

  return (
    <GalleryMotionContext.Provider value={value}>{children}</GalleryMotionContext.Provider>
  );
}

export function useGalleryMotionControls(): GalleryMotionContextValue {
  return useContext(GalleryMotionContext);
}

export interface CardAutoplayController {
  hasMotion: boolean;
  isPlaying: boolean;
  cardPaused: boolean;
  prefersReducedMotion: boolean;
  demo: PreviewDemoState;
  toggleCardPaused: () => void;
  replayCard: () => void;
}

/**
 * Per-card staggered autoplay hook.
 * Pauses automatically when scrolled offscreen (IntersectionObserver),
 * when the tab is hidden, when prefers-reduced-motion is active, or when paused.
 */
export function useCardAutoplay(
  id: string,
  cardIndex: number,
  containerRef: React.RefObject<HTMLElement | null>,
): CardAutoplayController {
  const { globalPaused, prefersReducedMotion, isDocumentVisible, globalReplayNonce } =
    useGalleryMotionControls();
  const profile = getGalleryMotionProfile(id);
  const hasMotion = profile.kind !== 'static';

  const [isVisible, setIsVisible] = useState(true);
  const [cardPaused, setCardPaused] = useState(false);
  const [tick, setTick] = useState(0);
  const [localReplayNonce, setLocalReplayNonce] = useState(0);

  useEffect(() => {
    if (!hasMotion) return;
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsVisible(entry.isIntersecting && entry.intersectionRatio > 0.05);
        }
      },
      { threshold: [0, 0.08, 0.25], rootMargin: '60px 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [containerRef, hasMotion]);

  // Reset card-level pause when global replay is triggered
  useEffect(() => {
    if (globalReplayNonce === 0) return;
    setCardPaused(false);
    setTick(0);
    setLocalReplayNonce((n) => n + 1);
  }, [globalReplayNonce]);

  const isPlaying = shouldCardAutoplay({
    hasMotion,
    globalPaused,
    cardPaused,
    prefersReducedMotion,
    isVisible,
    isDocumentVisible,
  });

  useEffect(() => {
    if (!isPlaying || profile.intervalMs <= 0) return;

    const staggerMs = computeCardStaggerMs(cardIndex);
    let intervalId: number | undefined;

    const advance = () => {
      setTick((prev) => prev + 1);
      if (profile.kind === 'replay-entrance') {
        setLocalReplayNonce((n) => n + 1);
      }
    };

    const startTimeout = window.setTimeout(() => {
      advance();
      intervalId = window.setInterval(advance, profile.intervalMs);
    }, staggerMs);

    return () => {
      window.clearTimeout(startTimeout);
      if (intervalId !== undefined) {
        window.clearInterval(intervalId);
      }
    };
  }, [isPlaying, profile.intervalMs, profile.kind, cardIndex]);

  const toggleCardPaused = useCallback(() => {
    setCardPaused((prev) => !prev);
  }, []);

  const replayCard = useCallback(() => {
    setCardPaused(false);
    setTick((prev) => prev + 1);
    setLocalReplayNonce((n) => n + 1);
  }, []);

  const demo = useMemo<PreviewDemoState>(
    () => ({
      active: isPlaying,
      tick,
      replayNonce: localReplayNonce + globalReplayNonce,
      reducedMotion: prefersReducedMotion,
    }),
    [isPlaying, tick, localReplayNonce, globalReplayNonce, prefersReducedMotion],
  );

  return {
    hasMotion,
    isPlaying,
    cardPaused,
    prefersReducedMotion,
    demo,
    toggleCardPaused,
    replayCard,
  };
}
