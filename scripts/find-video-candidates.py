import json,re,urllib.request,urllib.parse,concurrent.futures,pathlib
ROOT=pathlib.Path(__file__).resolve().parents[1];cov=json.loads((ROOT/'VIDEO_COVERAGE.json').read_text());aliases=json.loads((ROOT/'data/exercise-search-aliases.json').read_text());out={}
def norm(s):
 s=s.lower().replace('stability ball','ball').replace('exercise ball','ball').replace('swiss ball','ball').replace('one arm','single arm').replace('one leg','single leg').replace('reverse grip','underhand').replace('pushup','push up').replace('pullup','pull up').replace('db ','dumbbell ').replace('ez-bar','ez bar')
 words=set(re.findall('[a-z0-9]+',s))-{'a','the','on','with','exercise','exercise','how','to','do','tutorial','form','technique','proper','and','of','at'}
 return {w[:-1] if w.endswith('s') and not w.endswith('ss') else w for w in words}
def run(e):
 try:
  name=aliases.get(e['exerciseId'],e['name']);u='https://www.youtube.com/results?'+urllib.parse.urlencode({'search_query':name});s=urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0'}),timeout=10).read().decode();m=re.search(r'var ytInitialData = (.*?);</script>',s)
  if not m:return []
  d=json.loads(m.group(1));found=[];wanted=norm(name)
  def add(id,title,seconds=None,by='YouTube'):
   score=len(norm(title)&wanted)/max(1,len(wanted))
   if score>=.5 and (seconds is None or seconds<=240) and not re.search(r'\b(vs|versus|best|mistakes|workout|routine|compilation)\b',title,re.I):found.append({'id':id,'title':title,'duration':seconds,'score':score,'by':by,'start':max(0,(seconds-40)//2) if seconds and seconds>60 else 0,'end':max(0,(seconds-40)//2)+40 if seconds and seconds>60 else seconds or 40,'playbackLimit':40 if seconds is None or seconds>60 else None})
  def txt(v):return v.get('simpleText') or ''.join(r.get('text','') for r in v.get('runs',[]))
  def walk(x):
   if isinstance(x,dict):
    if 'videoRenderer' in x:
     v=x['videoRenderer'];sec=txt(v.get('lengthText',{}))
     try:sec=sum(int(n)*60**i for i,n in enumerate(reversed(sec.split(':'))))
     except:sec=None
     add(v['videoId'],txt(v.get('title',{})),sec,txt(v.get('longBylineText',{})))
    if 'shortsLockupViewModel' in x:
     v=x['shortsLockupViewModel'];add(v['entityId'].replace('shorts-shelf-item-',''),v.get('accessibilityText','').split(',')[0])
    for v in x.values():walk(v)
   elif isinstance(x,list):
    for v in x:walk(v)
  walk(d);seen=set();found=sorted(found,key=lambda v:v['score'],reverse=True);return [v for v in found if not (v['id'] in seen or seen.add(v['id']))][:3]
 except Exception:return []
pending=[e for e in cov['exercises'] if e['status']=='needs-source'];print('Searching broader candidates',len(pending),flush=True)
with concurrent.futures.ThreadPoolExecutor(max_workers=6) as p:
 futures={p.submit(run,e):e for e in pending}
 for n,f in enumerate(concurrent.futures.as_completed(futures),1):
  e=futures[f];out[e['exerciseId']]={'name':e['name'],'alias':aliases.get(e['exerciseId']),'candidates':f.result()}
  if n%10==0:(ROOT/'data/video-candidates-for-review.json').write_text(json.dumps(out,indent=2),encoding='utf-8');print('Candidate searches',n,flush=True)
(ROOT/'data/video-candidates-for-review.json').write_text(json.dumps(out,indent=2),encoding='utf-8');print('Done',flush=True)
