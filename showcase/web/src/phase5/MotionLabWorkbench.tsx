import React, { useMemo, useState } from 'react';
import {
  MOTION_EASINGS,
  MOTION_TRIGGERS,
  PHASE5_MOTION_ITEMS,
  REEL_BACKLOG_126,
  getClassificationLabelAr,
  resolveEffectiveDuration,
  summarizeReelBacklog,
  type MotionEasingId,
  type MotionLabSettings,
  type MotionTriggerId,
  type Phase5MotionItem,
  type ReelClassification,
} from './motionCatalog';
import {
  ButtonShimmerV08Demo,
  ButtonToTrackerV02Demo,
  FixedFrameAuthV01Demo,
  GlassActionBubblesV03Demo,
  LiquidEdgeQuickActionsDemo,
  LocalFluidVerificationDemo,
  RadialThemeRevealV07Demo,
  SelectedV05V06Demo,
} from './MotionReferenceDemos';

function renderPhase5Demo(id: string, settings: MotionLabSettings): React.ReactNode {
  switch (id) {
    case 'local-fluid-morphs':
      return <LocalFluidVerificationDemo settings={settings} />;
    case 'g02-g03-liquid-edge':
      return <LiquidEdgeQuickActionsDemo settings={settings} />;
    case 'v07-radial-theme-reveal':
      return <RadialThemeRevealV07Demo settings={settings} />;
    case 'v01-fixed-frame-auth':
      return <FixedFrameAuthV01Demo settings={settings} />;
    case 'v02-button-to-tracker':
      return <ButtonToTrackerV02Demo settings={settings} />;
    case 'v03-glass-action-bubbles':
      return <GlassActionBubblesV03Demo settings={settings} />;
    case 'v08-button-shimmer-sweep':
      return <ButtonShimmerV08Demo settings={settings} />;
    case 'v05-v06-selected-effects':
      return <SelectedV05V06Demo settings={settings} />;
    default:
      return null;
  }
}

function Phase5MotionCard({
  item,
  settings,
}: {
  item: Phase5MotionItem;
  settings: MotionLabSettings;
}) {
  const [showCode, setShowCode] = useState(false);
  const [showKeyframes, setShowKeyframes] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(item.codeTsx);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = item.codeTsx;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  const isExternal = item.sourceUrl.startsWith('http');

  return (
    <article className="p5-card" id={item.id} aria-labelledby={`p5-head-${item.id}`}>
      <header className="p5-card__head">
        <div className="p5-card__title">
          <div className="emb-card__eyebrow">
            <span className="emb-tabular" dir="ltr">
              {String(item.order).padStart(2, '0')}
            </span>
            <span aria-hidden="true">·</span>
            <span dir="ltr">{item.refId}</span>
            <span aria-hidden="true">·</span>
            <span>{getClassificationLabelAr(item.classification)}</span>
          </div>
          <h3 id={`p5-head-${item.id}`}>{item.titleAr}</h3>
          <p>{item.summaryAr}</p>
        </div>

        <div className="p5-card__actions">
          <button
            type="button"
            className={`emb-seg-btn${showKeyframes ? ' is-active' : ''}`}
            aria-expanded={showKeyframes}
            onClick={() => setShowKeyframes((v) => !v)}
          >
            {showKeyframes ? 'إخفاء الإطارات' : 'وصف الإطارات'}
          </button>
          <button
            type="button"
            className={`emb-seg-btn${showCode ? ' is-active' : ''}`}
            aria-expanded={showCode}
            onClick={() => setShowCode((v) => !v)}
          >
            {showCode ? 'إخفاء الشيفرة' : 'الشيفرة'}
          </button>
          <button type="button" className="emb-seg-btn" onClick={handleCopy} aria-live="polite">
            {copied ? 'تم النسخ ✓' : 'نسخ'}
          </button>
        </div>
      </header>

      <div className="p5-card__stage">{renderPhase5Demo(item.id, settings)}</div>

      <footer className="p5-card__foot">
        <div className="p5-card__meta">
          <span>
            المصدر:{' '}
            {isExternal ? (
              <a href={item.sourceUrl} target="_blank" rel="noreferrer">
                {item.sourceLabel}
              </a>
            ) : (
              <strong>{item.sourceLabel}</strong>
            )}
          </span>
          <span aria-hidden="true">·</span>
          <span>{item.timingNoteAr}</span>
        </div>

        {showKeyframes && (
          <ol className="p5-keyframes">
            {item.keyframesAr.map((kf) => (
              <li key={kf}>{kf}</li>
            ))}
          </ol>
        )}

        {showCode && (
          <pre className="emb-code-block" dir="ltr">
            <code>{item.codeTsx}</code>
          </pre>
        )}
      </footer>
    </article>
  );
}

const BACKLOG_PAGE_SIZE = 15;

export function MotionLabWorkbench() {
  const [settings, setSettings] = useState<MotionLabSettings>({
    playing: true,
    durationMs: 520,
    intensity: 1,
    easing: 'spring',
    reducedMotionSim: false,
    replayNonce: 0,
  });
  const [triggerFilter, setTriggerFilter] = useState<MotionTriggerId | 'all'>('all');

  // 126-Reel Staged Backlog Controls
  const [backlogFilter, setBacklogFilter] = useState<ReelClassification | 'all'>('all');
  const [backlogQuery, setBacklogQuery] = useState('');
  const [backlogPage, setBacklogPage] = useState(1);

  const visibleMotionItems = useMemo(() => {
    if (triggerFilter === 'all') return PHASE5_MOTION_ITEMS;
    return PHASE5_MOTION_ITEMS.filter((item) => item.triggers.includes(triggerFilter));
  }, [triggerFilter]);

  const backlogSummary = useMemo(() => summarizeReelBacklog(REEL_BACKLOG_126), []);

  const filteredBacklog = useMemo(() => {
    const q = backlogQuery.trim().toLowerCase();
    return REEL_BACKLOG_126.filter((entry) => {
      if (backlogFilter !== 'all' && entry.classification !== backlogFilter) return false;
      if (!q) return true;
      return (
        entry.id.toLowerCase().includes(q) ||
        entry.titleAr.toLowerCase().includes(q) ||
        entry.refTag.toLowerCase().includes(q) ||
        entry.noteAr.toLowerCase().includes(q)
      );
    });
  }, [backlogFilter, backlogQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredBacklog.length / BACKLOG_PAGE_SIZE));
  const safePage = Math.min(backlogPage, totalPages);
  const pageItems = filteredBacklog.slice(
    (safePage - 1) * BACKLOG_PAGE_SIZE,
    safePage * BACKLOG_PAGE_SIZE,
  );

  const effectiveDuration = resolveEffectiveDuration(settings);

  return (
    <section
      className={`p5-lab${settings.reducedMotionSim ? ' is-reduced-motion' : ''}`}
      data-testid="phase5-motion-lab"
      aria-labelledby="p5-lab-title"
    >
      <header className="p5-lab__header">
        <div>
          <span className="p5-cell-label">المرحلة 05 · الحركات والتفاعلات (المصدر أولًا ثم المراجع البصرية)</span>
          <h2 id="p5-lab-title">مختبر الحركات والتفاعلات الحي (Motion Lab)</h2>
          <p>
            تشغيل وإيقاف وإعادة تشغيل مباشر للتحوّلات المحلية (Fluid / Logo Wipe) وتفاعلات الحافة
            السائلة (G02/G03) ودفعة المراجع البصرية بالترتيب المعتمد (V07 ← V01 ← V02 ← V03 ← V08 ←
            V05/V06)، مع فصل صريح بين الحركة البصرية وحالة البيانات الفعلية.
          </p>
        </div>
      </header>

      {/* Global Motion Controls Dock */}
      <div className="p5-controls-dock" role="region" aria-label="عناصر التحكم بمختبر الحركة">
        <div className="p5-controls-row">
          <button
            type="button"
            className={`emb-action-btn${settings.playing ? '' : ' is-paused'}`}
            aria-pressed={settings.playing}
            onClick={() => setSettings((s) => ({ ...s, playing: !s.playing }))}
            data-testid="p5-play-toggle"
          >
            {settings.playing ? 'إيقاف مؤقت للحركة' : 'تشغيل الحركة'}
          </button>

          <button
            type="button"
            className="emb-seg-btn"
            onClick={() =>
              setSettings((s) => ({
                ...s,
                playing: true,
                replayNonce: s.replayNonce + 1,
              }))
            }
            data-testid="p5-replay-btn"
          >
            إعادة تشغيل وإلغاء الحالات ↻
          </button>

          <button
            type="button"
            className={`emb-seg-btn${settings.reducedMotionSim ? ' is-active' : ''}`}
            aria-pressed={settings.reducedMotionSim}
            onClick={() =>
              setSettings((s) => ({ ...s, reducedMotionSim: !s.reducedMotionSim }))
            }
            data-testid="p5-reduced-motion-btn"
          >
            {settings.reducedMotionSim
              ? 'محاكاة تقليل الحركة: مفعّلة (0ms)'
              : 'محاكاة تقليل الحركة (Reduced Motion)'}
          </button>

          <button
            type="button"
            className="emb-seg-btn"
            onClick={() => {
              setSettings({
                playing: true,
                durationMs: 520,
                intensity: 1,
                easing: 'spring',
                reducedMotionSim: false,
                replayNonce: settings.replayNonce + 1,
              });
              setTriggerFilter('all');
            }}
          >
            إعادة الضبط
          </button>
        </div>

        <div className="p5-controls-sliders">
          <label className="p5-slider-field">
            <span>
              المدة: <strong className="emb-tabular" dir="ltr">{effectiveDuration}ms</strong>
            </span>
            <input
              type="range"
              min={160}
              max={1100}
              step={20}
              value={settings.durationMs}
              disabled={settings.reducedMotionSim}
              onChange={(e) =>
                setSettings((s) => ({ ...s, durationMs: Number(e.target.value) }))
              }
              aria-label="مدة الحركة بالملي ثانية"
            />
          </label>

          <label className="p5-slider-field">
            <span>
              الشدة: <strong className="emb-tabular" dir="ltr">{settings.intensity.toFixed(1)}x</strong>
            </span>
            <input
              type="range"
              min={0.5}
              max={1.5}
              step={0.1}
              value={settings.intensity}
              disabled={settings.reducedMotionSim}
              onChange={(e) =>
                setSettings((s) => ({ ...s, intensity: Number(e.target.value) }))
              }
              aria-label="شدة الحركة"
            />
          </label>

          <label className="p5-select-field">
            <span>منحنى التسارع (Easing)</span>
            <select
              value={settings.easing}
              onChange={(e) =>
                setSettings((s) => ({ ...s, easing: e.target.value as MotionEasingId }))
              }
            >
              {MOTION_EASINGS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.labelAr}
                </option>
              ))}
            </select>
          </label>
        </div>

        {/* Trigger Filter Tabs */}
        <div className="p5-trigger-tabs" role="tablist" aria-label="تصفية حسب المشغّل المدعوم">
          {MOTION_TRIGGERS.map((tr) => (
            <button
              key={tr.id}
              type="button"
              role="tab"
              aria-selected={triggerFilter === tr.id}
              className={`emb-cat-tab${triggerFilter === tr.id ? ' is-active' : ''}`}
              onClick={() => setTriggerFilter(tr.id)}
            >
              {tr.labelAr}
            </button>
          ))}
        </div>

        <span className="sr-only" aria-live="polite">
          {settings.reducedMotionSim
            ? 'تم تفعيل محاكاة تقليل الحركة بمدة صفر ملي ثانية'
            : `مدة الحركة الحالية ${effectiveDuration} ملي ثانية`}
        </span>
      </div>

      {/* Ordered Motion Reference Cards */}
      <div className="p5-cards-stack">
        {visibleMotionItems.map((item) => (
          <Phase5MotionCard key={item.id} item={item} settings={settings} />
        ))}
      </div>

      {/* 126-Reel Appendix Staged Backlog Registry */}
      <section className="p5-backlog" aria-labelledby="p5-backlog-title" data-testid="p5-reel-backlog">
        <header className="p5-backlog__head">
          <div>
            <span className="p5-cell-label">ملحق الـ 126 مقطعًا — سجل مرحلي بمعرّفات مستقرة (R-001 … R-126)</span>
            <h3 id="p5-backlog-title">سجل المراجع المرحلي (126 عنصرًا)</h3>
            <p>
              يُصنَّف كل مقطع بوضوح دون ادّعاء مشاهدة أو إعادة بناء جميع المقاطع الـ 126؛ العناصر
              ذات الأدلة الناقصة موسومة صراحةً كـ <strong>BLOCKED</strong> بدل التخمين.
            </p>
          </div>
          <div className="p5-backlog__stats emb-tabular">
            <span>الإجمالي: <strong>{backlogSummary.total}</strong></span>
            <span aria-hidden="true">·</span>
            <span>منفّذ محليًا: <strong>{backlogSummary['already-implemented']}</strong></span>
            <span aria-hidden="true">·</span>
            <span>كود مرخّص: <strong>{backlogSummary['permitted-code']}</strong></span>
            <span aria-hidden="true">·</span>
            <span>مرجع بصري: <strong>{backlogSummary['visual-reference']}</strong></span>
            <span aria-hidden="true">·</span>
            <span>BLOCKED: <strong>{backlogSummary['insufficient-evidence']}</strong></span>
          </div>
        </header>

        <div className="p5-backlog__toolbar">
          <input
            type="search"
            value={backlogQuery}
            onChange={(e) => {
              setBacklogQuery(e.target.value);
              setBacklogPage(1);
            }}
            placeholder="ابحث بالمعرّف R-001 أو V07 أو G02 أو الوصف…"
            aria-label="بحث في سجل الـ 126 مقطعًا"
            className="p5-backlog__search"
          />

          <div className="p5-trigger-tabs" role="tablist" aria-label="تصنيف سجل الـ 126 مقطعًا">
            {(
              [
                { id: 'all', label: `الكل (${backlogSummary.total})` },
                {
                  id: 'already-implemented',
                  label: `منفّذ محليًا (${backlogSummary['already-implemented']})`,
                },
                { id: 'permitted-code', label: `كود مرخّص (${backlogSummary['permitted-code']})` },
                { id: 'visual-reference', label: `مرجع بصري (${backlogSummary['visual-reference']})` },
                {
                  id: 'insufficient-evidence',
                  label: `BLOCKED (${backlogSummary['insufficient-evidence']})`,
                },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={backlogFilter === tab.id}
                className={`emb-cat-tab${backlogFilter === tab.id ? ' is-active' : ''}`}
                onClick={() => {
                  setBacklogFilter(tab.id);
                  setBacklogPage(1);
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="p5-backlog__table-wrap">
          <table className="p5-backlog__table">
            <thead>
              <tr>
                <th>المعرّف</th>
                <th>العنصر</th>
                <th>المرجع</th>
                <th>التصنيف والحالة</th>
                <th>الملاحظة</th>
              </tr>
            </thead>
            <tbody>
              {pageItems.map((entry) => (
                <tr key={entry.id}>
                  <td className="emb-tabular" dir="ltr">
                    <strong>{entry.id}</strong>
                  </td>
                  <td>
                    {entry.targetRoute ? (
                      <a href={entry.targetRoute}>{entry.titleAr}</a>
                    ) : (
                      entry.titleAr
                    )}
                  </td>
                  <td dir="ltr" className="emb-tabular">
                    {entry.refTag}
                  </td>
                  <td>
                    <span className={`p5-status-text is-${entry.classification}`}>
                      {getClassificationLabelAr(entry.classification)}
                    </span>
                  </td>
                  <td>{entry.noteAr}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p5-backlog__pager">
          <span className="emb-meta-text emb-tabular">
            عرض {(safePage - 1) * BACKLOG_PAGE_SIZE + 1}–
            {Math.min(safePage * BACKLOG_PAGE_SIZE, filteredBacklog.length)} من{' '}
            {filteredBacklog.length}
          </span>
          <div className="p5-inline-actions">
            <button
              type="button"
              className="emb-seg-btn"
              disabled={safePage <= 1}
              onClick={() => setBacklogPage((p) => Math.max(1, p - 1))}
            >
              السابق
            </button>
            <span className="emb-meta-text emb-tabular">
              صفحة {safePage} / {totalPages}
            </span>
            <button
              type="button"
              className="emb-seg-btn"
              disabled={safePage >= totalPages}
              onClick={() => setBacklogPage((p) => Math.min(totalPages, p + 1))}
            >
              التالي
            </button>
          </div>
        </div>
      </section>
    </section>
  );
}
