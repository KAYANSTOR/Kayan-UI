import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Bold,
  Calendar,
  Code,
  FileUp,
  Heading2,
  Italic,
  Sparkles,
  Trash2,
} from 'lucide-react';
import type { RoadmapPreviewProps } from './Phase5Shaders3D';
import { getMonthDaysMatrix, reorderList, sanitizeOtpDigits } from './roadmapHelpers';

/* -------------------------------------------------------------------------- */
/* 7.1 Notion-Style Rich Text & Slash Editor (inspired by ueberdosis/tiptap)  */
/* -------------------------------------------------------------------------- */
export function NotionSlashEditor({ mode = 'card' }: RoadmapPreviewProps) {
  const isLab = mode === 'lab';
  const [content, setContent] = useState('اكتب «/» لفتح قائمة الأوامر السريعة.');
  const [styleFlags, setStyleFlags] = useState({ bold: false, italic: false, code: false });
  const showSlash = content.endsWith('/');

  const insertBlock = (snippet: string) => {
    setContent((c) => `${c.slice(0, -1)}${snippet}`);
  };

  return (
    <div
      className={`rm-shell rm-editor${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="form7-notion-slash-editor-root"
    >
      <div className="rm-editor-bar">
        <button
          type="button"
          className={`rm-icon-pill${styleFlags.bold ? ' is-active' : ''}`}
          aria-pressed={styleFlags.bold}
          aria-label="خط عريض"
          onClick={() => setStyleFlags((s) => ({ ...s, bold: !s.bold }))}
        >
          <Bold size={13} />
        </button>
        <button
          type="button"
          className={`rm-icon-pill${styleFlags.italic ? ' is-active' : ''}`}
          aria-pressed={styleFlags.italic}
          aria-label="خط مائل"
          onClick={() => setStyleFlags((s) => ({ ...s, italic: !s.italic }))}
        >
          <Italic size={13} />
        </button>
        <button
          type="button"
          className={`rm-icon-pill${styleFlags.code ? ' is-active' : ''}`}
          aria-pressed={styleFlags.code}
          aria-label="كتلة كود"
          onClick={() => setStyleFlags((s) => ({ ...s, code: !s.code }))}
        >
          <Code size={13} />
        </button>
        <button
          type="button"
          className="rm-pill"
          onClick={() => setContent((c) => `${c} /`)}
        >
          أمر /
        </button>
      </div>

      <textarea
        rows={isLab ? 5 : 3}
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className={`rm-textarea${styleFlags.bold ? ' is-bold' : ''}${styleFlags.italic ? ' is-italic' : ''}${styleFlags.code ? ' is-code' : ''}`}
        aria-label="محرر نصوص غني"
      />

      {showSlash && (
        <div className="rm-slash-menu" role="menu">
          <button type="button" onClick={() => insertBlock('\n## عنوان رئيسي\n')}>
            <Heading2 size={13} /> عنوان فرعي
          </button>
          <button type="button" onClick={() => insertBlock('\n• عنصر قائمة\n')}>
            • قائمة نقطية
          </button>
          <button type="button" onClick={() => insertBlock('\n> ملاحظة مهمة\n')}>
            ❝ اقتباس
          </button>
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 7.2 Smart Mentions & Markdown Composer (inspired by meta/lexical)          */
/* -------------------------------------------------------------------------- */
const MENTIONS = ['@أحمد', '@سارة', '@فريق-كيان'];
const TAGS = ['#تصميم', '#واجهات', '#مراجعة'];

export function MentionsMarkdownComposer({ mode = 'card' }: RoadmapPreviewProps) {
  const isLab = mode === 'lab';
  const [text, setText] = useState('راجع التحديث مع @أحمد ضمن ');
  const activeTrigger = text.endsWith('@') ? 'mention' : text.endsWith('#') ? 'tag' : null;

  return (
    <div
      className={`rm-shell rm-composer${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="form7-mentions-markdown-composer-root"
    >
      <textarea
        rows={isLab ? 4 : 3}
        value={text}
        maxLength={240}
        onChange={(e) => setText(e.target.value)}
        placeholder="اكتب تعليقًا، @ للإشارة، # للوسم..."
        className="rm-textarea"
        aria-label="حقل تعليقات ذكي مع الإشارات والوسوم"
      />
      <div className="rm-composer-foot">
        <div className="rm-pills">
          <button type="button" className="rm-pill" onClick={() => setText((t) => `${t}@`)}>
            @ إشارة
          </button>
          <button type="button" className="rm-pill" onClick={() => setText((t) => `${t}#`)}>
            # وسم
          </button>
        </div>
        <span className="rm-muted rm-tabular">{text.length} / 240</span>
      </div>

      {activeTrigger && (
        <div className="rm-slash-menu">
          {(activeTrigger === 'mention' ? MENTIONS : TAGS).map((token) => (
            <button key={token} type="button" onClick={() => setText((t) => `${t.slice(0, -1)}${token} `)}>
              {token}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 7.3 AI-Assisted Block Document Editor (inspired by udecode/plate)          */
/* -------------------------------------------------------------------------- */
interface DocBlock {
  id: string;
  text: string;
}

export function AiBlockDocumentEditor({ mode = 'card' }: RoadmapPreviewProps) {
  const isLab = mode === 'lab';
  const [blocks, setBlocks] = useState<DocBlock[]>([
    { id: 'b1', text: 'خطة إطلاق النسخة الجديدة من لوحة التاجر' },
    { id: 'b2', text: 'توحيد الهوية البصرية باللون الليموني #D0FF00' },
    { id: 'b3', text: 'مراجعة التوافق مع الأجهزة المحمولة وRTL' },
  ]);
  const [status, setStatus] = useState('');

  return (
    <div
      className={`rm-shell rm-blocks${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="form7-ai-block-editor-root"
    >
      <div className="rm-head">
        <strong>محرر المستندات بالكتل</strong>
        <button
          type="button"
          className="rm-pill is-active"
          onClick={() => setStatus('تم تلخيص 3 كتل في سطر واحد جاهز للمراجعة')}
        >
          <Sparkles size={12} aria-hidden="true" /> تلخيص
        </button>
      </div>
      <div className="rm-block-list">
        {blocks.map((block, idx) => (
          <div key={block.id} className="rm-block-row">
            <span>{block.text}</span>
            <div className="rm-block-actions">
              <button
                type="button"
                className="rm-icon-btn"
                aria-label="تحريك للأعلى"
                disabled={idx === 0}
                onClick={() => setBlocks((prev) => reorderList(prev, idx, idx - 1))}
              >
                <ArrowUp size={12} />
              </button>
              <button
                type="button"
                className="rm-icon-btn"
                aria-label="تحريك للأسفل"
                disabled={idx === blocks.length - 1}
                onClick={() => setBlocks((prev) => reorderList(prev, idx, idx + 1))}
              >
                <ArrowDown size={12} />
              </button>
            </div>
          </div>
        ))}
      </div>
      {status && <span className="rm-muted">{status}</span>}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 7.4 Interactive Multi-File Uploader (inspired by pqina/filepond)           */
/* -------------------------------------------------------------------------- */
interface UploadFileItem {
  id: string;
  name: string;
  sizeKb: number;
  progress: number;
}

export function MultiFileUploader({ mode = 'card' }: RoadmapPreviewProps) {
  const isLab = mode === 'lab';
  const inputRef = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<UploadFileItem[]>([
    { id: 'f1', name: 'kayan-brand-sheet.pdf', sizeKb: 420, progress: 100 },
  ]);

  const addMockFiles = (list: FileList | null) => {
    if (!list || list.length === 0) return;
    const added = Array.from(list)
      .slice(0, 3)
      .map((f, i) => ({
        id: `${Date.now()}-${i}`,
        name: f.name,
        sizeKb: Math.max(1, Math.round(f.size / 1024)),
        progress: 100,
      }));
    setFiles((prev) => [...added, ...prev].slice(0, 4));
  };

  return (
    <div
      className={`rm-shell rm-uploader${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="form7-multi-file-uploader-root"
    >
      <div
        className="rm-dropzone"
        role="button"
        tabIndex={0}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => e.key === 'Enter' && inputRef.current?.click()}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          addMockFiles(e.dataTransfer.files);
        }}
      >
        <FileUp size={18} aria-hidden="true" />
        <strong>اسحب الملفات هنا أو اضغط للاختيار</strong>
        <span>PNG, JPG, PDF — حتى 10MB</span>
        <input
          ref={inputRef}
          type="file"
          multiple
          hidden
          onChange={(e) => addMockFiles(e.target.files)}
        />
      </div>

      <div className="rm-file-list">
        {files.map((f) => (
          <div key={f.id} className="rm-file-row">
            <div className="rm-file-meta">
              <strong>{f.name}</strong>
              <span className="rm-muted rm-tabular">{f.sizeKb} KB</span>
              <div className="rm-progress-track">
                <div className="rm-progress-fill" style={{ width: `${f.progress}%` }} />
              </div>
            </div>
            <button
              type="button"
              className="rm-icon-btn"
              aria-label={`حذف ${f.name}`}
              onClick={() => setFiles((prev) => prev.filter((item) => item.id !== f.id))}
            >
              <Trash2 size={13} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 7.5 Dual-Month Date Range Picker (inspired by gpbl/react-day-picker)       */
/* -------------------------------------------------------------------------- */
export function DualDateRangePicker({ mode = 'card' }: RoadmapPreviewProps) {
  const isLab = mode === 'lab';
  const [startDay, setStartDay] = useState(4);
  const [endDay, setEndDay] = useState(14);
  const [showHijri, setShowHijri] = useState(true);

  const cells = useMemo(() => getMonthDaysMatrix(2026, 11), []);
  const hijriLabel = useMemo(() => {
    try {
      return new Intl.DateTimeFormat('ar-SA-u-ca-islamic', {
        month: 'long',
        year: 'numeric',
      }).format(new Date(2026, 11, startDay));
    } catch {
      return 'جمادى الآخرة 1448';
    }
  }, [startDay]);

  return (
    <div
      className={`rm-shell rm-datepicker${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="form7-dual-date-range-picker-root"
    >
      <div className="rm-head">
        <span className="rm-title">
          <Calendar size={14} aria-hidden="true" />
          <strong>ديسمبر 2026</strong>
        </span>
        <button type="button" className="rm-pill" onClick={() => setShowHijri((h) => !h)}>
          {showHijri ? hijriLabel : 'إظهار الهجري'}
        </button>
      </div>

      <div className="rm-pills">
        <button type="button" className="rm-pill" onClick={() => { setStartDay(1); setEndDay(7); }}>
          آخر 7 أيام
        </button>
        <button type="button" className="rm-pill" onClick={() => { setStartDay(1); setEndDay(30); }}>
          هذا الشهر
        </button>
      </div>

      <div className="rm-cal-grid" role="grid" aria-label="تقويم اختيار نطاق التاريخ">
        {['س', 'ح', 'ن', 'ث', 'ر', 'خ', 'ج'].map((w) => (
          <span key={w} className="rm-cal-dow">
            {w}
          </span>
        ))}
        {cells.slice(0, isLab ? 42 : 28).map((d, idx) => {
          if (d === null) return <span key={`e-${idx}`} />;
          const inRange = d >= startDay && d <= endDay;
          const isEdge = d === startDay || d === endDay;
          return (
            <button
              key={d}
              type="button"
              className={`rm-cal-day rm-tabular${inRange ? ' is-range' : ''}${isEdge ? ' is-edge' : ''}`}
              onClick={() => {
                if (d < startDay) setStartDay(d);
                else setEndDay(d);
              }}
            >
              {d}
            </button>
          );
        })}
      </div>
      <span className="rm-muted rm-tabular">النطاق: {startDay} – {endDay} ديسمبر</span>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 7.6 Animated 6-Digit OTP Input (inspired by guilhermerodz/input-otp)       */
/* -------------------------------------------------------------------------- */
export function AnimatedOtpInput({ mode = 'card' }: RoadmapPreviewProps) {
  const isLab = mode === 'lab';
  const [value, setValue] = useState('4829');
  const [state, setState] = useState<'neutral' | 'success' | 'error'>('neutral');
  const inputRef = useRef<HTMLInputElement>(null);
  const digits = Array.from({ length: 6 }, (_, i) => value[i] ?? '');

  const handleChange = (raw: string) => {
    const clean = sanitizeOtpDigits(raw, 6);
    setValue(clean);
    if (clean.length === 6) {
      setState(clean === '000000' ? 'error' : 'success');
    } else {
      setState('neutral');
    }
  };

  return (
    <div
      className={`rm-shell rm-otp-shell state-${state}${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="form7-animated-otp-input-root"
    >
      <strong>رمز التحقق (OTP)</strong>
      <div className="rm-otp-boxes" dir="ltr" onClick={() => inputRef.current?.focus()}>
        {digits.map((d, i) => (
          <span
            key={i}
            className={`rm-otp-slot rm-tabular${i === value.length ? ' is-caret' : ''}${d ? ' is-filled' : ''}`}
          >
            {d || ''}
          </span>
        ))}
        <input
          ref={inputRef}
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          value={value}
          onChange={(e) => handleChange(e.target.value)}
          className="rm-otp-hidden"
          aria-label="أدخل رمز التحقق المكون من 6 أرقام"
          data-testid="form7-otp-input"
        />
      </div>
      <div className="rm-pills">
        <button type="button" className="rm-pill is-active" onClick={() => handleChange('482916')}>
          تعبئة ناجحة
        </button>
        <button type="button" className="rm-pill" onClick={() => handleChange('000000')}>
          تجربة خطأ
        </button>
        <button type="button" className="rm-pill" onClick={() => handleChange('')}>
          مسح
        </button>
      </div>
      <span className="rm-muted">
        {state === 'success' && 'تم التحقق من الرمز بنجاح.'}
        {state === 'error' && 'الرمز غير صحيح، أعد المحاولة.'}
        {state === 'neutral' && 'يُحافظ على ترتيب الأرقام LTR داخل واجهة RTL.'}
      </span>
    </div>
  );
}
