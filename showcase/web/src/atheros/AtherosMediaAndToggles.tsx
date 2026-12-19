import React, { useEffect, useId, useMemo, useRef, useState } from 'react';

/* ==========================================================================
   1. Audio Wave Visualizer (DJ-Deck Hardware LED Spectrum + Speed Presets)
   ========================================================================== */

const AUDIO_BAR_COUNT = 32;
const AUDIO_PRESETS = [
  { id: 'synth', labelAr: 'نبض إلكتروني', bpm: 124, baseGain: 0.92 },
  { id: 'ambient', labelAr: 'إيقاع هادئ', bpm: 84, baseGain: 0.68 },
  { id: 'vocal', labelAr: 'طيف صوتي', bpm: 108, baseGain: 0.84 },
] as const;

type AudioPresetId = (typeof AUDIO_PRESETS)[number]['id'];

export function computeSpectrumHeights(
  phase: number,
  preset: AudioPresetId,
  playing: boolean,
  gain: number,
  barCount = AUDIO_BAR_COUNT,
): number[] {
  const heights: number[] = [];
  for (let i = 0; i < barCount; i++) {
    const norm = i / (barCount - 1);
    const centerBell = Math.sin(norm * Math.PI);
    if (!playing) {
      heights.push(Math.round((10 + centerBell * 16) * gain));
      continue;
    }

    let wave = 0;
    if (preset === 'synth') {
      const bass = Math.exp(-norm * 4.2) * (0.55 + 0.45 * Math.sin(phase * 2.2));
      const mid =
        Math.sin(phase * 3.1 + i * 0.48) * 0.32 +
        Math.cos(phase * 1.9 - i * 0.27) * 0.22;
      const high = Math.sin(phase * 5.4 + i * 0.9) * 0.16 * norm;
      wave = (bass * 0.7 + (mid + 0.54) * 0.55 + high) * (0.45 + centerBell * 0.65);
    } else if (preset === 'ambient') {
      const slow =
        0.5 +
        0.34 * Math.sin(phase * 1.2 + i * 0.22) +
        0.18 * Math.cos(phase * 0.8 - i * 0.15);
      wave = slow * (0.35 + centerBell * 0.72);
    } else {
      const formant1 = Math.exp(-Math.pow((norm - 0.32) / 0.16, 2));
      const formant2 = Math.exp(-Math.pow((norm - 0.68) / 0.18, 2)) * 0.8;
      const flutter = 0.55 + 0.45 * Math.sin(phase * 3.8 + i * 0.55);
      wave = (0.18 + (formant1 + formant2) * 0.82) * flutter;
    }

    const clamped = Math.max(8, Math.min(98, Math.round(wave * 100 * gain)));
    heights.push(clamped);
  }
  return heights;
}

function formatAudioTime(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export function AudioWaveVisualizer() {
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState<0.5 | 1 | 1.5 | 2>(1);
  const [preset, setPreset] = useState<AudioPresetId>('synth');
  const [gain, setGain] = useState(0.9);
  const [elapsed, setElapsed] = useState(42);
  const [bars, setBars] = useState<number[]>(() =>
    computeSpectrumHeights(0.6, 'synth', true, 0.9),
  );
  const [peaks, setPeaks] = useState<number[]>(() =>
    computeSpectrumHeights(0.6, 'synth', true, 0.9),
  );

  const phaseRef = useRef(0.6);
  const lastFrameRef = useRef<number | null>(null);
  const durationSec = 222; // 03:42

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!playing || reduced) {
      const staticBars = computeSpectrumHeights(phaseRef.current, preset, false, gain);
      setBars(staticBars);
      setPeaks(staticBars);
      lastFrameRef.current = null;
      return;
    }

    let rafId = 0;
    const tick = (now: number) => {
      if (lastFrameRef.current === null) lastFrameRef.current = now;
      const dt = Math.min(0.08, (now - lastFrameRef.current) / 1000);
      lastFrameRef.current = now;

      phaseRef.current += dt * 2.4 * speed;
      const nextBars = computeSpectrumHeights(phaseRef.current, preset, true, gain);
      setBars(nextBars);
      setPeaks((prev) =>
        nextBars.map((val, idx) => Math.max(val, Math.max(8, (prev[idx] ?? val) - dt * 42))),
      );
      setElapsed((prev) => {
        const next = prev + dt * speed;
        return next >= durationSec ? 0 : next;
      });
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      lastFrameRef.current = null;
    };
  }, [playing, speed, preset, gain]);

  const activePreset = AUDIO_PRESETS.find((p) => p.id === preset) ?? AUDIO_PRESETS[0];
  const avgEnergy = Math.round(bars.reduce((sum, v) => sum + v, 0) / bars.length);

  return (
    <div
      className="ath-audio-deck"
      data-testid="ath-audio-wave"
      onKeyDown={(e) => {
        if (e.code === 'Space' && (e.target as HTMLElement).tagName !== 'INPUT') {
          e.preventDefault();
          setPlaying((p) => !p);
        }
      }}
    >
      <div className="ath-audio-deck__top">
        <div className="ath-audio-deck__title">
          <strong>منصة الطيف الصوتي — Kayan Deck</strong>
          <span className="emb-tabular" dir="ltr">
            {activePreset.bpm} BPM · {speed}x · {avgEnergy} dB
          </span>
        </div>

        <div className="ath-seg-group" role="group" aria-label="نمط الموجة الصوتية">
          {AUDIO_PRESETS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`ath-deck-chip${preset === item.id ? ' is-active' : ''}`}
              aria-pressed={preset === item.id}
              onClick={() => setPreset(item.id)}
            >
              {item.labelAr}
            </button>
          ))}
        </div>
      </div>

      {/* Inset Recessed LED Spectrum Window */}
      <div
        className={`ath-audio-window${playing ? ' is-playing' : ''}`}
        role="img"
        aria-label={`موجة طيف صوتي بـ ${AUDIO_BAR_COUNT} نطاقًا، الحالة: ${playing ? 'قيد التشغيل' : 'متوقف مؤقتًا'}`}
      >
        <div className="ath-audio-gridlines" aria-hidden="true" />
        <div className="ath-audio-bars" dir="ltr">
          {bars.map((height, idx) => {
            const peak = Math.round(peaks[idx] ?? height);
            return (
              <div className="ath-audio-col" key={idx}>
                <span
                  className="ath-audio-peak"
                  style={{ bottom: `${peak}%` }}
                  aria-hidden="true"
                />
                <span
                  className="ath-audio-bar"
                  style={{
                    transform: `scaleY(${(height / 100).toFixed(3)})`,
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Timeline Scrubber */}
      <div className="ath-audio-timeline" dir="ltr">
        <span className="emb-tabular">{formatAudioTime(elapsed)}</span>
        <input
          type="range"
          min={0}
          max={durationSec}
          value={Math.floor(elapsed)}
          onChange={(e) => setElapsed(Number(e.target.value))}
          aria-label="موضع المقطع الصوتي"
          className="ath-audio-scrubber"
        />
        <span className="emb-tabular">{formatAudioTime(durationSec)}</span>
      </div>

      {/* Bottom Hardware Controls */}
      <div className="ath-audio-controls">
        <button
          type="button"
          className={`ath-play-btn${playing ? ' is-playing' : ''}`}
          aria-pressed={playing}
          aria-label={playing ? 'إيقاف التشغيل المؤقت' : 'تشغيل الطيف الصوتي'}
          onClick={() => setPlaying((p) => !p)}
          data-testid="ath-audio-play-btn"
        >
          {playing ? (
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
              <rect x="6" y="5" width="4" height="14" rx="1.2" />
              <rect x="14" y="5" width="4" height="14" rx="1.2" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
              <path d="M8 5.5v13l11-6.5z" />
            </svg>
          )}
          <span>{playing ? 'إيقاف مؤقت' : 'تشغيل الطيف'}</span>
        </button>

        <div className="ath-seg-group" role="group" aria-label="سرعة التشغيل">
          {([0.5, 1, 1.5, 2] as const).map((sp) => (
            <button
              key={sp}
              type="button"
              className={`ath-deck-chip emb-tabular${speed === sp ? ' is-active' : ''}`}
              aria-pressed={speed === sp}
              onClick={() => setSpeed(sp)}
              dir="ltr"
            >
              {sp}x
            </button>
          ))}
        </div>

        <label className="ath-audio-gain">
          <span>الكسب</span>
          <input
            type="range"
            min={0.4}
            max={1.15}
            step={0.05}
            value={gain}
            onChange={(e) => setGain(Number(e.target.value))}
            aria-label="مستوى كسب الموجة الصوتية"
          />
        </label>
      </div>

      <span className="sr-only" aria-live="polite">
        {playing ? `جاري التشغيل بسرعة ${speed}x` : 'تم إيقاف التشغيل مؤقتًا'}
      </span>
    </div>
  );
}

/* ==========================================================================
   2. Privacy Selector Toggle (Animated Segmented Switch + Spring Dropdown)
   ========================================================================== */

type PrivacyOptionId = 'private' | 'team' | 'public';

interface PrivacyOption {
  id: PrivacyOptionId;
  titleAr: string;
  descAr: string;
  audienceAr: string;
}

const PRIVACY_OPTIONS: PrivacyOption[] = [
  {
    id: 'private',
    titleAr: 'خاص (Private)',
    descAr: 'مرئي لك فقط؛ لا يمكن الوصول إليه عبر الرابط المباشر.',
    audienceAr: 'أنت فقط (1 عضو)',
  },
  {
    id: 'team',
    titleAr: 'فريق العمل (Workspace)',
    descAr: 'متاح لأعضاء مساحة عمل كيان المصرّح لهم بالتعديل.',
    audienceAr: 'أعضاء مساحة العمل (12 عضوًا)',
  },
  {
    id: 'public',
    titleAr: 'عام للجميع (Public)',
    descAr: 'يمكن لأي شخص لديه الرابط استعراض المشروع بنمط القراءة.',
    audienceAr: 'أي شخص يملك الرابط',
  },
];

function PrivacyIcon({ id }: { id: PrivacyOptionId }) {
  if (id === 'private') {
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="4" y="11" width="16" height="10" rx="2.5" />
        <path d="M8 11V7a4 4 0 0 1 8 0v4" />
      </svg>
    );
  }
  if (id === 'team') {
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M3.6 9h16.8M3.6 15h16.8" />
      <path d="M12 3a14.5 14.5 0 0 0 0 18 14.5 14.5 0 0 0 0-18" />
    </svg>
  );
}

export function PrivacySelectorToggle() {
  const [selected, setSelected] = useState<PrivacyOptionId>('private');
  const [open, setOpen] = useState(false);
  const [allowComments, setAllowComments] = useState(true);
  const [copiedLink, setCopiedLink] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const selectedIndex = PRIVACY_OPTIONS.findIndex((o) => o.id === selected);
  const activeOpt = PRIVACY_OPTIONS[selectedIndex] ?? PRIVACY_OPTIONS[0];

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const handleCopyLink = async () => {
    const shareUrl = `https://kayan-ui.app/share/${selected}/design-system`;
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      // Fallback silent
    }
    setCopiedLink(true);
    window.setTimeout(() => setCopiedLink(false), 1800);
  };

  return (
    <div className="ath-privacy-shell" ref={wrapperRef} data-testid="ath-privacy-selector">
      <div className="ath-privacy-card">
        <div className="ath-privacy-row">
          <div className="ath-privacy-doc">
            <span className={`ath-privacy-icon is-${selected}`}>
              <PrivacyIcon id={selected} />
            </span>
            <div>
              <strong>نشر مكتبة مكوّنات كيان</strong>
              <p>{activeOpt.audienceAr}</p>
            </div>
          </div>

          {/* Quick Private / Public Segmented Toggle */}
          <div className="ath-privacy-switch" role="group" aria-label="تبديل سريع بين خاص وعام">
            <span
              className="ath-privacy-switch__thumb"
              style={{
                transform: `translateX(${selected === 'public' ? '-100%' : '0%'})`,
              }}
              aria-hidden="true"
            />
            <button
              type="button"
              className={selected !== 'public' ? 'is-active' : ''}
              onClick={() => setSelected('private')}
              aria-pressed={selected !== 'public'}
            >
              خاص
            </button>
            <button
              type="button"
              className={selected === 'public' ? 'is-active' : ''}
              onClick={() => setSelected('public')}
              aria-pressed={selected === 'public'}
            >
              عام
            </button>
          </div>
        </div>

        {/* Precision Animated Dropdown Trigger */}
        <div className="ath-privacy-dropdown">
          <button
            type="button"
            className={`ath-privacy-trigger${open ? ' is-open' : ''}`}
            aria-haspopup="listbox"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            data-testid="ath-privacy-trigger"
          >
            <span className="ath-privacy-trigger__lead">
              <PrivacyIcon id={selected} />
              <span>
                <strong>{activeOpt.titleAr}</strong>
                <small>{activeOpt.descAr}</small>
              </span>
            </span>
            <svg
              className="ath-privacy-chevron"
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>

          <div
            className={`ath-privacy-menu${open ? ' is-open' : ''}`}
            role="listbox"
            aria-label="خيارات مستوى الخصوصية"
            aria-hidden={!open}
          >
            <div className="ath-privacy-menu__inner">
              <div
                className="ath-privacy-menu__glide"
                style={{ transform: `translateY(${selectedIndex * 100}%)` }}
                aria-hidden="true"
              />
              {PRIVACY_OPTIONS.map((opt) => {
                const isSel = opt.id === selected;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="option"
                    aria-selected={isSel}
                    tabIndex={open ? 0 : -1}
                    className={`ath-privacy-option${isSel ? ' is-selected' : ''}`}
                    onClick={() => {
                      setSelected(opt.id);
                      setOpen(false);
                    }}
                  >
                    <span className="ath-privacy-option__icon">
                      <PrivacyIcon id={opt.id} />
                    </span>
                    <span className="ath-privacy-option__text">
                      <strong>{opt.titleAr}</strong>
                      <small>{opt.descAr}</small>
                    </span>
                    <span className="ath-privacy-check" aria-hidden="true">
                      {isSel ? '✓' : ''}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer Permissions & Copy Link */}
        <div className="ath-privacy-footer">
          <label className="ath-privacy-checkline">
            <input
              type="checkbox"
              checked={allowComments}
              onChange={(e) => setAllowComments(e.target.checked)}
              disabled={selected === 'private'}
            />
            <span>
              {selected === 'private'
                ? 'التعليقات معطّلة في الوضع الخاص'
                : 'السماح بإضافة تعليقات المراجعة'}
            </span>
          </label>

          <button
            type="button"
            className="emb-seg-btn"
            onClick={handleCopyLink}
            disabled={selected === 'private'}
          >
            {copiedLink ? 'تم نسخ الرابط ✓' : 'نسخ رابط المشاركة'}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   3. 3D Flip Card (Horizontal rotateY & Vertical rotateX + Specular Sheen)
   ========================================================================== */

interface FlipCardSpec {
  id: string;
  eyebrowAr: string;
  frontTitleAr: string;
  frontSubtitleAr: string;
  code: string;
  backTitleAr: string;
  backItems: Array<{ label: string; value: string }>;
  gradient: string;
}

const FLIP_CARDS: FlipCardSpec[] = [
  {
    id: 'platinum',
    eyebrowAr: 'عضوية كيان البلاتينية',
    frontTitleAr: 'بطاقة الوصول الشامل',
    frontSubtitleAr: 'تصميم معدني بلمعان متفاعل مع زاوية المؤشر.',
    code: 'KYN-8492-2026',
    backTitleAr: 'تفاصيل ومزايا البطاقة',
    backItems: [
      { label: 'الحالة', value: 'مفعّلة وموثّقة' },
      { label: 'الصلاحية', value: '12 / 2028' },
      { label: 'المستوى', value: 'Enterprise RTL' },
    ],
    gradient: 'linear-gradient(135deg, #0b1220 0%, #0369a1 58%, #38bdf8 100%)',
  },
  {
    id: 'spec',
    eyebrowAr: 'هندسة التحويل ثلاثي الأبعاد',
    frontTitleAr: 'Preserve-3D Matrix',
    frontSubtitleAr: 'انقلاب ناعم بعمق 1200px وعزل تام للوجه الخلفي.',
    code: 'rotateY(180deg)',
    backTitleAr: 'المواصفات التقنية',
    backItems: [
      { label: 'المنظور', value: '1200px' },
      { label: 'الزمن', value: '620ms spring' },
      { label: 'الأداء', value: 'GPU Compositor' },
    ],
    gradient: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 52%, #0ea5e9 100%)',
  },
  {
    id: 'pass',
    eyebrowAr: 'تذكرة مؤتمر التصميم 2026',
    frontTitleAr: 'مقعد الصف الأول',
    frontSubtitleAr: 'اقلب البطاقة لعرض تفاصيل القاعة ورمز التحقق.',
    code: 'HALL-A · SEAT 14',
    backTitleAr: 'بطاقة الدخول الرقمية',
    backItems: [
      { label: 'القاعة', value: 'مسرح الابتكار A' },
      { label: 'الموعد', value: '09:30 صباحًا' },
      { label: 'التحقق', value: 'مسح سريع NFC' },
    ],
    gradient: 'linear-gradient(135deg, #090d16 0%, #0f766e 56%, #38bdf8 100%)',
  },
];

export function FlipCard3D() {
  const [axis, setAxis] = useState<'y' | 'x'>('y');
  const [trigger, setTrigger] = useState<'click' | 'hover'>('click');
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const toggleCard = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCopyCode = async (e: React.MouseEvent, id: string, code: string) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // silent fallback
    }
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <div className="emb-stack" data-testid="ath-flip-card">
      <div className="emb-option-bar">
        <span className="emb-option-label">محور الانقلاب:</span>
        <button
          type="button"
          className={`emb-seg-btn${axis === 'y' ? ' is-active' : ''}`}
          aria-pressed={axis === 'y'}
          onClick={() => setAxis('y')}
        >
          أفقي (rotateY)
        </button>
        <button
          type="button"
          className={`emb-seg-btn${axis === 'x' ? ' is-active' : ''}`}
          aria-pressed={axis === 'x'}
          onClick={() => setAxis('x')}
        >
          عمودي (rotateX)
        </button>

        <span className="emb-option-label">التفاعل:</span>
        <button
          type="button"
          className={`emb-seg-btn${trigger === 'click' ? ' is-active' : ''}`}
          aria-pressed={trigger === 'click'}
          onClick={() => setTrigger('click')}
        >
          بالنقر
        </button>
        <button
          type="button"
          className={`emb-seg-btn${trigger === 'hover' ? ' is-active' : ''}`}
          aria-pressed={trigger === 'hover'}
          onClick={() => setTrigger('hover')}
        >
          بالتمرير (Hover)
        </button>
      </div>

      <div className="ath-flip-grid">
        {FLIP_CARDS.map((card) => {
          const isFlipped = Boolean(flippedIds[card.id]);
          return (
            <div
              key={card.id}
              className={`ath-flip-scene ath-flip-scene--${axis}${
                trigger === 'hover' ? ' is-hover-mode' : ''
              }${isFlipped ? ' is-flipped' : ''}`}
              tabIndex={0}
              role="button"
              aria-pressed={isFlipped}
              aria-label={`قلب بطاقة ${card.frontTitleAr}`}
              onClick={() => toggleCard(card.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  toggleCard(card.id);
                }
              }}
              data-testid={`ath-flip-item-${card.id}`}
            >
              <div className="ath-flip-inner">
                {/* Front Face */}
                <div className="ath-flip-face ath-flip-face--front" style={{ background: card.gradient }}>
                  <div className="ath-flip-pattern" aria-hidden="true" />
                  <div className="ath-flip-front-top">
                    <span>{card.eyebrowAr}</span>
                    <span className="ath-flip-hint">{trigger === 'hover' ? 'مرّر للقلب' : 'انقر للقلب'}</span>
                  </div>
                  <div className="ath-flip-front-body">
                    <h4>{card.frontTitleAr}</h4>
                    <p>{card.frontSubtitleAr}</p>
                  </div>
                  <div className="ath-flip-front-foot" dir="ltr">
                    <code className="emb-tabular">{card.code}</code>
                  </div>
                </div>

                {/* Back Face */}
                <div className="ath-flip-face ath-flip-face--back">
                  <div className="ath-flip-back-head">
                    <h4>{card.backTitleAr}</h4>
                    <span className="emb-meta-text">{card.eyebrowAr}</span>
                  </div>

                  <dl className="ath-flip-specs">
                    {card.backItems.map((row) => (
                      <div key={row.label}>
                        <dt>{row.label}</dt>
                        <dd className="emb-tabular">{row.value}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className="ath-flip-back-actions">
                    <button
                      type="button"
                      className="emb-seg-btn"
                      onClick={(e) => handleCopyCode(e, card.id, card.code)}
                    >
                      {copiedId === card.id ? 'تم النسخ ✓' : 'نسخ الرمز'}
                    </button>
                    <span className="emb-meta-text">انقر للعودة</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ==========================================================================
   4. Liquid Toggle Animation (SVG Metaball Gooey Filter + Droplet Physics)
   ========================================================================== */

interface LiquidSwitchProps {
  checked: boolean;
  onChange: (next: boolean) => void;
  labelAr: string;
  tone: 'sky' | 'emerald' | 'amber';
  size?: 'lg' | 'md';
  slowMo: boolean;
  gooFilterId: string;
  testId?: string;
}

function LiquidSwitch({
  checked,
  onChange,
  labelAr,
  tone,
  size = 'md',
  slowMo,
  gooFilterId,
  testId,
}: LiquidSwitchProps) {
  return (
    <div className={`ath-liquid-item ath-liquid-item--${size}`}>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={labelAr}
        data-testid={testId}
        className={`ath-liquid-toggle ath-liquid-toggle--${tone} ath-liquid-toggle--${size}${
          checked ? ' is-checked' : ''
        }${slowMo ? ' is-slowmo' : ''}`}
        onClick={() => onChange(!checked)}
      >
        <span className="ath-liquid-track" aria-hidden="true">
          <span className="ath-liquid-fill" />
        </span>

        {/* Gooey SVG-filtered metaball droplet layer */}
        <span
          className="ath-liquid-goo-layer"
          style={{ filter: `url(#${gooFilterId})` }}
          aria-hidden="true"
        >
          <span className="ath-liquid-drop ath-liquid-drop--main" />
          <span className="ath-liquid-drop ath-liquid-drop--trail-1" />
          <span className="ath-liquid-drop ath-liquid-drop--trail-2" />
        </span>

        {/* Crisp specular reflection cap */}
        <span className="ath-liquid-sheen" aria-hidden="true" />
      </button>

      <div className="ath-liquid-meta">
        <strong>{labelAr}</strong>
        <span>{checked ? 'مفعّل (ON)' : 'متوقف (OFF)'}</span>
      </div>
    </div>
  );
}

export function LiquidToggleAnimation() {
  const uid = useId().replace(/:/g, '');
  const gooId = `ath-goo-${uid}`;
  const [primaryOn, setPrimaryOn] = useState(true);
  const [emeraldOn, setEmeraldOn] = useState(false);
  const [amberOn, setAmberOn] = useState(true);
  const [slowMo, setSlowMo] = useState(false);
  const [viscosity, setViscosity] = useState(7);

  const colorMatrix = useMemo(
    () => `1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9`,
    [],
  );

  return (
    <div className="emb-stack" data-testid="ath-liquid-toggle">
      {/* Hidden SVG Metaball Gooey Filter Definition */}
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
        <defs>
          <filter id={gooId}>
            <feGaussianBlur in="SourceGraphic" stdDeviation={viscosity} result="blur" />
            <feColorMatrix in="blur" mode="matrix" values={colorMatrix} result="goo" />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>

      <div className="emb-option-bar">
        <button
          type="button"
          className={`emb-seg-btn${slowMo ? ' is-active' : ''}`}
          aria-pressed={slowMo}
          onClick={() => setSlowMo((s) => !s)}
        >
          {slowMo ? 'حركة بطيئة 0.3x: مفعّلة' : 'تفعيل الحركة البطيئة 0.3x'}
        </button>

        <label className="ath-inline-range">
          <span>اللزوجة (Gooey Blur):</span>
          <input
            type="range"
            min={4}
            max={11}
            step={0.5}
            value={viscosity}
            onChange={(e) => setViscosity(Number(e.target.value))}
          />
          <strong className="emb-tabular" dir="ltr">
            {viscosity}px
          </strong>
        </label>
      </div>

      <div className="ath-liquid-stage">
        <LiquidSwitch
          checked={primaryOn}
          onChange={setPrimaryOn}
          labelAr="التبديل السائل الرئيسي"
          tone="sky"
          size="lg"
          slowMo={slowMo}
          gooFilterId={gooId}
          testId="ath-liquid-primary-switch"
        />

        <div className="ath-liquid-subrow">
          <LiquidSwitch
            checked={emeraldOn}
            onChange={setEmeraldOn}
            labelAr="وضع الاستجابة السريع"
            tone="emerald"
            slowMo={slowMo}
            gooFilterId={gooId}
          />
          <LiquidSwitch
            checked={amberOn}
            onChange={setAmberOn}
            labelAr="مزامنة الإشعارات الفورية"
            tone="amber"
            slowMo={slowMo}
            gooFilterId={gooId}
          />
        </div>
      </div>
    </div>
  );
}
