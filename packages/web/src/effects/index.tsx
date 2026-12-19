import React from 'react';
export function KayanGlass({children,className=''}:{children:React.ReactNode;className?:string}){return <div className={`kayan-glass ${className}`}>{children}</div>}
export function KayanGlow({children,className='',tone='primary'}:{children:React.ReactNode;className?:string;tone?:'primary'|'accent'|'success'}){return <div className={`kayan-glow kayan-glow--${tone} ${className}`}>{children}</div>}
export function KayanGradient({children,className=''}:{children:React.ReactNode;className?:string}){return <div className={`kayan-gradient ${className}`}>{children}</div>}
export function KayanMesh({children,className=''}:{children:React.ReactNode;className?:string}){return <div className={`kayan-mesh ${className}`}>{children}</div>}
export function KayanAnimatedBorder({children,className=''}:{children:React.ReactNode;className?:string}){return <div className={`kayan-animated-border ${className}`}><div>{children}</div></div>}
export function KayanTilt({children,className=''}:{children:React.ReactNode;className?:string}){return <div className={`kayan-tilt ${className}`}>{children}</div>}
