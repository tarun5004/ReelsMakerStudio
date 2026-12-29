from faster_whisper import WhisperModel
from faster_whisper.audio import decode_audio
from faster_whisper.tokenizer import Tokenizer
import json,sys
from pathlib import Path
folder=Path(sys.argv[1])
m=WhisperModel('model',device='cpu',compute_type='int8',cpu_threads=2)
a=decode_audio(str(folder/'voice.wav'))
rows=json.loads((folder/'turns.json').read_text())
t=Tokenizer(m.hf_tokenizer,True,'transcribe','hi' if rows[0].get('language')=='hi' else 'en')
def stamp(x):
 n=round(1000*x)
 return f'{n//3600000:02}:{n//60000%60:02}:{n//1000%60:02},{n%1000:03}'
subs=[]
for i,r in enumerate(rows):
 start,end=r['start'],r['end']
 assert end-start<29
 audio=a[round(start*16000):round(end*16000)]
 enc=m.encode(m.feature_extractor(audio)[:,:3000])
 alignment=m.find_alignment(t,[t.encode(' '+r['text'])],enc,len(audio)//160)[0]
 words=[]
 for el in alignment:
    if words and not el['word'].startswith(' '):words[-1]['word']+=el['word']
    else:words.append(dict(word=el['word'].strip(),at=round(start+float(el['start']),3)))
 assert ' '.join(x['word'] for x in words)==r['text']
 words[0]['at']=start
 r['words']=words
 r['until']=rows[i+1]['start'] if i+1<len(rows) else len(a)/16000
 r['captions']=[]
 p=0
 while p<len(words):
    q=p+1
    while q<len(words) and q-p<5 and len(' '.join(x['word'] for x in words[p:q+1]))<=31 and words[q-1]['word'][-1] not in '.?!,': q+=1
    # Avoid flashing an isolated last word before punctuation.
    if q<len(words) and q-p>2 and (len(words)-q==1 or words[q]['word'][-1] in '.?!,') and words[q-1]['word'][-1] not in '.?!,':
        q-=1
    while q<len(words) and words[q]['at']<=words[p]['at']:
        q+=1
    z=words[q]['at'] if q<len(words) else r['until']
    line=' '.join(x['word'] for x in words[p:q])
    r['captions'].append(dict(at=words[p]['at'],end=z,text=line))
    subs.append(f"{len(subs)+1}\n{stamp(words[p]['at'])} --> {stamp(z)}\n{line}\n")
    p=q
 print(i,' '.join(f"{x['word']}:{x['at']:.1f}" for x in words))
(folder/'aligned.json').write_text(json.dumps(rows,indent=2))
(folder/'captions.srt').write_text('\n'.join(subs))
