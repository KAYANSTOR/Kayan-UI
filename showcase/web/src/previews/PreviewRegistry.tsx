import React from 'react';
import { CORE_PREVIEW_IDS, CorePreview } from './CorePreviews';
import { MOTION_EFFECTS_PREVIEW_IDS, MotionEffectsPreview } from './MotionEffectsPreviews';
import { RVIOS_PREVIEW_IDS, RviosPreview } from './RviosPreviews';
import { FLUID_PREVIEW_IDS, FluidPreview } from './FluidPreviews';
import type { LabValues } from '../catalog/componentMeta';

export const BOUND_PREVIEW_IDS = new Set<string>([
  ...CORE_PREVIEW_IDS,
  ...MOTION_EFFECTS_PREVIEW_IDS,
  ...RVIOS_PREVIEW_IDS,
  ...FLUID_PREVIEW_IDS,
]);

export function hasRealPreview(id: string): boolean {
  return BOUND_PREVIEW_IDS.has(id);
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
          <small>المكوّن نفسه متاح من رابط المصدر في الكتالوج.</small>
        </div>
      );
    }
    return this.props.children;
  }
}

export interface ComponentPreviewProps {
  id: string;
  mode?: 'card' | 'lab';
  lab?: LabValues;
  replayKey?: number;
}

export function ComponentPreview({
  id,
  mode = 'card',
  lab,
  replayKey = 0,
}: ComponentPreviewProps) {
  if (!hasRealPreview(id)) {
    return (
      <div className="preview-unavailable" role="status">
        <strong>المعاينة غير متوفرة</strong>
        <small>لم يُربط تنفيذ React حي لهذا السجل بعد.</small>
      </div>
    );
  }

  let content: React.ReactNode = null;
  if (CORE_PREVIEW_IDS.has(id)) {
    content = <CorePreview id={id} mode={mode} lab={lab} replayKey={replayKey} />;
  } else if (MOTION_EFFECTS_PREVIEW_IDS.has(id)) {
    content = <MotionEffectsPreview id={id} mode={mode} lab={lab} replayKey={replayKey} />;
  } else if (RVIOS_PREVIEW_IDS.has(id)) {
    content = <RviosPreview id={id} mode={mode} lab={lab} />;
  } else if (FLUID_PREVIEW_IDS.has(id)) {
    content = <FluidPreview id={id} mode={mode} lab={lab} replayKey={replayKey} />;
  }

  return <PreviewBoundary id={id}>{content}</PreviewBoundary>;
}
