import{a}from"./chunk-TKMRCO7S.js";import"./chunk-KDDHE5X5.js";import"./chunk-QSNDEBCD.js";import"./chunk-NBGIGTG7.js";import"./chunk-G55JLR6U.js";import"./chunk-Q6U2OFAR.js";import"./chunk-KOZSRTWO.js";import"./chunk-VPX3B7U4.js";import"./chunk-EJ7C2N5H.js";import"./chunk-3VSZV2L7.js";import"./chunk-PGIP7AY7.js";import"./chunk-DWKCZ22I.js";import"./chunk-KUD5ACAN.js";import"./chunk-COWVPAVQ.js";import"./chunk-7LYN5JXD.js";import"./chunk-G7YCLLYU.js";import"./chunk-C7UIXJ7H.js";import"./chunk-ZXG2OH7Y.js";import"./chunk-MDT4II6Z.js";import"./chunk-LMPTFCID.js";import"./chunk-7GM7OLFN.js";import"./chunk-6JR7EJKA.js";import"./chunk-ZU2LLIVL.js";import"./chunk-52LFQL22.js";import"./chunk-JRKR7IS2.js";import"./chunk-KM2TC6SM.js";import"./chunk-AQWXYRMB.js";import"./chunk-5IA7BNEI.js";import"./chunk-O4NY6YGS.js";import"./chunk-OSDD6Q6V.js";import{a as p,b as s}from"./chunk-JCJ7XCT3.js";import{c as r}from"./chunk-DCANE7XH.js";var i=r(p(),1);var e=r(s(),1),c={title:"Lab/CodeEditor",component:a,tags:["autodocs"],argTypes:{language:{control:"select",options:["typescript","javascript","json","html","css","python","bash","php","hack","yaml","markdown","plaintext"]},size:{control:"select",options:["sm","md"]},hasLineNumbers:{control:"boolean"},isReadOnly:{control:"boolean"}}},y=c,d=`function greet(name: string): string {
  const message = \`Hello, \${name}!\`;
  console.log(message);
  return message;
}`;function t(o){let[n,l]=(0,i.useState)(o.value??d);return(0,e.jsx)(a,{label:"Code editor",language:"typescript",hasLineNumbers:!0,...o,value:n,onChange:l})}var m={render:()=>(0,e.jsx)(t,{})},g={render:()=>(0,e.jsx)(t,{value:`{
  "name": "my-app",
  "version": "1.0.0",
  "settings": {
    "port": 3000,
    "debug": false
  }
}`,language:"json",hasLineNumbers:!0})},b={render:()=>(0,e.jsx)(t,{value:`def fibonacci(n: int) -> list[int]:
    """Generate Fibonacci sequence."""
    if n <= 0:
        return []
    fib = [0, 1]
    for i in range(2, n):
        fib.append(fib[-1] + fib[-2])
    return fib[:n]

result = fibonacci(10)
print(result)`,language:"python",hasLineNumbers:!0})},f={render:()=>(0,e.jsx)(t,{value:"",placeholder:"Type your code here...",language:"typescript"})},h={render:()=>(0,e.jsx)(t,{isReadOnly:!0,hasLineNumbers:!0})},S={render:()=>(0,e.jsx)(t,{value:Array.from({length:30},(o,n)=>`const line${n+1} = ${n+1};`).join(`
`),language:"typescript",hasLineNumbers:!0,maxHeight:200})},x={render:()=>(0,e.jsx)(t,{size:"sm",hasLineNumbers:!0})};export{m as Default,g as JSONEditor,b as PythonEditor,h as ReadOnly,x as SmallSize,S as WithMaxHeight,f as WithPlaceholder,y as default};
