import json
from pathlib import Path
rows=json.load(open('rag/aligned.json'))
beats=[
('Why use RAG?','Establish the missing source','model, unknown document',2,'connect model to unknown file'),
('A closed-book exam','Distinguish memory from access','student, book, museum exam',9,'reveal exam question'),
('Take a guess','Surface uncertainty','student, book, answer',2,'raise tentative 5 PM'),
('Confidence ≠ evidence','Separate confidence from correctness','guess, evidence status',6,'replace question mark with period'),
('What changes?','Move from memory to lookup','closed book, search lens',3,'bring lens into focus'),
('RAG','Explain retrieval-augmented generation','definition, external guides',3,'unfold definition'),
('Open-book exam','Give access to a source','book, museum guide',2,'open cover'),
('Find the right page','Select and combine evidence','question, guides, passage, model',2,'route question to guides'),
('From text to answer','Show passage and question together','prompt, model, answer',4,'send combined input to model'),
('Grounded in a source','Link output to the source','museum guide, answer',4,'highlight source match'),
('Always reliable?','Challenge the guarantee','answer, question mark',3,'question result'),
('The wrong guide','Illustrate stale context and recap','old guide, wrong answer, pipeline',3,'switch to old edition')]
out=['# Why use RAG? · dialogue storyboard','','The museum and both closing times are fictional. All times are seconds from the audio start.','']
for i,(r,(title,goal,objects,j,action)) in enumerate(zip(rows,beats)):
 events=[(j,action)]
 if i==5:events+=[(6,'search external guides')]
 if i==7:events+=[(6,'select current guide'),(11,'extract passage'),(15,'merge question'),(19,'show model')]
 if i==11:events+=[(7,'show possible error'),(12,'summarize pipeline')]
 r.update(id=i,title=title,objective=goal,objects=objects.split(', '),positions={'stage':[260,400],'speakerA':[140,651],'speakerB':[380,651],'captions':[256,757]},actions=[dict(at=r['words'][n]['at'],action=a,trigger=r['words'][n]['word']) for n,a in events],transition='retain stage' if i in (2,3,6,8,9,10) else 'eased reveal',references=['https://arxiv.org/abs/2005.11401','https://platform.openai.com/docs/guides/retrieval'])
 out.extend([f"## {r['start']:.2f}–{r['until']:.2f} · {title}",'',r['speaker']+' — '+r['text'],'',goal+'. '+', '.join(r['objects'])+'.','',*[f"- {e['at']:.2f} · {e['action']}" for e in r['actions']],''])
Path('rag/storyboard.md').write_text('\n'.join(out))
Path('src/scenes.json').write_text(json.dumps(rows,indent=2))
