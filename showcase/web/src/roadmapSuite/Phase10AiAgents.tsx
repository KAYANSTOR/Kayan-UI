import React, { useEffect, useState } from 'react';
import {
  Bot,
  Brain,
  Check,
  ChevronDown,
  Copy,
  Mic,
  Play,
  Send,
  SplitSquareHorizontal,
  X,
} from 'lucide-react';
import type { RoadmapPreviewProps } from './Phase5Shaders3D';
import { sliceStreamText } from './roadmapHelpers';

/* -------------------------------------------------------------------------- */
/* 10.1 Agent HITL Approval Card (inspired by CopilotKit/CopilotKit)          */
/* -------------------------------------------------------------------------- */
export function AgentHitlApprovalCard({ mode = 'card' }: RoadmapPreviewProps) {
  const isLab = mode === 'lab';
  const [status, setStatus] = useState<'pending' | 'approved' | 'rejected'>('pending');

  return (
    <div
      className={`rm-shell rm-hitl${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="ai10-hitl-approval-card-root"
    >
      <div className="rm-head">
        <span className="rm-title">
          <Bot size={14} aria-hidden="true" />
          <strong>موافقة تنفيذ إجراء الوكيل</strong>
        </span>
        <span className={`rm-status-chip is-${status}`}>
          {status === 'pending' && 'بانتظار الاعتماد'}
          {status === 'approved' && 'تم الاعتماد'}
          {status === 'rejected' && 'تم الرفض'}
        </span>
      </div>
      <div className="rm-tool-box">
        <code>send_invoice_reminder(client: "مؤسسة النخيل")</code>
        <span>سيُرسل تذكير دفع عبر البريد بمبلغ 12,400 ر.س.</span>
      </div>
      <div className="rm-pills">
        <button type="button" className="rm-pill is-active" onClick={() => setStatus('approved')}>
          <Check size={12} aria-hidden="true" /> اعتماد
        </button>
        <button type="button" className="rm-pill" onClick={() => setStatus('rejected')}>
          <X size={12} aria-hidden="true" /> رفض
        </button>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 10.2 Streaming AI Chat Thread (inspired by assistant-ui/assistant-ui)      */
/* -------------------------------------------------------------------------- */
const STREAM_REPLY =
  'تم تحليل دفتر الفواتير: لديك 3 حسابات قريبة الاستحقاق بإجمالي 48,500 ر.س ويُنصح بإرسال تذكير تلقائي صباح الغد.';

export function StreamingAiChatThread({ mode = 'card' }: RoadmapPreviewProps) {
  const isLab = mode === 'lab';
  const [chars, setChars] = useState(STREAM_REPLY.length);
  const [streaming, setStreaming] = useState(false);

  useEffect(() => {
    if (!streaming) return;
    if (chars >= STREAM_REPLY.length) {
      setStreaming(false);
      return;
    }
    const id = window.setTimeout(() => setChars((c) => c + 4), 40);
    return () => window.clearTimeout(id);
  }, [streaming, chars]);

  const replay = () => {
    setChars(0);
    setStreaming(true);
  };

  return (
    <div
      className={`rm-shell rm-chat${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="ai10-streaming-chat-thread-root"
    >
      <div className="rm-chat-msg is-user">ملخص الحسابات المستحقة هذا الأسبوع؟</div>
      <div className="rm-chat-msg is-bot">
        <p>{sliceStreamText(STREAM_REPLY, chars)}</p>
        <button type="button" className="rm-pill" onClick={replay}>
          <Play size={11} aria-hidden="true" /> إعادة التدفق
        </button>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 10.3 Chain-of-Thought Reasoning & Markdown (inspired by ant-design/x)      */
/* -------------------------------------------------------------------------- */
export function ChainOfThoughtMarkdown({ mode = 'card' }: RoadmapPreviewProps) {
  const isLab = mode === 'lab';
  const [open, setOpen] = useState(true);
  const [copied, setCopied] = useState(false);

  return (
    <div
      className={`rm-shell rm-cot${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="ai10-chain-of-thought-markdown-root"
    >
      <button type="button" className="rm-cot-toggle" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <span className="rm-title">
          <Brain size={14} aria-hidden="true" />
          <strong>خطوات التفكير (1.2 ث)</strong>
        </span>
        <ChevronDown size={14} aria-hidden="true" />
      </button>
      {open && (
        <ol className="rm-cot-steps">
          <li>قراءة السجلات النشطة للربع الرابع.</li>
          <li>مقارنة معدل التحصيل بالهدف الشهري.</li>
        </ol>
      )}
      <div className="rm-code-mini">
        <code>const net = revenue - expenses;</code>
        <button
          type="button"
          className="rm-icon-btn"
          aria-label="نسخ الكود"
          onClick={() => setCopied(true)}
        >
          {copied ? <Check size={12} /> : <Copy size={12} />}
        </button>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 10.4 Multimodal Prompt Composer (inspired by ibelick/prompt-kit)           */
/* -------------------------------------------------------------------------- */
export function MultimodalPromptComposer({ mode = 'card' }: RoadmapPreviewProps) {
  const isLab = mode === 'lab';
  const [prompt, setPrompt] = useState('');
  const [model, setModel] = useState('كيان سريع');
  const [voiceOn, setVoiceOn] = useState(false);

  return (
    <div
      className={`rm-shell rm-prompt${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="ai10-multimodal-prompt-composer-root"
    >
      <div className="rm-pills">
        {['لخّص التقرير', 'صمّم جدولًا'].map((chip) => (
          <button key={chip} type="button" className="rm-pill" onClick={() => setPrompt(chip)}>
            {chip}
          </button>
        ))}
      </div>
      <div className="rm-prompt-box">
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="اكتب طلبك أو استخدم الصوت..."
        />
        <button
          type="button"
          className={`rm-icon-pill${voiceOn ? ' is-active' : ''}`}
          aria-label="إدخال صوتي"
          onClick={() => setVoiceOn((v) => !v)}
        >
          <Mic size={13} />
        </button>
        <button type="button" className="rm-btn-ink" aria-label="إرسال" onClick={() => setPrompt('')}>
          <Send size={13} />
        </button>
      </div>
      <div className="rm-head">
        <span className="rm-muted">{voiceOn ? 'جاري الاستماع للموجة الصوتية...' : `النموذج: ${model}`}</span>
        <button
          type="button"
          className="rm-pill"
          onClick={() => setModel((m) => (m === 'كيان سريع' ? 'كيان تحليلي' : 'كيان سريع'))}
        >
          تبديل النموذج
        </button>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 10.5 AI Artifact Split-View Canvas (inspired by lobehub/lobe-ui)           */
/* -------------------------------------------------------------------------- */
export function AiArtifactSplitCanvas({ mode = 'card' }: RoadmapPreviewProps) {
  const isLab = mode === 'lab';
  const [tab, setTab] = useState<'preview' | 'code'>('preview');

  return (
    <div
      className={`rm-shell rm-artifact${isLab ? ' is-lab' : ' is-card'}`}
      dir="rtl"
      data-testid="ai10-artifact-split-canvas-root"
    >
      <div className="rm-head">
        <span className="rm-title">
          <SplitSquareHorizontal size={14} aria-hidden="true" />
          <strong>مستند AI منقسم</strong>
        </span>
        <div className="rm-pills">
          <button type="button" className={`rm-pill${tab === 'preview' ? ' is-active' : ''}`} onClick={() => setTab('preview')}>
            معاينة
          </button>
          <button type="button" className={`rm-pill${tab === 'code' ? ' is-active' : ''}`} onClick={() => setTab('code')}>
            كود
          </button>
        </div>
      </div>

      {tab === 'preview' ? (
        <div className="rm-artifact-preview">
          <strong>بطاقة ملخص المبيعات</strong>
          <span className="rm-tabular">+18.4% نمو ربع سنوي</span>
        </div>
      ) : (
        <pre className="rm-artifact-code" dir="ltr">
          {`<SummaryCard value="+18.4%" tone="lime" />`}
        </pre>
      )}
    </div>
  );
}
