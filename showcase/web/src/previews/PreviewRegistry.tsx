import React from 'react';
import { CORE_PREVIEW_IDS, CorePreview } from './CorePreviews';
import { MOTION_EFFECTS_PREVIEW_IDS, MotionEffectsPreview } from './MotionEffectsPreviews';
import { RVIOS_PREVIEW_IDS, RviosPreview } from './RviosPreviews';
import { FLUID_PREVIEW_IDS, FluidPreview } from './FluidPreviews';
import type { LabValues } from '../catalog/componentMeta';
import { WEB_REGISTRY, type ResolvedWebEntry } from '../registry/webRegistry';
import { buildItemHash } from '../routing/router';
import type { PreviewDemoState } from '../components/galleryMotionModel';
import {
  LOCAL_INTAKE_BY_ID,
  LocalIntakePreview,
  hasLocalIntakePreview,
} from '../intake/localIntakeRegistry';
import {
  SITE_EXTRACTED_BY_ID,
  SiteExtractedPreview,
  hasSiteExtractedPreview,
} from '../siteShowcase/siteExtractedRegistry';
import {
  MOTION_PRIMITIVES_BY_ID,
  hasMotionPrimitivesPreview,
} from '../motionPrimitives/motionPrimitivesRegistry';
import { MotionPrimitivesPreview } from '../motionPrimitives/MotionPrimitivesPreviews';
import {
  CORE_ADVANCED_BY_ID,
  CoreAdvancedPreview,
  hasCoreAdvancedPreview,
} from '../coreAdvanced/coreAdvancedRegistry';
import {
  MOTION_ADVANCED_BY_ID,
  MotionAdvancedPreview,
  hasMotionAdvancedPreview,
} from '../motionAdvanced/motionAdvancedRegistry';
import {
  DATA_ADVANCED_BY_ID,
  DataAdvancedPreview,
  hasDataAdvancedPreview,
} from '../dataAdvanced/dataAdvancedRegistry';
import {
  ROADMAP_BY_ID,
  RoadmapPreview,
  hasRoadmapPreview,
} from '../roadmapSuite/roadmapRegistry';
import {
  WAVE2_BY_ID,
  Wave2Preview,
  hasWave2Preview,
} from '../wave2Suite/wave2Registry';
import {
  WAVE3_BY_ID,
  Wave3Preview,
  hasWave3Preview,
} from '../wave3Suite/wave3Registry';
import { ImportedComponentPreview } from '../repoImporter/ImportedComponentPreview';
import { loadImportedComponents } from '../repoImporter/repoImporterModel';

export const BOUND_PREVIEW_IDS = new Set<string>([
  ...CORE_PREVIEW_IDS,
  ...MOTION_EFFECTS_PREVIEW_IDS,
  ...RVIOS_PREVIEW_IDS,
  ...FLUID_PREVIEW_IDS,
]);

export function hasRealPreview(id: string): boolean {
  const entry =
    WEB_REGISTRY.byId.get(id) ??
    WAVE3_BY_ID.get(id) ??
    WAVE2_BY_ID.get(id) ??
    ROADMAP_BY_ID.get(id) ??
    DATA_ADVANCED_BY_ID.get(id) ??
    CORE_ADVANCED_BY_ID.get(id) ??
    MOTION_ADVANCED_BY_ID.get(id) ??
    LOCAL_INTAKE_BY_ID.get(id) ??
    SITE_EXTRACTED_BY_ID.get(id) ??
    MOTION_PRIMITIVES_BY_ID.get(id);
  return entry ? entry.previewStatus === 'live' : false;
}

class PreviewBoundary extends React.Component<
  { children: React.ReactNode; id: string },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidUpdate(prevProps: { id: string }) {
    if (prevProps.id !== this.props.id && this.state.failed) {
      this.setState({ failed: false });
    }
  }

  render() {
    if (this.state.failed) {
      return (
        <div className="preview-unavailable" role="status">
          <strong>تعذّر تشغيل هذه المعاينة</strong>
          <small>المكوّن متاح للفحص من رابط المصدر في الكتالوج.</small>
        </div>
      );
    }
    return this.props.children;
  }
}

export interface ComponentPreviewProps {
  entry?: ResolvedWebEntry;
  id: string;
  mode?: 'card' | 'lab';
  lab?: LabValues;
  replayKey?: number;
  demo?: PreviewDemoState;
}

/**
 * Single unified entry point for all live web previews.
 * Never duplicates a live component across alias IDs; honestly classifies
 * re-exports and unimplemented catalog records.
 */
export function ComponentPreview({
  entry,
  id,
  mode = 'card',
  lab,
  replayKey = 0,
  demo,
}: ComponentPreviewProps) {
  const resolved =
    entry ??
    WEB_REGISTRY.byId.get(id) ??
    WAVE3_BY_ID.get(id) ??
    WAVE2_BY_ID.get(id) ??
    ROADMAP_BY_ID.get(id) ??
    DATA_ADVANCED_BY_ID.get(id) ??
    CORE_ADVANCED_BY_ID.get(id) ??
    MOTION_ADVANCED_BY_ID.get(id) ??
    LOCAL_INTAKE_BY_ID.get(id) ??
    SITE_EXTRACTED_BY_ID.get(id) ??
    MOTION_PRIMITIVES_BY_ID.get(id);

  if (!resolved || resolved.previewStatus === 'registered-no-preview') {
    return (
      <div className="preview-unavailable" role="status" data-preview-state="registered-no-preview">
        <strong>مسجل بلا معاينة</strong>
        <small>هذا السجل موجود في كتالوج الويب دون قطعة React منفّذة ومربوطة حاليًا.</small>
      </div>
    );
  }

  if (resolved.previewStatus === 'alias-reexport') {
    const canonicalEntry = resolved.canonicalId
      ? WEB_REGISTRY.byId.get(resolved.canonicalId)
      : undefined;
    return (
      <div className="preview-unavailable" role="status" data-preview-state="alias-reexport">
        <strong>مسجل بلا معاينة مستقلة</strong>
        <small>
          إعادة تصدير من <code>packages/web/src/rvios.ts</code> تشير إلى التنفيذ الأصلي{' '}
          <code>{resolved.canonicalId}</code> — لا تُكرَّر المعاينة الحية عبر معرّفين.
        </small>
        {resolved.canonicalId && (
          <a
            href={buildItemHash(resolved.canonicalId)}
            className="preview-canonical-link"
          >
            افتح المعاينة الحية الأصلية ({canonicalEntry?.meta.titleAr ?? resolved.canonicalId})
          </a>
        )}
      </div>
    );
  }

  let content: React.ReactNode = null;
  if (resolved.extensionRender) {
    content = resolved.extensionRender({ mode, lab, replayKey });
  } else if (CORE_PREVIEW_IDS.has(id)) {
    content = <CorePreview id={id} mode={mode} lab={lab} replayKey={replayKey} demo={demo} />;
  } else if (MOTION_EFFECTS_PREVIEW_IDS.has(id)) {
    content = (
      <MotionEffectsPreview id={id} mode={mode} lab={lab} replayKey={replayKey} demo={demo} />
    );
  } else if (RVIOS_PREVIEW_IDS.has(id)) {
    content = <RviosPreview id={id} mode={mode} lab={lab} demo={demo} />;
  } else if (FLUID_PREVIEW_IDS.has(id)) {
    content = <FluidPreview id={id} mode={mode} lab={lab} replayKey={replayKey} demo={demo} />;
  } else if (hasLocalIntakePreview(id)) {
    content = <LocalIntakePreview id={id} mode={mode} demo={demo} />;
  } else if (hasSiteExtractedPreview(id)) {
    content = <SiteExtractedPreview id={id} mode={mode} demo={demo} />;
  } else if (hasMotionPrimitivesPreview(id)) {
    content = <MotionPrimitivesPreview id={id} mode={mode} lab={lab} demo={demo} />;
  } else if (hasCoreAdvancedPreview(id)) {
    content = <CoreAdvancedPreview id={id} mode={mode} lab={lab} />;
  } else if (hasMotionAdvancedPreview(id)) {
    content = <MotionAdvancedPreview id={id} mode={mode} lab={lab} replayKey={replayKey} demo={demo} />;
  } else if (hasDataAdvancedPreview(id)) {
    content = <DataAdvancedPreview id={id} mode={mode} lab={lab} demo={demo} />;
  } else if (hasRoadmapPreview(id)) {
    content = <RoadmapPreview id={id} mode={mode} lab={lab} />;
  } else if (hasWave3Preview(id)) {
    content = <Wave3Preview id={id} mode={mode} lab={lab} />;
  } else if (hasWave2Preview(id)) {
    content = <Wave2Preview id={id} mode={mode} lab={lab} />;
  } else {
    const importedItem = loadImportedComponents().find((item) => item.id === id);
    if (importedItem) {
      content = <ImportedComponentPreview item={importedItem} mode={mode} />;
    } else {
      return (
        <div className="preview-unavailable" role="status" data-preview-state="registered-no-preview">
          <strong>مسجل بلا معاينة</strong>
          <small>لم يُربط تطبيق React حي لهذا المعرّف.</small>
        </div>
      );
    }
  }

  return <PreviewBoundary id={id}>{content}</PreviewBoundary>;
}
