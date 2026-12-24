import concurrent.futures,json,re,time,urllib.request,urllib.parse,pathlib,threading
ROOT=pathlib.Path(__file__).resolve().parents[1]
DATA=json.loads((ROOT/'public/workouts.json').read_text(encoding='utf-8'))
OUT=ROOT/'data/youtube-search-results.json'
results=json.loads(OUT.read_text()) if OUT.exists() else {}
lock=threading.Lock()
def text(v):return v.get('simpleText') or ''.join(r.get('text','') for r in v.get('runs',[]))
def norm(s):
 s=s.lower().replace('в°',' degree ').replace('°',' degree ').replace('lever ','machine ').replace('lateral pulldown','lat pulldown').replace('revers ','reverse ')
 return set(re.findall('[a-z0-9]+',s)) - {'a','the','with','on','of','v','2','3','4','exercise','how','to','do','tutorial','demonstration'}
def compatible(name,title):
 name=name.lower();title=title.lower()
 modifiers=['reverse','incline','decline','kneeling','standing','seated','lying','neutral','parallel','hammer','underhand','overhand','wide','narrow','close','single','alternating','alternate']
 return not any(re.search(r'\b'+word+r'\b',title) and not re.search(r'\b'+word+r'\b',name) for word in modifiers) and not re.search(r'\b(vs|versus|alternative|alternatives)\b',title)
def fetch(url):return urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'Mozilla/5.0'}),timeout=25).read().decode('utf-8')
def search(e):
 try:
  q='"'+e['name'].replace('в°',' degree ').replace('°',' degree ')+'" exercise'
  html=fetch('https://www.youtube.com/results?'+urllib.parse.urlencode({'search_query':q,'hl':'en'}))
  m=re.search(r'var ytInitialData = (.*?);</script>',html)
  if not m:return {'status':'search-error','name':e['name']}
  d=json.loads(m.group(1));videos=[];shorts=[];longs=[]
  def walk(x):
   if isinstance(x,dict):
    if 'videoRenderer' in x:
     v=x['videoRenderer'];length=text(v.get('lengthText',{}));parts=length.split(':')
     try:duration=sum(int(p)*60**i for i,p in enumerate(reversed(parts)))
     except:duration=0
     title=text(v.get('title',{}));tokens=norm(e['name']);overlap=len(tokens&norm(title))/max(1,len(tokens))
     if duration and duration<=60 and overlap==1 and compatible(e['name'],title):videos.append({'id':v['videoId'],'title':title,'by':text(v.get('ownerText',v.get('longBylineText',{}))),'duration':duration,'start':0,'end':duration,'match':'exact-title-tokens'})
     if 60<duration<=180 and overlap==1 and compatible(e['name'],title):
      start=max(0,(duration-40)//2);longs.append({'id':v['videoId'],'title':title,'by':text(v.get('ownerText',v.get('longBylineText',{}))),'duration':duration,'start':start,'end':start+40,'playbackLimit':40,'match':'exact-title-40-second-excerpt'})
    if 'shortsLockupViewModel' in x:
     v=x['shortsLockupViewModel'];label=v.get('accessibilityText','');title=label.split(',')[0];tokens=norm(e['name'])
     if tokens and tokens<=norm(title) and compatible(e['name'],title):
      ident=v.get('entityId','').replace('shorts-shelf-item-','');shorts.append((ident,title))
    for v in x.values():walk(v)
   elif isinstance(x,list):
    for v in x:walk(v)
  walk(d)
  if not videos:
   for ident,title in shorts[:2]:
    details=json.loads(fetch('https://www.youtube.com/oembed?'+urllib.parse.urlencode({'url':'https://www.youtube.com/watch?v='+ident,'format':'json'})))
    videos.append({'id':ident,'title':details.get('title',title),'by':details.get('author_name','YouTube'),'duration':None,'start':0,'end':40,'match':'exact-title-tokens','playbackLimit':40})
    break
  if not videos and longs:videos.append(sorted(longs,key=lambda v:v['duration'])[0])
  return {'status':'matched' if videos else 'no-short-exact-match','name':e['name'],'video':videos[0] if videos else None}
 except Exception as err:return {'status':'search-error','name':e['name'],'error':type(err).__name__}
def save():OUT.write_text(json.dumps(results,indent=2),encoding='utf-8')
pending=[e for e in DATA if e['id'] not in results or results[e['id']]['status']=='search-error']
print('Searching',len(pending),'exercises',flush=True)
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
 futures={pool.submit(search,e):e for e in pending}
 for f in concurrent.futures.as_completed(futures):
  e=futures[f];results[e['id']]=f.result()
  if len(results)%20==0:save();print('Processed',len(results),'matched',sum(r['status']=='matched' for r in results.values()),flush=True)
save();print('Finished',len(results),'matched',sum(r['status']=='matched' for r in results.values()),flush=True)
