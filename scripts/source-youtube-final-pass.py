import pathlib,json,subprocess,concurrent.futures,sys,os
ROOT=pathlib.Path(__file__).resolve().parents[1]
if len(sys.argv)>1:
 code=(ROOT/'scripts/source-youtube.py').read_text().split('pending=')[0]
 code=code.replace("'tutorial','demonstration'", "'tutorial','demonstration','male','female'")
 code=code.replace("s=s.lower().replace", "s=s.lower().replace('rollerout','rollout').replace('calves','calf').replace('all fours squad','all fours quad').replace")
 start=code.index("  q='");end=code.index('\n',start)
 code=code[:start]+"  q=re.sub(r'\\([^)]*\\)|v\\.\\s*\\d+','',e['name']).replace('rollerout','rollout').replace('all fours squad','all fours quad')+' exercise demonstration'"+code[end:]
 ns={'__file__':str(ROOT/'scripts/source-youtube.py')};exec(code,ns);e=next(e for e in ns['DATA'] if e['id']==sys.argv[1]);print(json.dumps(ns['search'](e)));sys.exit()
coverage=json.loads((ROOT/'VIDEO_COVERAGE.json').read_text());pending=[e for e in coverage['exercises'] if e['status']=='needs-source'];path=ROOT/'data/youtube-final-pass.json';results={}
def run(e):
 try:
  r=subprocess.run([sys.executable,__file__,e['exerciseId']],capture_output=True,text=True,encoding='utf-8',timeout=22,env=os.environ|{'PYTHONIOENCODING':'utf-8'})
  return json.loads(r.stdout) if r.returncode==0 else {'status':'search-error','name':e['name'],'error':'worker-error'}
 except Exception as err:return {'status':'search-error','name':e['name'],'error':type(err).__name__}
print('Final source pass',len(pending),flush=True)
with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:
 futures={pool.submit(run,e):e for e in pending}
 for i,f in enumerate(concurrent.futures.as_completed(futures),1):
  results[futures[f]['exerciseId']]=f.result()
  if i%10==0:path.write_text(json.dumps(results),encoding='utf-8');print('Checked',i,'matched',sum(r['status']=='matched' for r in results.values()),flush=True)
path.write_text(json.dumps(results),encoding='utf-8');print('Done',flush=True)
