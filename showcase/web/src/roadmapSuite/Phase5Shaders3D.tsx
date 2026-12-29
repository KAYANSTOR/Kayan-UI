import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Globe, Pause, Play, Rotate3d, Sparkles } from 'lucide-react';
import type { LabValues } from '../catalog/componentMeta';
import { useInViewPause } from './useInViewPause';
import {
  latLngToVec3,
  rotateAndProject3D,
  stepParticles,
  type ParticleState,
  type Vec3,
} from './roadmapHelpers';

export interface RoadmapPreviewProps {
  mode?: 'card' | 'lab';
  lab?: LabValues;
}

/* -------------------------------------------------------------------------- */
/* 5.1 Interactive 3D Showcase Stage (inspired by pmndrs/react-three-fiber)   */
/* -------------------------------------------------------------------------- */
export function ShowcaseStage3D({ mode = 'card', lab }: RoadmapPreviewProps) {
  const isLab = mode === 'lab';
  const rootRef = useRef<HTMLDivElement>(null);
  const { shouldAnimate } = useInViewPause(rootRef);
  const [yaw, setYaw] = useState(0.55);
  const [pitch, setPitch] = useState(-0.28);
  const [material, setMaterial] = useState<'lime' | 'obsidian' | 'glass'>(
    (String(lab?.material ?? 'lime') as 'lime' | 'obsidian' | 'glass'),
  );
  const [dragging, setDragging] = useState(false);
  const lastPos = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (!shouldAnimate || dragging) return;
    const id = window.setInterval(() => setYaw((y) => y + 0.02), 50);
    return () => window.clearInterval(id);
  }, [shouldAnimate, dragging]);

  const vertices: Vec3[] = useMemo(
    () => [
      { x: -46, y: -46, z: -46 },
      { x: 46, y: -46, z: -46 },
      { x: 46, y: 46, z: -46 },
      { x: -46, y: 46, z: -46 },
      { x: -46, y: -46, z: 46 },
      { x: 46, y: -46, z: 46 },
      { x: 46, y: 46, z: 46 },
      { x: -46, y: 46, z: 46 },
    ],
    [],
  );

  const faces = [
    [0, 1, 2, 3],
    [4, 5, 6, 7],
    [0, 1, 5, 4],
    [2, 3, 7, 6],
    [1, 2, 6, 5],
    [0, 3, 7, 4],
  ];

  const projected = vertices.map((v) => rotateAndProject3D(v, yaw, pitch, 140, isLab ? 110 : 82, 260, 210));
  const sortedFaces = faces
    .map((f, idx) => ({
      idx,
      pts: f.map((vi) => projected[vi]),
      depth: f.reduce((sum, vi) => sum + projected[vi].depth, 0) / 4,
    }))
    .sort((a, b) => b.depth - a.depth);

  return (
    <div
      ref={rootRef}
      className={`rm-shell rm-3d-stage${isLab ? ' is-lab' : ' is-card'} mat-${material}`}
      dir="rtl"
      data-testid="shader5-showcase-stage-root"
      onPointerDown={(e) => {
        setDragging(true);
        lastPos.current = { x: e.clientX, y: e.clientY };
      }}
      onPointerMove={(e) => {
        if (!dragging || !lastPos.current) return;
        const dx = e.clientX - lastPos.current.x;
        const dy = e.clientY - lastPos.current.y;
        lastPos.current = { x: e.clientX, y: e.clientY };
        setYaw((y) => y + dx * 0.015);
        setPitch((p) => Math.max(-1.1, Math.min(1.1, p + dy * 0.015)));
      }}
      onPointerUp={() => setDragging(false)}
      onPointerLeave={() => setDragging(false)}
    >
      <div className="rm-head">
        <span className="rm-title">
          <Rotate3d size={14} aria-hidden="true" />
          <strong>منصة العرض ثلاثية الأبعاد</strong>
        </span>
        <div className="rm-pills">
          {([
            ['lime', 'ليموني'],
            ['obsidian', 'داكن'],
            ['glass', 'زجاجي'],
          ] as const).map(([id, label]) => (
            <button
              key={id}
              type="button"
              className={`rm-pill${material === id ? ' is-active' : ''}`}
              onClick={() => setMaterial(id)}
              onPointerDown={(e) => e.stopPropagation()}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <svg
        viewBox={isLab ? '0 0 280 220' : '0 0 280 164'}
        className="rm-canvas-svg"
        role="img"
        aria-label="مجسم مكعب ثلاثي الأبعاد قابل للتدوير بالسحب"
      >
        <ellipse cx="140" cy={isLab ? 186 : 142} rx="64" ry="12" className="rm-stage-shadow" />
        {sortedFaces.map((face, orderIdx) => (
          <polygon
            key={face.idx}
            points={face.pts.map((pt) => `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`).join(' ')}
            className={`rm-cube-face face-${orderIdx}`}
          />
        ))}
      </svg>
      <span className="rm-hint">اسحب لتدوير المجسم · خامة: {material === 'lime' ? 'ليموني كيان' : material === 'obsidian' ? 'فحمي معدني' : 'زجاج مضاء'}</span>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5.2 Floating Glass & Sparkles Backdrop (inspired by pmndrs/drei)           */
/* -------------------------------------------------------------------------- */
export function FloatingGlassSparkles({ mode = 'card' }: RoadmapPreviewProps) {
  const isLab = mode === 'lab';
  const rootRef = useRef<HTMLDivElement>(null);
  const { shouldAnimate } = useInViewPause(rootRef);
  const [pointer, setPointer] = useState({ x: 0.5, y: 0.5 });

  return (
    <div
      ref={rootRef}
      className={`rm-shell rm-sparkles-box${isLab ? ' is-lab' : ' is-card'}${shouldAnimate ? ' is-animating' : ''}`}
      dir="rtl"
      data-testid="shader5-floating-glass-sparkles-root"
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setPointer({
          x: (e.clientX - rect.left) / Math.max(1, rect.width),
          y: (e.clientY - rect.top) / Math.max(1, rect.height),
        });
      }}
    >
      <div
        className="rm-glass-orb rm-glass-orb--a"
        style={{ transform: `translate(${(pointer.x - 0.5) * 24}px, ${(pointer.y - 0.5) * 18}px)` }}
      />
      <div
        className="rm-glass-orb rm-glass-orb--b"
        style={{ transform: `translate(${(0.5 - pointer.x) * 28}px, ${(0.5 - pointer.y) * 16}px)` }}
      />
      <div className="rm-sparkle-dots" aria-hidden="true">
        {[12, 26, 44, 62, 78, 88].map((left, idx) => (
          <span
            key={left}
            className="rm-sparkle-dot"
            style={{
              left: `${left}%`,
              top: `${18 + ((idx * 23) % 62)}%`,
              animationDelay: `${idx * 0.45}s`,
            }}
          />
        ))}
      </div>
      <div className="rm-glass-overlay">
        <Sparkles size={16} aria-hidden="true" />
        <strong>خلفية الزجاج واللمعان</strong>
        <span>مجسمات شفافة تستجيب لحركة المؤشر بلطف</span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5.3 Constellation Particles Canvas (inspired by tsparticles/tsparticles)   */
/* -------------------------------------------------------------------------- */
export function ConstellationParticles({ mode = 'card' }: RoadmapPreviewProps) {
  const isLab = mode === 'lab';
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { shouldAnimate } = useInViewPause(rootRef);
  const [speed, setSpeed] = useState(1);
  const [paused, setPaused] = useState(false);
  const particlesRef = useRef<ParticleState[]>(
    Array.from({ length: 22 }, (_, i) => ({
      x: ((i * 53) % 300) + 10,
      y: ((i * 37) % 130) + 10,
      vx: ((i % 2 === 0 ? 1 : -1) * (0.35 + (i % 4) * 0.14)),
      vy: ((i % 3 === 0 ? -1 : 1) * (0.28 + (i % 3) * 0.16)),
      r: 2 + (i % 2),
    })),
  );
  const pointerRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    let raf = 0;

    const draw = () => {
      const dark = document.documentElement.getAttribute('data-kayan-mode') === 'dark';
      ctx.clearRect(0, 0, w, h);
      const pts = particlesRef.current;
      const dotColor = dark ? '#d0ff00' : '#0f1113';
      const lineRgb = dark ? '208, 255, 0' : '15, 17, 19';

      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dist = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
          if (dist < 70) {
            ctx.strokeStyle = `rgba(${lineRgb}, ${(1 - dist / 70) * 0.28})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.stroke();
          }
        }
        if (pointerRef.current) {
          const pd = Math.hypot(pts[i].x - pointerRef.current.x, pts[i].y - pointerRef.current.y);
          if (pd < 85) {
            ctx.strokeStyle = dark ? 'rgba(208,255,0,0.55)' : 'rgba(130,175,0,0.65)';
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pointerRef.current.x, pointerRef.current.y);
            ctx.stroke();
          }
        }
        ctx.fillStyle = dotColor;
        ctx.beginPath();
        ctx.arc(pts[i].x, pts[i].y, pts[i].r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (shouldAnimate && !paused) {
        particlesRef.current = stepParticles(pts, w, h, speed);
        raf = window.requestAnimationFrame(draw);
      }
    };

    draw();
    return () => window.cancelAnimationFrame(raf);
  }, [shouldAnimate, paused, speed]);

  return (
    <div
      ref={rootRef}
      className={`rm-shell rm-particles${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="shader5-constellation-particles-root"
    >
      <div className="rm-head">
        <strong>شبكة الجسيمات التفاعلية</strong>
        <div className="rm-pills">
          <button
            type="button"
            className="rm-pill"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'تشغيل الجسيمات' : 'إيقاف الجسيمات'}
          >
            {paused ? <Play size={12} aria-hidden="true" /> : <Pause size={12} aria-hidden="true" />}
            <span>{paused ? 'تشغيل' : 'إيقاف'}</span>
          </button>
          <button
            type="button"
            className={`rm-pill${speed === 2 ? ' is-active' : ''}`}
            onClick={() => setSpeed((s) => (s === 1 ? 2 : 1))}
          >
            {speed === 2 ? '2×' : '1×'}
          </button>
        </div>
      </div>

      <canvas
        ref={canvasRef}
        width={320}
        height={isLab ? 190 : 140}
        className="rm-canvas-el"
        onPointerMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          pointerRef.current = {
            x: ((e.clientX - rect.left) / rect.width) * e.currentTarget.width,
            y: ((e.clientY - rect.top) / rect.height) * e.currentTarget.height,
          };
        }}
        onPointerLeave={() => {
          pointerRef.current = null;
        }}
      />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5.4 3D Animated Waves & Fog Hero Background (inspired by tengbao/vanta)    */
/* -------------------------------------------------------------------------- */
export function WavesFogHero({ mode = 'card' }: RoadmapPreviewProps) {
  const isLab = mode === 'lab';
  const rootRef = useRef<HTMLDivElement>(null);
  const { shouldAnimate } = useInViewPause(rootRef);
  const [phase, setPhase] = useState(0);
  const [tone, setTone] = useState<'lime' | 'slate'>('lime');

  useEffect(() => {
    if (!shouldAnimate) return;
    const id = window.setInterval(() => setPhase((p) => p + 0.14), 60);
    return () => window.clearInterval(id);
  }, [shouldAnimate]);

  const buildWave = (amp: number, freq: number, offset: number, baseY: number) => {
    const pts: string[] = [`M 0 180`];
    for (let x = 0; x <= 320; x += 16) {
      const y = baseY + Math.sin(x * freq + phase + offset) * amp;
      pts.push(`L ${x} ${y.toFixed(1)}`);
    }
    pts.push('L 320 180 Z');
    return pts.join(' ');
  };

  return (
    <div
      ref={rootRef}
      className={`rm-shell rm-waves-hero${isLab ? ' is-lab' : ' is-card'} tone-${tone}`}
      dir="rtl"
      data-testid="shader5-waves-fog-hero-root"
    >
      <svg viewBox="0 0 320 160" className="rm-canvas-svg" preserveAspectRatio="none" aria-hidden="true">
        <path d={buildWave(14, 0.022, 0, 74)} className="rm-wave-layer layer-1" />
        <path d={buildWave(18, 0.018, 1.4, 92)} className="rm-wave-layer layer-2" />
        <path d={buildWave(12, 0.028, 2.8, 112)} className="rm-wave-layer layer-3" />
      </svg>
      <div className="rm-waves-overlay">
        <strong>موجات وضباب ديناميكي</strong>
        <button
          type="button"
          className="rm-pill is-active"
          onClick={() => setTone((t) => (t === 'lime' ? 'slate' : 'lime'))}
        >
          تبديل الطيف
        </button>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5.5 Interactive WebGL Network Globe (inspired by shuding/cobe)             */
/* -------------------------------------------------------------------------- */
const GLOBE_CITIES = [
  { name: 'صنعاء', lat: 15.37, lng: 44.19 },
  { name: 'الرياض', lat: 24.71, lng: 46.67 },
  { name: 'القاهرة', lat: 30.04, lng: 31.23 },
  { name: 'دبي', lat: 25.2, lng: 55.27 },
  { name: 'لندن', lat: 51.5, lng: -0.12 },
  { name: 'طوكيو', lat: 35.67, lng: 139.65 },
];

export function NetworkGlobe({ mode = 'card' }: RoadmapPreviewProps) {
  const isLab = mode === 'lab';
  const rootRef = useRef<HTMLDivElement>(null);
  const { shouldAnimate } = useInViewPause(rootRef);
  const [rot, setRot] = useState(0.7);
  const [selectedCity, setSelectedCity] = useState('الرياض');

  useEffect(() => {
    if (!shouldAnimate) return;
    const id = window.setInterval(() => setRot((r) => r + 0.018), 55);
    return () => window.clearInterval(id);
  }, [shouldAnimate]);

  const R = isLab ? 74 : 58;
  const cx = 140;
  const cy = isLab ? 96 : 74;

  const dots = useMemo(() => {
    const out: Vec3[] = [];
    for (let lat = -60; lat <= 60; lat += 20) {
      const count = Math.max(6, Math.round(Math.cos((lat * Math.PI) / 180) * 16));
      for (let i = 0; i < count; i++) {
        out.push(latLngToVec3(lat, (360 / count) * i - 180, R));
      }
    }
    return out;
  }, [R]);

  const cities = GLOBE_CITIES.map((c) => ({
    ...c,
    proj: rotateAndProject3D(latLngToVec3(c.lat, c.lng, R), rot, -0.18, cx, cy, 320, 320),
  }));

  return (
    <div
      ref={rootRef}
      className={`rm-shell rm-globe${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="shader5-webgl-network-globe-root"
    >
      <div className="rm-head">
        <span className="rm-title">
          <Globe size={14} aria-hidden="true" />
          <strong>كرة الشبكة التفاعلية</strong>
        </span>
        <span className="rm-muted">المحور: {selectedCity}</span>
      </div>

      <svg
        viewBox={isLab ? '0 0 280 192' : '0 0 280 148'}
        className="rm-canvas-svg"
        role="img"
        aria-label="كرة أرضية شبكية تعرض اتصالات المدن العربية والعالمية"
      >
        <circle cx={cx} cy={cy} r={R} className="rm-globe-sphere" />
        {dots.map((d, i) => {
          const p = rotateAndProject3D(d, rot, -0.18, cx, cy, 320, 320);
          if (p.depth > 12) return null;
          return <circle key={i} cx={p.x} cy={p.y} r="1.5" className="rm-globe-dot" />;
        })}
        {cities.slice(0, 4).map((c) => {
          const hub = cities[1];
          const midX = (hub.proj.x + c.proj.x) / 2;
          const midY = Math.min(hub.proj.y, c.proj.y) - 22;
          return (
            <path
              key={c.name}
              d={`M ${hub.proj.x} ${hub.proj.y} Q ${midX} ${midY} ${c.proj.x} ${c.proj.y}`}
              className="rm-globe-arc"
              fill="none"
            />
          );
        })}
        {cities.map((c) => (
          <circle
            key={`pin-${c.name}`}
            cx={c.proj.x}
            cy={c.proj.y}
            r={c.name === selectedCity ? 5.2 : 3.4}
            className={`rm-globe-city${c.name === selectedCity ? ' is-active' : ''}`}
            onClick={() => setSelectedCity(c.name)}
          />
        ))}
      </svg>

      <div className="rm-pills">
        {GLOBE_CITIES.slice(0, 4).map((c) => (
          <button
            key={c.name}
            type="button"
            className={`rm-pill${selectedCity === c.name ? ' is-active' : ''}`}
            onClick={() => setSelectedCity(c.name)}
          >
            {c.name}
          </button>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5.6 Mesh Gradient & Dot Orbit Shader (inspired by paper-design/shaders)    */
/* -------------------------------------------------------------------------- */
export function MeshDotOrbitShader({ mode = 'card' }: RoadmapPreviewProps) {
  const isLab = mode === 'lab';
  const rootRef = useRef<HTMLDivElement>(null);
  const { shouldAnimate } = useInViewPause(rootRef);
  const [preset, setPreset] = useState<'lime' | 'aurora' | 'mono'>('lime');

  return (
    <div
      ref={rootRef}
      className={`rm-shell rm-mesh-shader preset-${preset}${isLab ? ' is-lab' : ' is-card'}${shouldAnimate ? ' is-animating' : ''}`}
      dir="rtl"
      data-testid="shader5-mesh-dot-orbit-root"
    >
      <div className="rm-mesh-dots" aria-hidden="true" />
      <div className="rm-mesh-content">
        <strong>تدرّج شبكي ومدار نقطي</strong>
        <div className="rm-pills">
          {([
            ['lime', 'كيان'],
            ['aurora', 'زمردي'],
            ['mono', 'رمادي'],
          ] as const).map(([id, label]) => (
            <button
              key={id}
              type="button"
              className={`rm-pill${preset === id ? ' is-active' : ''}`}
              onClick={() => setPreset(id)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
