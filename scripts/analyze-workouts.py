import json, pathlib, csv, collections
from PIL import Image
root=pathlib.Path('.'); data=json.loads((root/'data/exercises.json').read_text(encoding='utf-8'))
rows=[]; bad=[]; dimensions=collections.Counter(); total_frames=0
for e in data:
 p=root/e['gif_url']; status='ok'; frames=0
 try:
  with Image.open(p) as im:
   dimensions[str(im.size)]+=1; frames=im.n_frames; total_frames+=frames
   if frames<2: status='not animated'
 except Exception as err: status=str(err); bad.append(e['id'])
 rows.append(dict(id=e['id'],name=e['name'],equipment=e['equipment'],bodyPart=e['body_part'],target=e['target'],secondary=e.get('secondary_muscles',[]),steps=e.get('instruction_steps',{}).get('en',[]),gif=e['gif_url'],frames=frames,status=status))
(root/'public').mkdir(exist_ok=True)
(root/'public/workouts.json').write_text(json.dumps(rows,ensure_ascii=False),encoding='utf-8')
with (root/'WORKOUT_CATALOG.csv').open('w',newline='',encoding='utf-8-sig') as f:
 w=csv.writer(f); w.writerow(['ID','Workout name','Equipment','Body part','Target muscle','GIF file','Frames','Status']);w.writerows([[e['id'],e['name'],e['equipment'],e['bodyPart'],e['target'],e['gif'],e['frames'],e['status']] for e in rows])
report={'total':len(rows),'localGifCount':len(list((root/'videos').glob('*.gif'))),'missingOrUnreadable':bad,'dimensions':dict(dimensions),'totalFrames':total_frames,'byBodyPart':dict(collections.Counter(e['bodyPart'] for e in rows)),'byEquipment':dict(collections.Counter(e['equipment'] for e in rows))}
(root/'WORKOUT_ANALYSIS.json').write_text(json.dumps(report,indent=2),encoding='utf-8');print(json.dumps(report,indent=2))
