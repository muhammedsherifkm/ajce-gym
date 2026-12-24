"""Local review contact sheet; not a published site asset."""
from PIL import Image,ImageDraw
import json,pathlib,sys
es=json.load(open('public/workouts.json',encoding='utf-8'));ids=sys.argv[1:]
out=Image.new('RGB',(920,190*len(ids)),'white');dr=ImageDraw.Draw(out)
for n,i in enumerate(ids):
 dr.text((0,n*190),i,fill='black');e=next(e for e in es if e['id']==i);im=Image.open(pathlib.Path('public')/e['gif'])
 for j in range(5):
  im.seek(min(im.n_frames-1,int(im.n_frames*j/5)));out.paste(im.convert('RGB'),(20+j*180,n*190))
out.save('remaining-review-frames.png')
