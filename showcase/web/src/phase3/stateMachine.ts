export type UiStateId =
  | 'default'
  | 'hover'
  | 'focus'
  | 'pressed'
  | 'disabled'
  | 'loading-determinate'
  | 'loading-indeterminate'
  | 'skeleton'
  | 'empty'
  | 'offline'
  | 'success'
  | 'error'
  | 'canceled'
  | 'timeout'
  | 'retry';

export type BorderPattern = 'solid' | 'dashed' | 'dotted' | 'double';

export interface UiStateMeta {
  id: UiStateId;
  labelAr: string;
  group: 'interaction' | 'loading' | 'outcome';
  descriptionAr: string;
  /** Accessible status marker so color alone never communicates state. */
  statusCode: string;
  borderPattern: BorderPattern;
  ariaRole: 'status' | 'alert' | 'none';
  ariaLive: 'polite' | 'assertive' | 'off';
  announcementAr: string;
  iconKey:
    | 'circle'
    | 'pointer'
    | 'focus'
    | 'press'
    | 'ban'
    | 'progress'
    | 'spinner'
    | 'skeleton'
    | 'inbox'
    | 'wifi-off'
    | 'check'
    | 'alert'
    | 'x-circle'
    | 'clock'
    | 'retry';
}

export const ALL_UI_STATES: UiStateMeta[] = [
  {
    id: 'default',
    labelAr: 'افتراضي (Default)',
    group: 'interaction',
    descriptionAr: 'الحالة الساكنة الجاهزة لاستقبال التفاعل.',
    statusCode: 'READY',
    borderPattern: 'solid',
    ariaRole: 'none',
    ariaLive: 'off',
    announcementAr: 'الحالة الافتراضية: العنصر جاهز للتفاعل.',
    iconKey: 'circle',
  },
  {
    id: 'hover',
    labelAr: 'تحويم (Hover)',
    group: 'interaction',
    descriptionAr: 'إشارة استجابة بصرية قبل النقر عند مرور المؤشر.',
    statusCode: 'HOVER',
    borderPattern: 'solid',
    ariaRole: 'none',
    ariaLive: 'off',
    announcementAr: 'حالة التحويم مفعّلة للمعاينة.',
    iconKey: 'pointer',
  },
  {
    id: 'focus',
    labelAr: 'تركيز لوحة المفاتيح (Focus)',
    group: 'interaction',
    descriptionAr: 'إطار تركيز واضح بعرض 3px لدعم التنقل عبر Tab.',
    statusCode: 'FOCUS',
    borderPattern: 'double',
    ariaRole: 'none',
    ariaLive: 'off',
    announcementAr: 'حالة تركيز لوحة المفاتيح نشطة مع حلقة واضحة.',
    iconKey: 'focus',
  },
  {
    id: 'pressed',
    labelAr: 'مضغوط (Pressed)',
    group: 'interaction',
    descriptionAr: 'تأكيد لمسي فوري عند الضغط مع ثبات أبعاد العنصر.',
    statusCode: 'ACTIVE',
    borderPattern: 'solid',
    ariaRole: 'none',
    ariaLive: 'off',
    announcementAr: 'حالة الضغط النشط للمعاينة.',
    iconKey: 'press',
  },
  {
    id: 'disabled',
    labelAr: 'معطّل (Disabled)',
    group: 'interaction',
    descriptionAr: 'عنصر غير قابل للتنفيذ مؤقتًا مع توضيح السبب وعدم الاعتماد على البهتان فقط.',
    statusCode: 'DISABLED',
    borderPattern: 'dashed',
    ariaRole: 'none',
    ariaLive: 'off',
    announcementAr: 'العنصر معطّل ولا يقبل التفاعل حاليًا.',
    iconKey: 'ban',
  },
  {
    id: 'loading-determinate',
    labelAr: 'تحميل محدّد النسبة',
    group: 'loading',
    descriptionAr: 'يستخدم ProgressRing الموجود لإظهار نسبة إنجاز فعلية ومعلنة لقارئ الشاشة.',
    statusCode: 'PROGRESS',
    borderPattern: 'solid',
    ariaRole: 'status',
    ariaLive: 'polite',
    announcementAr: 'جارٍ التحميل بنسبة تقدّم محدّدة.',
    iconKey: 'progress',
  },
  {
    id: 'loading-indeterminate',
    labelAr: 'تحميل غير محدّد',
    group: 'loading',
    descriptionAr: 'يستخدم MorphLoader الموجود عندما تكون مدة العملية غير معروفة مسبقًا.',
    statusCode: 'LOADING',
    borderPattern: 'dotted',
    ariaRole: 'status',
    ariaLive: 'polite',
    announcementAr: 'جارٍ تنفيذ العملية، يرجى الانتظار.',
    iconKey: 'spinner',
  },
  {
    id: 'skeleton',
    labelAr: 'هيكل تمهيد (Skeleton)',
    group: 'loading',
    descriptionAr: 'يستخدم KayanSkeleton للحفاظ على نفس أبعاد المحتوى ومنع قفز التخطيط (CLS = 0).',
    statusCode: 'SKELETON',
    borderPattern: 'dotted',
    ariaRole: 'status',
    ariaLive: 'polite',
    announcementAr: 'جارٍ تحضير هيكل البيانات بنفس أبعاد البطاقة.',
    iconKey: 'skeleton',
  },
  {
    id: 'empty',
    labelAr: 'فارغ (Empty)',
    group: 'outcome',
    descriptionAr: 'لا توجد سجلات مطابقة حاليًا مع دعوة واضحة للخطوة التالية.',
    statusCode: 'EMPTY',
    borderPattern: 'dashed',
    ariaRole: 'status',
    ariaLive: 'polite',
    announcementAr: 'لا توجد بيانات لعرضها حاليًا.',
    iconKey: 'inbox',
  },
  {
    id: 'offline',
    labelAr: 'دون اتصال (Offline)',
    group: 'outcome',
    descriptionAr: 'انقطاع الشبكة مع رمز واضح ونص صريح وزر إعادة فحص.',
    statusCode: 'OFFLINE',
    borderPattern: 'dashed',
    ariaRole: 'alert',
    ariaLive: 'assertive',
    announcementAr: 'الاتصال غير متاح حاليًا. تحقّق من الشبكة وأعد المحاولة.',
    iconKey: 'wifi-off',
  },
  {
    id: 'success',
    labelAr: 'نجاح (Success)',
    group: 'outcome',
    descriptionAr: 'اكتمل التنفيذ بنجاح مع إشارة تحقق + نص + تنبيه IslandToast.',
    statusCode: 'SUCCESS',
    borderPattern: 'solid',
    ariaRole: 'status',
    ariaLive: 'polite',
    announcementAr: 'اكتملت العملية بنجاح وتم تحديث الحالة.',
    iconKey: 'check',
  },
  {
    id: 'error',
    labelAr: 'خطأ (Error)',
    group: 'outcome',
    descriptionAr: 'فشل تقني صريح مع سبب مفهوم وإجراء إعادة المحاولة (منفصل عن الإلغاء).',
    statusCode: 'ERROR',
    borderPattern: 'double',
    ariaRole: 'alert',
    ariaLive: 'assertive',
    announcementAr: 'تعذّر إتمام العملية بسبب خطأ. يمكنك إعادة المحاولة.',
    iconKey: 'alert',
  },
  {
    id: 'canceled',
    labelAr: 'أُلغيت العملية (Canceled)',
    group: 'outcome',
    descriptionAr: 'إيقاف مقصود من المستخدم — ليس خطأً تقنيًا ولا إغلاق حوار، وتُتجاهل أي نتيجة متأخرة.',
    statusCode: 'CANCELED',
    borderPattern: 'dashed',
    ariaRole: 'status',
    ariaLive: 'polite',
    announcementAr: 'تم إلغاء العملية بناءً على طلبك. لن تُطبّق أي نتائج متأخرة.',
    iconKey: 'x-circle',
  },
  {
    id: 'timeout',
    labelAr: 'انتهت المهلة (Timeout)',
    group: 'outcome',
    descriptionAr: 'تجاوزت العملية الحد الزمني المسموح وتم تحرير المؤقّت مع خيار إعادة المحاولة.',
    statusCode: 'TIMEOUT',
    borderPattern: 'double',
    ariaRole: 'alert',
    ariaLive: 'assertive',
    announcementAr: 'انتهت مهلة الاستجابة. يمكنك إعادة المحاولة بأمان.',
    iconKey: 'clock',
  },
  {
    id: 'retry',
    labelAr: 'إعادة المحاولة (Retry)',
    group: 'outcome',
    descriptionAr: 'بدء دورة تنفيذ جديدة برقم جلسة مستقل عن المحاولة السابقة.',
    statusCode: 'RETRY',
    borderPattern: 'solid',
    ariaRole: 'status',
    ariaLive: 'polite',
    announcementAr: 'جاهز لإعادة المحاولة برقم تشغيل جديد.',
    iconKey: 'retry',
  },
];

export type SimOutcome = 'success' | 'error' | 'timeout';

export type SimPhase =
  | 'idle'
  | 'running'
  | 'success'
  | 'error'
  | 'canceled'
  | 'timeout';

export interface SimLogEntry {
  id: number;
  runId: number | null;
  kind: 'info' | 'cancel' | 'drop' | 'success' | 'error' | 'timeout' | 'dialog';
  messageAr: string;
}

export interface SimulationState {
  phase: SimPhase;
  runId: number;
  activeRunId: number | null;
  progress: number;
  plannedOutcome: SimOutcome;
  dialogOpen: boolean;
  droppedLateResults: number;
  lastAnnouncement: string;
  logs: SimLogEntry[];
  nextLogId: number;
}

export type SimulationAction =
  | { type: 'SET_OUTCOME'; outcome: SimOutcome }
  | { type: 'START'; isRetry?: boolean }
  | { type: 'TICK'; runId: number; progress: number }
  | { type: 'CANCEL' }
  | { type: 'RESOLVE'; runId: number; outcome: SimOutcome }
  | { type: 'LATE_RESULT_PROBE'; staleRunId: number }
  | { type: 'OPEN_DIALOG' }
  | { type: 'CLOSE_DIALOG' }
  | { type: 'RESET' };

export function createInitialSimulationState(): SimulationState {
  return {
    phase: 'idle',
    runId: 0,
    activeRunId: null,
    progress: 0,
    plannedOutcome: 'success',
    dialogOpen: false,
    droppedLateResults: 0,
    lastAnnouncement: 'المحاكي جاهز: اضغط «بدء العملية» لاختبار البدء والإلغاء وإعادة المحاولة.',
    logs: [],
    nextLogId: 1,
  };
}

function appendLog(
  state: SimulationState,
  entry: Omit<SimLogEntry, 'id'>,
): { logs: SimLogEntry[]; nextLogId: number } {
  const newEntry: SimLogEntry = { ...entry, id: state.nextLogId };
  const logs = [newEntry, ...state.logs].slice(0, 8);
  return { logs, nextLogId: state.nextLogId + 1 };
}

/**
 * Pure runId-guarded reducer guaranteeing canceled/stale async responses never leak into view state.
 * Also strictly separates closing a dialog from canceling or failing the underlying operation.
 */
export function simulationReducer(
  state: SimulationState,
  action: SimulationAction,
): SimulationState {
  switch (action.type) {
    case 'SET_OUTCOME':
      return { ...state, plannedOutcome: action.outcome };

    case 'START': {
      const nextRunId = state.runId + 1;
      const msg = action.isRetry
        ? `إعادة المحاولة — بدء التشغيل #${nextRunId}`
        : `بدء العملية — التشغيل #${nextRunId}`;
      const { logs, nextLogId } = appendLog(state, {
        runId: nextRunId,
        kind: 'info',
        messageAr: msg,
      });
      return {
        ...state,
        phase: 'running',
        runId: nextRunId,
        activeRunId: nextRunId,
        progress: 12,
        lastAnnouncement: `${msg}. يمكنك الإلغاء في أي لحظة.`,
        logs,
        nextLogId,
      };
    }

    case 'TICK': {
      if (state.phase !== 'running' || state.activeRunId !== action.runId) {
        return state;
      }
      return {
        ...state,
        progress: Math.min(99, Math.max(state.progress, action.progress)),
      };
    }

    case 'CANCEL': {
      if (state.phase !== 'running' || state.activeRunId === null) {
        return state;
      }
      const canceledRunId = state.activeRunId;
      const msg = `تم إلغاء التشغيل #${canceledRunId} يدويًا (ليس خطأً تقنيًا).`;
      const { logs, nextLogId } = appendLog(state, {
        runId: canceledRunId,
        kind: 'cancel',
        messageAr: msg,
      });
      return {
        ...state,
        phase: 'canceled',
        activeRunId: null,
        lastAnnouncement: `${msg} ستُتجاهل أي استجابة متأخرة تخصه.`,
        logs,
        nextLogId,
      };
    }

    case 'RESOLVE': {
      // Strictly reject any late response from a canceled or superseded run.
      if (state.phase !== 'running' || state.activeRunId !== action.runId) {
        const msg = `تم تجاهل نتيجة متأخرة للتشغيل #${action.runId} بعد إلغائه أو استبداله.`;
        const { logs, nextLogId } = appendLog(state, {
          runId: action.runId,
          kind: 'drop',
          messageAr: msg,
        });
        return {
          ...state,
          droppedLateResults: state.droppedLateResults + 1,
          lastAnnouncement: msg,
          logs,
          nextLogId,
        };
      }

      if (action.outcome === 'success') {
        const msg = `اكتمل التشغيل #${action.runId} بنجاح.`;
        const { logs, nextLogId } = appendLog(state, {
          runId: action.runId,
          kind: 'success',
          messageAr: msg,
        });
        return {
          ...state,
          phase: 'success',
          activeRunId: null,
          progress: 100,
          lastAnnouncement: msg,
          logs,
          nextLogId,
        };
      }

      if (action.outcome === 'timeout') {
        const msg = `انتهت مهلة التشغيل #${action.runId}. يمكنك إعادة المحاولة.`;
        const { logs, nextLogId } = appendLog(state, {
          runId: action.runId,
          kind: 'timeout',
          messageAr: msg,
        });
        return {
          ...state,
          phase: 'timeout',
          activeRunId: null,
          lastAnnouncement: msg,
          logs,
          nextLogId,
        };
      }

      const msg = `فشل التشغيل #${action.runId} بخطأ تقني. يمكنك إعادة المحاولة.`;
      const { logs, nextLogId } = appendLog(state, {
        runId: action.runId,
        kind: 'error',
        messageAr: msg,
      });
      return {
        ...state,
        phase: 'error',
        activeRunId: null,
        lastAnnouncement: msg,
        logs,
        nextLogId,
      };
    }

    case 'LATE_RESULT_PROBE': {
      // Simulate a stale network response arriving late after cancel/retry.
      return simulationReducer(state, {
        type: 'RESOLVE',
        runId: action.staleRunId,
        outcome: 'success',
      });
    }

    case 'OPEN_DIALOG': {
      const { logs, nextLogId } = appendLog(state, {
        runId: state.activeRunId,
        kind: 'dialog',
        messageAr: 'فُتح حوار التفاصيل — العملية مستقلة عن حالة الحوار.',
      });
      return {
        ...state,
        dialogOpen: true,
        lastAnnouncement: 'تم فتح حوار التفاصيل.',
        logs,
        nextLogId,
      };
    }

    case 'CLOSE_DIALOG': {
      // Closing the dialog MUST NOT cancel or fail an active operation.
      const msg = state.phase === 'running'
        ? `أُغلق الحوار فقط؛ التشغيل #${state.activeRunId} ما زال يعمل في الخلفية.`
        : 'أُغلق الحوار دون تغيير حالة العملية.';
      const { logs, nextLogId } = appendLog(state, {
        runId: state.activeRunId,
        kind: 'dialog',
        messageAr: msg,
      });
      return {
        ...state,
        dialogOpen: false,
        lastAnnouncement: msg,
        logs,
        nextLogId,
      };
    }

    case 'RESET':
      return createInitialSimulationState();
  }
}

export function getUiStateMeta(id: UiStateId): UiStateMeta {
  return ALL_UI_STATES.find((s) => s.id === id) ?? ALL_UI_STATES[0];
}
