import React from 'react';
import { KayanCard, KayanIcon, KayanMetricCard } from '../../../../packages/web/src';
import { WEB_REGISTRY } from '../registry/webRegistry';
import { buildGalleryHash } from '../routing/router';

const PHASE_02_CAPABILITIES = [
  {
    id: 'tokens-customize',
    title: 'تخصيص التوكنز والهوية',
    description:
      'تعديل الألوان والأبعاد والخطوط والظلال مباشرة فوق مصدر بيانات الكتالوج مع معاينة فورية للوضعين الفاتح والداكن.',
    status: 'مؤجّل للمرحلة 02 — غير متاح حاليًا',
  },
  {
    id: 'page-composer',
    title: 'تركيب الصفحات والشاشات',
    description:
      'تجميع مكوّنات المعرض وأقسامه الحقيقية في تخطيطات عربية RTL قابلة للمعاينة على مقاسات الجوال والكمبيوتر.',
    status: 'مؤجّل للمرحلة 02 — غير متاح حاليًا',
  },
  {
    id: 'save-export',
    title: 'الحفظ والتصدير المنظّم',
    description:
      'حفظ التكوينات وتصدير شيفرة React / CSS نظيفة ومطابقة لتراخيص القطع وإشعارات الإسناد.',
    status: 'مؤجّل للمرحلة 02 — غير متاح حاليًا',
  },
];

export function StudioPlaceholderPage() {
  const { stats } = WEB_REGISTRY;

  return (
    <section className="studio-page" aria-labelledby="studio-title">
      <div className="studio-page__hero">
        <p className="hero__kicker">الاستوديو · وجهة المرحلة 02</p>
        <h1 id="studio-title">استوديو التصميم والتركيب على مصدر البيانات نفسه.</h1>
        <p className="studio-page__lead">
          يعمل Kayan‑UI بمنظومة موحّدة: <strong>المعرض</strong> للاكتشاف والمعاينة والتوثيق ونسخ
          الأكواد الصحيحة، و<strong>الاستوديو</strong> للتخصيص والتركيب والحفظ والتصدير في المرحلة
          الثانية. هذه الصفحة وجهة تعريف صريحة للمرحلة 02 وليست محررًا وهميًا.
        </p>

        <div className="studio-page__actions">
          <a href={buildGalleryHash('all')} className="route-btn-link">
            <span>الانتقال إلى المعرض الحي الآن</span>
            <KayanIcon name="arrow-up-right" size={16} />
          </a>
          <button
            type="button"
            className="disabled-future-btn"
            disabled
            aria-disabled="true"
            title="غير متاح في المرحلة 01 — سيُفعّل في المرحلة 02"
          >
            فتح محرر الاستوديو (غير متاح في المرحلة 01)
          </button>
        </div>
      </div>

      <div className="studio-page__metrics" aria-label="جاهزية الأساس للمرحلة الثانية">
        <KayanMetricCard
          label="سجلات الويب الموصولة"
          value={stats.totalWebRecords}
          change="قراءة مباشرة من catalog/components.json"
          trend="neutral"
          icon={<KayanIcon name="layers" size={18} />}
        />
        <KayanMetricCard
          label="قطع حية جاهزة للتركيب لاحقًا"
          value={stats.livePreviewCount}
          change="فريدة بلا تكرار عبر المعرّفات"
          trend="positive"
          icon={<KayanIcon name="check" size={18} />}
        />
        <KayanMetricCard
          label="أقسام المعرض المنظّمة"
          value={`\u2066${stats.implementedSectionCount} / 11\u2069`}
          change={`${stats.unimplementedSectionCount} أقسام مؤجّلة بلا محتوى مصطنع`}
          trend="neutral"
          icon={<KayanIcon name="spark" size={18} />}
        />
      </div>

      <div className="studio-page__roadmap">
        <div className="studio-page__roadmap-head">
          <h2>نطاق المرحلة 02 المخطّط له</h2>
          <span className="studio-status-label">جميع أدوات التحرير معطّلة في المرحلة 01</span>
        </div>

        <div className="studio-roadmap-grid">
          {PHASE_02_CAPABILITIES.map((cap, idx) => (
            <KayanCard key={cap.id} variant="outlined" padding="lg">
              <div className="studio-card-head">
                <span className="catalog-group__index" dir="ltr">
                  0{idx + 1}.
                </span>
                <span className="studio-deferred-note">{cap.status}</span>
              </div>
              <h3 className="studio-card-title">{cap.title}</h3>
              <p className="studio-card-desc">{cap.description}</p>
            </KayanCard>
          ))}
        </div>
      </div>
    </section>
  );
}
