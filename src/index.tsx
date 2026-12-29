import React from 'react';
import {registerRoot,Composition,AbsoluteFill,Audio,OffthreadVideo,staticFile,useCurrentFrame,useVideoConfig,spring} from 'remotion';
import input from './input.json';
import board from './board.json';
const mint='#62E5BD',gold='#FFBF70';
const Flow=({frame}:{frame:number})=><svg viewBox="0 0 900 380" width="100%">
{board.nodes.map((name,i)=><g key={i} transform={`translate(${i*650+10} 75)`}>
<rect width="230" height="230" rx="34" fill="#213141"/>
<g stroke="#edf4fa" strokeWidth="6" fill="none" transform="translate(59 41)">
<rect width="112" height="83" rx="10"/><path d={i?'M0 28H112M0 56H112M14 14h12M14 42h12M14 70h12':'M0 24H112M12 12h7m8 0h7M43 43L74 60L56 65L50 78Z'}/></g>
<text x="115" y="186" fontSize="39" textAnchor="middle" fill="white">{name}</text></g>)}
{board.events.map(({label,word,reverse},i)=>{
const age=frame-input.words[word].start*30;
if(age<0)return null;
const p=Math.min(1,age/23),color=reverse?gold:mint,y=155+i*115,x=reverse?640:260,d=reverse?-1:1;
return <g key={word} fill={color}><text x="450" y={y-28} fontSize="35" textAnchor="middle">{label}</text>
<path d={`M${x} ${y}h${d*380}`} stroke={color} strokeWidth="6" strokeDasharray="380" strokeDashoffset={380*(1-p)}/>
<path transform={`translate(${x+d*380*p} ${y}) scale(${d} 1)`} d="M0 0l-24 -15v30Z"/></g>})}</svg>;
const Lesson=()=>{
if(input.id!==board.id)throw Error('Create a verified board for this recording first.');
const f=useCurrentFrame(),{width,height,fps}=useVideoConfig(),s=height>width,unit=s?1:.83;
const index=Math.max(0,input.words.findLastIndex(w=>w.start<=f/fps));
let first=0;
for(let j=0;j<index;j++) if(j-first===3 || /[.!?]$/.test(input.words[j].text)) first=j+1;
let end=first+1;
while(end<first+4 && end<input.words.length && !/[.!?]$/.test(input.words[end-1].text)) end++;
return <AbsoluteFill style={{background:'#101B28',color:'#F4F7FA',fontFamily:'Arial, sans-serif',fontWeight:700}}>
<Audio src={staticFile('active/voice.wav')}/>
{input.video&&<OffthreadVideo muted src={staticFile('active/camera.mp4')} style={{position:'absolute',bottom:0,right:0,width:s?'100%':'45%',height:s?'47%':'100%',objectFit:'cover'}}/>}
<div style={{position:'absolute',left:'8%',width:s?'81%':input.video?'44%':'76%',top:s?input.video?'8%':'18%':'10%'}}>
<div style={{color:mint,fontSize:34*unit,letterSpacing:6}}>{board.section}</div>
<div style={{fontSize:76*unit,lineHeight:1.08,marginTop:34,letterSpacing:-2,transform:`translateY(${30*(1-spring({frame:f,fps}))}px)`}}>{board.title}</div>
<div style={{marginTop:s&&!input.video?115:22,maxWidth:1000}}><Flow frame={f}/></div></div>
<div style={{position:'absolute',bottom:s?'22%':'9%',left:'8%',width:'81%',fontSize:58*unit,textAlign:'center',lineHeight:1.35}}>
<span style={{background:'#101B28',padding:12}}>{input.words.slice(first,end).map((w,i)=><span key={i} style={{color:i+first===index?mint:'white'}}>{w.text} </span>)}</span></div></AbsoluteFill>};
const Root=()=> <>{['Short','Wide'].map((id,i)=><Composition key={id} id={id} component={Lesson} width={i?1920:1080} height={i?1080:1920} fps={30} durationInFrames={Math.ceil(input.duration*30)}/>)}</>;
registerRoot(Root);
