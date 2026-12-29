import React from 'react';
import {AbsoluteFill,Audio,Composition,Easing,registerRoot,spring,staticFile,useCurrentFrame,useVideoConfig} from 'remotion';
import {Museum,T,At,Book,Friend,Model,Sheet,Arrow,ink,green,red,paper,blue,sun} from './art';
import scenes from './scenes.json';
const ease=Easing.bezier(.25,.8,.28,1);
const clamp=(x:number)=>Math.min(1,Math.max(0,x));
const time=(s:number,n=0)=>scenes[s].actions[n].at;
const Lens=()=><g stroke={ink} strokeWidth="8"><circle r="38" fill="#BCEEF7" fillOpacity=".55"/><path d="M29 29l35 35" strokeWidth="14" strokeLinecap="round"/></g>
function Lesson(){
const f=useCurrentFrame(),t=f/30,{width,height}=useVideoConfig(),wide=width>height;
const i=Math.max(0,scenes.findLastIndex(s=>s.start<=t)),s=scenes[i],cap=s.captions.find(c=>c.end>t)??s.captions.at(-1)!;
const e=(start:number,len=.6)=>ease(clamp((t-start)/len)),pop=(a:number)=>spring({frame:Math.max(0,(t-a)*30),fps:30,config:{damping:15,stiffness:135}});
const wrong=e(time(11)),recap=t>=time(11,2),search=e(time(7,1)),answer=e(time(8)+.65),open=e(time(6)),highlight=e(time(9)),pass=e(time(7,2)),combined=e(time(7,3)),model=e(time(7,4));
const title=recap?'How RAG works':i===5&&t>=time(5,1)?'Search beyond memory':s.title;
const lines=cap.text.split(' ');let split=lines.length;
if(cap.text.length>23){split=1;for(let j=2;j<lines.length;j++)if(Math.abs(lines.slice(0,j).join(' ').length-cap.text.length/2)<Math.abs(lines.slice(0,split).join(' ').length-cap.text.length/2))split=j}
const active=t<s.end&&s.words.some(w=>t>=w.at&&t<w.at+.42);
const faces=<><At x={146} y={650} k={.96}><Friend t={t} on={active&&s.speaker==='A'}/></At><At x={374} y={650} k={.96}><Friend b t={t} on={active&&s.speaker==='B'}/></At><path d="M47 708H473" stroke={ink} strokeWidth="3"/>
<g fill={s.speaker==='A'?blue:green}>{[0,1,2,3,4].map(x=><rect key={x} x={230+x*14} y={654-(active?6+Math.sin(t*12+x)*6:2)} width="7" height={active?14+Math.sin(t*12+x)*12:4} rx="3"/>)}</g>
<T y={split===lines.length?767:750} size={26} c={ink}>{lines.slice(0,split).join(' ')}</T><T y={784} size={26}>{lines.slice(split).join(' ')}</T></>;
return <AbsoluteFill style={{background:paper}}><Audio src={staticFile('rag.wav')}/><svg width="100%" height="100%" viewBox={wide?'0 0 1024 576':'0 0 540 960'} fontFamily="Arial,sans-serif">
<g transform={wide?'translate(0 -54) scale(1.08)':''}>
<path d="M56 110H464" stroke="#D8D9CE" strokeWidth="4"/><path d={`M56 110h${408*t/scenes.at(-1)!.until}`} stroke={green} strokeWidth="4"/>
<T x={130} y={95} size={16} c={green}>AI EXPLAINED</T><T x={417} y={95} size={16}>{String(i+1).padStart(2,'0')} / 12</T>
<T y={177} size={title.length>19?32:39}>{title}</T>
<g transform={`translate(0 ${([2,3,5,8,9,10,11].includes(i)?0:12)*(1-e(s.start,.38))})`}>
{i===0&&<><At x={142} y={373} k={1.05}><Model t={t}/></At><At x={382} y={370} k={.95}><Sheet name="New guide" detail="Unseen" color={blue}/></At><path d="M230 368h78" stroke={ink} strokeDasharray="6 5" strokeWidth="3"/><At x={267} y={363} k={pop(time(0))}><circle r="26" fill={sun}/><T x={0} y={12} size={35}>?</T></At><T y={527}>Can it answer from memory?</T></>}
{i>=1&&i<=3&&<><At x={147} y={340} k={1.24}><Friend on={i===2} t={t}/></At><At x={145} y={485} k={.70}><Book p={0}/></At>
<At x={365} y={360} k={1.22}><rect x="-72" y="-81" width="146" height="166" rx="6" fill="#DEDCCE"/><rect x="-77" y="-87" width="146" height="166" rx="6" stroke={ink} strokeWidth="3" fill="white"/><T x={-3} y={-52} size={19} c={blue}>EXAM · 01</T><At x={-4} y={14} k={.8*e(5.5)}><Museum/></At></At>
{t>=time(1)&&<g opacity={e(time(1))}><T y={235} size={22}>When does the museum close?</T><rect x="264" y="482" rx="21" width="202" height="57" fill={i===3&&t>=time(3)?ink:sun}/><T x={365} y={520} size={27} c={t>=time(3)?'white':ink}>{t<time(2)?'…':t<time(3)?'5 PM?':'5 PM.'}</T></g>}
{t>=scenes[3].words[11].at&&<T y={568} c={red} size={19}>No source checked</T>}</>}
{(i===4||i===5&&t<time(5,1)||i===6||i===7&&t<time(7))&&<>
<At x={260} y={374} k={1.45}><Book p={open}/></At>
{i===4&&<At x={313} y={390} k={pop(time(4))}><Lens/></At>}
{i===5&&<g opacity={e(time(5))}><T y={249} size={26} c={blue}>Retrieval-augmented</T><T y={532} size={29}>generation</T></g>}
{i>=6&&<T y={535} c={green}>Check the source</T>}</>}
{(i===5&&t>=time(5,1)||i===7&&t>=time(7)&&pass<1)&&<g opacity={1-pass}>
<T y={252} size={23}>{i===5?'External knowledge':'Museum closing time?'}</T>
{i===7&&<Arrow x={260} y={264} d={61} angle={90} p={e(time(7))*(1-.14*search)}/>}
{['Café','Museum','Parking'].map((x,j)=><At key={x} x={119+j*141} y={425-(j===1?9*search:0)} k={.82+(j===1?.16*search:0)}><Sheet name={x} detail={j===1?'6 PM':j===0?'4 PM':'8 PM'} color={j===1&&search?green:ink}/></At>)}
<At x={115+145*e(i===5?time(5,1):time(7),1.55)+(i===5?141*(e(24.1,1.5)-e(26,1.2)):0)} y={369+Math.sin(t*4)*5} k={.72*(1-search)}><Lens/></At>
<T y={551} size={21} c={green}>{search?'Relevant guide selected':'Search the collection'}</T></g>}
{pass>0&&!recap&&<g opacity={pass}>
<rect x={64} y={220} width={392} height={102} rx={16} fill={wrong?'#FFE0CE':'#D9F2E9'}/>
<T y={260} size={22} c={wrong?red:green}>{wrong?'Old guide · closes at 5 PM':'Museum guide · closes at 6 PM'}</T>
<g opacity={combined}><T y={299} c={blue} size={21}>+ When does the museum close?</T></g>
{model<1&&<At x={260} y={437-18*Math.sin(pass*Math.PI)} k={.93*(1-model)}><Sheet name="Museum" detail="6 PM"/></At>}
<Arrow x={260-111*answer} y={328} angle={90} d={46} p={model} c={wrong?red:green}/>
<At x={260-111*answer} y={455} k={.86*model}><Model t={t}/></At>
<Arrow x={335-111*answer} y={453} d={61} p={answer} c={wrong?red:green}/>
<g opacity={clamp((answer-.85)*7)}><At x={380} y={457}><rect x="-81" y="-47" width="162" height="94" rx="18" fill={wrong?red:highlight?green:ink}/><T x={0} y={-12} size={17} c="white">ANSWER</T><T x={0} y={25} size={31} c="white">{t>=time(11,1)?'5 PM':wrong?'…':'6 PM'}</T></At></g>
<T y={559} size={21} c={wrong?red:green}>{wrong?'Outdated evidence':t>=time(10)?'What if the guide is old?':highlight?'Matches the guide':answer?'Uses the passage':combined?'Question + context':'Extract the passage'}</T></g>}
{recap&&['Question','Retrieve','Add context','Generate'].map((x,j)=><g key={x} opacity={e(time(11,2)+j*.09,.32)}><circle cx="116" cy={265+83*j} r="26" fill={j===0?blue:green}/><T x={116} y={274+83*j} c="white">{j+1}</T><T x={294} y={275+83*j} size={31}>{x}</T>{j<3&&<Arrow x={116} y={296+j*83} d={21} p={1} angle={90} c={green}/>}</g>)}
</g></g><g transform={wide?'translate(477 -466)':''}>{faces}</g></svg></AbsoluteFill>}
const Root=()=> <>{['Rag','RagWide'].map((id,j)=><Composition key={id} id={id} component={Lesson} width={j?1920:1080} height={j?1080:1920} fps={30} durationInFrames={Math.ceil(scenes.at(-1)!.until*30)}/>)}</>;
registerRoot(Root)
