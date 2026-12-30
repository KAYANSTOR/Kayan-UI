import { createElement, lazy, Suspense } from 'react';
import { WEB_CATALOG_RECORDS } from '../catalog/catalogUtils';
import type React from 'react';
import type { CatalogRecord } from '../catalog/catalogUtils';
import type { ComponentMetaEntry, LabValues } from '../catalog/componentMeta';

export type GallerySectionId =
  | 'components'
  | 'tabs-cards'
  | 'states-loading'
  | 'icons'
  | 'fonts'
  | 'motion'
  | 'shapes-effects'
  | 'three-d'
  | 'agents'
  | 'sections-templates'
  | 'design-systems';

export interface ExtensionPreviewProps {
  mode: 'card' | 'lab';
  lab?: LabValues;
  replayKey?: number;
}

/**
 * Single registration hook for adding a new web catalog entry and its optional
 * live preview without editing any gallery list, route, or search index.
 */
export interface WebShowcaseExtension {
  record: CatalogRecord;
  section?: GallerySectionId;
  synonymsAr?: string[];
  dependencies?: string[];
  meta?: Partial<ComponentMetaEntry>;
  /**
   * Optional unique live React preview. Must provide a unique componentKey so
   * no live preview is ever duplicated across different IDs.
   */
  preview?: {
    componentKey: string;
    render: (props: ExtensionPreviewProps) => React.ReactNode;
  };
  /** Explicitly marks temporary trial registrations. */
  isTrial?: boolean;
}

/**
 * Single point of registration for incremental web showcase entries.
 * Leave empty in production unless a verified web entry is being registered.
 */
const SileoPreview = lazy(() => import('../sileo/SileoPreview'));
const GoeyToastPreview = lazy(() => import('../goey-toast/GoeyToastPreview'));
const sileoRecord = WEB_CATALOG_RECORDS.find((record) => record.id === 'sileo-morphing-notifications');
const goeyToastRecord = WEB_CATALOG_RECORDS.find((record) => record.id === 'goey-toast-notifications');
export const REGISTERED_WEB_EXTENSIONS: WebShowcaseExtension[] = [
  ...(sileoRecord ? [{
    record: sileoRecord,
    section: 'states-loading' as const,
    synonymsAr: ['Sileo', 'morphing notifications', 'toast', 'إشعارات', 'تنبيهات', 'تحوّل', 'إشعارات سائلة'],
    dependencies: ['react', 'motion'],
    preview: {
      componentKey: 'SileoMorphingNotifications',
      render: (props: { mode: 'card' | 'lab'; replayKey?: number; labValues?: any }) =>
        createElement(Suspense, { fallback: null }, createElement(SileoPreview, props)),
    },
  }] : []),
  ...(goeyToastRecord ? [{
    record: goeyToastRecord,
    section: 'states-loading' as const,
    synonymsAr: ['goey-toast', 'gooey-toast', 'GooeyToaster', 'toast', 'sonner', 'إشعارات', 'تنبيهات', 'إشعارات سائلة', 'قوالب إشعارات'],
    dependencies: ['react', 'motion', 'sonner'],
    preview: {
      componentKey: 'GoeyToastNotifications',
      render: (props: { mode: 'card' | 'lab'; replayKey?: number; labValues?: any }) =>
        createElement(Suspense, { fallback: null }, createElement(GoeyToastPreview, props)),
    },
  }] : []),
];
