import React, { useMemo, useState } from 'react';
import { KayanButton, KayanField, KayanIcon } from '../../../../packages/web/src';
import { WEB_REGISTRY, type GallerySectionId } from '../registry/webRegistry';
import {
  COMPLETE_REFERENCE_LEDGER,
  HANDOFF_DOCS_SECTIONS,
  registerCandidateThroughSingleHook,
  summarizeReferenceLedger,
  type IntakeOutcome,
  type IntakeSourceType,
  type ReferenceIntakeRecord,
} from './referenceIntakeModel';

function getOutcomeLabelAr(o: IntakeOutcome): string {
  switch (o) {
    case 'implemented':
      return 'منفّذ (implemented)';
    case 'queued-for-review':
      return 'قيد المراجعة (queued-for-review)';
    case 'deferred':
      return 'مؤجّل (deferred)';
    case 'blocked':
      return 'محجوب (blocked)';
  }
}

export function FinalReviewWorkbench() {
  const [groupFilter, setGroupFilter] = useState<'all' | 'G' | 'V' | 'REEL'>('G');
  const [outcomeFilter, setOutcomeFilter] = useState<'all' | IntakeOutcome>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Live Candidate Registration Sandbox state (uses single existing buildWebRegistry hook)
  const [candId, setCandId] = useState('candidate-smart-stepper');
  const [candTitleAr, setCandTitleAr] = useState('متدرّج خطوات ذكي (مرشّح)');
  const [candRefKey, setCandRefKey] = useState('R-021');
  const [candSourceType, setCandSourceType] = useState<IntakeSourceType>('github');
  const [candSourceUrl, setCandSourceUrl] = useState('https://github.com/KAYANSTOR/Kayan-UI');
  const [candRevision, setCandRevision] = useState('sha-demo-2026');
  const [candCodeRights, setCandCodeRights] = useState('MIT License (بانتظار مراجعة)');
  const [candAssetRights, setCandAssetRights] = useState('أصول SVG أصلية — لم تُعتمد بعد');
  const [candHasPreview, setCandHasPreview] = useState(true);
  const [candSection, setCandSection] = useState<GallerySectionId>('components');

  const [registeredResult, setRegisteredResult] = useState<ReturnType<
    typeof registerCandidateThroughSingleHook
  > | null>(null);
  const [copiedReport, setCopiedReport] = useState(false);

  const summary = useMemo(() => summarizeReferenceLedger(COMPLETE_REFERENCE_LEDGER), []);

  const filteredLedger = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return COMPLETE_REFERENCE_LEDGER.filter((item) => {
      if (groupFilter !== 'all' && item.group !== groupFilter) return false;
      if (outcomeFilter !== 'all' && item.outcome !== outcomeFilter) return false;
      if (!q) return true;
      return (
        item.referenceKey.toLowerCase().includes(q) ||
        item.titleAr.toLowerCase().includes(q) ||
        item.outcomeReasonAr.toLowerCase().includes(q) ||
        (item.stableId?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [groupFilter, outcomeFilter, searchQuery]);

  const handleRegisterCandidate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!candId.trim() || !candTitleAr.trim()) return;
    const result = registerCandidateThroughSingleHook({
      id: candId,
      titleAr: candTitleAr,
      nameEn: candId,
      section: candSection,
      sourceUrl: candSourceUrl,
      sourceType: candSourceType,
      referenceKey: candRefKey,
      revision: candRevision,
      codeRights: candCodeRights,
      assetRights: candAssetRights,
      properties: ['steps', 'activeStep', 'orientation'],
      states: ['default', 'active', 'completed'],
      hasLivePreview: candHasPreview,
    });
    setRegisteredResult(result);
  };

  const handleCopyHandoffManifest = async () => {
    const payload = JSON.stringify(
      {
        generatedAt: new Date().toISOString(),
        authoritativeRegistryCount: WEB_REGISTRY.entries.length,
        summary,
        gReferences: COMPLETE_REFERENCE_LEDGER.filter((r) => r.group === 'G'),
        vReferences: COMPLETE_REFERENCE_LEDGER.filter((r) => r.group === 'V'),
        reel126Total: COMPLETE_REFERENCE_LEDGER.filter((r) => r.group === 'REEL').length,
      },
      null,
      2,
    );
    try {
      await navigator.clipboard.writeText(payload);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = payload;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedReport(true);
    window.setTimeout(() => setCopiedReport(false), 2000);
  };

  const renderLedgerRow = (item: ReferenceIntakeRecord) => (
    <tr key={item.id}>
      <td>
        <code dir="ltr">{item.referenceKey}</code>
      </td>
      <td>
        <strong>{item.titleAr}</strong>
        <div className="p9-cell-sub">
          <span>{item.sourceType}</span>
          <span aria-hidden="true">·</span>
          <code dir="ltr">{item.revision}</code>
        </div>
      </td>
      <td>
        <div className="p9-rights-col">
          <span>كود: {item.codeRights}</span>
          <small>أصول: {item.assetRights}</small>
        </div>
      </td>
      <td>
        <span className={`p9-outcome p9-outcome--${item.outcome}`}>
          {getOutcomeLabelAr(item.outcome)}
        </span>
      </td>
      <td>
        <span className="p9-reason">{item.outcomeReasonAr}</span>
        {item.targetRoute && (
          <div>
            <a href={item.targetRoute} className="p8-mini-link">
              معاينة المسار ({item.stableId ?? item.referenceKey}) ↗
            </a>
          </div>
        )}
      </td>
    </tr>
  );

  return (
    <section
      className="p9-workbench"
      data-testid="phase9-review-workbench"
      aria-labelledby="p9-title"
    >
      <header className="p7-header">
        <div>
          <p className="p7-kicker">المرحلة 09 · المراجعة النهائية، التسليم، واستقبال المراجع</p>
          <h2 id="p9-title">بوابة استقبال المراجع، سجل G01–G14 وV01–V14 والـ 126 مقطعًا، والتسليم</h2>
          <p className="p7-lead">
            يتشارك المعرض والاستوديو سجلًا وحيدًا (<code>WEB_REGISTRY</code>:{' '}
            <strong className="emb-tabular">{WEB_REGISTRY.entries.length}</strong> سجلًا). هنا يمكن
            اختبار تسجيل مرشّح عبر وصلة التسجيل الموحّدة وفحص مآل كل مرجع بشفافية تامة دون تلفيق
            أو اعتماد تلقائي.
          </p>
        </div>
        <KayanButton size="sm" variant="secondary" onClick={handleCopyHandoffManifest}>
          {copiedReport ? (
            <>
              <KayanIcon name="check" size={14} />
              <span>تم نسخ بيان التسليم JSON</span>
            </>
          ) : (
            <span>نسخ بيان التسليم (JSON)</span>
          )}
        </KayanButton>
      </header>

      {/* Summary Metrics Line (unboxed editorial strip) */}
      <div className="p9-summary-strip" aria-label="ملخص تغطية المراجع">
        <span>
          الإجمالي: <strong className="emb-tabular">{summary.total}</strong> ({summary.gCount} G ·{' '}
          {summary.vCount} V · {summary.reelCount} Reel)
        </span>
        <span aria-hidden="true">·</span>
        <span>
          منفّذ: <strong className="emb-tabular">{summary.implemented}</strong>
        </span>
        <span aria-hidden="true">·</span>
        <span>
          قيد المراجعة: <strong className="emb-tabular">{summary['queued-for-review']}</strong>
        </span>
        <span aria-hidden="true">·</span>
        <span>
          مؤجّل: <strong className="emb-tabular">{summary.deferred}</strong>
        </span>
        <span aria-hidden="true">·</span>
        <span>
          محجوب (حقوق/أدلة): <strong className="emb-tabular">{summary.blocked}</strong>
        </span>
      </div>

      {/* 1. Reference Intake Registration Sandbox (Single Hook Verification) */}
      <section className="p7-block" aria-labelledby="p9-intake-heading">
        <div className="p7-block__head">
          <div>
            <h3 id="p9-intake-heading">
              ١. نموذج استقبال المراجع عبر وصلة التسجيل الموحّدة (buildWebRegistry)
            </h3>
            <p>
              يُنشئ سجل استقبال كامل الحقول (المصدر، النوع، المفتاح، الإصدار، حقوق الكود وحقوق
              الأصول منفصلتين، الخصائص، الحالات، المعاينة) ويختبر ظهوره التلقائي في السجل الموحّد
              مع بقاء حالته <code>candidate</code> (الاستيراد لا يعني الاعتماد أو التوزيع).
            </p>
          </div>
        </div>

        <form className="p9-intake-form" onSubmit={handleRegisterCandidate}>
          <KayanField
            label="معرّف المرشّح المستقر (ID)"
            value={candId}
            onChange={(e) => setCandId(e.target.value)}
          />
          <KayanField
            label="الاسم العربي"
            value={candTitleAr}
            onChange={(e) => setCandTitleAr(e.target.value)}
          />
          <KayanField
            label="مفتاح المرجع (referenceKey)"
            value={candRefKey}
            onChange={(e) => setCandRefKey(e.target.value)}
          />
          <label className="p7-inline-select">
            <span>نوع المصدر (sourceType)</span>
            <select
              value={candSourceType}
              onChange={(e) => setCandSourceType(e.target.value as IntakeSourceType)}
            >
              <option value="local">local</option>
              <option value="github">github</option>
              <option value="video">video</option>
              <option value="site">site</option>
            </select>
          </label>
          <KayanField
            label="رابط المصدر (sourceUrl)"
            value={candSourceUrl}
            onChange={(e) => setCandSourceUrl(e.target.value)}
          />
          <KayanField
            label="الإصدار المثبّت (revision)"
            value={candRevision}
            onChange={(e) => setCandRevision(e.target.value)}
          />
          <KayanField
            label="حقوق الكود (codeRights)"
            value={candCodeRights}
            onChange={(e) => setCandCodeRights(e.target.value)}
          />
          <KayanField
            label="حقوق الأصول منفصلة (assetRights)"
            value={candAssetRights}
            onChange={(e) => setCandAssetRights(e.target.value)}
          />
          <label className="p7-inline-select">
            <span>القسم المستهدف</span>
            <select
              value={candSection}
              onChange={(e) => setCandSection(e.target.value as GallerySectionId)}
            >
              <option value="components">المكوّنات</option>
              <option value="motion">الحركات والتفاعلات</option>
              <option value="sections-templates">الأقسام والقوالب</option>
              <option value="agents">الوكلاء</option>
            </select>
          </label>
          <label className="p7-check-inline">
            <input
              type="checkbox"
              checked={candHasPreview}
              onChange={(e) => setCandHasPreview(e.target.checked)}
            />
            <span>معاينة حية متاحة (تظهر تلقائيًا في السجل)</span>
          </label>
          <div className="p9-intake-form__submit">
            <KayanButton type="submit" size="sm" data-testid="p9-register-candidate-btn">
              اختبار التسجيل عبر الوصلة الموحّدة
            </KayanButton>
          </div>
        </form>

        {registeredResult && (
          <div
            className="p9-intake-result"
            role="status"
            aria-live="polite"
            data-testid="p9-intake-result"
          >
            <strong>
              نتيجة التسجيل عبر <code>buildWebRegistry</code>:
            </strong>
            <ul>
              <li>
                عدد عناصر السجل ارتفع تلقائيًا من{' '}
                <strong className="emb-tabular">{registeredResult.baseTotalCount}</strong> إلى{' '}
                <strong className="emb-tabular">{registeredResult.registryTotalCount}</strong> دون
                تعديل قوائم المعرض أو <code>catalog/components.json</code>.
              </li>
              <li>
                اكتشاف البحث العربي الموحّد:{' '}
                <strong>
                  {registeredResult.discoveredBySearch ? 'نعم — ظهر تلقائيًا ✓' : 'غير مطابق'}
                </strong>{' '}
                (<code>{registeredResult.foundEntryId}</code>)
              </li>
              <li>
                حالة الاعتماد:{' '}
                <code>status: {registeredResult.intakeRecord.status}</code> —{' '}
                <strong>غير معتمد ولا يُوزّع تلقائيًا قبل المراجعة البشرية</strong>.
              </li>
            </ul>
          </div>
        )}
      </section>

      {/* 2. Complete Mapping Matrix: G01-G14, V01-V14, and all 126 Reels */}
      <section className="p7-block" aria-labelledby="p9-matrix-heading">
        <div className="p7-stage-toolbar">
          <div>
            <h3 id="p9-matrix-heading">
              ٢. سجل التغطية الكامل: G01–G14 وV01–V14 والـ 126 مقطعًا
            </h3>
            <p className="p8-hint">
              كل مرجع مربوط بمعرّف مستقر أو مصنّف صراحةً إلى: منفّذ / قيد المراجعة / مؤجّل / محجوب.
            </p>
          </div>
          <div className="p7-sf-tabs" role="tablist" aria-label="تصفية مجموعات المراجع">
            {(
              [
                { id: 'G', label: `G01–G14 (${summary.gCount})` },
                { id: 'V', label: `V01–V14 (${summary.vCount})` },
                { id: 'REEL', label: `126 مقطعًا (${summary.reelCount})` },
                { id: 'all', label: `الكل (${summary.total})` },
              ] as const
            ).map((grp) => (
              <button
                key={grp.id}
                type="button"
                role="tab"
                aria-selected={groupFilter === grp.id}
                data-testid={`p9-group-${grp.id}`}
                className={`p7-chip-btn${groupFilter === grp.id ? ' is-active' : ''}`}
                onClick={() => setGroupFilter(grp.id)}
              >
                {grp.label}
              </button>
            ))}
          </div>
        </div>

        <div className="p7-table-toolbar">
          <KayanField
            label="بحث في سجل المراجع"
            placeholder="ابحث بـ G08 أو V07 أو R-001 أو الكلمة…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <label className="p7-inline-select">
            <span>المآل (Outcome)</span>
            <select
              value={outcomeFilter}
              onChange={(e) => setOutcomeFilter(e.target.value as 'all' | IntakeOutcome)}
            >
              <option value="all">كل الحالات</option>
              <option value="implemented">منفّذ (implemented)</option>
              <option value="queued-for-review">قيد المراجعة (queued-for-review)</option>
              <option value="deferred">مؤجّل (deferred)</option>
              <option value="blocked">محجوب (blocked)</option>
            </select>
          </label>
          <span className="p7-meta-inline emb-tabular">
            المعروض: {filteredLedger.length} من {summary.total}
          </span>
        </div>

        <div className="p7-table-wrap p9-matrix-wrap">
          <table className="p7-data-table">
            <thead>
              <tr>
                <th>المفتاح</th>
                <th>المرجع والإصدار</th>
                <th>حقوق الكود والأصول (منفصلة)</th>
                <th>المآل</th>
                <th>المعرّف / السبب</th>
              </tr>
            </thead>
            <tbody>{filteredLedger.slice(0, 60).map(renderLedgerRow)}</tbody>
          </table>
          {filteredLedger.length > 60 && (
            <p className="p9-table-footnote">
              يُعرض أول 60 صفًا من أصل {filteredLedger.length} مطابقة (استخدم البحث أو الفلتر
              للوصول المباشر لأي رقم من R-001 حتى R-126).
            </p>
          )}
        </div>
      </section>

      {/* 3. Web-Scoped Handoff Documentation */}
      <section className="p7-block" aria-labelledby="p9-handoff-heading">
        <div className="p7-block__head">
          <div>
            <h3 id="p9-handoff-heading">٣. توثيق التسليم المخصّص للويب (Web-Scoped Handoff)</h3>
            <p>
              مرجع التشغيل النهائي لاستقبال المكوّنات والتحقق من المصادر والترخيص ونطاق التسليم.
            </p>
          </div>
        </div>

        <div className="p9-docs-grid">
          {HANDOFF_DOCS_SECTIONS.map((sec) => (
            <article key={sec.id} className="p9-doc-card">
              <h4>{sec.titleAr}</h4>
              <ul>
                {sec.pointsAr.map((pt, idx) => (
                  <li key={idx}>{pt}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </section>
  );
}
