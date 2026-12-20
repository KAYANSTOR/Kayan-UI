import React, { useState } from 'react';
import {
  RVIOSHero,
  RVIOSProcessTimeline,
  RVIOSProductShowcase,
  RVIOSServiceList,
  RVIOSServiceRail,
  RVIOSTestimonial,
  RVIOSTrustMetrics,
  RVIOSWhatsAppCta,
} from '../../../../packages/web/src';
import type { LabValues } from '../catalog/componentMeta';
import type { PreviewDemoState } from '../components/galleryMotionModel';

export const RVIOS_PREVIEW_IDS = new Set([
  'rvios-hero',
  'rvios-service-rail',
  'rvios-trust-metrics',
  'rvios-service-list',
  'rvios-product-showcase',
  'rvios-process-timeline',
  'rvios-testimonial',
  'rvios-whatsapp-cta',
]);

interface RviosPreviewProps {
  id: string;
  mode: 'card' | 'lab';
  lab?: LabValues;
  demo?: PreviewDemoState;
}

export function RviosPreview({ id, mode, lab = {}, demo }: RviosPreviewProps) {
  const [railIndex, setRailIndex] = useState<number>(
    lab.active !== undefined ? Number(lab.active) : 0,
  );
  const [userPickedRail, setUserPickedRail] = useState(false);
  const [heroNote, setHeroNote] = useState<string | null>(null);

  const activeRail =
    mode === 'lab' && lab.active !== undefined
      ? Number(lab.active)
      : mode === 'card' && !userPickedRail && demo
        ? demo.tick % 4
        : railIndex;

  if (id === 'rvios-hero') {
    return (
      <div className={mode === 'card' ? 'rvios-stage rvios-stage--compact' : 'rvios-stage'}>
        <RVIOSHero
          eyebrow="KAYAN / RVIOS PATTERN"
          title="نبني الأنظمة، نصمم المستقبل."
          description="واجهات ومنتجات رقمية واضحة، سريعة، وقابلة للنمو."
          onPrimary={() => setHeroNote('تم تشغيل الإجراء الأساسي')}
          onSecondary={() => setHeroNote('تم فتح عرض الأعمال')}
        />
        {heroNote && mode === 'lab' && (
          <p className="preview-inline-feedback" role="status">
            {heroNote}
          </p>
        )}
      </div>
    );
  }

  if (id === 'rvios-service-rail') {
    return (
      <div className={mode === 'card' ? 'rvios-stage rvios-stage--compact' : 'rvios-stage'}>
        <RVIOSServiceRail
          active={activeRail}
          onChange={(idx) => {
            setUserPickedRail(true);
            setRailIndex(idx);
          }}
        />
      </div>
    );
  }

  if (id === 'rvios-trust-metrics') {
    return (
      <div className={mode === 'card' ? 'rvios-stage rvios-stage--compact' : 'rvios-stage'}>
        <RVIOSTrustMetrics />
      </div>
    );
  }

  if (id === 'rvios-service-list') {
    const items =
      mode === 'card'
        ? [
            'تصميم وتطوير المواقع الإلكترونية',
            'بناء الأنظمة وتطبيقات الويب',
            'تصميم وتطوير المتاجر الإلكترونية',
          ]
        : undefined;
    return (
      <div className={mode === 'card' ? 'rvios-stage rvios-stage--compact' : 'rvios-stage'}>
        <RVIOSServiceList items={items} />
      </div>
    );
  }

  if (id === 'rvios-product-showcase') {
    return (
      <div className={mode === 'card' ? 'rvios-stage rvios-stage--compact' : 'rvios-stage'}>
        <RVIOSProductShowcase />
      </div>
    );
  }

  if (id === 'rvios-process-timeline') {
    return (
      <div className={mode === 'card' ? 'rvios-stage rvios-stage--compact' : 'rvios-stage'}>
        <RVIOSProcessTimeline />
      </div>
    );
  }

  if (id === 'rvios-testimonial') {
    return (
      <div
        className={mode === 'card' ? 'rvios-stage rvios-stage--compact' : 'rvios-stage'}
        onClick={(e) => {
          if (mode === 'card' && (e.target as HTMLElement).closest('a')) {
            e.preventDefault();
          }
        }}
      >
        <RVIOSTestimonial />
      </div>
    );
  }

  if (id === 'rvios-whatsapp-cta') {
    return (
      <div
        onClick={(e) => {
          if (mode === 'card') e.preventDefault();
        }}
      >
        <RVIOSWhatsAppCta href="#catalog" label="راسلنا على واتساب" />
      </div>
    );
  }

  return null;
}
