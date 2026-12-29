import React, { useId, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { AlertCircle, Check, RotateCcw } from 'lucide-react';
import type { LabValues } from '../catalog/componentMeta';
import {
  computeStepStatuses,
  validateStepperStep,
  type StepperFormState,
} from './coreAdvancedModel';

interface StepDefinition {
  id: string;
  titleAr: string;
  subtitleAr: string;
}

const STEPS: StepDefinition[] = [
  { id: 'account', titleAr: 'بيانات الحساب', subtitleAr: 'الاسم والبريد الأساسي' },
  { id: 'workspace', titleAr: 'مساحة العمل', subtitleAr: 'الهوية والخطة التشغيلية' },
  { id: 'confirm', titleAr: 'المراجعة والتفعيل', subtitleAr: 'تأكيد الجاهزية والاعتماد' },
];

interface MultiStepStepperProps {
  mode?: 'card' | 'lab';
  lab?: LabValues;
}

export function MultiStepStepper({ mode = 'card', lab }: MultiStepStepperProps) {
  const uid = useId();
  const prefersReduced = useReducedMotion();
  const orientation = String(lab?.orientation ?? 'horizontal') as 'horizontal' | 'vertical';
  const showValidationDemo = lab?.simulateError === true;

  const [activeStep, setActiveStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(() => new Set());
  const [errorSteps, setErrorSteps] = useState<Set<number>>(() =>
    showValidationDemo ? new Set([0]) : new Set(),
  );
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState<StepperFormState>({
    fullName: mode === 'card' ? 'ليان الحربي' : '',
    email: mode === 'card' ? 'layan@kayan.sa' : '',
    workspaceName: 'استوديو كيان',
    planTier: 'growth',
    agreeTerms: false,
  });

  const [errors, setErrors] = useState<Partial<Record<keyof StepperFormState, string>>>({});

  const statuses = computeStepStatuses(STEPS.length, activeStep, completedSteps, errorSteps);

  const updateField = <K extends keyof StepperFormState>(key: K, value: StepperFormState[K]) => {
    const nextForm = { ...form, [key]: value };
    setForm(nextForm);
    if (errors[key] || errorSteps.has(activeStep)) {
      const check = validateStepperStep(activeStep, nextForm);
      setErrors(check.errors);
      if (check.valid) {
        setErrorSteps((prev) => {
          const copy = new Set(prev);
          copy.delete(activeStep);
          return copy;
        });
      }
    }
  };

  const handleNext = () => {
    const result = validateStepperStep(activeStep, form);
    if (!result.valid) {
      setErrors(result.errors);
      setErrorSteps((prev) => new Set(prev).add(activeStep));
      return;
    }

    setErrors({});
    setErrorSteps((prev) => {
      const copy = new Set(prev);
      copy.delete(activeStep);
      return copy;
    });
    setCompletedSteps((prev) => new Set(prev).add(activeStep));

    if (activeStep < STEPS.length - 1) {
      setActiveStep((s) => s + 1);
    } else {
      setSubmitted(true);
    }
  };

  const handlePrev = () => {
    setSubmitted(false);
    setErrors({});
    setActiveStep((s) => Math.max(0, s - 1));
  };

  const handleReset = () => {
    setActiveStep(0);
    setCompletedSteps(new Set());
    setErrorSteps(new Set());
    setErrors({});
    setSubmitted(false);
    setForm({
      fullName: '',
      email: '',
      workspaceName: 'استوديو كيان',
      planTier: 'growth',
      agreeTerms: false,
    });
  };

  const transition = prefersReduced
    ? { duration: 0.01 }
    : { duration: 0.22, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <div
      className={`c2-widget c2-stepper c2-stepper--${orientation}${mode === 'card' ? ' is-card' : ' is-lab'}`}
      dir="rtl"
      data-testid="core2-stepper-root"
    >
      {/* Steps header */}
      <ol className={`c2-stepper__rail c2-stepper__rail--${orientation}`} aria-label="خطوات الإعداد">
        {STEPS.map((step, index) => {
          const st = statuses[index];
          const canJump = completedSteps.has(index) || index <= activeStep;
          return (
            <li
              key={step.id}
              className={`c2-step c2-step--${st}`}
              data-step-status={st}
              data-testid={`stepper-step-${index}`}
            >
              <button
                type="button"
                className="c2-step__btn"
                disabled={!canJump && !submitted}
                aria-current={activeStep === index && !submitted ? 'step' : undefined}
                onClick={() => {
                  if (canJump || submitted) {
                    setSubmitted(false);
                    setActiveStep(index);
                  }
                }}
              >
                <span className="c2-step__badge" aria-hidden="true">
                  {st === 'error' ? (
                    <AlertCircle size={14} />
                  ) : st === 'completed' || submitted ? (
                    <Check size={14} />
                  ) : (
                    <span>{index + 1}</span>
                  )}
                </span>
                <span className="c2-step__labels">
                  <strong>
                    {mode === 'card'
                      ? index === 0
                        ? 'الحساب'
                        : index === 1
                          ? 'المساحة'
                          : 'التفعيل'
                      : step.titleAr}
                  </strong>
                  {mode === 'lab' && <small>{step.subtitleAr}</small>}
                </span>
              </button>
              {index < STEPS.length - 1 && (
                <span
                  className={`c2-step__connector${completedSteps.has(index) || submitted ? ' is-filled' : ''}`}
                  aria-hidden="true"
                />
              )}
            </li>
          );
        })}
      </ol>

      {/* Step Body */}
      <div className="c2-stepper__body">
        <AnimatePresence mode="wait" initial={false}>
          {submitted ? (
            <motion.div
              key="done"
              initial={prefersReduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={transition}
              className="c2-stepper__done"
              role="status"
              data-testid="stepper-success-panel"
            >
              <span className="c2-stepper__done-icon" aria-hidden="true">
                <Check size={18} />
              </span>
              <div>
                <strong>اكتمل إعداد مساحة العمل بنجاح</strong>
                <p>
                  {form.fullName} · {form.workspaceName} ({form.planTier === 'enterprise' ? 'مؤسسية' : form.planTier === 'growth' ? 'نمو' : 'انطلاق'})
                </p>
              </div>
              <button type="button" className="c2-btn c2-btn--ghost" onClick={handleReset}>
                <RotateCcw size={14} aria-hidden="true" />
                <span>إعادة التجربة</span>
              </button>
            </motion.div>
          ) : (
            <motion.div
              key={activeStep}
              initial={prefersReduced ? false : { opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, x: 8 }}
              transition={transition}
              className="c2-stepper__panel"
            >
              {activeStep === 0 && (
                <div className="c2-form-grid">
                  <div className="c2-form-field">
                    <label htmlFor={`${uid}-name`}>الاسم الكامل</label>
                    <input
                      id={`${uid}-name`}
                      type="text"
                      className={`c2-input${errors.fullName ? ' is-error' : ''}`}
                      placeholder="مثال: سارة العتيبي"
                      value={form.fullName}
                      aria-invalid={Boolean(errors.fullName)}
                      onChange={(e) => updateField('fullName', e.target.value)}
                      data-testid="stepper-input-name"
                    />
                    {errors.fullName && (
                      <small className="c2-error-msg" role="alert">
                        {errors.fullName}
                      </small>
                    )}
                  </div>
                  <div className="c2-form-field">
                    <label htmlFor={`${uid}-email`}>البريد الإلكتروني</label>
                    <input
                      id={`${uid}-email`}
                      type="email"
                      dir="ltr"
                      className={`c2-input${errors.email ? ' is-error' : ''}`}
                      placeholder="name@kayan.sa"
                      value={form.email}
                      aria-invalid={Boolean(errors.email)}
                      onChange={(e) => updateField('email', e.target.value)}
                      data-testid="stepper-input-email"
                    />
                    {errors.email && (
                      <small className="c2-error-msg" role="alert">
                        {errors.email}
                      </small>
                    )}
                  </div>
                </div>
              )}

              {activeStep === 1 && (
                <div className="c2-form-grid">
                  <div className="c2-form-field">
                    <label htmlFor={`${uid}-ws`}>اسم مساحة العمل</label>
                    <input
                      id={`${uid}-ws`}
                      type="text"
                      className={`c2-input${errors.workspaceName ? ' is-error' : ''}`}
                      placeholder="مثال: منصة كيان"
                      value={form.workspaceName}
                      aria-invalid={Boolean(errors.workspaceName)}
                      onChange={(e) => updateField('workspaceName', e.target.value)}
                      data-testid="stepper-input-workspace"
                    />
                    {errors.workspaceName && (
                      <small className="c2-error-msg" role="alert">
                        {errors.workspaceName}
                      </small>
                    )}
                  </div>
                  <div className="c2-form-field">
                    <label htmlFor={`${uid}-plan`}>باقة التشغيل</label>
                    <select
                      id={`${uid}-plan`}
                      className="c2-input"
                      value={form.planTier}
                      onChange={(e) =>
                        updateField('planTier', e.target.value as StepperFormState['planTier'])
                      }
                    >
                      <option value="starter">انطلاق (Starter)</option>
                      <option value="growth">نمو الفريق (Growth)</option>
                      <option value="enterprise">مؤسسات (Enterprise)</option>
                    </select>
                  </div>
                </div>
              )}

              {activeStep === 2 && (
                <div className="c2-confirm-box">
                  <p className="c2-confirm-summary">
                    سيتم إنشاء <strong>{form.workspaceName || '—'}</strong> لحساب{' '}
                    <strong>{form.fullName || '—'}</strong>.
                  </p>
                  <label className="c2-checkbox-row">
                    <input
                      type="checkbox"
                      checked={form.agreeTerms}
                      onChange={(e) => updateField('agreeTerms', e.target.checked)}
                      data-testid="stepper-checkbox-terms"
                    />
                    <span>أؤكد صحة البيانات والالتزام بسياسة التصميم المعتمدة</span>
                  </label>
                  {errors.agreeTerms && (
                    <small className="c2-error-msg" role="alert">
                      {errors.agreeTerms}
                    </small>
                  )}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {!submitted && (
        <div className="c2-stepper__footer">
          <button
            type="button"
            className="c2-btn c2-btn--ghost"
            onClick={handlePrev}
            disabled={activeStep === 0}
            data-testid="stepper-prev-btn"
          >
            السابق
          </button>

          <button
            type="button"
            className="c2-btn c2-btn--primary"
            onClick={handleNext}
            data-testid="stepper-next-btn"
          >
            {activeStep === STEPS.length - 1 ? 'تفعيل المساحة' : 'التالي والتحقق'}
          </button>
        </div>
      )}
    </div>
  );
}
