import json
import sys
import tempfile
import unittest
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/"scripts"))
from hinglish import roman, dialogue
from research import research

class StudioTests(unittest.TestCase):
    def test_roman(self):
        self.assertEqual(roman("मैं तुमसे कुछ कहता हूँ।"), "Mai tumse kuch kehta hoon.")
        self.assertEqual(roman("ChatGPT और API 2026"), "ChatGPT aur API 2026")
        self.assertEqual(roman("Mai tumse kuch kehta hoon."),"Mai tumse kuch kehta hoon.")

    def test_voice_language(self):
        with self.assertRaises(ValueError):
            dialogue("How do I use the main API?")
        self.assertEqual(dialogue("A: How does it work?",True)[0][1],"How does it work?")
        a,b=dialogue("A: Mai tumse kuch kehta hoon.\nB: ठीक है।")
        self.assertIn("तुमसे",a[2])
        self.assertEqual(b[1],"theek hai.")

    def test_research(self):
        with tempfile.TemporaryDirectory() as work:
            with self.assertRaises(ValueError):
                research(work)
            path=Path(work)/"research.json"
            data=json.loads(path.read_text())
            for field in ("instagram","google","hook","audience","visual_choice","reason","voice_notes"):
                data[field]="test evidence"
            data["sources"]=["https://example.org"]
            path.write_text(json.dumps(data))
            self.assertEqual(research(work),data)
            data["date"]="2000-01-01"
            path.write_text(json.dumps(data))
            with self.assertRaises(ValueError):
                research(work)
