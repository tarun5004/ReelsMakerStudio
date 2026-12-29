"""Start a new job or resume it once the assistant has researched the topic."""
import argparse
import hashlib
import json
from pathlib import Path
import shutil
import subprocess
import sys
from research import research

root=Path(__file__).resolve().parent.parent
cli=argparse.ArgumentParser(description=__doc__)
cli.add_argument("mode",choices=["camera","voice","topic","script"])
cli.add_argument("value")
cli.add_argument("--english",action="store_true",help="Only when the user requested English-only narration")
args=cli.parse_args()
mode=args.mode
source=Path(args.value).resolve() if mode!="topic" else None
if source:
    with source.open("rb") as f:
        key=hashlib.file_digest(f,"sha256").hexdigest()
else:
    key=hashlib.sha256(args.value.encode()).hexdigest()
job=root/"private"/mode/(key+("-en" if args.english else "-hi"))
job.mkdir(parents=True,exist_ok=True)
print(job,flush=True)

def run(name,*args,cwd=root):
    subprocess.run([sys.executable,root/"scripts"/name,*args],cwd=cwd,check=True)

if mode in ("camera","voice"):
    for d in ("public","src"):
        (job/d).mkdir(exist_ok=True)
    if not (job/"model").exists():
        (job/"model").symlink_to(root/"model")
    run("prepare.py",source,cwd=job)
    data=json.loads((job/"src/input.json").read_text())
    if data["video"]!=(mode=="camera"):
        sys.exit("Use the matching input mode")
elif mode=="topic":
    (job/"topic.txt").write_text(args.value)
elif not (job/"script.txt").exists():
    shutil.copyfile(source,job/"script.txt")

try:
    research(job)
except ValueError as error:
    sys.exit(f"Research pending. {error}")

if mode in ("script","topic"):
    if not (job/"script.txt").exists():
        sys.exit("Assistant must write a researched script.txt in this job, then repeat the command.")
    flags=["--english"] if args.english else []
    run("speak.py",job,"0.97",*flags)
    run("align.py",job)
    print("Review the voices, timing and Roman spelling before creating visuals.")
else:
    print("Keep the source audio. Check transcript.txt against it before storyboarding.")
