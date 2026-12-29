"""Readable Roman Hindi for display. Keep native pronunciation text separate."""
import re
import unicodedata

PAIRS = """मैं Mai
मै Mai
में mein
तुमसे tumse
कुछ kuch
कहता kehta
कहती kehti
हूँ hoon
हूं hoon
है hai
हैं hain
क्या kya
क्यों kyon
क्यूँ kyun
कैसे kaise
कौन kaun
कहाँ kahan
कब kab
ये ye
यह yeh
वह woh
वो wo
तो toh
भी bhi
ठीक theek
अगर agar
नहीं nahi
पता pata
हम hum
करें karein
करते karte
करता karta
करना karna
होता hota
होगा hoga
जाता jaata
चाहिए chahiye
लिए liye
लेकिन lekin
और aur
आप aap
आपको aapko
तुम tum
तुम्हें tumhe
को ko
का ka
के ke
की ki
से se
पर par
एक ek
सही sahi
गलत galat
जवाब jawab
सवाल sawaal
पहले pehle
आज aaj
जब jab
तब tab
बात baat
हिंदी Hindi
अच्छा achha
भाई bhai
समझो samjho
देखो dekho
सोचो socho
इसे ise
इस is
चलो chalo
मुझे mujhe
चाहते chahte
रहा raha
काम kaam
कैसा kaisa
कहाँ kahan
नही nahin
हो ho
हमें humein
दो do
अब ab
फिर phir
उसके uske
साथ saath
जैसे jaise
सिर्फ sirf
बार baar
बिना bina
मिलता milta
ढूँढता dhoondhta"""
WORDS = dict(line.split() for line in PAIRS.splitlines())
SPOKEN = {v.lower(): k for k, v in WORDS.items()}
SPOKEN.update(mai="मैं", khta="कहता", kahta="कहता", hu="हूँ", kyun="क्यों", to="तो")
CONSONANTS = dict(zip("कखगघङचछजझञटठडढणतथदधनपफबभमयरलवशषसह",
    "k kh g gh n ch chh j jh n t th d dh n t th d dh n p ph b bh m y r l v sh sh s h".split()))
VOWELS = dict(zip("अआइईउऊऋएऐओऔािीुूृेैोौंँः", "a aa i ee u oo ri e ai o au aa i ee u oo ri e ai o au n n h".split()))
DEV = re.compile(r"[\u0900-\u097f]+")
def roman_word(match):
    word=unicodedata.normalize("NFD",match.group())
    if word in WORDS:
        return WORDS[word]
    chars=[]
    for i,c in enumerate(word):
        nxt=word[i+1:i+2]
        if c in CONSONANTS:
            chars.append(CONSONANTS[c])
            if nxt in CONSONANTS or nxt in ("ं","ँ"):
                chars.append("a")
        elif c in VOWELS:
            chars.append(VOWELS[c])
        elif c in "।॥":
            chars.append(".")
        elif c.isdecimal():
            chars.append(str(unicodedata.decimal(c)))
        elif c not in "़्":
            raise ValueError(f"Add a reviewed spelling for {word}")
    return "".join(chars)

def roman(text):
    return DEV.sub(roman_word,text.replace("।",".").replace("॥","."))

def pronunciation(text):
    # Preserve technical terms. Use native Hindi in the speech input for ambiguous words.
    def lookup(m):
        w=m.group()
        if w.isupper() or w.lower() in {"is","to","main"}:
            return w
        return SPOKEN.get(w.lower(),w)
    return re.sub(r"[A-Za-z]+",lookup,text.replace("Main ","मैं ").replace("main ","मैं "))

def dialogue(text,english=False):
    lines=[]
    has_hindi=False
    for line in text.splitlines():
        if not line.strip():
            continue
        speaker,body=line.split(": ",1) if line.startswith(("A: ","B: ")) else ("B",line)
        native=body if english else pronunciation(body)
        hints=[w for w in re.findall(r"[a-z]+",body.lower()) if w in SPOKEN and w not in {"in","is","do","to","main","me","us","he","so","hi","or"}]
        has_hindi=has_hindi or bool(DEV.search(body) or hints)
        lines.append((speaker,roman(body),native))
    if not lines:
        raise ValueError("Empty dialogue")
    if not english and not has_hindi:
        raise ValueError("Hinglish required. Supply Hindi pronunciation words or use --english only on explicit request.")
    return lines
