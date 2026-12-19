import React, { useState } from 'react';
import {
  KayanAnimatedBorder,
  KayanCard,
  KayanGlass,
  KayanGlow,
  KayanGradient,
  KayanIcon,
  KayanMesh,
  KayanPress,
  KayanReveal,
  KayanStagger,
  KayanTilt,
  type KayanIconName,
} from '../../../../packages/web/src';
import type { LabValues } from '../catalog/componentMeta';

export const MOTION_EFFECTS_PREVIEW_IDS = new Set([
  'reveal',
  'kayan-reveal',
  'press',
  'kayan-press',
  'stagger',
  'kayan-stagger',
  'glass',
  'kayan-glass',
  'glow',
  'kayan-glow',
  'gradient',
  'kayan-gradient',
  'mesh',
  'kayan-mesh',
  'animated-border',
  'kayan-animated-border',
  'interactive-tilt',
  'kayan-tilt',
  'kayan-icons',
  'kayan-icons-web',
]);

const ALL_ICONS: KayanIconName[] = [
  'spark',
  'layers',
  'chart',
  'store',
  'check',
  'arrow-up-right',
  'menu',
  'close',
];

interface MotionEffectsPreviewProps {
  id: string;
  mode: 'card' | 'lab';
  lab?: LabValues;
  replayKey?: number;
}

export function MotionEffectsPreview({
  id,
  mode,
  lab = {},
  replayKey = 0,
}: MotionEffectsPreviewProps) {
  const [localReplay, setLocalReplay] = useState(0);
  const effectiveKey = `${replayKey}-${localReplay}`;

  if (id === 'reveal' || id === 'kayan-reveal') {
    const delay = typeof lab.delay === 'number' ? lab.delay : 0;
    return (
      <div className="preview-stack">
        <KayanReveal key={effectiveKey} delay={delay}>
          <KayanCard variant="outlined" padding="sm">
            <strong>ظهور تدريجي</strong>
            <p style={{ margin: '0.25rem 0 0', fontSize: '0.82rem', color: 'var(--k-color-text-muted)' }}>
              تأخير {delay}ms مع احترام تقليل الحركة
            </p>
          </KayanCard>
        </KayanReveal>
        {mode === 'card' && (
          <button
            type="button"
            className="preview-mini-action"
            onClick={() => setLocalReplay((n) => n + 1)}
          >
            إعادة الحركة
          </button>
        )}
      </div>
    );
  }

  if (id === 'press' || id === 'kayan-press') {
    const disabled = Boolean(lab.disabled);
    return (
      <KayanPress disabled={disabled}>
        <KayanCard variant="outlined" padding="md" className="preview-press-card">
          <strong>{disabled ? 'تأثير الضغط معطّل' : 'اضغط أو مرّر المؤشر'}</strong>
          <p style={{ margin: '0.25rem 0 0', fontSize: '0.82rem', color: 'var(--k-color-text-muted)' }}>
            استجابة انكماش خفيفة للأسطح التفاعلية
          </p>
        </KayanCard>
      </KayanPress>
    );
  }

  if (id === 'stagger' || id === 'kayan-stagger') {
    return (
      <div className="preview-stack preview-full-width">
        <KayanStagger key={effectiveKey} className="preview-stagger-list">
          <KayanCard variant="outlined" padding="sm">
            ٠١ · تحليل التجربة
          </KayanCard>
          <KayanCard variant="outlined" padding="sm">
            ٠٢ · بناء المكوّن
          </KayanCard>
          <KayanCard variant="outlined" padding="sm">
            ٠٣ · التحقق والاعتماد
          </KayanCard>
        </KayanStagger>
        {mode === 'card' && (
          <button
            type="button"
            className="preview-mini-action"
            onClick={() => setLocalReplay((n) => n + 1)}
          >
            إعادة التتابع
          </button>
        )}
      </div>
    );
  }

  if (id === 'glass' || id === 'kayan-glass') {
    return (
      <div className="preview-glass-backdrop">
        <KayanGlass className="preview-effect-box">
          <strong>طبقة زجاجية</strong>
          <span>تضبيب خلفي وحدود شفافة متكيفة</span>
        </KayanGlass>
      </div>
    );
  }

  if (id === 'glow' || id === 'kayan-glow') {
    const tone = (lab.tone as 'primary' | 'accent' | 'success') ?? 'primary';
    return (
      <div className="preview-glow-stage">
        <KayanGlow tone={tone}>
          <KayanCard variant="outlined" padding="md">
            <strong>هالة توهّج ({tone})</strong>
          </KayanCard>
        </KayanGlow>
      </div>
    );
  }

  if (id === 'gradient' || id === 'kayan-gradient') {
    return (
      <KayanGradient className="preview-effect-box preview-full-width">
        <strong>تدرّج هوية كيان</strong>
        <span style={{ opacity: 0.9 }}>من الأخضر العميق إلى اللمسة البارزة</span>
      </KayanGradient>
    );
  }

  if (id === 'mesh' || id === 'kayan-mesh') {
    return (
      <KayanMesh className="preview-effect-box preview-mesh-box preview-full-width">
        <strong>خلفية شبكية لونية</strong>
        <span style={{ color: 'var(--k-color-text-muted)' }}>
          بؤر شعاعية خفيفة بدون شيدر ثقيل
        </span>
      </KayanMesh>
    );
  }

  if (id === 'animated-border' || id === 'kayan-animated-border') {
    return (
      <KayanAnimatedBorder className="preview-full-width">
        <div className="preview-effect-box">
          <strong>إطار متدفق</strong>
          <span style={{ color: 'var(--k-color-text-muted)' }}>
            ينساب حول البطاقة ويتوقف عند تقليل الحركة
          </span>
        </div>
      </KayanAnimatedBorder>
    );
  }

  if (id === 'interactive-tilt' || id === 'kayan-tilt') {
    return (
      <KayanTilt>
        <KayanCard variant="elevated" padding="md">
          <strong>ميلان ثلاثي الأبعاد</strong>
          <p style={{ margin: '0.25rem 0 0', fontSize: '0.82rem', color: 'var(--k-color-text-muted)' }}>
            مرّر المؤشر لمعاينة المنظور اللطيف
          </p>
        </KayanCard>
      </KayanTilt>
    );
  }

  if (id === 'kayan-icons' || id === 'kayan-icons-web') {
    if (mode === 'lab') {
      const iconName = (lab.name as KayanIconName) ?? 'spark';
      const size = typeof lab.size === 'number' ? lab.size : 28;
      return (
        <div className="preview-icons-lab">
          <div className="preview-icon-hero">
            <KayanIcon name={iconName} size={size} label={`أيقونة ${iconName}`} />
            <code>{iconName} · {size}px</code>
          </div>
          <div className="preview-icons-grid">
            {ALL_ICONS.map((name) => (
              <div
                key={name}
                className={`preview-icon-cell${name === iconName ? ' is-active' : ''}`}
              >
                <KayanIcon name={name} size={20} />
                <span>{name}</span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    return (
      <div className="preview-icons-strip" aria-label="أيقونات كيان">
        {ALL_ICONS.map((name) => (
          <span key={name} className="preview-icon-tile" title={name}>
            <KayanIcon name={name} size={20} />
          </span>
        ))}
      </div>
    );
  }

  return null;
}
