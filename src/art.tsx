import React from 'react';
export const ink='#192D36',blue='#3554C7',green='#00765E',red='#B64126',paper='#FAF8F1',sun='#FFD16B';
export function T({x=260,y,size=22,c=ink,children,weight=700}:{x?:number,y:number,size?:number,c?:string,children:React.ReactNode,weight?:number}){
return <text x={x} y={y} textAnchor="middle" fontSize={size} fill={c} fontWeight={weight}>{children}</text>}
export const At=({x,y,k=1,children}:{x:number,y:number,k?:number,children:React.ReactNode})=><g transform={`translate(${x} ${y}) scale(${k})`}>{children}</g>
export function Friend({b=false,t,on}:{b?:boolean,t:number,on:boolean}){
const skin=b?'#BA7149':'#F3AE74',blink=(t+(b?.3:1))%3.7<.13,dy=on?Math.sin(t*5)*2:0;
return <g stroke={ink} strokeWidth="3.5" strokeLinejoin="round">
<path d="M-58 57Q-58 14 0 16Q58 14 58 57Z" fill={b?'#66CDB1':'#8297FA'}/>
<path d="M-17 21L0 40L17 21" fill="white"/>
<g transform={`translate(${b?-3:3} ${dy}) rotate(${on?Math.sin(t*3)*3:0})`}>
{b&&<path d="M-44 21Q-66 -80 0 -70Q58 -75 48 20L30 26H-30Z" fill={ink}/>}
<rect x="-38" y="-52" width="76" height="80" rx="33" fill={skin}/>
{b?<path d="M-40 -9Q-55 -65 0 -65T40 -5Q17 -15 2 -42Q-9 -20 -40 -9Z" fill={ink}/>:<path d="M-37 -12Q-65 -40 -39 -49Q-45 -69 -18 -62Q-3 -81 14 -64Q46 -70 41 -42Q24 -26 -26 -35Z" fill={ink}/>}
{[-15,15].map(x=><g key={x}><path d={`M${x-6} ${on?-23:-20}q6 -4 12 0`} fill="none"/><ellipse cx={x+(b?-3:3)} cy="-8" rx="2" ry={blink?0:4} fill={ink}/>{b&&<circle cx={x} cy="-7" r="13" fill="none"/>}</g>)}
{b&&<path d="M-2 -7h4"/>}
<path d={`M-9 8Q0 12 9 8Q0 ${on?19+6*Math.sin(22*t):16} -9 8Z`} fill={on?'white':ink}/>
</g></g>}
export function Sheet({name,color=green,detail}:{name:string,color?:string,detail:string}){
return <g><rect x="-65" y="-78" width="138" height="170" rx="10" fill={ink} opacity=".12"/>
<path d="M-69 -84H39L69 -54V84H-69Z" stroke={ink} strokeWidth="3" fill="white" strokeLinejoin="round"/>
<path d="M39 -84V-54H69" fill={sun} stroke={ink} strokeWidth="3"/>
<path d="M-46 -55h38M-46 -40h66" stroke={color} strokeWidth="6"/>
<T x={0} y={-4} size={18}>{name}</T><rect x="-58" y="12" width="116" height="43" rx="5" fill={color}/><T x={0} y={41} c="white" size={21}>{detail}</T></g>}
export function Model({t}:{t:number}){return <g stroke={ink} strokeWidth="3">
{[-48,-24,0,24,48].map(n=><path key={n} d={`M${n} -80v160M-80 ${n}h160`} strokeWidth="7"/>)}
<rect x="-66" y="-66" width="132" height="132" rx="20" fill={ink}/><rect x="-66" y="-73" width="132" height="132" rx="20" fill="#D8E1FF"/>
{[0,1,2].map(i=><ellipse key={i} rx="37" ry="15" cy="-20" transform={`rotate(${i*60+t*12} 0 -20)`} stroke={blue} fill="none"/>)}
<g stroke="none"><T x={0} y={37} size={21}>MODEL</T></g></g>}
export function Arrow({x,y,d,p,c=blue,angle=0}:{x:number,y:number,d:number,p:number,c?:string,angle?:number}){
return <g transform={`translate(${x} ${y}) rotate(${angle})`} opacity={Math.min(1,p*8)}><path d={`M0 0H${d*p}`} strokeWidth="4" stroke={c}/><path transform={`translate(${d*p} 0)`} d="M-11 -9L3 0L-11 9" stroke={c} strokeWidth="4" fill="none"/><circle cx={d*p*p} r="6" fill={c}/></g>}
export function Book({p}:{p:number}){return <g stroke={ink} strokeWidth="3" strokeLinejoin="round">
<g transform={`translate(${-62*(1-p)} 0)`}>
<path d="M0 66H130V-68H0Z" fill={green}/>
<path d="M0 59Q46 42 120 54V-74Q44 -84 0 -64Z" fill="white"/>
{[0,1,2,3].map(n=><path key={n} d={`M22 ${n*22-38}h75`} stroke={n===2?green:'#ABB5BA'} strokeWidth="7"/>)}
<g transform={`scale(${1-2*p} 1)`}><path d="M0 59Q46 42 120 54V-74Q44 -84 0 -64Z" fill={p<.5?blue:'white'}/><path d="M24 -35h70M24 -15h52M24 5h65" stroke={p<.5?sun:green} strokeWidth="7"/></g></g></g>}
export function Museum(){
return <g stroke={ink} strokeWidth="3.5" strokeLinejoin="round"><path d="M-73 -23L0 -65L73 -23Z" fill={sun}/><circle cy="-39" r="8" fill="white"/>{[-50,-17,17,50].map(x=><rect key={x} x={x-8} y="-22" width="16" height="65" fill="#C4D4FC"/>)}<path d="M-65 43H65V53H76V64H-76V53H-65Z" fill="white"/></g>}
