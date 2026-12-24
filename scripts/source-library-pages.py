import json,urllib.parse,re,difflib,pathlib,concurrent.futures,urllib.request
urls=json.load(open('data/fitdistance-urls.json'));cov=json.load(open('VIDEO_COVERAGE.json'));out={}
def norm(s):return re.sub(r'[^a-z0-9]+',' ',s.lower()).strip().replace(' on the ',' ').replace(' with ',' ').replace(' on ',' ').replace(' v 2','').replace(' male','').replace(' female','')
urlnames={u:norm(urllib.parse.unquote(u.split('/')[-1])) for u in urls};tasks=[]
for e in cov['exercises']:
 if e['status']!='needs-source':continue
 u=max(urls,key=lambda u:difflib.SequenceMatcher(None,norm(e['name']),urlnames[u]).ratio());score=difflib.SequenceMatcher(None,norm(e['name']),urlnames[u]).ratio()
 if score>=.9:tasks.append((e,u,score))
print('Checking',len(tasks),'near-exact exercise library pages',flush=True)
def fetch(t):
 e,u,score=t
 try:
  s=urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0'}),timeout=12).read().decode();m=re.search(r'"embedUrl":"https://www.youtube.com/embed/([\w-]{11})"',s)
  if m:
   id=m.group(1);meta=json.loads(urllib.request.urlopen('https://www.youtube.com/oembed?'+urllib.parse.urlencode({'url':'https://www.youtube.com/watch?v='+id,'format':'json'}),timeout=10).read());return e['exerciseId'],{'id':id,'title':meta['title'],'by':meta['author_name'],'start':0,'end':40,'duration':None,'playbackLimit':40,'match':'dedicated-exercise-library-page','referencePage':u,'pageMatch':score,'exerciseName':e['name']}
 except Exception:pass
 return e['exerciseId'],None
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as p:
 for i,v in p.map(fetch,tasks):
  if v:out[i]=v
pathlib.Path('data/library-page-videos.json').write_text(json.dumps(out,indent=2),encoding='utf-8');print('Library matched',len(out),flush=True)
