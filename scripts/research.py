"""Assistant fills this per-job record from actual research before generating a reel."""
import json
from datetime import date
from pathlib import Path
from urllib.parse import urlparse

def research(job):
    path=Path(job)/"research.json"
    if not path.exists():
        template=dict(date=date.today().isoformat(),instagram="",google="",sources=[],
                      audience="",hook="",visual_choice="",reason="",voice_notes="")
        path.write_text(json.dumps(template,indent=2))
    record=json.loads(path.read_text())
    if record.get("date")!=date.today().isoformat():
        raise ValueError("Refresh research for this production date")
    for field in ("instagram","google","audience","hook","visual_choice","reason","voice_notes"):
        if not str(record.get(field) or "").strip():
            raise ValueError(f"Complete {field} in {path}. See docs/RESEARCH.md")
    if not record.get("sources") or not all(urlparse(x).scheme=="https" and urlparse(x).hostname for x in record["sources"]):
        raise ValueError("Include verified HTTPS source URLs")
    return record
