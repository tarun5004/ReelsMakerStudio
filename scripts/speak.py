from pathlib import Path
import numpy as np, wave, hashlib, json,sys,subprocess
from kokoro_onnx import Kokoro
from hinglish import dialogue
from research import research
folder=Path(sys.argv[1])
speed=float(sys.argv[2])
english="--english" in sys.argv[3:]
research(folder)
lines=dialogue((folder/"script.txt").read_text(),english)
k=Kokoro('speech/kokoro-v1.0.int8.onnx','speech/voices-v1.0.bin')
rate=24000
parts=[];rows=[];pos=0
for who,text,native in lines:
 lang='en-us' if english else 'hi'
 voices={'A':'am_puck','B':'af_heart'} if english else {'A':'hm_omega','B':'hf_alpha'}
 voice=voices[who]
 phrase=native.replace('retrieval-augmented','retrieval augmented')
 key=hashlib.sha256(str((voice,phrase,speed)).encode()).hexdigest()
 cache=Path('speech')/(key+'.npy')
 if not cache.exists():
    x,sr=k.create(phrase.replace('RAG','rag').replace('ChatGPT','Chat G P T'),voice=voice,speed=speed,lang=lang)
    assert sr==rate
    np.save(cache,x)
 x=np.load(cache)
 edges=np.flatnonzero(abs(x)>.009)
 x=x[max(0,edges[0]-1000):edges[-1]+2000]
 x=x*min(.09/np.sqrt(np.mean(x*x)),.94/abs(x).max())
 rows.append(dict(speaker=who,text=text,language=lang,voice=voice,start=pos/rate,end=(pos+len(x))/rate))
 pause=round(rate*(.24 if text.endswith('?') else .16))
 parts.extend([x,np.zeros(pause)])
 pos+=len(x)+pause
 print(text[:15],round(pos/rate,2),flush=True)
parts.append(np.zeros(12000))
with wave.open(str(folder/'raw.wav'),'wb') as w:
 w.setparams((1,2,rate,0,'NONE','NONE'));w.writeframes((np.concatenate(parts)*32767).astype('<i2').tobytes())
(folder/'transcript.txt').write_text(''.join(f"{r['speaker']}: {r['text']}\n" for r in rows))
(folder/'turns.json').write_text(json.dumps(rows))
subprocess.run(['ffmpeg','-loglevel','error','-y','-i',folder/'raw.wav','-af','loudnorm=I=-16:TP=-2:LRA=8','-ar','48000',folder/'voice.wav'],check=True)
