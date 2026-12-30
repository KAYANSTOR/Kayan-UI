import React,{lazy,Suspense,useMemo,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {HashRouter,Routes,Route,Link,useParams} from 'react-router-dom';
import {Provider} from './components/setup/provider';
import ChakraScope from './components/setup/ChakraScope';
import Providers from './components/layout/Providers';
import {ActiveRouteProvider} from './components/context/ActiveRouteContext/ActiveRouteContext';
import {componentMap} from './constants/Components';
import items from './kayan-catalog.json';
import './styles.css';
import './css/sidebar.css';
import './css/category.css';
import './css/docs.css';
import './kayan-gallery.css';
const cats={'all':'الكل','animations':'الحركات','backgrounds':'الخلفيات','components':'المكونات','micro':'التفاعلات الدقيقة','text-animations':'حركات النصوص'};
const cache=new Map();
class PreviewError extends React.Component{
  state={error:false};
  static getDerivedStateFromError(){return {error:true}}
  render(){return this.state.error?<div role="alert">تعذر تشغيل المعاينة. <button onClick={()=>location.reload()}>إعادة المحاولة</button></div>:this.props.children}
}
function Gallery(){
 const [query,setQuery]=useState(''),[category,setCategory]=useState('all');
 const filtered=useMemo(()=>items.filter(x=>(category==='all'||x.category===category)&&(`${x.name} ${x.id}`).toLowerCase().includes(query.toLowerCase())),[query,category]);
 return <><header className="kayan-head"><a href="/">العودة إلى Kayan-UI</a><h1>مختبر React Bits</h1><p>{items.length} مكونًا · معاينات مباشرة وكود المصدر</p></header><div className="kayan-tools"><input aria-label="البحث" placeholder="ابحث عن مكون" value={query} onChange={e=>setQuery(e.target.value)}/><nav aria-label="الفئات">{Object.entries(cats).map(([id,label])=><button key={id} aria-pressed={id===category} onClick={()=>setCategory(id)}>{label}</button>)}</nav></div><section className="kayan-grid">{filtered.map(item=><Link key={item.id} className="kayan-tile" to={`/${item.category}/${item.id}`}><strong dir="ltr">{item.name.replace(/([a-z])([A-Z])/g,'$1 $2')}</strong><small>{cats[item.category]}</small><span>فتح المعاينة والكود ←</span></Link>)}</section>{!filtered.length&&<p>لا توجد نتائج.</p>}</>
}
function Detail(){
 const {category,subcategory}=useParams();
 const entry=items.find(x=>x.id===subcategory&&x.category===category);
 if(!entry||!componentMap[subcategory])return <><p>المكون غير موجود.</p><Link to="/">العودة إلى المعرض</Link></>;
 if(!cache.has(subcategory))cache.set(subcategory,lazy(componentMap[subcategory]));
 const Demo=cache.get(subcategory);
 return <><header className="kayan-head"><Link to="/">العودة إلى المكونات</Link><h1 dir="ltr">{entry.name}</h1><p>{cats[entry.category]}</p></header><main className={`kayan-preview category-page category-${entry.category}`} dir="ltr"><PreviewError key={subcategory}><Suspense fallback={<p role="status">جارٍ تحميل المعاينة…</p>}><Demo key={subcategory}/></Suspense></PreviewError></main></>
}
createRoot(document.getElementById('root')).render(<Provider><HashRouter><ActiveRouteProvider><Providers><ChakraScope><div className="kayan-lab"><Routes><Route path="/" element={<Gallery/>}/><Route path="/:category/:subcategory" element={<Detail/>}/><Route path="*" element={<Gallery/>}/></Routes></div></ChakraScope></Providers></ActiveRouteProvider></HashRouter></Provider>);
