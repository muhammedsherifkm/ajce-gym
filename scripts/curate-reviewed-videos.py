"""Add only sources visually accepted during review. Arguments: ID:YouTubeID:seconds."""
import json,sys,urllib.request,urllib.parse,pathlib
root=pathlib.Path(__file__).resolve().parents[1];p=root/'data/curated-exercise-videos.json';d=json.loads(p.read_text(encoding='utf-8'))
for arg in sys.argv[1:]:
 i,vid,seconds=arg.split(':');seconds=float(seconds)
 meta=json.loads(urllib.request.urlopen('https://www.youtube.com/oembed?'+urllib.parse.urlencode({'url':'https://www.youtube.com/watch?v='+vid,'format':'json'}),timeout=12).read())
 d[i]={'id':vid,'title':meta['title'],'by':meta['author_name'],'duration':seconds,'start':0,'end':min(seconds,60),'playbackLimit':40 if seconds>60 else None,'match':'visual-comparison-against-local-gif'}
p.write_text(json.dumps(d,indent=2),encoding='utf-8');print('Curated sources',len(d))
