import pathlib,json,subprocess,concurrent.futures,sys,os
ROOT=pathlib.Path(__file__).resolve().parents[1]
if len(sys.argv)>1:
 aliases=json.loads((ROOT/'data/exercise-search-aliases.json').read_text());code=(ROOT/'scripts/source-youtube.py').read_text().split('pending=')[0]
 a=code.index('def norm(s):');b=code.index('def compatible',a)
 code=code[:a]+'''def norm(s):
 s=s.lower()
 if 'curl' in s:s=s.replace('reverse grip','overhand').replace('reverse curl','overhand curl')
 s=s.replace('wristroller','wrist roller').replace('kickback','kick back').replace('pushup','push up').replace('pullup','pull up').replace('situp','sit up').replace('muscleup','muscle up').replace('skierg','ski erg').replace('ski ergometer','ski erg').replace('behind head','behind neck').replace('military press','shoulder press').replace('sitting','seated').replace('unilateral','single arm').replace('db ','dumbbell ').replace('ez-bar','ez bar').replace('ez barbell','ez bar').replace('exercise ball','ball').replace('stability ball','ball').replace('swiss ball','ball').replace('physio ball','ball').replace('one arm','single arm').replace('one-arm','single arm').replace('one leg','single leg').replace('one-leg','single leg').replace('partner','assisted').replace('supine','lying').replace('reverse grip','underhand').replace('overhead tricep','overhead triceps').replace('lever ','machine ').replace('lateral pulldown','lat pulldown').replace('sitted','seated')
 if 'curl' in s:s=s.replace('reverse grip','overhand').replace('reverse curl','overhand curl')
 if 'rope' in s and ('extension' in s or 'triceps' in s or 'pullover' in s):s+=' cable'
 words=set(re.findall('[a-z0-9]+',s))-{'a','the','with','on','of','v','2','3','4','exercise','how','to','do','tutorial','demonstration','male','female','grip'}
 singular={'raises':'raise','curls':'curl','rows':'row','dips':'dip','legs':'leg','arms':'arm','extensions':'extension','calves':'calf','rollers':'roller','presses':'press','bicep':'biceps','tricep':'triceps','alternating':'alternate','alternated':'alternate'}
 return {singular.get(w,w) for w in words}
''' +code[b:]
 start_compat=code.index('def compatible');end_compat=code.index('def fetch',start_compat)
 code=code[:start_compat]+'''def compatible(name,title):
 names=norm(name);titles=norm(title);modifiers={'reverse','incline','decline','kneeling','standing','seated','lying','neutral','parallel','hammer','underhand','overhand','wide','narrow','close','single','alternate'}
 return not ((titles & modifiers) - names) and not re.search(r'\\b(vs|versus|alternative|alternatives)\\b',title.lower())
'''+code[end_compat:]
 # Alias names were chosen after inspecting the GIFs. Keep the original IDs.
 start=code.index("  q='");end=code.index('\n',start);code=code[:start]+"  q=e['name']+' tutorial demonstration'"+code[end:]
 ns={'__file__':str(ROOT/'scripts/source-youtube.py')};exec(code,ns);e=next(e for e in ns['DATA'] if e['id']==sys.argv[1]).copy();original=e['name'];e['name']=aliases[e['id']];r=ns['search'](e);r['originalName']=original;r['reviewedAlias']=e['name'];print(json.dumps(r));sys.exit()
aliases=json.loads((ROOT/'data/exercise-search-aliases.json').read_text());path=ROOT/'data/youtube-semantic-pass.json';results=json.loads(path.read_text()) if path.exists() else {};pending=[i for i in aliases if i not in results or results[i]['status']!='matched']
def run(i):
 try:
  r=subprocess.run([sys.executable,__file__,i],capture_output=True,text=True,encoding='utf-8',timeout=22,env=os.environ|{'PYTHONIOENCODING':'utf-8'});return json.loads(r.stdout) if r.returncode==0 else {'status':'search-error','error':r.stderr[-250:]}
 except Exception as e:return {'status':'search-error','error':type(e).__name__}
print('Matching',len(pending),'reviewed movement aliases',flush=True)
with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:
 futures={pool.submit(run,i):i for i in pending}
 for n,f in enumerate(concurrent.futures.as_completed(futures),1):
  results[futures[f]]=f.result()
  if n%10==0:path.write_text(json.dumps(results,indent=2),encoding='utf-8');print('Processed',n,'matched',sum(r['status']=='matched' for r in results.values()),flush=True)
path.write_text(json.dumps(results,indent=2),encoding='utf-8');print('Semantic pass done',flush=True)
