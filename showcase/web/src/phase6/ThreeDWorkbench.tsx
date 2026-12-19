import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  THREE_D_CAMERA_PRESETS,
  THREE_D_FINISHES,
  THREE_D_RIGHTS_LEDGER,
  THREE_D_SCENES,
  THREE_D_USAGE_SNIPPET,
  resolveKeyboardOrbitAction,
  resolveThreeDRenderMode,
  type StaticFallbackAngle,
  type ThreeDCameraPresetId,
  type ThreeDFinishId,
  type ThreeDSceneId,
} from './threeDModel';
import type { ThreeEngineController } from './threeEngine';

function StaticFallbackGraphic({
  sceneId,
  finishHex,
  accentHex,
  angle,
}: {
  sceneId: ThreeDSceneId;
  finishHex: string;
  accentHex: string;
  angle: StaticFallbackAngle;
}) {
  if (sceneId === 'office-scene') {
    return (
      <svg
        viewBox="0 0 560 300"
        className="p6-3d-fallback__svg"
        role="img"
        aria-label={`رسم هندسي ثابت لمشهد المكتب المشترك — زاوية ${angle}`}
      >
        <defs>
          <linearGradient id="p6FloorGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e2d5c1" />
            <stop offset="100%" stopColor="#cbb89d" />
          </linearGradient>
        </defs>
        {angle === 'top' ? (
          <g>
            <rect x="80" y="34" width="400" height="232" rx="18" fill="url(#p6FloorGrad)" stroke="#94a3b8" strokeWidth="1.5" />
            <rect x="175" y="92" width="210" height="116" rx="14" fill={finishHex} />
            <circle cx="215" cy="76" r="16" fill="#0ea5e9" />
            <circle cx="345" cy="76" r="16" fill="#10b981" />
            <circle cx="215" cy="224" r="16" fill="#f59e0b" />
            <circle cx="345" cy="224" r="16" fill="#6366f1" />
            <polygon points="122,74 140,84 140,104 122,114 104,104 104,84" fill={accentHex} />
          </g>
        ) : angle === 'front' ? (
          <g>
            <rect x="64" y="218" width="432" height="18" rx="6" fill="url(#p6FloorGrad)" />
            <rect x="148" y="146" width="264" height="14" rx="4" fill={finishHex} />
            <rect x="166" y="160" width="12" height="58" fill="#0f172a" />
            <rect x="382" y="160" width="12" height="58" fill="#0f172a" />
            <rect x="192" y="102" width="68" height="40" rx="5" fill="#0f172a" />
            <rect x="300" y="102" width="68" height="40" rx="5" fill="#0f172a" />
            <circle cx="110" cy="134" r="20" fill={accentHex} />
            <rect x="94" y="156" width="32" height="62" rx="6" fill="#1e293b" />
          </g>
        ) : (
          <g>
            {/* Isometric shared office diagram */}
            <polygon points="280,58 476,144 280,236 84,144" fill="url(#p6FloorGrad)" stroke="#94a3b8" strokeWidth="1.5" />
            <polygon points="280,104 388,150 280,196 172,150" fill={finishHex} />
            <circle cx="242" cy="126" r="14" fill="#0ea5e9" />
            <circle cx="322" cy="126" r="14" fill="#10b981" />
            <circle cx="242" cy="176" r="14" fill="#f59e0b" />
            <circle cx="322" cy="176" r="14" fill="#6366f1" />
            <polygon points="154,116 176,128 176,154 154,166 132,154 132,128" fill={accentHex} />
          </g>
        )}
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 560 300"
      className="p6-3d-fallback__svg"
      role="img"
      aria-label={`رسم هندسي ثابت لوحدة Kayan Studio Pod — زاوية ${angle}`}
    >
      <defs>
        <radialGradient id="p6PodShadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(15,23,42,0.34)" />
          <stop offset="100%" stopColor="rgba(15,23,42,0)" />
        </radialGradient>
      </defs>
      <ellipse cx="280" cy="242" rx="146" ry="22" fill="url(#p6PodShadow)" />
      {angle === 'top' ? (
        <g>
          <rect x="176" y="46" width="208" height="208" rx="44" fill={finishHex} stroke="#94a3b8" strokeWidth="2" />
          <circle cx="280" cy="150" r="78" fill="none" stroke={accentHex} strokeWidth="5" />
          <circle cx="280" cy="150" r="64" fill="#0f172a" />
          <circle cx="280" cy="150" r="36" fill="#e2e8f0" />
          <rect x="276" y="122" width="8" height="18" rx="3" fill={accentHex} />
        </g>
      ) : angle === 'front' ? (
        <g>
          <rect x="150" y="218" width="260" height="18" rx="9" fill="#0f172a" />
          <rect x="142" y="108" width="276" height="112" rx="22" fill={finishHex} />
          <rect x="192" y="132" width="176" height="62" rx="10" fill="#07101f" stroke="#334155" strokeWidth="2" />
          <rect x="210" y="160" width="12" height="24" rx="3" fill={accentHex} />
          <rect x="232" y="148" width="12" height="36" rx="3" fill={accentHex} />
          <rect x="254" y="142" width="12" height="42" rx="3" fill="#38bdf8" />
          <rect x="276" y="152" width="12" height="32" rx="3" fill={accentHex} />
          <rect x="298" y="144" width="12" height="40" rx="3" fill="#38bdf8" />
          <rect x="320" y="158" width="12" height="26" rx="3" fill={accentHex} />
          <rect x="190" y="96" width="180" height="12" rx="6" fill={accentHex} />
          <rect x="234" y="64" width="92" height="32" rx="10" fill="#cbd5e1" />
        </g>
      ) : (
        <g>
          {/* Isometric composite Studio Pod */}
          <ellipse cx="280" cy="214" rx="120" ry="26" fill="#0f172a" />
          <path d="M164 134 C164 106 396 106 396 134 L396 202 C396 226 164 226 164 202 Z" fill={finishHex} />
          <ellipse cx="280" cy="132" rx="116" ry="28" fill="#64748b" />
          <ellipse cx="280" cy="128" rx="94" ry="22" fill="none" stroke={accentHex} strokeWidth="5" />
          <ellipse cx="280" cy="122" rx="74" ry="18" fill="#0f172a" />
          <path d="M236 90 L324 90 L324 118 C324 128 236 128 236 118 Z" fill="#cbd5e1" />
          <ellipse cx="280" cy="90" rx="44" ry="11" fill="#e2e8f0" />
          <rect x="224" y="158" width="112" height="36" rx="8" fill="#07101f" />
          <rect x="240" y="168" width="80" height="6" rx="3" fill={accentHex} />
          <rect x="240" y="180" width="54" height="5" rx="2.5" fill="#94a3b8" />
        </g>
      )}
    </svg>
  );
}

export default function ThreeDWorkbench() {
  const [sceneId, setSceneId] = useState<ThreeDSceneId>('product-viewer');
  const [finishId, setFinishId] = useState<ThreeDFinishId>('titanium');
  const [cameraPreset, setCameraPreset] = useState<ThreeDCameraPresetId>('iso');
  const [exploded, setExploded] = useState<number>(0);
  const [autoRotate, setAutoRotate] = useState<boolean>(false);
  const [dockExpanded, setDockExpanded] = useState<boolean>(true);
  const [fallbackAngle, setFallbackAngle] = useState<StaticFallbackAngle>('iso');

  const [simulateNoWebgl, setSimulateNoWebgl] = useState<boolean>(false);
  const [simulateReducedMotion, setSimulateReducedMotion] = useState<boolean>(false);
  const [contextLost, setContextLost] = useState<boolean>(false);
  const [engineReady, setEngineReady] = useState<boolean>(false);
  const [webglSupported, setWebglSupported] = useState<boolean>(true);
  const [isSoftwareGl, setIsSoftwareGl] = useState<boolean>(false);
  const [copiedCode, setCopiedCode] = useState<boolean>(false);
  const [liveStatus, setLiveStatus] = useState<string>('');

  const prefersReducedMotion = useMemo(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  const [isDarkSurface, setIsDarkSurface] = useState<boolean>(() =>
    typeof document !== 'undefined'
      ? document.documentElement.getAttribute('data-kayan-mode') === 'dark'
      : false,
  );

  // Sync canvas background with Kayan light/dark mode attribute
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const sync = () => {
      setIsDarkSurface(document.documentElement.getAttribute('data-kayan-mode') === 'dark');
    };
    const obs = new MutationObserver(sync);
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-kayan-mode'],
    });
    return () => obs.disconnect();
  }, []);

  const renderMode = useMemo(
    () =>
      resolveThreeDRenderMode({
        webglAvailable: webglSupported,
        simulateNoWebgl,
        prefersReducedMotion,
        simulateReducedMotion,
        contextLost,
      }),
    [webglSupported, simulateNoWebgl, prefersReducedMotion, simulateReducedMotion, contextLost],
  );

  const canvasMountRef = useRef<HTMLDivElement | null>(null);
  const controllerRef = useRef<ThreeEngineController | null>(null);

  // Lazy-mount Three.js ONLY when WebGL mode is active (never loads on fallback)
  useEffect(() => {
    if (renderMode.mode !== 'webgl') {
      controllerRef.current?.dispose();
      controllerRef.current = null;
      setEngineReady(false);
      return;
    }

    let cancelled = false;
    setEngineReady(false);

    import('./threeEngine').then((mod) => {
      if (cancelled) return;
      const probe = mod.detectWebGLSupport();
      if (!probe.supported) {
        setWebglSupported(false);
        return;
      }
      const host = canvasMountRef.current;
      if (!host) return;
      const ctrl = mod.createThreeEngine(
        host,
        {
          sceneId,
          finishId,
          darkSurface: isDarkSurface,
          autoRotate,
        },
        {
          onContextLost: () => setContextLost(true),
          onContextRestored: () => setContextLost(false),
          onSoftwareGlDetected: (sw) => setIsSoftwareGl(sw),
        },
      );
      controllerRef.current = ctrl;
      setEngineReady(true);
    });

    return () => {
      cancelled = true;
      controllerRef.current?.dispose();
      controllerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [renderMode.mode]);

  useEffect(() => {
    controllerRef.current?.setScene(sceneId);
  }, [sceneId]);

  useEffect(() => {
    controllerRef.current?.setFinish(finishId);
  }, [finishId]);

  useEffect(() => {
    controllerRef.current?.setExploded(exploded);
  }, [exploded]);

  useEffect(() => {
    controllerRef.current?.setAutoRotate(autoRotate);
  }, [autoRotate]);

  useEffect(() => {
    controllerRef.current?.setDarkSurface(isDarkSurface);
  }, [isDarkSurface]);

  const activeScene = useMemo(
    () => THREE_D_SCENES.find((s) => s.id === sceneId) ?? THREE_D_SCENES[0],
    [sceneId],
  );

  const activeFinish = useMemo(
    () => THREE_D_FINISHES.find((f) => f.id === finishId) ?? THREE_D_FINISHES[0],
    [finishId],
  );

  const handleViewportKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'h' || event.key === 'H') {
      event.preventDefault();
      setDockExpanded((v) => !v);
      return;
    }
    const action = resolveKeyboardOrbitAction(event.key);
    if (!action.handled) return;
    event.preventDefault();

    if (renderMode.mode === 'static-fallback') {
      const angles: StaticFallbackAngle[] = ['iso', 'front', 'top'];
      if (action.dAzimuth !== 0) {
        const idx = angles.indexOf(fallbackAngle);
        const next = angles[(idx + (action.dAzimuth > 0 ? 1 : -1) + angles.length) % angles.length];
        setFallbackAngle(next);
        setLiveStatus(`تبديل زاوية البديل الثابت إلى: ${next}`);
      } else if (action.reset) {
        setFallbackAngle('iso');
      }
      return;
    }

    const ctrl = controllerRef.current;
    if (!ctrl) return;
    if (action.reset) {
      ctrl.resetCamera();
      setCameraPreset('iso');
      setLiveStatus('تمت إعادة ضبط زاوية الكاميرا ثلاثية الأبعاد.');
    } else if (action.toggleAutoRotate) {
      setAutoRotate((v) => !v);
    } else if (action.zoomFactor !== 1) {
      ctrl.zoomBy(action.zoomFactor);
    } else {
      ctrl.rotateBy(action.dAzimuth, action.dPolar);
    }
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(THREE_D_USAGE_SNIPPET);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = THREE_D_USAGE_SNIPPET;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedCode(true);
    window.setTimeout(() => setCopiedCode(false), 1800);
  };

  const presets = Object.values(THREE_D_CAMERA_PRESETS[sceneId]);

  return (
    <section
      className="p6-3d-lab"
      aria-labelledby="p6-3d-heading"
      data-testid="phase6-3d-lab"
      data-render-mode={renderMode.mode}
    >
      <header className="p6-head">
        <div>
          <span className="p6-kicker">المرحلة 06 · المكوّنات ثلاثية الأبعاد (تحميل كسول عند الطلب فقط)</span>
          <h2 id="p6-3d-heading">مختبر المشاهد ثلاثية الأبعاد (عارض المنتج + المكتب المشترك)</h2>
          <p className="p6-lead">
            مشهد WebGL مبني بـ Three.js يُحمَّل بشكل كسول داخل هذا القسم فقط دون تحميله في بقية
            مسارات المعرض، مع دعم اللمس ولوحة المفاتيح وبديل ثابت فوري عند غياب WebGL أو تفعيل
            تقليل الحركة.
          </p>
        </div>
        <div className="p6-head__actions">
          <button
            type="button"
            className={`p6-btn${simulateNoWebgl ? ' is-active' : ''}`}
            aria-pressed={simulateNoWebgl}
            onClick={() => {
              setSimulateNoWebgl((v) => !v);
              setLiveStatus(
                !simulateNoWebgl
                  ? 'تم تفعيل محاكاة غياب WebGL — يجري عرض البديل الثابت.'
                  : 'تم إلغاء محاكاة غياب WebGL.',
              );
            }}
            data-testid="p6-3d-sim-nowebgl"
          >
            {simulateNoWebgl ? 'غياب WebGL: مفعّل' : 'اختبار غياب WebGL'}
          </button>
          <button
            type="button"
            className={`p6-btn${simulateReducedMotion ? ' is-active' : ''}`}
            aria-pressed={simulateReducedMotion}
            onClick={() => {
              setSimulateReducedMotion((v) => !v);
              setLiveStatus(
                !simulateReducedMotion
                  ? 'تم تفعيل محاكاة تقليل الحركة — يجري عرض البديل الثابت.'
                  : 'تم إلغاء محاكاة تقليل الحركة.',
              );
            }}
            data-testid="p6-3d-sim-reduced"
          >
            {simulateReducedMotion ? 'تقليل الحركة: مفعّل' : 'اختبار تقليل الحركة'}
          </button>
        </div>
      </header>

      {/* Scene Switcher Bar */}
      <div className="p6-3d-scene-switcher" role="tablist" aria-label="اختيار المشهد ثلاثي الأبعاد">
        {THREE_D_SCENES.map((sc) => {
          const active = sceneId === sc.id;
          return (
            <button
              key={sc.id}
              type="button"
              role="tab"
              aria-selected={active}
              className={`p6-3d-scene-tab${active ? ' is-active' : ''}`}
              data-testid={`p6-3d-scene-${sc.id}`}
              onClick={() => {
                setSceneId(sc.id);
                setCameraPreset('iso');
                setExploded(0);
                setLiveStatus(`تم التبديل إلى: ${sc.titleAr}`);
              }}
            >
              <strong>{sc.titleAr}</strong>
              <span>{sc.geometrySummaryAr}</span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {liveStatus}
      </p>

      {/* Main 3D Viewport Shell (Unobstructed 3D stage + attached collapsible dock below) */}
      <div className="p6-3d-viewer-shell">
        <div
          className="p6-3d-stage"
          tabIndex={0}
          role="region"
          aria-label={`${activeScene.titleAr} — استخدم الأسهم للدوران و+ / - للتقريب وR لإعادة الضبط`}
          onKeyDown={handleViewportKeyDown}
          data-testid="p6-3d-stage"
        >
        {/* Minimal Top Spec Readout */}
        <div className="p6-3d-hud-top">
          <span className="p6-3d-hud-title">
            {activeScene.titleAr} · {activeFinish.labelAr}
          </span>
          <span className="p6-3d-hud-hint">
            {renderMode.mode === 'webgl'
              ? `سحب باللمس أو الأسهم ← → ↑ ↓ · +/- تقريب · R إعادة ضبط${isSoftwareGl ? ' · وضع WebGL البرمجي' : ''}`
              : renderMode.reasonLabelAr}
          </span>
        </div>

        {renderMode.mode === 'webgl' ? (
          <>
            {/* Isolated empty WebGL mount container */}
            <div
              ref={canvasMountRef}
              className="p6-3d-canvas-host"
              data-testid="p6-3d-webgl-host"
            />
            {!engineReady && (
              <div className="p6-3d-loading" aria-live="polite">
                جارٍ تهيئة مشهد Three.js الإجرائي…
              </div>
            )}
          </>
        ) : (
          <div className="p6-3d-fallback" data-testid="p6-3d-fallback">
            <div className="p6-3d-fallback__badge">
              البديل الثابت النشط — {renderMode.reason === 'reduced-motion' ? 'تقليل الحركة' : 'غياب WebGL'}
            </div>
            <StaticFallbackGraphic
              sceneId={sceneId}
              finishHex={activeFinish.swatchHex}
              accentHex={`#${activeFinish.accentHex.toString(16).padStart(6, '0')}`}
              angle={fallbackAngle}
            />
            <div className="p6-3d-fallback__angles" role="group" aria-label="زوايا العرض الثابت">
              {(
                [
                  { id: 'iso', label: 'منظور متساوي' },
                  { id: 'front', label: 'مسقط أمامي' },
                  { id: 'top', label: 'مسقط علوي' },
                ] as const
              ).map((ang) => (
                <button
                  key={ang.id}
                  type="button"
                  className={`p6-btn${fallbackAngle === ang.id ? ' is-active' : ''}`}
                  onClick={() => setFallbackAngle(ang.id)}
                  data-testid={`p6-3d-fallback-angle-${ang.id}`}
                >
                  {ang.label}
                </button>
              ))}
            </div>
          </div>
        )}
        </div>

        {/* Collapsible Bottom Control Dock (Zero Canvas Overlap, No backdrop-filter over WebGL) */}
        <div
          className={`p6-3d-dock-wrap${dockExpanded ? ' is-open' : ' is-collapsed'}`}
          data-testid="p6-3d-dock"
        >
          <button
            type="button"
            className="p6-3d-dock-toggle"
            onClick={() => setDockExpanded((v) => !v)}
            aria-expanded={dockExpanded}
            data-testid="p6-3d-dock-toggle"
          >
            {dockExpanded ? '▾ إخفاء أدوات التحكم (H)' : '▴ إظهار أدوات التحكم (H)'}
          </button>

          {dockExpanded && (
            <div className="p6-3d-dock">
              {/* Finishes */}
              <div className="p6-3d-dock__group">
                <span className="p6-3d-dock__label">الخامة</span>
                <div className="p6-3d-swatches" role="group" aria-label="خامات السطح">
                  {THREE_D_FINISHES.map((fin) => (
                    <button
                      key={fin.id}
                      type="button"
                      className={`p6-3d-swatch${finishId === fin.id ? ' is-active' : ''}`}
                      onClick={() => setFinishId(fin.id)}
                      aria-label={fin.labelAr}
                      title={fin.labelAr}
                      data-testid={`p6-3d-finish-${fin.id}`}
                    >
                      <span
                        className="p6-3d-swatch__dot"
                        style={{ backgroundColor: fin.swatchHex }}
                        aria-hidden="true"
                      />
                      <span>{fin.labelAr}</span>
                    </button>
                  ))}
                </div>
              </div>

              {renderMode.mode === 'webgl' && (
                <>
                  {/* Exploded View Slider */}
                  <label className="p6-3d-dock__group p6-3d-dock__slider">
                    <span className="p6-3d-dock__label">
                      تفكيك الأجزاء: <strong className="emb-tabular">{Math.round(exploded * 100)}%</strong>
                    </span>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={Math.round(exploded * 100)}
                      onChange={(e) => setExploded(Number(e.target.value) / 100)}
                      data-testid="p6-3d-exploded-slider"
                    />
                  </label>

                  {/* Camera Presets */}
                  <div className="p6-3d-dock__group">
                    <span className="p6-3d-dock__label">الكاميرا</span>
                    <div className="p6-3d-btn-row">
                      {presets.map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          className={`p6-3d-mini-btn${cameraPreset === p.id ? ' is-active' : ''}`}
                          onClick={() => {
                            setCameraPreset(p.id);
                            controllerRef.current?.applyPreset(p.id);
                          }}
                        >
                          {p.labelAr}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Keyboard/Pointer Accessible Orbit Nudge Controls */}
                  <div className="p6-3d-dock__group">
                    <span className="p6-3d-dock__label">توجيه</span>
                    <div className="p6-3d-btn-row">
                      <button
                        type="button"
                        className="p6-3d-mini-btn"
                        aria-label="تدوير لليمين"
                        onClick={() => controllerRef.current?.rotateBy(Math.PI / 10, 0)}
                      >
                        →
                      </button>
                      <button
                        type="button"
                        className="p6-3d-mini-btn"
                        aria-label="تدوير لليسار"
                        onClick={() => controllerRef.current?.rotateBy(-Math.PI / 10, 0)}
                      >
                        ←
                      </button>
                      <button
                        type="button"
                        className="p6-3d-mini-btn"
                        aria-label="تقريب الكاميرا"
                        onClick={() => controllerRef.current?.zoomBy(0.86)}
                      >
                        +
                      </button>
                      <button
                        type="button"
                        className="p6-3d-mini-btn"
                        aria-label="إبعاد الكاميرا"
                        onClick={() => controllerRef.current?.zoomBy(1.15)}
                      >
                        −
                      </button>
                      <button
                        type="button"
                        className={`p6-3d-mini-btn${autoRotate ? ' is-active' : ''}`}
                        aria-pressed={autoRotate}
                        disabled={isSoftwareGl}
                        title={isSoftwareGl ? 'الدوران التلقائي متوقف على WebGL البرمجي حفاظًا على الأداء' : 'تبديل الدوران التلقائي'}
                        onClick={() => setAutoRotate((v) => !v)}
                      >
                        دوران تلقائي
                      </button>
                      <button
                        type="button"
                        className="p6-3d-mini-btn"
                        onClick={() => {
                          setCameraPreset('iso');
                          setExploded(0);
                          controllerRef.current?.resetCamera();
                        }}
                      >
                        إعادة ضبط
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Separate Rights Verification & Lazy-Load Usage Code */}
      <div className="p6-3d-info-grid">
        <section className="p6-panel" aria-labelledby="p6-3d-rights-title" data-testid="p6-3d-rights">
          <h3 id="p6-3d-rights-title">التحقق المنفصل لحقوق المحرّك وحقوق النماذج ثلاثية الأبعاد</h3>
          <div className="p6-rights-list">
            {THREE_D_RIGHTS_LEDGER.map((rec) => (
              <div key={rec.category} className="p6-rights-item">
                <div className="p6-rights-item__head">
                  <strong>{rec.titleAr}</strong>
                  <span className="p6-rights-license" dir="ltr">
                    {rec.license}
                  </span>
                </div>
                <p className="p6-rights-asset" dir="ltr">
                  {rec.assetName}
                </p>
                <p className="p6-rights-notes">{rec.notesAr}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="p6-panel" aria-labelledby="p6-3d-code-title">
          <div className="p6-panel__head">
            <div>
              <h3 id="p6-3d-code-title">شيفرة التحميل الكسول (Lazy-Load)</h3>
              <p className="p6-panel__sub">
                تضمن عدم تحميل حزمة <code>three</code> أو مشهد WebGL في المسارات غير ثلاثية الأبعاد.
              </p>
            </div>
            <button type="button" className="p6-btn" onClick={handleCopyCode}>
              {copiedCode ? 'تم النسخ ✓' : 'نسخ'}
            </button>
          </div>
          <pre className="p6-code" dir="ltr">
            <code>{THREE_D_USAGE_SNIPPET}</code>
          </pre>
        </section>
      </div>
    </section>
  );
}
