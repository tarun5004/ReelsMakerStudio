import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {At,Friend,Model,Sheet,T,ink,paper,green,sun} from './art';
const Cover=()=> <svg viewBox="0 0 540 960" width="100%" height="100%" style={{background:paper,fontFamily:'Arial,sans-serif'}}>
<T y={202} c={green} size={19}>AI EXPLAINED</T>
<T y={282} size={51}>Why does</T>
<T y={348} size={63}>ChatGPT</T>
<rect x={249} y={363} width={175} height={66} rx={16} fill={sun}/>
<T y={416} size={56}>need RAG?</T>
<At x={144} y={563} k={1.05}><Model t={0}/></At>
<At x={390} y={560}><Sheet name="New guide" detail="Unseen"/></At>
<path d="M240 560H310" stroke={ink} strokeDasharray="6 5" strokeWidth="3"/>
<At x={270} y={560}><circle r="27" fill={sun}/><T x={0} y={12} size={35}>?</T></At>
<At x={186} y={744}><Friend t={.5} on/></At><At x={351} y={744}><Friend b t={1} on={false}/></At>
<path d="M80 802H460" stroke={ink} strokeWidth="4"/>
</svg>;
registerRoot(()=> <Composition id="Cover" component={Cover} width={1080} height={1920} fps={30} durationInFrames={1}/>)
