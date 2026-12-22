import React from 'react';
import type { CatalogRecord } from '../catalog/catalogUtils';
import type { ComponentMetaEntry, LabValues } from '../catalog/componentMeta';
import uiMomentsCatalog from '../data/uiMomentsCatalog.json';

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
  | 'design-systems'
  | 'ui-moments';

export interface ExtensionPreviewProps {
  mode: 'card' | 'lab';
  lab?: LabValues;
  replayKey?: number;
}

export interface WebShowcaseExtension {
  record: CatalogRecord;
  section?: GallerySectionId;
  synonymsAr?: string[];
  dependencies?: string[];
  meta?: Partial<ComponentMetaEntry>;
  /** A reference-only entry is never treated as a Kayan implementation or code sample. */
  referenceOnly?: boolean;
  /** Optional unique live React preview. */
  preview?: {
    componentKey: string;
    render: (props: ExtensionPreviewProps) => React.ReactNode;
  };
  /** Explicitly marks temporary trial registrations. */
  isTrial?: boolean;
}

interface UiMomentsReferenceItem {
  id: string;
  title: string;
  englishTitle: string;
  type: string;
  summary: string;
  category: string;
  library: string;
  sourceUrl: string;
  tags: string[];
  featured: boolean;
  previewUrl: string;
}

const UI_MOMENTS_LICENSE =
  'MIT (UI Moments project); third-party licenses and notices are preserved in /ui-moments/CREDITS.md and /ui-moments/gallery/*/dist/THIRD_PARTY_LICENSES.*';

function toUiMomentsExtension(item: UiMomentsReferenceItem): WebShowcaseExtension {
  const id = `ui-moments-${item.id}`;
  return {
    section: 'ui-moments',
    referenceOnly: true,
    dependencies: ['/ui-moments/ static reference assets'],
    synonymsAr: ['مرجع خارجي', 'UI Moments', item.type, item.library],
    record: {
      id,
      name: item.englishTitle,
      kind: 'component',
      category: 'external-reference',
      platforms: ['web'],
      status: 'review',
      states: ['upstream-reference'],
      variants: ['original-upstream-design'],
      supports: {
        rtl: false,
        dark: false,
        light: false,
        reduced_motion: false,
        keyboard: false,
      },
      provenance: {
        type: 'external-reference',
        source_id: 'guanmo-ai/ui-moments',
        license: UI_MOMENTS_LICENSE,
        attribution_required: true,
      },
    },
    meta: {
      titleAr: item.englishTitle,
      descriptionAr: 'مرجع UI Moments أصلي داخل بطاقة معرض Kayan؛ ليس تنفيذًا canonical من Kayan.',
      props: [],
      controls: [],
      codeExample: () => '',
      supportsReplay: false,
      defaultLab: {},
    },
    preview: {
      componentKey: `UiMomentsReference:${item.id}`,
      render: ({ mode }) =>
        React.createElement('iframe', {
          className: 'ui-moments-reference-preview',
          src: item.previewUrl,
          title: `UI Moments — ${item.englishTitle}`,
          loading: mode === 'card' ? 'lazy' : 'eager',
          allow: 'clipboard-write; fullscreen',
          style: {
            display: 'block',
            width: '100%',
            height: '100%',
            minHeight: mode === 'card' ? '224px' : '420px',
            border: 0,
            background: 'transparent',
          },
        }),
    },
  };
}

/** Kayan showcase extensions: source-licensed examples remain reference-only. */
export const REGISTERED_WEB_EXTENSIONS: WebShowcaseExtension[] = (
  uiMomentsCatalog as UiMomentsReferenceItem[]
).map(toUiMomentsExtension);
