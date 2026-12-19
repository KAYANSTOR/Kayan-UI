import React, { useEffect, useReducer, useRef, useState } from 'react';
import {
  IslandToast,
  KayanButton,
  KayanSkeleton,
  KayanStatePanel,
  MorphDialog,
  MorphLoader,
  ProgressRing,
} from '../../../../packages/web/src';
import {
  ALL_UI_STATES,
  createInitialSimulationState,
  getUiStateMeta,
  simulationReducer,
  type SimOutcome,
  type UiStateId,
  type UiStateMeta,
} from './stateMachine';

function StateCueIcon({ iconKey }: { iconKey: UiStateMeta['iconKey'] }) {
  const paths: Record<UiStateMeta['iconKey'], string> = {
    circle: 'M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z',
    pointer: 'm6 4 12 8-5 1.5-2 5.5L6 4Z',
    focus: 'M4 8V5h3M17 5h3v3M20 16v3h-3M7 19H4v-3m8-1a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
    press: 'M12 4v8m-4-2 4 4 4-4M5 19h14',
    ban: 'M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM6.3 6.3l11.4 11.4',
    progress: 'M12 4a8 8 0 1 1-7.4 5',
    spinner: 'M12 4v3m0 10v3M4 12h3m10 0h3',
    skeleton: 'M4 6h16M4 12h10M4 18h14',
    inbox: 'M4 6h16v12H4V6Zm0 7h5l2 2h2l2-2h5',
    'wifi-off': 'M2 8.8a15 15 0 0 1 20 0M5 12.8a10 10 0 0 1 14 0M4 4l16 16',
    check: 'm5 12.5 4.2 4.2L19 7',
    alert: 'M12 3 21 19H3L12 3Zm0 6v4m0 3h.01',
    'x-circle': 'M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm-3-11 6 6m0-6-6 6',
    clock: 'M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm0-12v4l3 2',
    retry: 'M4 12a8 8 0 1 1 2.3 5.7M4 17v-5h5',
  };
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[iconKey]} />
    </svg>
  );
}

export function UiStatesLab() {
  const [selectedStateId, setSelectedStateId] = useState<UiStateId>('default');
  const [announceSource, setAnnounceSource] = useState<'chip' | 'sim'>('chip');
  const [determinatePct, setDeterminatePct] = useState(64);
  const [sim, dispatch] = useReducer(simulationReducer, undefined, createInitialSimulationState);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const lastStartedRunRef = useRef<number | null>(null);
  const intervalRef = useRef<number | null>(null);
  const resolveTimerRef = useRef<number | null>(null);
  const dialogTriggerRef = useRef<HTMLButtonElement | null>(null);

  const activeMeta = getUiStateMeta(selectedStateId);

  const clearSimTimers = () => {
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (resolveTimerRef.current !== null) {
      window.clearTimeout(resolveTimerRef.current);
      resolveTimerRef.current = null;
    }
  };

  // Cleanup timers on unmount so no late state leaks occur
  useEffect(() => () => clearSimTimers(), []);

  useEffect(() => {
    if (sim.phase !== 'running') {
      clearSimTimers();
      return;
    }
    if (sim.activeRunId === null) return;
    const currentRunId = sim.activeRunId;
    const outcome = sim.plannedOutcome;
    let pct = 14;

    clearSimTimers();
    intervalRef.current = window.setInterval(() => {
      pct = Math.min(92, pct + 14);
      dispatch({ type: 'TICK', runId: currentRunId, progress: pct });
    }, 380);

    resolveTimerRef.current = window.setTimeout(() => {
      setAnnounceSource('sim');
      dispatch({ type: 'RESOLVE', runId: currentRunId, outcome });
      if (outcome === 'success') {
        setToastMsg('تم حفظ العملية بنجاح');
        window.setTimeout(() => setToastMsg(null), 2200);
      }
    }, 2900);

    return () => clearSimTimers();
  }, [sim.phase, sim.activeRunId, sim.plannedOutcome]);

  const handleSelectChip = (id: UiStateId) => {
    setSelectedStateId(id);
    setAnnounceSource('chip');
  };

  const handleStart = (isRetry = false) => {
    const nextRunId = sim.runId + 1;
    lastStartedRunRef.current = nextRunId;
    setToastMsg(null);
    setAnnounceSource('sim');
    dispatch({ type: 'START', isRetry });
  };

  const handleCancel = () => {
    clearSimTimers();
    setAnnounceSource('sim');
    dispatch({ type: 'CANCEL' });
  };

  const handleLateProbe = () => {
    const staleId = lastStartedRunRef.current ?? sim.runId;
    if (staleId <= 0) return;
    setAnnounceSource('sim');
    dispatch({ type: 'LATE_RESULT_PROBE', staleRunId: staleId });
  };

  const latestSimLog = sim.logs[0];
  const announcer: {
    iconKey: UiStateMeta['iconKey'];
    statusCode: string;
    role: 'status' | 'alert';
    live: 'polite' | 'assertive';
    text: string;
  } =
    announceSource === 'sim'
      ? latestSimLog?.kind === 'drop'
        ? {
            iconKey: 'ban',
            statusCode: 'DROPPED',
            role: 'status',
            live: 'polite',
            text: sim.lastAnnouncement,
          }
        : sim.phase === 'canceled'
          ? {
              iconKey: 'x-circle',
              statusCode: 'CANCELED',
              role: 'status',
              live: 'polite',
              text: sim.lastAnnouncement,
            }
          : sim.phase === 'error'
            ? {
                iconKey: 'alert',
                statusCode: 'ERROR',
                role: 'alert',
                live: 'assertive',
                text: sim.lastAnnouncement,
              }
            : sim.phase === 'timeout'
              ? {
                  iconKey: 'clock',
                  statusCode: 'TIMEOUT',
                  role: 'alert',
                  live: 'assertive',
                  text: sim.lastAnnouncement,
                }
              : sim.phase === 'success'
                ? {
                    iconKey: 'check',
                    statusCode: 'SUCCESS',
                    role: 'status',
                    live: 'polite',
                    text: sim.lastAnnouncement,
                  }
                : sim.phase === 'running'
                  ? {
                      iconKey: 'progress',
                      statusCode: 'RUNNING',
                      role: 'status',
                      live: 'polite',
                      text: sim.lastAnnouncement,
                    }
                  : {
                      iconKey: 'circle',
                      statusCode: 'IDLE',
                      role: 'status',
                      live: 'polite',
                      text: sim.lastAnnouncement,
                    }
      : {
          iconKey: activeMeta.iconKey,
          statusCode: activeMeta.statusCode,
          role: activeMeta.ariaRole === 'alert' ? 'alert' : 'status',
          live: activeMeta.ariaLive === 'assertive' ? 'assertive' : 'polite',
          text: activeMeta.announcementAr,
        };

  const renderStatePreview = (id: UiStateId) => {
    if (id === 'loading-determinate') {
      return (
        <div className="p3-state-render p3-state-render--center">
          <ProgressRing
            label="التقدّم"
            value={determinatePct}
            size={128}
            color="#0284c7"
          />
          <div className="p3-inline-slider">
            <label htmlFor="det-progress-slider">نسبة التحميل</label>
            <input
              id="det-progress-slider"
              type="range"
              min={0}
              max={100}
              step={5}
              value={determinatePct}
              onChange={(e) => setDeterminatePct(Number(e.target.value))}
            />
            <span dir="ltr">{determinatePct}%</span>
          </div>
        </div>
      );
    }

    if (id === 'loading-indeterminate') {
      return (
        <div className="p3-state-render p3-state-render--center">
          <MorphLoader done={false} label="جارٍ تنفيذ الطلب غير محدّد المدة" doneLabel="اكتمل" />
          <p className="p3-state-caption">
            <strong>تحميل غير محدّد (MorphLoader)</strong> — يُستخدم عندما لا تتوفر نسبة إنجاز رقمية.
          </p>
        </div>
      );
    }

    if (id === 'skeleton') {
      return (
        <div className="p3-state-render p3-state-render--skeleton">
          <KayanSkeleton variant="card" />
        </div>
      );
    }

    if (id === 'empty') {
      return (
        <KayanStatePanel
          state="empty"
          title="لا توجد عناصر مطابقة"
          description="أضف عنصرًا جديدًا أو عدّل شروط التصفية."
          action={
            <KayanButton size="sm" variant="secondary" onClick={() => handleSelectChip('default')}>
              العودة للافتراضي
            </KayanButton>
          }
        />
      );
    }

    if (id === 'offline') {
      return (
        <KayanStatePanel
          state="offline"
          title="الاتصال غير متاح"
          description="تحقّق من الشبكة ثم أعد المحاولة بأمان."
          action={
            <KayanButton size="sm" onClick={() => handleSelectChip('retry')}>
              إعادة فحص الاتصال
            </KayanButton>
          }
        />
      );
    }

    if (id === 'success') {
      return (
        <div className="p3-state-render p3-state-render--stack">
          <KayanStatePanel
            state="success"
            title="تم الحفظ بنجاح"
            description="اكتملت العملية وتم تحديث الواجهة برسالة مقروءة."
          />
          <IslandToast message="تم التحديث بنجاح" />
        </div>
      );
    }

    if (id === 'error') {
      return (
        <KayanStatePanel
          state="error"
          title="تعذّر إتمام الطلب"
          description="حدث خطأ تقني (منفصل عن إلغاء المستخدم وعن إغلاق الحوار)."
          action={
            <KayanButton size="sm" onClick={() => handleSelectChip('retry')}>
              إعادة المحاولة
            </KayanButton>
          }
        />
      );
    }

    if (id === 'canceled') {
      return (
        <div className="p3-custom-state-card p3-custom-state-card--canceled" role="status">
          <span className="p3-custom-state-card__icon">
            <StateCueIcon iconKey="x-circle" />
          </span>
          <h4>أُلغيت العملية يدويًا</h4>
          <p>
            لم يحدث خطأ تقني — أوقفتَ العملية صراحةً وتم تنظيف المؤقتات وتجاهل أي استجابة متأخرة.
          </p>
          <KayanButton size="sm" variant="secondary" onClick={() => handleSelectChip('retry')}>
            بدء محاولة جديدة
          </KayanButton>
        </div>
      );
    }

    if (id === 'timeout') {
      return (
        <div className="p3-custom-state-card p3-custom-state-card--timeout" role="alert">
          <span className="p3-custom-state-card__icon">
            <StateCueIcon iconKey="clock" />
          </span>
          <h4>انتهت مهلة الانتظار</h4>
          <p>
            لم تصل استجابة ضمن الحد الزمني المحدّد، فأُوقف الانتظار تلقائيًا دون تعليق الواجهة.
          </p>
          <KayanButton size="sm" onClick={() => handleSelectChip('retry')}>
            إعادة المحاولة
          </KayanButton>
        </div>
      );
    }

    if (id === 'retry') {
      return (
        <div className="p3-custom-state-card p3-custom-state-card--retry" role="status">
          <span className="p3-custom-state-card__icon">
            <StateCueIcon iconKey="retry" />
          </span>
          <h4>جاهز لإعادة المحاولة</h4>
          <p>تبدأ المحاولة الجديدة برقْم تشغيل مستقل حتى لا تتداخل مع أي نتيجة سابقة متأخرة.</p>
          <KayanButton
            size="sm"
            onClick={() => {
              setSelectedStateId('loading-determinate');
              handleStart(true);
            }}
          >
            إعادة المحاولة الآن
          </KayanButton>
        </div>
      );
    }

    // Interactive button states: default, hover, focus, pressed, disabled
    return (
      <div className="p3-state-render p3-state-render--center">
        <button
          type="button"
          disabled={id === 'disabled'}
          className={`p3-demo-trigger p3-demo-trigger--${id}`}
        >
          <StateCueIcon iconKey={activeMeta.iconKey} />
          <span>حفظ التعديلات</span>
        </button>
        <p className="p3-state-caption">{activeMeta.descriptionAr}</p>
      </div>
    );
  };

  return (
    <section
      className="p3-workbench"
      data-testid="ui-states-lab"
      aria-labelledby="states-lab-heading"
    >
      <header className="p3-wb-header">
        <div>
          <span className="p3-eyebrow">المرحلة 03 · مختبر حالات الواجهة</span>
          <h2 id="states-lab-heading">حالات التفاعل والتحميل والنتائج (15 حالة)</h2>
          <p>
            يعيد استخدام <code>KayanStatePanel</code> و<code>KayanSkeleton</code> و
            <code>MorphLoader</code> و<code>ProgressRing</code> و<code>IslandToast</code> و
            <code>MorphDialog</code> الموجودة محليًا، مع إشارات غير لونية (أيقونة + نص + نمط حد)
            وأبعاد ثابتة تمنع اهتزاز التخطيط. (<code>G07</code> مرجع فقط عند وجود فجوة مستقبلية.)
          </p>
        </div>
      </header>

      {/* Live Accessible Status Announcer (Screen Readers + Automated Checks) */}
      <div
        className="p3-live-announcer"
        role={announcer.role}
        aria-live={announcer.live}
        data-testid="state-live-announcement"
      >
        <StateCueIcon iconKey={announcer.iconKey} />
        <span className="p3-status-code" dir="ltr">
          {announcer.statusCode}
        </span>
        <span>{announcer.text}</span>
      </div>

      {/* 15 State Selector Grid */}
      <div className="p3-states-grid" role="tablist" aria-label="حالات الواجهة الـ 15">
        {ALL_UI_STATES.map((st) => (
          <button
            key={st.id}
            type="button"
            role="tab"
            aria-selected={selectedStateId === st.id}
            data-testid={`state-tab-${st.id}`}
            className={`p3-state-chip p3-state-chip--border-${st.borderPattern}${
              selectedStateId === st.id ? ' is-active' : ''
            }`}
            onClick={() => handleSelectChip(st.id)}
          >
            <StateCueIcon iconKey={st.iconKey} />
            <span>{st.labelAr}</span>
            <small dir="ltr">{st.statusCode}</small>
          </button>
        ))}
      </div>

      {/* Split: Stable Preview Frame + Cancellable Operation Simulator */}
      <div className="p3-states-layout">
        <div
          className={`p3-stable-stage p3-stable-stage--border-${activeMeta.borderPattern}`}
          data-testid="state-stable-stage"
        >
          <div className="p3-stable-stage__bar">
            <span className="p3-stable-stage__badge">
              <StateCueIcon iconKey={activeMeta.iconKey} />
              <span>{activeMeta.labelAr}</span>
            </span>
            <code dir="ltr">border: {activeMeta.borderPattern} · role: {activeMeta.ariaRole}</code>
          </div>
          <div className="p3-stable-stage__body">{renderStatePreview(selectedStateId)}</div>
        </div>

        {/* Cancellable Operation Simulator (start -> cancel -> late result -> retry) */}
        <section
          className="p3-sim-card"
          data-testid="cancellable-simulator"
          aria-labelledby="sim-heading"
        >
          <div className="p3-sim-head">
            <div>
              <h3 id="sim-heading">محاكي العمليات القابلة للإلغاء</h3>
              <p>يثبت تجاهل النتائج المتأخرة بعد الإلغاء، ويفصل إغلاق الحوار عن الإلغاء والفشل.</p>
            </div>
            <span
              className={`p3-sim-pill p3-sim-pill--${sim.phase}`}
              data-testid="sim-phase-badge"
            >
              {sim.phase === 'idle' && 'جاهز (IDLE)'}
              {sim.phase === 'running' && `قيد التنفيذ #${sim.activeRunId} (${sim.progress}%)`}
              {sim.phase === 'success' && 'نجاح (SUCCESS)'}
              {sim.phase === 'error' && 'خطأ (ERROR)'}
              {sim.phase === 'canceled' && 'أُلغيت (CANCELED)'}
              {sim.phase === 'timeout' && 'انتهت المهلة (TIMEOUT)'}
            </span>
          </div>

          <div className="p3-sim-progress-area">
            {sim.phase === 'running' ? (
              <div className="p3-sim-running-row">
                <ProgressRing
                  label="التنفيذ"
                  value={sim.progress}
                  size={84}
                  color="#0284c7"
                />
                <div className="p3-sim-running-meta">
                  <strong>التشغيل الحالي #{sim.activeRunId}</strong>
                  <span>يمكنك الإلغاء الآن أو إغلاق الحوار دون إلغاء العملية.</span>
                </div>
              </div>
            ) : (
              <div className="p3-sim-idle-box">
                <span>
                  نتائج متأخرة تم تجاهلها:{' '}
                  <strong data-testid="dropped-late-count">{sim.droppedLateResults}</strong>
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  آخر رقم تشغيل: <strong>#{sim.runId}</strong>
                </span>
              </div>
            )}
          </div>

          <div className="p3-sim-outcome-row">
            <label htmlFor="sim-planned-outcome">النتيجة المتوقعة للمحاكاة:</label>
            <select
              id="sim-planned-outcome"
              value={sim.plannedOutcome}
              onChange={(e) =>
                dispatch({ type: 'SET_OUTCOME', outcome: e.target.value as SimOutcome })
              }
            >
              <option value="success">نجاح (Success)</option>
              <option value="error">خطأ تقني (Error)</option>
              <option value="timeout">انتهاء مهلة (Timeout)</option>
            </select>
          </div>

          <div className="p3-sim-actions">
            <KayanButton
              size="sm"
              data-testid="sim-start-btn"
              disabled={sim.phase === 'running'}
              onClick={() => handleStart(false)}
            >
              بدء العملية
            </KayanButton>
            <KayanButton
              size="sm"
              variant="outline"
              data-testid="sim-cancel-btn"
              disabled={sim.phase !== 'running'}
              onClick={handleCancel}
            >
              إلغاء العملية
            </KayanButton>
            <KayanButton
              size="sm"
              variant="secondary"
              data-testid="sim-retry-btn"
              disabled={sim.phase === 'running' || sim.phase === 'idle'}
              onClick={() => handleStart(true)}
            >
              إعادة المحاولة
            </KayanButton>
            <KayanButton
              size="sm"
              variant="outline"
              data-testid="sim-late-probe-btn"
              disabled={sim.runId === 0 || sim.phase === 'running'}
              onClick={handleLateProbe}
            >
              اختبار نتيجة متأخرة
            </KayanButton>
            <KayanButton
              ref={dialogTriggerRef}
              size="sm"
              variant="outline"
              data-testid="sim-open-dialog-btn"
              onClick={() => dispatch({ type: 'OPEN_DIALOG' })}
            >
              فتح حوار التفاصيل
            </KayanButton>
          </div>

          {toastMsg && (
            <div className="p3-sim-toast-wrap">
              <IslandToast message={toastMsg} />
            </div>
          )}

          {/* Semantic 3-way distinction */}
          <div className="p3-distinction-grid" aria-label="التمييز بين الإلغاء وإغلاق الحوار والفشل">
            <div className="p3-distinction-card">
              <strong>إلغاء العملية</strong>
              <p>يوقف المؤقّت ويُسجّل الحالة كـ <code>canceled</code> ويتجاهل أي نتيجة متأخرة.</p>
            </div>
            <div className="p3-distinction-card">
              <strong>إغلاق الحوار</strong>
              <p>يُخفي نافذة العرض فقط؛ العملية النشطة تستمر دون إلغاء أو فشل.</p>
            </div>
            <div className="p3-distinction-card">
              <strong>فشل / مهلة</strong>
              <p>خطأ تقني صريح يعرض السبب وزر إعادة المحاولة برقم تشغيل جديد.</p>
            </div>
          </div>

          <ul className="p3-sim-log" aria-label="سجل أحداث المحاكاة">
            {sim.logs.length === 0 ? (
              <li className="p3-sim-log__empty">السجل فارغ — جرّب: بدء ← إلغاء ← اختبار نتيجة متأخرة ← إعادة المحاولة.</li>
            ) : (
              sim.logs.map((entry) => (
                <li key={entry.id} className={`p3-sim-log__item is-${entry.kind}`}>
                  {entry.messageAr}
                </li>
              ))
            )}
          </ul>
        </section>
      </div>

      {/* Independent MorphDialog proving closing a dialog does NOT cancel or fail the operation */}
      <MorphDialog
        open={sim.dialogOpen}
        onClose={() => dispatch({ type: 'CLOSE_DIALOG' })}
        from={dialogTriggerRef.current}
        labelledBy="sim-dialog-title"
        className="p3-morph-dialog"
      >
        <div className="p3-dialog-inner">
          <h3 id="sim-dialog-title">حوار تفاصيل العملية</h3>
          <p>
            إغلاق هذا الحوار يخفي النافذة فقط ولا يُلغي العملية النشطة (الحالة الحالية:{' '}
            <strong>{sim.phase}</strong>
            {sim.activeRunId ? ` — التشغيل #${sim.activeRunId}` : ''}).
          </p>
          <div className="p3-sim-actions">
            <KayanButton
              size="sm"
              data-testid="sim-dialog-close-btn"
              onClick={() => dispatch({ type: 'CLOSE_DIALOG' })}
            >
              إغلاق الحوار فقط
            </KayanButton>
            {sim.phase === 'running' && (
              <KayanButton
                size="sm"
                variant="outline"
                onClick={() => {
                  handleCancel();
                  dispatch({ type: 'CLOSE_DIALOG' });
                }}
              >
                إلغاء العملية وإغلاق الحوار
              </KayanButton>
            )}
          </div>
        </div>
      </MorphDialog>
    </section>
  );
}
