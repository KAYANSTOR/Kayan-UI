import"./chunk-74YOYJ4Q.js";import{va as a,wa as h,xa as b}from"./chunk-TKMRCO7S.js";import{g as w,t as g,u as d,v as y}from"./chunk-KDDHE5X5.js";import"./chunk-QSNDEBCD.js";import"./chunk-NBGIGTG7.js";import"./chunk-G55JLR6U.js";import"./chunk-Q6U2OFAR.js";import"./chunk-KOZSRTWO.js";import"./chunk-VPX3B7U4.js";import"./chunk-EJ7C2N5H.js";import{J as S}from"./chunk-3VSZV2L7.js";import"./chunk-PGIP7AY7.js";import"./chunk-DWKCZ22I.js";import"./chunk-KUD5ACAN.js";import"./chunk-COWVPAVQ.js";import"./chunk-7LYN5JXD.js";import"./chunk-G7YCLLYU.js";import"./chunk-C7UIXJ7H.js";import"./chunk-ZXG2OH7Y.js";import"./chunk-MDT4II6Z.js";import{m as f}from"./chunk-LMPTFCID.js";import{F as n}from"./chunk-7GM7OLFN.js";import"./chunk-6JR7EJKA.js";import"./chunk-ZU2LLIVL.js";import"./chunk-52LFQL22.js";import"./chunk-JRKR7IS2.js";import"./chunk-KM2TC6SM.js";import"./chunk-AQWXYRMB.js";import"./chunk-5IA7BNEI.js";import"./chunk-O4NY6YGS.js";import"./chunk-OSDD6Q6V.js";import{a as V,b as x}from"./chunk-JCJ7XCT3.js";import{c as m}from"./chunk-DCANE7XH.js";var l=m(V(),1);var e=m(x(),1),L=`diff --git a/src/cart/total.ts b/src/cart/total.ts
index 4c1a2b7..9e0f3d1 100644
--- a/src/cart/total.ts
+++ b/src/cart/total.ts
@@ -1,16 +1,18 @@
 import type {CartItem} from './types';
+import {roundCurrency} from '../money';
 
 /**
- * Sum the price of every item in the cart.
+ * Sum the price of every item in the cart, applying the discount once
+ * after the subtotal so rounding errors do not compound per item.
  */
-export function cartTotal(items: CartItem[], discount = 0) {
-  let total = 0;
-  for (const item of items) {
-    total += item.price * item.quantity * (1 - discount);
-  }
-  return total;
+export function cartTotal(items: CartItem[], discount = 0): number {
+  const subtotal = items.reduce(
+    (sum, item) => sum + item.price * item.quantity,
+    0,
+  );
+  return roundCurrency(subtotal * (1 - discount));
 }
 
 export function isEmpty(items: CartItem[]) {
   return items.length === 0;
 }
@@ -40,7 +42,7 @@ export function formatTotal(total: number, currency: string) {
   const formatter = new Intl.NumberFormat(undefined, {
     style: 'currency',
     currency,
-    maximumFractionDigits: 3,
+    maximumFractionDigits: 2,
   });
   return formatter.format(total);
 }
diff --git a/src/money.ts b/src/money.ts
new file mode 100644
index 0000000..b3f1c2e
--- /dev/null
+++ b/src/money.ts
@@ -0,0 +1,4 @@
+/** Round to whole cents. */
+export function roundCurrency(value: number): number {
+  return Math.round(value * 100) / 100;
+}
diff --git a/src/cart/legacy.ts b/src/cart/legacyTotals.ts
similarity index 100%
rename from src/cart/legacy.ts
rename to src/cart/legacyTotals.ts
diff --git a/public/receipt.png b/public/receipt.png
index 1f2e3d4..5a6b7c8 100644
Binary files a/public/receipt.png and b/public/receipt.png differ
`,C=h(L),[T]=C,D={title:"Lab/DiffViewer",component:a,tags:["autodocs"],parameters:{layout:"padded"},args:{file:T},decorators:[t=>(0,e.jsx)("div",{style:{maxWidth:1080,padding:16},children:(0,e.jsx)(t,{})})]},H=D,O={},W={args:{viewMode:"split"}},v=h(`diff --git a/src/cart/discounts.ts b/src/cart/discounts.ts
--- a/src/cart/discounts.ts
+++ b/src/cart/discounts.ts
@@ -1,4 +1,4 @@
 import type {CartItem} from './types';
-export const discountFor = (item: CartItem, rules: ReadonlyArray<{sku: string; percent: number}>) => rules.find(rule => rule.sku === item.sku)?.percent ?? 0;
+export const discountFor = (item: CartItem, rules: ReadonlyArray<{sku: string; percent: number; expiresAt?: number}>) => rules.find(rule => rule.sku === item.sku && (rule.expiresAt == null || rule.expiresAt > Date.now()))?.percent ?? 0;
 
 export const NO_DISCOUNT = 0;
`)[0],B={args:{file:v,viewMode:"split",changeIndicator:"bars"},decorators:[t=>(0,e.jsx)("div",{style:{maxWidth:960},children:(0,e.jsx)(t,{})})]},E={args:{viewMode:"split",changeIndicator:"bars",inlineHighlight:"word",hasChangeBackground:!0,isWrapped:!1,hasLineNumbers:!0},argTypes:{viewMode:{control:"inline-radio",options:["unified","split"]},changeIndicator:{control:"inline-radio",options:["classic","bars","none"]},inlineHighlight:{control:"inline-radio",options:["word","char","none"]}}},$={args:{changeIndicator:"bars",hasChangeBackground:!1}},j={args:{inlineHighlight:"char"}},P={args:{viewMode:"split",isWrapped:!0},decorators:[t=>(0,e.jsx)("div",{style:{maxWidth:720},children:(0,e.jsx)(t,{})})]},z={args:{file:v,viewMode:"split",renderLineAnnotation:t=>t.side==="old"&&t.lineNumber===2?(0,e.jsx)(n,{type:"body",children:"\u0643\u0627\u0646 \u0627\u0644\u062E\u0635\u0645 \u0644\u0627 \u064A\u062A\u062D\u0642\u0642 \u0645\u0646 \u062A\u0627\u0631\u064A\u062E \u0627\u0644\u0627\u0646\u062A\u0647\u0627\u0621."}):t.side==="new"&&t.lineNumber===2?(0,e.jsx)(n,{type:"body",children:"\u062A\u062D\u0642\u0642 \u0645\u0646 \u062A\u0627\u0631\u064A\u062E \u0627\u0646\u062A\u0647\u0627\u0621 \u0627\u0644\u062E\u0635\u0645 \u0642\u0628\u0644 \u0627\u0644\u062F\u0645\u062C."}):null},decorators:[t=>(0,e.jsx)("div",{dir:"rtl",style:{maxWidth:960},children:(0,e.jsx)(t,{})})]},G={render:t=>(0,e.jsx)(d,{gap:3,children:C.map(r=>(0,e.jsx)(a,{...t,file:r},r.newPath??r.oldPath))})},U={args:{file:b({path:"config/flags.yaml",oldValue:["flags:","  checkout_v2: false","  dark_mode: true","  search_suggestions: false","  # owner: payments","  retries: 3"].join(`
`),newValue:["flags:","  checkout_v2: true","  dark_mode: true","  search_suggestions: false","  # owner: payments","  retries: 5","  timeout_ms: 2000"].join(`
`)})}},q={args:{file:b({path:"src/generated/schema.ts",oldValue:["// Generated file. Do not edit.",...Array.from({length:6e3},(t,r)=>`export const field${r} = 'v1-${r}';`),"export default {};"].join(`
`),newValue:["// Generated file. Do not edit.",...Array.from({length:6e3},(t,r)=>`export const field${r} = 'v2-${r}';`),"export default {};"].join(`
`)})}},J={render:t=>{let[r,u]=(0,l.useState)(!1),[p,s]=(0,l.useState)(!1);return(0,e.jsx)(a,{...t,isCollapsed:p,onCollapsedChange:s,headerEnd:(0,e.jsx)(S,{label:"Viewed",value:r,onChange:i=>{u(i),s(i)}})})}},K={render:t=>{let[r,u]=(0,l.useState)("unified"),[p,s]=(0,l.useState)([{id:1,side:"new",lineNumber:13}]);return(0,e.jsxs)(d,{gap:3,children:[(0,e.jsxs)(g,{gap:2,vAlign:"center",children:[(0,e.jsx)(y,{size:"fill",children:(0,e.jsx)(n,{type:"supporting",color:"secondary",children:"Click a line number to add a comment."})}),(0,e.jsx)(f,{label:r==="unified"?"Split view":"Unified view",variant:"secondary",onClick:()=>u(i=>i==="unified"?"split":"unified")})]}),(0,e.jsx)(a,{...t,viewMode:r,onLineNumberClick:i=>s(c=>[...c,{id:Date.now(),side:i.side,lineNumber:i.lineNumber}]),renderLineAnnotation:i=>{let c=p.filter(o=>o.side===i.side&&o.lineNumber===i.lineNumber);return c.length===0?null:(0,e.jsx)(d,{gap:2,children:c.map(o=>(0,e.jsx)(w,{children:(0,e.jsxs)(g,{gap:2,vAlign:"center",children:[(0,e.jsx)(y,{size:"fill",children:(0,e.jsx)(n,{children:`Comment on ${o.side} line ${o.lineNumber}`})}),(0,e.jsx)(f,{label:"Resolve",variant:"ghost",size:"sm",onClick:()=>s(k=>k.filter(I=>I.id!==o.id))})]})},o.id))})}})]})}},Q={args:{renderLineAnnotation:t=>t.side==="new"&&t.lineNumber===13?(0,e.jsx)(n,{type:"body",children:"Rounding once after the subtotal fixes the drift we saw on large carts, but it changes totals for carts that relied on per-item rounding. Before this lands, check the receipt snapshots, confirm the discount still applies to gift cards, and add a test with a 33% discount on three items so the rounding rule is pinned. If any partner integrations read the per-item totals, they need a heads-up as well."}):null}},X={args:{hasLineNumbers:!1,maxHeight:240}};export{j as CharacterHighlight,X as Compact,O as Default,E as DisplayOptions,U as FromTwoTexts,q as LargeChange,Q as LongComment,G as MultiFilePatch,$ as NoBackground,K as ReviewComments,z as RightToLeft,W as Split,B as SplitIndependentScroll,J as ViewedToggle,P as Wrapped,H as default};
