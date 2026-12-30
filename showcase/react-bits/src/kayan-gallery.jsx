import React, { lazy, Suspense, useMemo } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Routes, Route, Link, Navigate, useParams } from 'react-router-dom';
import { Provider } from './components/setup/provider';
import ChakraScope from './components/setup/ChakraScope';
import Providers from './components/layout/Providers';
import { ActiveRouteProvider } from './components/context/ActiveRouteContext/ActiveRouteContext';
import Navbar from './components/landingnew/Navbar/Navbar';
import ComponentList from './components/common/ComponentList';
import BackToTopButton from './components/common/BackToTopButton';
import FavoritesPage from './pages/FavoritesPage';
import useNewSinceLastVisit from './hooks/useNewSinceLastVisit';
import { componentMetadata } from './constants/Information';
import { componentMap } from './constants/Components';
import items from './kayan-catalog.json';
import './styles.css';
import './css/sidebar.css';
import './css/category.css';
import './css/docs.css';
import './kayan-gallery.css';

const cats = { all: 'المكونات', animations: 'الحركات', backgrounds: 'الخلفيات', components: 'المكونات', micro: 'التفاعلات الدقيقة', 'text-animations': 'حركات النصوص' };
const categoryKey = { animations: 'Animations', backgrounds: 'Backgrounds', components: 'Components', micro: 'Micro', 'text-animations': 'TextAnimations' };
const catalog = Object.fromEntries(Object.entries(componentMetadata).map(([key, value]) => [key, { ...value, hidden: false }]));
const catalogKeys = Object.keys(catalog);
const cache = new Map();
class PreviewError extends React.Component {
  state = { error: false };
  static getDerivedStateFromError() { return { error: true }; }
  render() {
    return this.state.error ? <div role="alert">تعذر تشغيل المعاينة. <button onClick={() => location.reload()}>إعادة المحاولة</button></div> : this.props.children;
  }
}
function Gallery() {
  const { category } = useParams();
  const subset = useMemo(() => category ? Object.fromEntries(Object.entries(catalog).filter(([, value]) => value.category === categoryKey[category])) : catalog, [category]);
  const newSinceLastVisit = useNewSinceLastVisit(catalogKeys);
  return <><ComponentList title={cats[category] || cats.all} list={subset} hasFavoriteButton sorting="newest" showSortControl showCategoryFilter={!category} newSinceLastVisit={newSinceLastVisit} showDirectory /><BackToTopButton /></>;
}
function Detail() {
  const { category, subcategory } = useParams();
  const entry = items.find(x => x.id === subcategory && x.category === category);
  if (!entry || !componentMap[subcategory]) return <Navigate to="/" replace />;
  if (!cache.has(subcategory)) cache.set(subcategory, lazy(componentMap[subcategory]));
  const Demo = cache.get(subcategory);
  return <main className={`kayan-preview category-page category-${entry.category}`} dir="ltr">
    <header className="kayan-head"><Link to="/">العودة إلى المكونات</Link><h1>{entry.name.replace(/([a-z0-9])([A-Z])/g, '$1 $2')}</h1><p>{cats[entry.category]}</p></header>
    <PreviewError key={subcategory}><Suspense fallback={<p role="status">جارٍ تحميل المعاينة…</p>}><Demo key={subcategory} /></Suspense></PreviewError>
  </main>;
}
function Library() {
  return <><Navbar showDocs libraryMode /><div className="kayan-lab"><Routes>
    <Route path="/" element={<Gallery />} />
    <Route path="/get-started/index" element={<Gallery />} />
    <Route path="/c/:category" element={<Gallery />} />
    <Route path="/favorites" element={<FavoritesPage />} />
    <Route path="/c/:category/:subcategory" element={<Detail />} />
    <Route path="/:category/:subcategory" element={<Detail />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes></div></>;
}
createRoot(document.getElementById('root')).render(<Provider storageKey="kayan-showcase-mode" defaultTheme="light"><HashRouter><ActiveRouteProvider><Providers><ChakraScope><Library /></ChakraScope></Providers></ActiveRouteProvider></HashRouter></Provider>);
