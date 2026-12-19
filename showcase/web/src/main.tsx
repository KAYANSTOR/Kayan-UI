import React, { useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import catalog from '../../../catalog/components.json';
import {
  KayanAdaptiveGrid, KayanButton, KayanCard, KayanField, KayanMetricCard,
  KayanSkeleton, KayanStatePanel, KayanSwipeConfirm,
  AreaMorph, Bot, CopyMorph, Dashboard, DonutMorph, DotGrid, IconMorph, icons,
  IslandToast, LineDots, LogoWipe, Mascot, MenuMorph, MorphButton, MorphDialog, MorphIsland, MorphLoader, Pet, PillTabs,
  ProgressRing, RankList, SegmentedPicker, SpringBars, SpringButton,
  SpringCalendar, SpringSwitch, SplashChoice, SplashDots, SplashShapes, ShapeMorph, StatCounter, TextReveal, WordCycle,
} from '../../../packages/web/src';
import { shapes } from '../../../packages/fluid-motion/src/index.ts';
import '../../../tokens/generated/kayan.css';
import '../../../packages/web/src/styles.css';
import '../../../packages/fluid-motion/theme.css';
import './app.css';

type CatalogItem = (typeof catalog.components)[number];
const fluidIds = new Set(catalog.components.filter((item) => item.id.startsWith('fluid-')).map((item) => item.id));
const webItems = catalog.components.filter((item) => item.platforms.includes('web'));

class PreviewBoundary extends React.Component<{ children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    if (this.state.failed) return <div className="preview-fallback"><strong>تعذر تشغيل هذه المعاينة</strong><small>المكوّن نفسه متاح من رابط المصدر</small></div>;
    return this.props.children;
  }
}

function FluidPreview({ id }: { id: string }) {
  const [toggled, setToggled] = useState(false);
  const [date, setDate] = useState<Date | null>(new Date());
  const [menuOpen, setMenuOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const dialogSource = useRef<HTMLButtonElement>(null);
  if (id === 'fluid-area-morph') return <AreaMorph label="الزيارات" values={[20, 34, 28, 52, 46, 70]} max={100} labels={['يناير', 'مارس', 'مايو']} />;
  if (id === 'fluid-bot') return <Bot state="talking" messages={[{ id: '1', from: 'bot', text: 'مرحبًا، كيف أساعدك اليوم؟' }, { id: '2', from: 'person', text: 'أرني آخر الطلبات' }]} name="مساعد Kayan" />;
  if (id === 'fluid-copy-morph') return <CopyMorph text="npm i @kayan-ui/fluid-motion" label="نسخ الأمر" doneLabel="تم النسخ" />;
  if (id === 'fluid-donut-morph') return <DonutMorph label="الزيارات" parts={[{ label: 'مباشر', value: 420 }, { label: 'بحث', value: 260 }, { label: 'إحالة', value: 180 }]} />;
  if (id === 'fluid-dot-grid') return <DotGrid label="النشاط" values={[2, 4, 1, 5, 3, 4, 5, 2, 1, 4, 3, 5]} summary="نشاط آخر ١٢ يومًا" />;
  if (id === 'fluid-icon-morph') return <IconMorph on={toggled} off={icons.menu} onIcon={icons.close} label="تبديل القائمة" onClick={() => setToggled(!toggled)} />;
  if (id === 'fluid-island-toast') return <IslandToast message={toggled ? 'تم الحفظ بنجاح' : null} />;
  if (id === 'fluid-line-dots') return <LineDots label="التسجيلات" values={[24, 38, 31, 56]} labels={['يناير', 'فبراير', 'مارس', 'أبريل']} max={100} />;
  if (id === 'fluid-shape-morph') return <ShapeMorph logo={shapes.circle} label="تحول الشكل" />;
  if (id === 'fluid-menu-morph') return <MenuMorph open={menuOpen} onOpenChange={setMenuOpen} title="Kayan" items={[{ label: 'الرئيسية', current: true }, { label: 'الطلبات' }, { label: 'الإعدادات' }]} label="القائمة" />;
  if (id === 'fluid-morph-button') return <MorphButton state={toggled ? 'done' : 'idle'} labels={{ idle: 'إرسال', done: 'تم الإرسال' }} onClick={() => setToggled(true)} />;
  if (id === 'fluid-morph-dialog') return <><button ref={dialogSource} className="demo-trigger" onClick={() => setDialogOpen(true)}>فتح الحوار</button><MorphDialog open={dialogOpen} onClose={() => setDialogOpen(false)} from={dialogSource.current}><h3>حوار متحرك</h3><button className="demo-trigger" onClick={() => setDialogOpen(false)}>إغلاق</button></MorphDialog></>;
  if (id === 'fluid-morph-loader') return <MorphLoader done={toggled} label="جارٍ التحميل" doneLabel="اكتمل التحميل" />;
  if (id === 'fluid-mascot') return <Mascot object="mug" mood={toggled ? 'happy' : 'curious'} follow label="مساعد Kayan" />;
  if (id === 'fluid-morph-island') return <MorphIsland label="إضافة سريعة"><p>محتوى يتوسع بحركة نابضة.</p></MorphIsland>;
  if (id === 'fluid-pet') return <Pet mood={toggled ? 'happy' : 'curious'} label="مساعد Kayan" />;
  if (id === 'fluid-pill-tabs') return <PillTabs label="صندوق الوارد" value={toggled ? 'all' : 'new'} onChange={() => setToggled(!toggled)} tabs={[{ value: 'new', label: 'جديد', count: 3 }, { value: 'all', label: 'الكل' }]} />;
  if (id === 'fluid-progress-ring') return <ProgressRing label="الهدف الشهري" value={73} />;
  if (id === 'fluid-rank-list') return <RankList label="المبيعات هذا الشهر" items={[{ id: 'ana', label: 'آنا', value: 610 }, { id: 'bruno', label: 'برونو', value: 560 }, { id: 'lina', label: 'لينا', value: 490 }]} />;
  if (id === 'fluid-segmented-picker') return <SegmentedPicker label="عرض" value={toggled ? 'active' : 'all'} onChange={() => setToggled(!toggled)} options={[{ value: 'all', label: 'الكل' }, { value: 'active', label: 'نشط' }, { value: 'done', label: 'مكتمل' }]} />;
  if (id === 'fluid-spring-bars') return <SpringBars label="الطلبات هذا الأسبوع" max={100} data={[{ label: 'السبت', value: 32 }, { label: 'الأحد', value: 48 }, { label: 'الإثنين', value: 72 }, { label: 'الثلاثاء', value: 56 }]} />;
  if (id === 'fluid-spring-calendar') return <SpringCalendar value={date} onChange={setDate} locale="ar" />;
  if (id === 'fluid-spring-button') return <SpringButton onClick={() => setToggled(!toggled)} pressed={toggled}>{toggled ? 'تم التفعيل' : 'تفاعل معي'}</SpringButton>;
  if (id === 'fluid-spring-switch') return <SpringSwitch label="الإشعارات" checked={toggled} onChange={setToggled} />;
  if (id === 'fluid-stat-counter') return <StatCounter label="عملية مكتملة" value={12480} previous={11020} />;
  if (id === 'fluid-text-reveal') return <TextReveal text="حركة هادئة، أثر واضح" />;
  if (id === 'fluid-word-cycle') return <WordCycle words={['مرن.', 'سريع.', 'واضح.']} />;
  if (id === 'fluid-dashboard') return <Dashboard title="لوحة Kayan" ranges={[{ id: 'week', label: 'أسبوع', stats: [{ label: 'الطلبات', value: 184 }, { label: 'الإيراد', value: 24560 }], trend: [20, 34, 28, 52, 46], bars: [{ label: 'س', value: 32 }, { label: 'ح', value: 48 }, { label: 'ن', value: 72 }], goal: { label: 'الهدف', value: 72, max: 100 }, leaders: [{ id: 'a', label: 'آنا', value: 610 }, { id: 'b', label: 'لينا', value: 490 }] }]} value="week" onChange={() => undefined} />;
  if (id === 'fluid-logo-wipe') return <LogoWipe logo={shapes.circle} view={toggled ? 'orders' : 'home'}><button className="demo-trigger" onClick={() => setToggled(!toggled)}>{toggled ? 'الطلبات' : 'الرئيسية'}</button></LogoWipe>;
  if (id === 'fluid-splash-choice') return <SplashChoice logo={shapes.circle} title="مصمم لـ" word="Kayan" finished options={[{ value: 'shops', label: 'المتاجر', word: 'المتاجر', shape: shapes.square }, { value: 'apps', label: 'التطبيقات', word: 'التطبيقات', shape: shapes.capsule }]} />;
  if (id === 'fluid-splash-shapes') return <SplashShapes logo={shapes.circle} title="Kayan" words={['يتحرك.', 'يتنفس.']} finished action="ابدأ الآن" />;
  if (id === 'fluid-splash-dots') return <SplashDots logo={shapes.circle} name="Kayan UI" finished />;
  return <div className="preview-fallback"><strong>معاينة غير مسجلة</strong><small>أضف هذا المكوّن إلى كتالوج المعاينات</small></div>;
}

function Preview({ id }: { id: string }) {
  if (id === 'button') return <KayanButton>حفظ التغييرات</KayanButton>;
  if (id === 'card') return <KayanCard variant="interactive"><strong>سطح تفاعلي</strong><p>مكوّن Kayan قابل لإعادة الاستخدام.</p></KayanCard>;
  if (id === 'field') return <KayanField label="البريد الإلكتروني" placeholder="name@example.com" />;
  if (id === 'metric-card') return <KayanMetricCard label="التوفر" value="99.98%" change="آخر ٣٠ يومًا" trend="positive" />;
  if (id === 'state-panel') return <KayanStatePanel state="success" title="تم الحفظ" description="اكتملت العملية بنجاح." />;
  if (id === 'skeleton') return <KayanSkeleton variant="card" />;
  if (id === 'swipe-confirm') return <KayanSwipeConfirm />;
  if (id === 'adaptive-grid') return <KayanAdaptiveGrid><KayanCard>واحد</KayanCard><KayanCard>اثنان</KayanCard></KayanAdaptiveGrid>;
  if (id === 'adaptive-navigation') return <KayanButton variant="outline">تنقل متكيف</KayanButton>;
  if (id === 'sheet') return <KayanButton variant="secondary">فتح اللوحة</KayanButton>;
  return fluidIds.has(id) ? <PreviewBoundary><FluidPreview id={id} /></PreviewBoundary> : <div className="generic-preview"><span className="generic-orbit" /><span>Kayan UI</span></div>;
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
