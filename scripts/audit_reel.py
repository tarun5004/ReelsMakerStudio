import subprocess as sp,json,re,sys
from pathlib import Path
p=Path(sys.argv[1])
d=json.loads(Path('src/scenes.json').read_text())
v,a=json.loads(sp.check_output(['ffprobe','-v','error','-show_streams','-of','json',p]))['streams']
assert v['codec_name']=='h264' and a['codec_name']=='aac' and v['r_frame_rate']=='30/1'
assert int(v['nb_frames'])==round(float(v['duration'])*30)
assert abs(float(a['duration'])-d[-1]['until'])<.08
assert abs(float(a['duration'])-float(v['duration']))<.08
caps=[c for r in d for c in r['captions']]
assert all(0<c['end']-c['at'] and c['end']==n['at'] for c,n in zip(caps,caps[1:]))
assert ' '.join(c['text'] for c in caps)==' '.join(s['text'] for s in d)
assert [c['text'] for c in caps]==Path('rag/captions.srt').read_text().strip().splitlines()[2::4]
print(v['width'],v['height'],v['duration'],a['duration'],len(caps),min(c['end']-c['at'] for c in caps))
log=sp.run(['ffmpeg','-xerror','-i',p,'-vf','blackdetect=d=0.03:pix_th=0.04','-af','ebur128=peak=true','-f','null','-'],stderr=sp.PIPE,text=True,check=True).stderr
assert 'black_start' not in log
print(log.split('Summary:')[-1][:360])
def sheet(name,frames,w,cols):
 select='+'.join('eq(n\\,%s)'%n for n in sorted(set(frames)))
 sp.run(['ffmpeg','-y','-loglevel','error','-i',p,'-vf',f'select={select},scale={w}:-2,tile={cols}x{(len(frames)+cols-1)//cols}:padding=2','-frames:v','1','rag/'+name+'.jpg'],check=True)
sheet('review',[round(t*30) for t in [2,6,9,11.5,15.9,17.9,21,25,29.6,31.7,33.6,35.9,38.3,40.6,43,45,48,49.4,50.9,52]],188,5)
sheet('cuts',[round(s['start']*30)+n for s in d[1:] for n in [-1,0,1]],100,9)
