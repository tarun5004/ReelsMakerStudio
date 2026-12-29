import json,sys,subprocess,re
from pathlib import Path
data=json.loads(Path('src/input.json').read_text())
board=json.loads(Path('src/board.json').read_text())
assert data['id']==board['id']
assert len(board['nodes'])==2 and len(board['events'])<=2
for e in board['events']:
    assert 0<=e['word']<len(data['words'])
    assert data['words'][e['word']]['start']+.77<data['duration']
for name in sys.argv[1:]:
    streams=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_streams','-of','json',name]))['streams']
    v,a=streams
    assert v['codec_name']=='h264' and a['codec_name']=='aac' and v['r_frame_rate']=='30/1'
    assert sorted([v['width'],v['height']]) in ([432,768],[1080,1920])
    assert abs(float(v['duration'])-float(a['duration']))<.08
    assert abs(float(v['duration'])-data['duration'])<.05
    log=subprocess.run(['ffmpeg','-xerror','-i',name,'-af','volumedetect','-vf','blackdetect=d=0.03:pix_th=0.04','-f','null','-'],stderr=subprocess.PIPE,text=True,check=True).stderr
    peak=float(re.search(r'max_volume: ([-.0-9]+)',log)[1])
    assert 'black_start' not in log and -35<peak<0
    print(name,v['width'],v['height'],v['duration'],a['duration'],peak)
