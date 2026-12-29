import React, { useState } from 'react';
import {
  KAYAN_ICON_NAMES,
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
import type { PreviewDemoState } from '../components/galleryMotionModel';

export const MOTION_EFFECTS_PREVIEW_IDS = new Set([
  'reveal',
  'press',
  'stagger',
  'glass',
  'glow',
  'gradient',
  'mesh',
  'animated-border',
  'interactive-tilt',
  'kayan-icons',
]);

const ALL_ICONS: KayanIconName[] = KAYAN_ICON_NAMES;

interface MotionEffectsPreviewProps {
  id: string;
  mode: 'card' | 'lab';
  lab?: LabValues;
  replayKey?: number;
  demo?: PreviewDemoState;
}

export function MotionEffectsPreview({
  id,
  mode,
  lab = {},
  replayKey = 0,
  demo,
}: MotionEffectsPreviewProps) {
  const [localReplay, setLocalReplay] = useState(0);
  const demoNonce = mode === 'card' ? (demo?.replayNonce ?? 0) : 0;
  const cardTick = mode === 'card' ? (demo?.tick ?? 0) : 0;
  const cardActive = mode === 'card' && Boolean(demo?.active);
  const effectiveKey = `${replayKey}-${localReplay}-${demoNonce}`;

  if (id === 'reveal') {
    const delay = typeof lab.delay === 'number' ? lab.delay : 0;
    const direction =
      lab.direction === 'down' || lab.direction === 'scale' ? lab.direction : 'up';
    const title =
      mode === 'lab' && typeof lab.title === 'string' && lab.title.trim()
        ? lab.title
        : 'ظهور تدريجي';
    const description =
      mode === 'lab' && typeof lab.description === 'string' && lab.description.trim()
        ? lab.description
        : `تأخير ${delay}ms مع احترام تقليل الحركة`;
    return (
      <div className="preview-stack">
        <KayanReveal key={`${effectiveKey}-${direction}-${delay}`} delay={delay} direction={direction}>
          <KayanCard variant="outlined" padding="sm">
            <strong>{title}</strong>
            <p style={{ margin: '0.25rem 0 0', fontSize: '0.82rem', color: 'var(--k-color-text-muted)' }}>
              {description}
            </p>
          </KayanCard>
        </KayanReveal>
        {mode === 'card' && !demo && (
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

  if (id === 'press') {
    const disabled = Boolean(lab.disabled);
    const magnetic = lab.magnetic !== undefined ? Boolean(lab.magnetic) : true;
    const demoPressed = cardActive && cardTick % 2 === 1;
    const title =
      mode === 'lab' && typeof lab.title === 'string' && lab.title.trim()
        ? lab.title
        : disabled
          ? 'تأثير الضغط معطّل'
          : 'اضغط أو مرّر المؤشر';
    const description =
      mode === 'lab' && typeof lab.description === 'string' && lab.description.trim()
        ? lab.description
        : 'استجابة انكماش خفيفة للأسطح التفاعلية';
    return (
      <div className="preview-press-demo-wrap" data-demo-pressed={demoPressed ? 'true' : undefined}>
        <KayanPress disabled={disabled} magnetic={magnetic}>
          <KayanCard variant="outlined" padding="md" className="preview-press-card">
            <strong>{disabled ? 'تأثير الضغط معطّل' : title}</strong>
            <p style={{ margin: '0.25rem 0 0', fontSize: '0.82rem', color: 'var(--k-color-text-muted)' }}>
              {description}
            </p>
          </KayanCard>
        </KayanPress>
      </div>
    );
  }

  if (id === 'stagger') {
    const stepMs = typeof lab.stepMs === 'number' ? lab.stepMs : 70;
    return (
      <div className="preview-stack preview-full-width">
        <KayanStagger key={`${effectiveKey}-${stepMs}`} stepMs={stepMs} className="preview-stagger-list">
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
        {mode === 'card' && !demo && (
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

  if (id === 'glass') {
    const title =
      mode === 'lab' && typeof lab.title === 'string' && lab.title.trim()
        ? lab.title
        : 'طبقة زجاجية';
    const description =
      mode === 'lab' && typeof lab.description === 'string' && lab.description.trim()
        ? lab.description
        : 'تضبيب خلفي وحدود شفافة متكيفة';
    return (
      <div className="preview-glass-backdrop">
        <KayanGlass className="preview-effect-box">
          <strong>{title}</strong>
          <span>{description}</span>
        </KayanGlass>
      </div>
    );
  }

  if (id === 'glow') {
    const tones = ['primary', 'accent', 'success'] as const;
    const tone =
      mode === 'lab'
        ? ((lab.tone as 'primary' | 'accent' | 'success') ?? 'primary')
        : tones[cardTick % tones.length];
    const title =
      mode === 'lab' && typeof lab.title === 'string' && lab.title.trim()
        ? lab.title
        : `هالة توهّج (${tone})`;
    return (
      <div className="preview-glow-stage">
        <KayanGlow tone={tone}>
          <KayanCard variant="outlined" padding="md">
            <strong>{title}</strong>
          </KayanCard>
        </KayanGlow>
      </div>
    );
  }

  if (id === 'gradient') {
    const title =
      mode === 'lab' && typeof lab.title === 'string' && lab.title.trim()
        ? lab.title
        : 'تدرّج هوية كيان';
    const description =
      mode === 'lab' && typeof lab.description === 'string' && lab.description.trim()
        ? lab.description
        : 'من الأخضر العميق إلى اللمسة البارزة';
    return (
      <KayanGradient className="preview-effect-box preview-full-width">
        <strong>{title}</strong>
        <span style={{ opacity: 0.9 }}>{description}</span>
      </KayanGradient>
    );
  }

  if (id === 'mesh') {
    const title =
      mode === 'lab' && typeof lab.title === 'string' && lab.title.trim()
        ? lab.title
        : 'خلفية شبكية لونية';
    const description =
      mode === 'lab' && typeof lab.description === 'string' && lab.description.trim()
        ? lab.description
        : 'بؤر شعاعية خفيفة بدون شيدر ثقيل';
    return (
      <KayanMesh className="preview-effect-box preview-mesh-box preview-full-width">
        <strong>{title}</strong>
        <span style={{ color: 'var(--k-color-text-muted)' }}>
          {description}
        </span>
      </KayanMesh>
    );
  }

  if (id === 'animated-border') {
    const title =
      mode === 'lab' && typeof lab.title === 'string' && lab.title.trim()
        ? lab.title
        : 'إطار متدفق';
    const description =
      mode === 'lab' && typeof lab.description === 'string' && lab.description.trim()
        ? lab.description
        : 'ينساب حول البطاقة ويتوقف عند تقليل الحركة';
    return (
      <KayanAnimatedBorder className="preview-full-width">
        <div className="preview-effect-box">
          <strong>{title}</strong>
          <span style={{ color: 'var(--k-color-text-muted)' }}>
            {description}
          </span>
        </div>
      </KayanAnimatedBorder>
    );
  }

  if (id === 'interactive-tilt') {
    const tiltPhase = cardActive ? String(cardTick % 4) : undefined;
    const maxTilt = typeof lab.maxTilt === 'number' ? lab.maxTilt : 10;
    const title =
      mode === 'lab' && typeof lab.title === 'string' && lab.title.trim()
        ? lab.title
        : 'ميلان ثلاثي الأبعاد';
    const description =
      mode === 'lab' && typeof lab.description === 'string' && lab.description.trim()
        ? lab.description
        : 'مرّر المؤشر لمعاينة المنظور اللطيف';
    return (
      <div className="preview-tilt-demo-wrap" data-demo-tilt={tiltPhase}>
        <KayanTilt maxTilt={maxTilt}>
          <KayanCard variant="elevated" padding="md">
            <strong>{title}</strong>
            <p style={{ margin: '0.25rem 0 0', fontSize: '0.82rem', color: 'var(--k-color-text-muted)' }}>
              {description}
            </p>
          </KayanCard>
        </KayanTilt>
      </div>
    );
  }

  if (id === 'kayan-icons') {
    if (mode === 'lab') {
      const iconName = (lab.name as KayanIconName) ?? 'spark';
      const size = typeof lab.size === 'number' ? lab.size : 28;
      const strokeWidth = typeof lab.strokeWidth === 'number' ? lab.strokeWidth : 1.8;
      return (
        <div className="preview-icons-lab">
          <div className="preview-icon-hero">
            <KayanIcon
              name={iconName}
              size={size}
              strokeWidth={strokeWidth}
              label={`أيقونة ${iconName}`}
            />
            <code>{iconName} · {size}px · {strokeWidth}px</code>
          </div>
          <div className="preview-icons-grid">
            {ALL_ICONS.map((name) => (
              <div
                key={name}
                className={`preview-icon-cell${name === iconName ? ' is-active' : ''}`}
              >
                <KayanIcon name={name} size={20} strokeWidth={strokeWidth} />
                <span>{name}</span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    return (
      <div className="preview-icons-strip" aria-label="أيقونات كيان">
        {ALL_ICONS.slice(0, 12).map((name) => (
          <span key={name} className="preview-icon-tile" title={name}>
            <KayanIcon name={name} size={20} />
          </span>
        ))}
      </div>
    );
  }

  return null;
}
