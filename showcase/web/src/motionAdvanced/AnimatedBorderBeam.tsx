import React, { useId, useMemo, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { ArrowLeftRight, Code2, Cpu, Globe, Layers, Palette, Sparkles } from 'lucide-react';
import type { LabValues } from '../catalog/componentMeta';
import type { PreviewDemoState } from '../components/galleryMotionModel';
import { buildBeamPathD } from './motionAdvancedModel';

interface BeamNodeDef {
  id: string;
  labelAr: string;
  roleAr: string;
  x: number;
  y: number;
  icon: 'palette' | 'layers' | 'sparkles' | 'globe' | 'code';
}

const FLOW_NODES: BeamNodeDef[] = [
  { id: 'tokens', labelAr: 'التوكنز', roleAr: 'ألوان وخطوط كيان', x: 52, y: 26, icon: 'palette' },
  { id: 'motion', labelAr: 'الحركة', roleAr: 'نوابض 60fps متزنة', x: 52, y: 84, icon: 'sparkles' },
  { id: 'web', labelAr: 'الويب', roleAr: 'تطبيق React + RTL', x: 348, y: 26, icon: 'globe' },
  { id: 'export', labelAr: 'التصدير', roleAr: 'مقطع TSX جاهز', x: 348, y: 84, icon: 'code' },
];

const HUB_POINT = { x: 200, y: 55 };

function renderNodeIcon(icon: BeamNodeDef['icon']) {
  switch (icon) {
    case 'palette':
      return <Palette size={14} aria-hidden="true" />;
    case 'layers':
      return <Layers size={14} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles size={14} aria-hidden="true" />;
    case 'globe':
      return <Globe size={14} aria-hidden="true" />;
    case 'code':
      return <Code2 size={14} aria-hidden="true" />;
  }
}

interface AnimatedBorderBeamProps {
  mode?: 'card' | 'lab';
  lab?: LabValues;
  demo?: PreviewDemoState;
}

export function AnimatedBorderBeam({ mode = 'card', lab, demo }: AnimatedBorderBeamProps) {
  const uid = useId().replace(/:/g, '');
  const systemReduced = useReducedMotion();
  const isPaused = Boolean(systemReduced || demo?.reducedMotion || (demo && !demo.active));

  const beamSpeed = Math.max(2, Math.min(8, Number(lab?.beamSpeed ?? 3.6)));
  const bidirectionalDefault = lab?.bidirectional !== false;
  const beamTone = String(lab?.beamTone ?? 'accent') as 'accent' | 'emerald' | 'amber';

  const [bidirectional, setBidirectional] = useState(bidirectionalDefault);
  const [activeNodeId, setActiveNodeId] = useState<string>('tokens');

  React.useEffect(() => {
    setBidirectional(bidirectionalDefault);
  }, [bidirectionalDefault]);

  const activeNode = FLOW_NODES.find((n) => n.id === activeNodeId) ?? FLOW_NODES[0];

  const beamPaths = useMemo(
    () => [
      { id: 'tokens', d: buildBeamPathD({ x: 68, y: 26 }, HUB_POINT, -14), reverse: false },
      { id: 'motion', d: buildBeamPathD({ x: 68, y: 84 }, HUB_POINT, 14), reverse: false },
      { id: 'web', d: buildBeamPathD(HUB_POINT, { x: 332, y: 26 }, -14), reverse: bidirectional },
      { id: 'export', d: buildBeamPathD(HUB_POINT, { x: 332, y: 84 }, 14), reverse: bidirectional },
    ],
    [bidirectional],
  );

  const isBidirectionalEffective = bidirectional;

  return (
    <div
      className={`m3-widget m3-beam-shell m3-beam-tone--${beamTone}${mode === 'card' ? ' is-card' : ' is-lab'}${
        isPaused ? ' is-paused' : ''
      }`}
      dir="rtl"
      style={{ '--m3-beam-duration': `${beamSpeed}s` } as React.CSSProperties}
      data-testid="motion3-beam-root"
    >
      {/* Border Beam Card wrapping the Animated Beam Topology */}
      <div className="m3-border-beam-card" data-testid="m3-border-beam-card">
        <div className="m3-border-beam-card__halo" aria-hidden="true" />
        <div className="m3-border-beam-card__surface">
          <div className="m3-beam-head">
            <div className="m3-beam-head__title">
              <strong>تدفّق الحزم الضوئية وإطار الإضاءة الدوّار</strong>
              {mode === 'lab' && (
                <small>
                  العقدة المحدّدة: {activeNode.labelAr} — {activeNode.roleAr}
                </small>
              )}
            </div>
            <button
              type="button"
              className={`m3-btn m3-btn--compact${isBidirectionalEffective ? ' is-active' : ''}`}
              aria-pressed={isBidirectionalEffective}
              onClick={() => setBidirectional((prev) => !prev)}
              data-testid="m3-beam-dir-toggle"
            >
              <ArrowLeftRight size={13} aria-hidden="true" />
              <span>{isBidirectionalEffective ? 'ثنائي الاتجاه' : 'أحادي الاتجاه'}</span>
            </button>
          </div>

          {/* Animated Beam SVG Graph */}
          <div className="m3-beam-canvas" aria-label="مخطط تدفق حزم ضوئية بين عقد كيان">
            <svg
              className="m3-beam-svg"
              viewBox="0 0 400 110"
              preserveAspectRatio="xMidYMid meet"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id={`beam-grad-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="var(--m3-beam-color-start)" stopOpacity="0" />
                  <stop offset="48%" stopColor="var(--m3-beam-color-mid)" stopOpacity="1" />
                  <stop offset="100%" stopColor="var(--m3-beam-color-end)" stopOpacity="0" />
                </linearGradient>
              </defs>

              {beamPaths.map((path, idx) => {
                const isSelectedPath = path.id === activeNodeId;
                return (
                  <g key={path.id}>
                    <path
                      d={path.d}
                      fill="none"
                      className={`m3-beam-track${isSelectedPath ? ' is-highlighted' : ''}`}
                    />
                    <path
                      d={path.d}
                      fill="none"
                      stroke={`url(#beam-grad-${uid})`}
                      className={`m3-beam-pulse${path.reverse && isBidirectionalEffective ? ' is-reverse' : ''}`}
                      style={{ animationDelay: `${idx * 0.45}s` }}
                    />
                  </g>
                );
              })}
            </svg>

            {/* Interactive Nodes Overlay */}
            <div className="m3-beam-nodes">
              <div className="m3-beam-col m3-beam-col--start">
                {FLOW_NODES.slice(0, 2).map((node) => (
                  <button
                    key={node.id}
                    type="button"
                    className={`m3-beam-node${activeNodeId === node.id ? ' is-active' : ''}`}
                    aria-pressed={activeNodeId === node.id}
                    onClick={() => setActiveNodeId(node.id)}
                    data-testid={`m3-beam-node-${node.id}`}
                  >
                    {renderNodeIcon(node.icon)}
                    <span>{node.labelAr}</span>
                  </button>
                ))}
              </div>

              <div className="m3-beam-hub" aria-label="مركز Kayan UI">
                <Cpu size={18} aria-hidden="true" />
                <span>Kayan</span>
              </div>

              <div className="m3-beam-col m3-beam-col--end">
                {FLOW_NODES.slice(2, 4).map((node) => (
                  <button
                    key={node.id}
                    type="button"
                    className={`m3-beam-node${activeNodeId === node.id ? ' is-active' : ''}`}
                    aria-pressed={activeNodeId === node.id}
                    onClick={() => setActiveNodeId(node.id)}
                    data-testid={`m3-beam-node-${node.id}`}
                  >
                    {renderNodeIcon(node.icon)}
                    <span>{node.labelAr}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="m3-beam-status" role="status" aria-live="polite" data-testid="m3-beam-status">
            <span>المسار النشط: {activeNode.labelAr}</span>
            <span aria-hidden="true">·</span>
            <span>{activeNode.roleAr}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
