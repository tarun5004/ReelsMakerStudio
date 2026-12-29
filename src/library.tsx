import React from 'react';
import {At,Arrow,T,ink,blue,green,paper} from './art';
export const themes={
 minimal:[paper,ink,blue,green],isometric:['#F0F4FF',ink,'#5744B1',green],
 developer:['#121C26','#F7FAFF','#A8B8FF','#63E6BA'],friends:[paper,ink,blue,green],
 editorial:['#FFF3D6','#222222','#A83416','#2648AA']
};
export const paths={
 http:['Client','API','Client'],gateway:['App','Gateway','Service'],balance:['Request','Balancer','Replica B'],
 jwt:['Refresh','Validate','New pair'],cache:['App','Redis','Hit'],miss:['Redis miss','Database','Fill cache'],
 index:['Key','Index','Row'],queue:['Producer','Queue','Worker'],docker:['Image','Run','Container'],
 kubernetes:['Service','Pod','Container'],cloud:['Edge','Service','Storage'],services:['Orders','Events','Billing'],
 rag:['Query','Retrieve','Context','Generate'],vector:['Text','Embed','Neighbors'],agent:['Plan','Tool','Observe'],
 langchain:['Prompt','Model','Parser'],langgraph:['State','Route','Next node'],generate:['Context','Model','Tokens']
};
type Theme=keyof typeof themes;
const prog=(t:number)=>Math.max(0,Math.min(t*2,1));
export function Pipeline({nodes,cues,t,theme='minimal'}:{nodes:string[],cues:number[],t:number,theme?:Theme}){
const [bg,fg,a,b]=themes[theme];
return <g>{nodes.map((n,j)=><At key={j} x={260} y={232+j*100}>
<g opacity={prog(t-cues[j])}>{j>0&&<Arrow angle={90} x={0} y={-70} d={34} p={prog(t-cues[j])} c={a}/>}
{theme==='isometric'&&<path d="M-104 0l104 -41 104 41v12L0 53l-104 -41Z" fill={a} opacity=".28"/>}
<rect x="-87" y="-23" width="174" height="46" rx="14" fill={bg} stroke={j%2?b:a} strokeWidth="3"/><T y={8} x={0} c={fg}>{n}</T></g></At>)}</g>
}
export function Traffic({kind,t,cues}:{kind:'polling'|'SSE'|'WebSocket',t:number,cues:number[]}){
return <g><T x={106} y={231}>Client</T><T x={410} y={231}>Server</T>
{kind!=='polling'&&<path d="M108 249H410" stroke={green} opacity={prog(t-cues[0])} strokeWidth="6"/>}
{cues.map((v,i)=>{const back=kind==='SSE'?i>0:i%2===1;return <Arrow key={i} x={back?407:110} y={280+i*44} d={297} angle={back?180:0} p={prog(t-v)} c={back?green:blue}/>})}</g>}
export function Trace({rows,t,terminal=false}:{rows:{code:string,at:number}[],t:number,terminal?:boolean}){
return <g fontFamily="monospace">{rows.map(({code,at},i)=><g key={i} opacity={prog(t-at)}><rect x="45" y={221+i*41} width="425" height="40" fill={t<(rows[i+1]?.at??Infinity)?'#233F54':'#121C26'}/><text x="57" y={247+i*41} fill="white" fontSize="17"><tspan fill="#63E6BA">{terminal?'$ ':i+1+' '}</tspan>{code.slice(0,Math.floor((t-at)*40))}</text></g>)}</g>}
export function ArrayScan({values,index}:{values:number[],index:number}){
return <g>{values.map((v,j)=><At key={j} x={260+59*(j-(values.length-1)/2)} y={393}><circle r="26" fill={index===j?blue:ink}/><T x={0} y={8} c="white">{v}</T>{index===j&&<Arrow x={0} y={-81} d={44} angle={90} p={1}/>}</At>)}</g>}
export const Counter=({from,to,p}:{from:number,to:number,p:number})=><T y={393} size={68}>{Math.round(from+(to-from)*p)}</T>;
