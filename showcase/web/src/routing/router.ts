import { useCallback, useEffect, useState } from 'react';
import { ALL_GALLERY_SECTIONS, type GallerySectionId } from '../registry/webRegistry';

export type AppRoute =
  | { view: 'gallery'; section: GallerySectionId | 'all' }
  | { view: 'embla' }
  | { view: 'atheros' }
  | { view: 'item'; itemId: string };

const VALID_SECTION_IDS = new Set<string>(ALL_GALLERY_SECTIONS.map((s) => s.id));

export function parseHashRoute(hashInput: string): AppRoute {
  const raw = hashInput.replace(/^#/, '').trim();
  if (!raw || raw === '/' || raw === '/gallery') {
    return { view: 'gallery', section: 'all' };
  }

  const [pathPart, queryPart = ''] = raw.split('?');
  const normalizedPath = pathPart.startsWith('/') ? pathPart : `/${pathPart}`;

  if (normalizedPath === '/studio' || normalizedPath.startsWith('/studio/')) {
    return { view: 'gallery', section: 'all' };
  }

  if (normalizedPath === '/embla' || normalizedPath.startsWith('/embla/')) {
    return { view: 'embla' };
  }

  if (normalizedPath === '/atheros' || normalizedPath.startsWith('/atheros/')) {
    return { view: 'atheros' };
  }

  if (normalizedPath === '/ui-moments' || normalizedPath.startsWith('/ui-moments/')) {
    return { view: 'gallery', section: 'ui-moments' };
  }

  if (normalizedPath.startsWith('/item/')) {
    const encodedId = normalizedPath.slice('/item/'.length).replace(/\/+$/, '');
    if (encodedId) {
      try {
        return { view: 'item', itemId: decodeURIComponent(encodedId) };
      } catch {
        return { view: 'item', itemId: encodedId };
      }
    }
  }

  if (normalizedPath === '/gallery' || normalizedPath === '/') {
    const params = new URLSearchParams(queryPart);
    const sec = params.get('section');
    if (sec && VALID_SECTION_IDS.has(sec)) {
      return { view: 'gallery', section: sec as GallerySectionId };
    }
    return { view: 'gallery', section: 'all' };
  }

  return { view: 'gallery', section: 'all' };
}

export function buildGalleryHash(section: GallerySectionId | 'all' = 'all'): string {
  return section === 'all' ? '#/gallery' : `#/gallery?section=${encodeURIComponent(section)}`;
}

export function buildEmblaHash(): string {
  return '#/embla';
}

export function buildAtherosHash(): string {
  return '#/atheros';
}

export function buildUiMomentsHash(): string {
  return buildGalleryHash('ui-moments');
}

export function buildItemHash(itemId: string): string {
  return `#/item/${encodeURIComponent(itemId)}`;
}

export function buildDirectItemUrl(itemId: string): string {
  if (typeof window === 'undefined') return buildItemHash(itemId);
  return `${window.location.origin}${window.location.pathname}${buildItemHash(itemId)}`;
}

export function useHashRoute() {
  const [route, setRoute] = useState<AppRoute>(() => {
    if (typeof window === 'undefined') return { view: 'gallery', section: 'all' };
    return parseHashRoute(window.location.hash);
  });

  useEffect(() => {
    const sync = () => {
      setRoute(parseHashRoute(window.location.hash));
    };
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  const navigate = useCallback((targetHash: string) => {
    if (typeof window === 'undefined') return;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      setRoute(parseHashRoute(targetHash));
    }
  }, []);

  return { route, navigate };
}
