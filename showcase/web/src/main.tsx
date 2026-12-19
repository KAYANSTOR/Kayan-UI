import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import catalog from '../../../catalog/components.json';
import {
  KayanAdaptiveGrid, KayanButton, KayanCard, KayanField, KayanMetricCard,
  KayanSkeleton, KayanStatePanel, KayanSwipeConfirm,
  AreaMorph, CopyMorph, DotGrid, DonutMorph, IconMorph, LineDots,
  MorphButton, MorphLoader, PillTabs, ProgressRing, SegmentedPicker,
  SpringBars, SpringButton, SpringSwitch, StatCounter, TextReveal, WordCycle,
} from '../../../packages/web/src';
import '../../../tokens/generated/kayan.css';
import '../../../packages/web/src/styles.css';
import '../../../packages/fluid-motion/theme.css';
import './app.css';

type CatalogItem = (typeof catalog.components)[number];
const fluidIds = new Set(catalog.components.filter((item) => item.id.startsWith('fluid-')).map((item) => item.id));
const webItems = catalog.components.filter((item) => item.platforms.includes('web'));

function Preview({ id }: { id: string }) {
  if (id === 'button') return <KayanButton>حفظ التغييرات</KayanButton>;
  if (id === 'card') return <KayanCard variant="interactive"><strong>سطح تفاعلي</strong><p>مكوّن Kayan قابل لإعادة الاستخدام.</p></KayanCard>;
  if (id === 'field') return <KayanField label="البريد الإلكتروني" placeholder="name@example.com" />;
  if (id === 'metric-card') return <KayanMetricCard label="التوفر" value="99.98%" change="آخر ٣٠ يومًا" trend="positive" />;
  if (id === 'state-panel') return <KayanStatePanel state="success" title="تم الحفظ" description="اكتملت العملية بنجاح." />;
  if (id === 'skeleton') return <KayanSkeleton variant="card" />;
  if (id === 'swipe-confirm') return <KayanSwipeConfirm />;
  if (id === 'adaptive-grid') return <KayanAdaptiveGrid><KayanCard>واحد</KayanCard><KayanCard>اثنان</KayanCard></KayanAdaptiveGrid>;
  if (id === 'fluid-area-morph') return <AreaMorph label="الزيارات" values={[20, 34, 28, 52, 46, 70]} max={100} labels={['يناير', 'مارس', 'مايو']} />;
  if (id === 'fluid-copy-morph') return <CopyMorph text="npm i @kayan-ui/fluid-motion" />;
  if (id === 'fluid-dot-grid') return <DotGrid label="النشاط" values={[2, 4, 1, 5, 3, 4, 5, 2, 1, 4, 3, 5]} summary="نشاط آخر ١٢ يومًا" />;
  if (id === 'fluid-donut-morph') return <DonutMorph label="الزيارات" parts={[{ label: 'مباشر', value: 420 }, { label: 'بحث', value: 260 }, { label: 'إحالة', value: 180 }]} />;
  if (id === 'fluid-icon-morph') return <IconMorph on={false} off="M12 5v14M5 12h14" onIcon="M5 5l14 14M19 5L5 19" label="تبديل القائمة" />;
  if (id === 'fluid-line-dots') return <LineDots label="الخط الزمني" values={[18, 30, 24, 48, 42, 64]} />;
  if (id === 'fluid-morph-button') return <MorphButton>ابدأ الآن</MorphButton>;
  if (id === 'fluid-morph-loader') return <MorphLoader label="جارٍ التحميل" />;
  if (id === 'fluid-pill-tabs') return <PillTabs tabs={[{ id: 'all', label: 'الكل' }, { id: 'new', label: 'جديد' }]} value="all" onChange={() => undefined} />;
  if (id === 'fluid-progress-ring') return <ProgressRing value={72} label="التقدم" />;
  if (id === 'fluid-segmented-picker') return <SegmentedPicker options={[{ id: 'day', label: 'يوم' }, { id: 'week', label: 'أسبوع' }, { id: 'month', label: 'شهر' }]} value="week" onChange={() => undefined} />;
  if (id === 'fluid-spring-bars') return <SpringBars values={[35, 62, 48, 82, 58]} />;
  if (id === 'fluid-spring-button') return <SpringButton>تفاعل</SpringButton>;
  if (id === 'fluid-spring-switch') return <SpringSwitch checked={false} onChange={() => undefined} label="الإشعارات" />;
  if (id === 'fluid-stat-counter') return <StatCounter value={12480} label="عملية مكتملة" />;
  if (id === 'fluid-text-reveal') return <TextReveal text="حركة هادئة، أثر واضح" />;
  if (id === 'fluid-word-cycle') return <WordCycle words={['مرن', 'سريع', 'واضح']} />;
  if (id === 'adaptive-navigation') return <KayanButton variant="outline">تنقل متكيف</KayanButton>;
  if (id === 'sheet') return <KayanButton variant="secondary">فتح اللوحة</KayanButton>;
  return <div className="generic-preview"><span className="generic-orbit" /><span>{fluidIds.has(id) ? 'Fluid Motion' : 'Kayan UI'}</span></div>;
}

function App() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'kayan' | 'fluid'>('all');
  const [dark, setDark] = useState(false);
  const items = useMemo(() => webItems.filter((item) => {
    const matchesFilter = filter === 'all' || (filter === 'fluid' ? fluidIds.has(item.id) : !fluidIds.has(item.id));
    const haystack = `${item.id} ${item.name} ${item.category}`.toLowerCase();
    return matchesFilter && haystack.includes(query.toLowerCase());
  }), [filter, query]);

  return <div className={dark ? 'app app--dark' : 'app'}>
    <header className="topbar"><a className="brand" href="#top"><span className="brand-mark">K</span><span>Kayan <em>UI</em></span></a><nav><a href="#catalog">المعرض</a><a href="#about">عن Kayan</a></nav><button className="mode-button" onClick={() => setDark(!dark)} aria-label="تبديل الوضع">{dark ? '☀' : '◐'}</button></header>
    <main id="top">
      <section className="hero"><div className="hero-copy"><span className="eyebrow">DESIGN SYSTEM / WEB</span><h1>واجهة واحدة.<br /><span>حركة لا تُنسى.</span></h1><p>معرض Kayan UI المستقل — مكونات عملية، حركات Fluid، وتجارب جاهزة للبناء.</p><div className="hero-actions"><a className="hero-cta" href="#catalog">استكشف المكونات <span>↗</span></a><span className="hero-note">{webItems.length} مكوّنًا موثقًا</span></div></div><div className="hero-art"><div className="art-glow" /><div className="art-card art-card--back">FLUID<br /><small>MOTION ENGINE</small></div><div className="art-card art-card--front"><span className="art-dot" /><strong>صُمّم ليتحرك</strong><small>الحركة جزء من النظام</small><div className="art-bars"><i /><i /><i /><i /><i /></div></div></div></section>
      <section className="stats"><KayanMetricCard label="Web components" value={webItems.length} change="من الكتالوج" trend="positive" /><KayanMetricCard label="Fluid Motion" value={fluidIds.size} change="مكوّنات حركية" trend="positive" /><KayanMetricCard label="Accessibility" value="RTL" change="جاهز من البداية" trend="neutral" /></section>
      <section id="catalog" className="catalog-section"><div className="section-heading"><div><span className="eyebrow">THE CATALOG</span><h2>المكونات، في مكان واحد</h2></div><p>ابحث، صفِّ، وجرّب كل قطعة من نظام Kayan.</p></div><div className="toolbar"><div className="filters"><button className={filter === 'all' ? 'active' : ''} onClick={() => setFilter('all')}>الكل <b>{webItems.length}</b></button><button className={filter === 'kayan' ? 'active' : ''} onClick={() => setFilter('kayan')}>Kayan Core <b>{webItems.length - fluidIds.size}</b></button><button className={filter === 'fluid' ? 'active' : ''} onClick={() => setFilter('fluid')}>Fluid Motion <b>{fluidIds.size}</b></button></div><input className="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="ابحث عن مكوّن…" aria-label="بحث" /></div><div className="catalog-grid">{items.map((item) => <article className="catalog-card" key={item.id}><div className="card-meta"><span className={fluidIds.has(item.id) ? 'tag tag--fluid' : 'tag'}>{fluidIds.has(item.id) ? 'FLUID' : 'CORE'}</span><span className="card-id">{item.id}</span></div><h3>{item.name.replace('Kayan ', '')}</h3><div className="preview"><Preview id={item.id} /></div><div className="card-footer"><span>{item.category}</span><a href={`https://github.com/KAYANSTOR/Kayan-UI/tree/main/${item.implementations?.web ?? 'packages/web'}`} target="_blank" rel="noreferrer">المصدر ↗</a></div></article>)}</div>{items.length === 0 && <KayanStatePanel state="empty" title="لا توجد نتائج" description="جرّب كلمة بحث أخرى أو أزل التصفية." />}</section>
      <section id="about" className="about"><span className="eyebrow">BUILT FOR KAYAN</span><h2>نظام يتنفس مع منتجك.</h2><p>كل مكوّن هنا مصمم ليكون قابلًا للوصول، متجاوبًا، وجاهزًا للاستخدام في منتجات Kayan الحقيقية.</p><div className="about-pills"><span>React + TypeScript</span><span>RTL by default</span><span>MIT Fluid Motion</span></div></section>
    </main><footer><span>© 2026 Kayan UI</span><span>Made with intention.</span></footer>
  </div>;
}

createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>);
