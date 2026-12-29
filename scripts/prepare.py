import json, hashlib, subprocess, sys, pathlib, shutil
from faster_whisper import WhisperModel
from hinglish import roman
P=pathlib.Path
source=P(sys.argv[1]).resolve()
def run(*args):
    subprocess.run(args,check=True)
with source.open('rb') as f:
    key=hashlib.file_digest(f,'sha256').hexdigest()
folder=P('jobs')/key
folder.mkdir(parents=True,exist_ok=True)
wav=folder/'audio.wav'
cache=folder/'transcript.json'
if not cache.exists():
    run('ffmpeg','-v','error','-y','-i',source,'-vn','-ac','1','-ar','16000',wav)
    model=WhisperModel('model',device='cpu',compute_type='int8',cpu_threads=2)
    segments,info=model.transcribe(str(wav),word_timestamps=True,beam_size=5)
    words=[dict(text=w.word.strip(),start=w.start,end=w.end,confidence=w.probability) for s in segments for w in s.words]
    if not words or any(w['end']<w['start'] or w['start']<0 for w in words):
        sys.exit('No usable speech timestamps')
    cache.write_text(json.dumps(dict(language=info.language,words=words),indent=2,ensure_ascii=False))
data=json.loads(cache.read_text())
for word in data['words']:
    word['text']=roman(word['text'])
P('transcript.txt').write_text(' '.join(w['text'] for w in data['words']))
probe=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_streams','-show_format','-of','json',source]))
video=any(s['codec_type']=='video' and not s['disposition']['attached_pic'] for s in probe['streams'])
active=P('public/active')
active.mkdir(exist_ok=True)
run('ffmpeg','-v','error','-y','-i',source,'-vn','-af','loudnorm=I=-16:TP=-2:LRA=11','-ar','48000',active/'voice.wav')
if video:
    run('ffmpeg','-v','error','-y','-i',source,'-an','-c:v','libx264','-preset','veryfast','-pix_fmt','yuv420p',active/'camera.mp4')
data.update(video=video,duration=float(probe['format']['duration']),id=key)
P('src/input.json').write_text(json.dumps(data,indent=2,ensure_ascii=False))
print(folder,data['language'],len(data['words']))
