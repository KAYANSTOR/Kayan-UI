import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Mascot, Pet } from '../../../../packages/web/src';
import {
  AGENTS_SAMPLE_DATA_DISCLAIMER_AR,
  AGENTS_USAGE_SNIPPETS,
  AGENT_STATE_LIST,
  AGENT_STATE_MAP,
  FLOATING_ANCHOR_OPTIONS,
  INITIAL_SHARED_OFFICE_AGENTS,
  clampFloatingPosition,
  type AgentAvatarKind,
  type AgentVisualState,
  type FloatingAnchorCorner,
  type SampleOfficeAgent,
} from './agentsModel';

function renderAgentCharacter(
  kind: AgentAvatarKind,
  state: AgentVisualState,
  color: string,
  label: string,
  still: boolean,
) {
  const mood = AGENT_STATE_MAP[state].petMood;
  if (kind === 'mascot-sprout') {
    return <Mascot object="sprout" mood={mood} color={color} still={still} label={label} />;
  }
  if (kind === 'mascot-cup') {
    return <Mascot object="cup" mood={mood} color={color} still={still} label={label} />;
  }
  return <Pet mood={mood} color={color} still={still} label={label} />;
}

type LabelDisplayMode = 'auto' | 'tap-to-reveal' | 'all';

export function AgentsWorkbench() {
  const [agents, setAgents] = useState<SampleOfficeAgent[]>(INITIAL_SHARED_OFFICE_AGENTS);
  const [selectedAgentId, setSelectedAgentId] = useState<string>(INITIAL_SHARED_OFFICE_AGENTS[0].id);
  const [labelMode, setLabelMode] = useState<LabelDisplayMode>('auto');
  const [isNarrowViewport, setIsNarrowViewport] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 680 : false,
  );
  const [reducedMotionSim, setReducedMotionSim] = useState<boolean>(false);

  // Floating widget state
  const [floatingVisible, setFloatingVisible] = useState<boolean>(true);
  const [floatingExpanded, setFloatingExpanded] = useState<boolean>(false);
  const [floatingAnchor, setFloatingAnchor] = useState<FloatingAnchorCorner>('bottom-end');
  const [customDragPos, setCustomDragPos] = useState<{ x: number; y: number } | null>(null);
  const [keyboardOffset, setKeyboardOffset] = useState<number>(0);

  // Code copy feedback
  const [activeCodeTab, setActiveCodeTab] = useState<'floating' | 'embedded' | 'office'>('floating');
  const [copiedCode, setCopiedCode] = useState<boolean>(false);
  const [liveStatus, setLiveStatus] = useState<string>('');

  const floatingRef = useRef<HTMLDivElement | null>(null);
  const dragOriginRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    initialLeft: number;
    initialTop: number;
    moved: boolean;
  } | null>(null);

  const selectedAgent = useMemo(
    () => agents.find((a) => a.id === selectedAgentId) ?? agents[0],
    [agents, selectedAgentId],
  );

  // Watch viewport width (for mobile label collision protection) and visualViewport (for on-screen keyboard clearance)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleViewport = () => {
      setIsNarrowViewport(window.innerWidth <= 680);
      const vv = window.visualViewport;
      if (vv) {
        const kbHeight = Math.max(0, window.innerHeight - vv.height - vv.offsetTop);
        setKeyboardOffset(kbHeight > 80 ? Math.round(kbHeight) : 0);
      }
      setCustomDragPos((prev) => {
        if (!prev) return null;
        const rect = floatingRef.current?.getBoundingClientRect();
        return clampFloatingPosition({
          x: prev.x,
          y: prev.y,
          widgetWidth: rect?.width ?? 290,
          widgetHeight: rect?.height ?? 260,
          viewportWidth: window.innerWidth,
          viewportHeight: window.innerHeight,
          topHeaderClearance: 88,
          bottomKeyboardClearance: keyboardOffset,
        });
      });
    };

    handleViewport();
    window.addEventListener('resize', handleViewport);
    window.visualViewport?.addEventListener('resize', handleViewport);
    window.visualViewport?.addEventListener('scroll', handleViewport);
    return () => {
      window.removeEventListener('resize', handleViewport);
      window.visualViewport?.removeEventListener('resize', handleViewport);
      window.visualViewport?.removeEventListener('scroll', handleViewport);
    };
  }, [keyboardOffset]);

  // Escape collapses expanded floating widget without trapping focus
  useEffect(() => {
    if (!floatingExpanded) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setFloatingExpanded(false);
        setLiveStatus('تم طي الوكيل العائم.');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [floatingExpanded]);

  const updateAgentState = (agentId: string, nextState: AgentVisualState) => {
    setAgents((prev) =>
      prev.map((a) => (a.id === agentId ? { ...a, state: nextState } : a)),
    );
    const target = agents.find((a) => a.id === agentId);
    const desc = AGENT_STATE_MAP[nextState];
    setLiveStatus(`${target?.nameAr ?? 'الوكيل'}: ${desc.announcementAr}`);
  };

  const updateAgentTaskTitle = (agentId: string, nextTitle: string) => {
    setAgents((prev) =>
      prev.map((a) => (a.id === agentId ? { ...a, taskTitleAr: nextTitle } : a)),
    );
  };

  const cycleAllStatesDemo = () => {
    const order: AgentVisualState[] = ['idle', 'working', 'waiting', 'completed', 'error'];
    setAgents((prev) =>
      prev.map((a) => {
        const nextIdx = (order.indexOf(a.state) + 1) % order.length;
        return { ...a, state: order[nextIdx] };
      }),
    );
    setLiveStatus('تم تدوير حالات جميع الوكلاء في المكتب المشترك (بيانات تجريبية محلية).');
  };

  const resetOfficeDemo = () => {
    setAgents(INITIAL_SHARED_OFFICE_AGENTS);
    setSelectedAgentId(INITIAL_SHARED_OFFICE_AGENTS[0].id);
    setLiveStatus('تمت إعادة ضبط المكتب المشترك إلى الحالات الافتراضية.');
  };

  const handleAnchorChange = (anchor: FloatingAnchorCorner) => {
    setFloatingAnchor(anchor);
    setCustomDragPos(null);
    const label = FLOATING_ANCHOR_OPTIONS.find((o) => o.id === anchor)?.labelAr ?? anchor;
    setLiveStatus(`تم نقل الوكيل العائم إلى: ${label}.`);
  };

  const handleDragStart = (event: React.PointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest('button, input, select')) return;
    const node = floatingRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    node.setPointerCapture(event.pointerId);
    dragOriginRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      initialLeft: rect.left,
      initialTop: rect.top,
      moved: false,
    };
  };

  const handleDragMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragOriginRef.current;
    const node = floatingRef.current;
    if (!drag || !node || drag.pointerId !== event.pointerId) return;
    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;
    if (!drag.moved && Math.hypot(dx, dy) < 5) return;
    drag.moved = true;
    const rect = node.getBoundingClientRect();
    const clamped = clampFloatingPosition({
      x: drag.initialLeft + dx,
      y: drag.initialTop + dy,
      widgetWidth: rect.width,
      widgetHeight: rect.height,
      viewportWidth: window.innerWidth,
      viewportHeight: window.innerHeight,
      topHeaderClearance: 88,
      bottomKeyboardClearance: keyboardOffset,
    });
    setCustomDragPos(clamped);
  };

  const handleDragEnd = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragOriginRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    dragOriginRef.current = null;
    if (floatingRef.current?.hasPointerCapture(event.pointerId)) {
      floatingRef.current.releasePointerCapture(event.pointerId);
    }
    if (drag.moved) {
      setLiveStatus('تم تثبيت موضع الوكيل العائم داخل الحدود الآمنة للنافذة.');
    }
  };

  const handleCopySnippet = async () => {
    const code = AGENTS_USAGE_SNIPPETS[activeCodeTab];
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = code;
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

  const effectiveTapToReveal =
    labelMode === 'tap-to-reveal' || (labelMode === 'auto' && isNarrowViewport);

  const selectedStateDesc = AGENT_STATE_MAP[selectedAgent.state];

  const floatingStyle: React.CSSProperties = customDragPos
    ? {
        left: `${customDragPos.x}px`,
        top: `${customDragPos.y}px`,
        right: 'auto',
        bottom: 'auto',
      }
    : {
        bottom:
          floatingAnchor === 'bottom-start' || floatingAnchor === 'bottom-end'
            ? `${20 + keyboardOffset}px`
            : 'auto',
        top:
          floatingAnchor === 'top-start' || floatingAnchor === 'top-end' ? '96px' : 'auto',
        insetInlineStart:
          floatingAnchor === 'bottom-start' || floatingAnchor === 'top-start' ? '18px' : 'auto',
        insetInlineEnd:
          floatingAnchor === 'bottom-end' || floatingAnchor === 'top-end' ? '18px' : 'auto',
      };

  return (
    <section
      className={`p6-agents-lab${reducedMotionSim ? ' is-reduced-motion' : ''}`}
      aria-labelledby="p6-agents-heading"
      data-testid="phase6-agents-lab"
    >
      {/* Header & Sample-Only Disclaimer */}
      <header className="p6-head">
        <div>
          <span className="p6-kicker">المرحلة 06 · الوكلاء البصريون (عائم ومضمّن ومكتب مشترك)</span>
          <h2 id="p6-agents-heading">مختبر الوكلاء التفاعلي والمكتب المشترك الواحد</h2>
          <p className="p6-lead">
            وكيل عائم قابل للطي وإعادة التموضع، وبطاقة وكيل مضمّنة بالحالات الخمس المعتمدة، ومكتب
            مشترك واحد يعرض جميع الوكلاء معًا في سطح المكتب والجوال دون تداخل عناوين المهام.
          </p>
        </div>
        <div className="p6-head__actions">
          <button
            type="button"
            className={`p6-btn${floatingVisible ? ' is-active' : ''}`}
            onClick={() => setFloatingVisible((v) => !v)}
            aria-pressed={floatingVisible}
            data-testid="p6-toggle-floating-visibility"
          >
            {floatingVisible ? 'إخفاء الوكيل العائم' : 'إظهار الوكيل العائم'}
          </button>
          <button
            type="button"
            className={`p6-btn${reducedMotionSim ? ' is-active' : ''}`}
            onClick={() => setReducedMotionSim((v) => !v)}
            aria-pressed={reducedMotionSim}
            data-testid="p6-agents-reduced-btn"
          >
            {reducedMotionSim ? 'تقليل الحركة: مفعّل' : 'محاكاة تقليل الحركة'}
          </button>
        </div>
      </header>

      <div className="p6-sample-notice" role="note" data-testid="p6-sample-data-notice">
        <strong>تنويه بيانات تجريبية:</strong> {AGENTS_SAMPLE_DATA_DISCLAIMER_AR}
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {liveStatus}
      </p>

      {/* 1. Single Shared Office Preview (ALL 4 agents in ONE shared office) */}
      <section className="p6-panel" aria-labelledby="p6-office-title" data-testid="p6-shared-office">
        <div className="p6-panel__head">
          <div>
            <h3 id="p6-office-title">المكتب المشترك الواحد (جميع الوكلاء في مساحة واحدة)</h3>
            <p className="p6-panel__sub">
              يعرض جميع الوكلاء الأربعة معًا داخل مكتب واحد بزاوية مقربة على الجوال (390px) وسطح
              المكتب (1280px)، مع عنوان مهمة مقروء فوق كل شخصية ومنع تداخل التسميات.
            </p>
          </div>
          <div className="p6-office-toolbar">
            <div className="p6-segmented" role="group" aria-label="وضع عرض عناوين المهام فوق الوكلاء">
              <button
                type="button"
                className={labelMode === 'auto' ? 'is-active' : ''}
                onClick={() => setLabelMode('auto')}
                aria-pressed={labelMode === 'auto'}
              >
                تلقائي
              </button>
              <button
                type="button"
                className={labelMode === 'tap-to-reveal' ? 'is-active' : ''}
                onClick={() => setLabelMode('tap-to-reveal')}
                aria-pressed={labelMode === 'tap-to-reveal'}
                data-testid="p6-office-tap-mode"
              >
                انقر للكشف
              </button>
              <button
                type="button"
                className={labelMode === 'all' ? 'is-active' : ''}
                onClick={() => setLabelMode('all')}
                aria-pressed={labelMode === 'all'}
              >
                كل العناوين
              </button>
            </div>
            <button type="button" className="p6-btn" onClick={cycleAllStatesDemo}>
              تدوير الحالات ↻
            </button>
            <button type="button" className="p6-btn" onClick={resetOfficeDemo}>
              إعادة الضبط
            </button>
          </div>
        </div>

        {/* Unified Single Shared Office Floorplan */}
        <div
          className={`p6-office-floor${effectiveTapToReveal ? ' is-compact-labels' : ''}`}
          role="region"
          aria-label="مخطط المكتب المشترك لوكلاء كيان التجريبيين"
        >
          <div className="p6-office-floor__backdrop" aria-hidden="true">
            <span className="p6-office-floor__zone p6-office-floor__zone--north">
              مساحة التصميم والمكوّنات · بيانات تجريبية
            </span>
            <span className="p6-office-floor__divider" />
            <span className="p6-office-floor__zone p6-office-floor__zone--south">
              طاولة المراجعة وجودة الوصول · مكتب واحد مشترك
            </span>
          </div>

          <div className="p6-office-grid">
            {agents.map((agent) => {
              const st = AGENT_STATE_MAP[agent.state];
              const isSelected = agent.id === selectedAgent.id;
              const showFullTask = !effectiveTapToReveal || isSelected;

              return (
                <button
                  key={agent.id}
                  type="button"
                  className={`p6-desk-slot${isSelected ? ' is-selected' : ''}`}
                  data-agent-state={agent.state}
                  data-testid={`p6-office-agent-${agent.id}`}
                  aria-pressed={isSelected}
                  onClick={() => {
                    setSelectedAgentId(agent.id);
                    setLiveStatus(
                      `تم تحديد ${agent.nameAr} — المهمة: ${agent.taskTitleAr} — الحالة: ${st.labelAr}`,
                    );
                  }}
                >
                  {/* Readable task title ABOVE the character */}
                  <span
                    className={`p6-task-banner${showFullTask ? ' is-expanded' : ' is-compact'}`}
                    title={agent.taskTitleAr}
                  >
                    <span className="p6-task-banner__state" style={{ color: st.accentHex }}>
                      <span aria-hidden="true">{st.symbol}</span> {st.shortCueAr}
                    </span>
                    <span className="p6-task-banner__title">
                      {showFullTask ? agent.taskTitleAr : agent.deskLabelAr}
                    </span>
                  </span>

                  {/* Real local Fluid character */}
                  <span className="p6-desk-slot__avatar" aria-hidden="true">
                    {renderAgentCharacter(
                      agent.avatarKind,
                      agent.state,
                      agent.color,
                      agent.nameAr,
                      reducedMotionSim,
                    )}
                  </span>

                  {/* Desk plate */}
                  <span className="p6-desk-slot__meta">
                    <strong>{agent.nameAr}</strong>
                    <span>{agent.deskLabelAr}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Agent Active Task Strip (guarantees full readability on 390px tap-to-reveal) */}
        <div className="p6-office-focus-bar" aria-live="polite" data-testid="p6-office-selected-bar">
          <div className="p6-office-focus-bar__info">
            <span className="p6-kicker">الوكيل المحدّد في المكتب المشترك</span>
            <strong>
              {selectedAgent.nameAr} — {selectedAgent.taskTitleAr}
            </strong>
            <span>{selectedAgent.sampleOutputAr}</span>
          </div>
          <span
            className="p6-state-readout"
            data-state={selectedAgent.state}
            style={{ borderColor: selectedStateDesc.accentHex, color: selectedStateDesc.accentHex }}
          >
            <span aria-hidden="true">{selectedStateDesc.symbol}</span> {selectedStateDesc.labelAr}
          </span>
        </div>
      </section>

      {/* 2. Embedded Agent Card & Interactive 5-State Matrix */}
      <section
        className="p6-panel"
        aria-labelledby="p6-embedded-title"
        data-testid="p6-embedded-agents"
      >
        <div className="p6-panel__head">
          <div>
            <h3 id="p6-embedded-title">بطاقة الوكيل المضمّنة والحالات الخمس</h3>
            <p className="p6-panel__sub">
              يعرض عنوان المهمة بشكل مقروء فوق الشخصية، ويدعم التبديل المباشر بين الحالات الخمس
              (خامل، قيد التنفيذ، بانتظار مراجعة، مكتمل، تعذّر التنفيذ) بإشارات نصية ورمزية واضحة.
            </p>
          </div>
        </div>

        <div className="p6-embedded-layout">
          {/* Interactive Embedded Card */}
          <article
            className="p6-embedded-card"
            data-agent-state={selectedAgent.state}
            data-testid="p6-embedded-card-live"
          >
            <div className="p6-embedded-card__top">
              <span className="p6-kicker">بطاقة مضمّنة · بيانات تجريبية</span>
              <span
                className="p6-state-readout"
                style={{
                  borderColor: selectedStateDesc.accentHex,
                  color: selectedStateDesc.accentHex,
                }}
              >
                <span aria-hidden="true">{selectedStateDesc.symbol}</span> {selectedStateDesc.labelAr}
              </span>
            </div>

            {/* Readable task title ABOVE the character */}
            <h4 className="p6-embedded-card__task" data-testid="p6-embedded-task-title">
              {selectedAgent.taskTitleAr}
            </h4>

            <div className="p6-embedded-card__stage">
              <div className="p6-embedded-card__character">
                {renderAgentCharacter(
                  selectedAgent.avatarKind,
                  selectedAgent.state,
                  selectedAgent.color,
                  `${selectedAgent.nameAr} — ${selectedStateDesc.labelAr}`,
                  reducedMotionSim,
                )}
              </div>
              <div className="p6-embedded-card__details">
                <strong>{selectedAgent.nameAr}</strong>
                <span>{selectedAgent.roleAr}</span>
                <p>{selectedStateDesc.descriptionAr}</p>
                <p className="p6-embedded-card__sample">{selectedAgent.sampleOutputAr}</p>
              </div>
            </div>

            {selectedAgent.state === 'error' && (
              <div className="p6-embedded-card__recovery" role="alert">
                <span>تعذّر إكمال المهمة التجريبية (محاكاة خطأ).</span>
                <button
                  type="button"
                  className="p6-btn is-active"
                  onClick={() => updateAgentState(selectedAgent.id, 'working')}
                >
                  إعادة المحاولة الآن
                </button>
              </div>
            )}

            {selectedAgent.state === 'waiting' && (
              <div className="p6-embedded-card__recovery">
                <span>بانتظار موافقة المراجع لإتمام المهمة التجريبية.</span>
                <button
                  type="button"
                  className="p6-btn is-active"
                  onClick={() => updateAgentState(selectedAgent.id, 'completed')}
                >
                  اعتماد وإكمال
                </button>
              </div>
            )}
          </article>

          {/* Controls for Embedded + Floating sync */}
          <div className="p6-embedded-controls">
            <div className="p6-control-block">
              <span className="p6-control-label">تبديل حالة الوكيل المحدّد (5 حالات)</span>
              <div className="p6-state-buttons" role="group" aria-label="حالات الوكيل الخمس">
                {AGENT_STATE_LIST.map((st) => {
                  const active = selectedAgent.state === st.id;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      className={`p6-state-btn${active ? ' is-active' : ''}`}
                      aria-pressed={active}
                      data-testid={`p6-set-state-${st.id}`}
                      onClick={() => updateAgentState(selectedAgent.id, st.id)}
                    >
                      <span aria-hidden="true">{st.symbol}</span>
                      <span>{st.labelAr}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <label className="p6-control-block">
              <span className="p6-control-label">تعديل عنوان المهمة التجريبية (يظهر فوق الشخصية)</span>
              <input
                type="text"
                className="p6-text-input"
                value={selectedAgent.taskTitleAr}
                onChange={(e) => updateAgentTaskTitle(selectedAgent.id, e.target.value)}
                data-testid="p6-task-title-input"
              />
            </label>

            <div className="p6-control-block">
              <span className="p6-control-label">موضع الوكيل العائم (لا يحجب التنقّل أو لوحة المفاتيح)</span>
              <div className="p6-anchor-grid" role="group" aria-label="زوايا تثبيت الوكيل العائم">
                {FLOATING_ANCHOR_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`p6-btn${!customDragPos && floatingAnchor === opt.id ? ' is-active' : ''}`}
                    onClick={() => handleAnchorChange(opt.id)}
                    data-testid={`p6-anchor-${opt.id}`}
                  >
                    {opt.labelAr}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* All 5 States Compact Reference Strip */}
        <div className="p6-states-strip" aria-label="ملخص حالات الوكيل الخمس">
          {AGENT_STATE_LIST.map((st) => (
            <button
              key={st.id}
              type="button"
              className={`p6-state-tile${selectedAgent.state === st.id ? ' is-active' : ''}`}
              onClick={() => updateAgentState(selectedAgent.id, st.id)}
            >
              <span className="p6-state-tile__sym" style={{ color: st.accentHex }} aria-hidden="true">
                {st.symbol}
              </span>
              <strong>{st.labelAr}</strong>
              <span>{st.shortCueAr}</span>
            </button>
          ))}
        </div>
      </section>

      {/* 3. Usage Code & References */}
      <section className="p6-panel" aria-labelledby="p6-agents-code-title">
        <div className="p6-panel__head">
          <div>
            <h3 id="p6-agents-code-title">شيفرة الاستخدام والمراجع المعتمدة (G09 / G10 / G13 / V04)</h3>
            <p className="p6-panel__sub">
              يعيد استخدام شخصيات Fluid المحلية (<code>Pet</code>، <code>Mascot</code>، <code>Bot</code>) من{' '}
              <code>@kayan-ui/web</code> كأولوية أولى دون ربط خارجي.
            </p>
          </div>
          <div className="p6-office-toolbar">
            <div className="p6-segmented" role="tablist" aria-label="نوع شيفرة الوكيل">
              <button
                type="button"
                role="tab"
                aria-selected={activeCodeTab === 'floating'}
                className={activeCodeTab === 'floating' ? 'is-active' : ''}
                onClick={() => setActiveCodeTab('floating')}
              >
                عائم
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeCodeTab === 'embedded'}
                className={activeCodeTab === 'embedded' ? 'is-active' : ''}
                onClick={() => setActiveCodeTab('embedded')}
              >
                مضمّن
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeCodeTab === 'office'}
                className={activeCodeTab === 'office' ? 'is-active' : ''}
                onClick={() => setActiveCodeTab('office')}
              >
                مكتب مشترك
              </button>
            </div>
            <button type="button" className="p6-btn" onClick={handleCopySnippet}>
              {copiedCode ? 'تم النسخ ✓' : 'نسخ الشيفرة'}
            </button>
          </div>
        </div>
        <pre className="p6-code" dir="ltr">
          <code>{AGENTS_USAGE_SNIPPETS[activeCodeTab]}</code>
        </pre>
      </section>

      {/* Collapsible, Repositionable Floating Agent Widget (portaled to body to escape ancestor transforms) */}
      {floatingVisible &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={floatingRef}
            dir="rtl"
            className={`p6-floating${floatingExpanded ? ' is-expanded' : ' is-collapsed'}`}
            style={floatingStyle}
            data-testid="p6-floating-agent"
            data-anchor={customDragPos ? 'custom-drag' : floatingAnchor}
            onPointerDown={handleDragStart}
            onPointerMove={handleDragMove}
            onPointerUp={handleDragEnd}
            onPointerCancel={handleDragEnd}
          >
          {!floatingExpanded ? (
            <button
              type="button"
              className="p6-floating__pill"
              onClick={() => {
                setFloatingExpanded(true);
                setLiveStatus(`تم فتح الوكيل العائم: ${selectedAgent.nameAr}.`);
              }}
              aria-expanded={false}
              aria-label={`فتح الوكيل العائم ${selectedAgent.nameAr} (${selectedStateDesc.labelAr})`}
              data-testid="p6-floating-toggle-btn"
            >
              <span className="p6-floating__mini-avatar" aria-hidden="true">
                {renderAgentCharacter(
                  selectedAgent.avatarKind,
                  selectedAgent.state,
                  selectedAgent.color,
                  selectedAgent.nameAr,
                  reducedMotionSim,
                )}
              </span>
              <span className="p6-floating__pill-text">
                <strong>{selectedAgent.nameAr}</strong>
                <span>
                  {selectedStateDesc.symbol} {selectedStateDesc.shortCueAr}
                </span>
              </span>
            </button>
          ) : (
            <div
              className="p6-floating__panel"
              role="dialog"
              aria-label="الوكيل العائم التجريبي"
              data-testid="p6-floating-panel"
            >
              <div className="p6-floating__bar" title="اسحب لتحريك الوكيل داخل الحدود الآمنة">
                <span className="p6-floating__grip">⋮⋮ وكيل عائم · تجريبي</span>
                <div className="p6-floating__bar-actions">
                  <button
                    type="button"
                    className="p6-floating__icon-btn"
                    onClick={() => {
                      const nextIdx =
                        (FLOATING_ANCHOR_OPTIONS.findIndex((o) => o.id === floatingAnchor) + 1) %
                        FLOATING_ANCHOR_OPTIONS.length;
                      handleAnchorChange(FLOATING_ANCHOR_OPTIONS[nextIdx].id);
                    }}
                    aria-label="تغيير زاوية الوكيل العائم"
                    data-testid="p6-floating-cycle-anchor"
                  >
                    ⇄
                  </button>
                  <button
                    type="button"
                    className="p6-floating__icon-btn"
                    onClick={() => setFloatingExpanded(false)}
                    aria-label="طي الوكيل العائم"
                    data-testid="p6-floating-collapse-btn"
                  >
                    ×
                  </button>
                </div>
              </div>

              {/* Readable task title ABOVE the character */}
              <p className="p6-floating__task">{selectedAgent.taskTitleAr}</p>

              <div className="p6-floating__body">
                <span className="p6-floating__avatar" aria-hidden="true">
                  {renderAgentCharacter(
                    selectedAgent.avatarKind,
                    selectedAgent.state,
                    selectedAgent.color,
                    selectedAgent.nameAr,
                    reducedMotionSim,
                  )}
                </span>
                <div className="p6-floating__meta">
                  <strong>{selectedAgent.nameAr}</strong>
                  <span style={{ color: selectedStateDesc.accentHex }}>
                    {selectedStateDesc.symbol} {selectedStateDesc.labelAr}
                  </span>
                  <small>بيانات تجريبية محلية فقط</small>
                </div>
              </div>

              <div className="p6-floating__states" role="group" aria-label="تغيير حالة الوكيل العائم">
                {AGENT_STATE_LIST.map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    className={selectedAgent.state === st.id ? 'is-active' : ''}
                    onClick={() => updateAgentState(selectedAgent.id, st.id)}
                  >
                    {st.symbol} {st.shortCueAr}
                  </button>
                ))}
              </div>
            </div>
          )}
          </div>,
          document.body,
        )}
    </section>
  );
}
