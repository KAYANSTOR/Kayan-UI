import React from 'react';
import './UiMomentsGalleryPage.css';

/**
 * The upstream gallery is shipped as its own licensed static application so its
 * original visual designs and interactions remain intact instead of being
 * approximated or re-themed by Kayan-UI.
 */
export function UiMomentsGalleryPage() {
  return (
    <section className="ui-moments-page" aria-labelledby="ui-moments-title">
      <header className="ui-moments-page__intro">
        <div>
          <p className="ui-moments-page__eyebrow">معرض مرجعي مضمّن · المصدر مفتوح الترخيص</p>
          <h1 id="ui-moments-title">UI Moments — معرض التفاعلات الكامل</h1>
          <p>
            يتضمن المعرض الأصلي <strong>325 مثالًا تفاعليًا</strong>: 144 عملًا مميزًا و181 مثالًا
            إضافيًا. أُدرجت نسخة النشر الأصلية كما هي للحفاظ على تفاصيل التصاميم والحركات والتجارب؛
            وهي مجموعة مرجعية منفصلة عن مكونات Kayan المعتمدة.
          </p>
          <p className="ui-moments-page__license">
            المصدر والترخيص وإشعارات الأطراف الثالثة محفوظة داخل المعرض. راجع{' '}
            <a href="/ui-moments/CREDITS.md" target="_blank" rel="noreferrer">
              Credits
            </a>{' '}
            و<a href="/ui-moments/LICENSE" target="_blank" rel="noreferrer">MIT License</a>.
          </p>
        </div>
        <a
          className="ui-moments-page__open"
          href="/ui-moments/index.html"
          target="_blank"
          rel="noreferrer"
        >
          فتح المعرض منفصلًا
        </a>
      </header>
      <iframe
        className="ui-moments-page__frame"
        src="/ui-moments/index.html"
        title="معرض UI Moments الكامل — 325 مثالًا تفاعليًا"
        loading="eager"
        allow="clipboard-write; fullscreen"
      />
    </section>
  );
}
