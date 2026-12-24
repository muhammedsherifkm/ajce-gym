import pathlib,json,subprocess,concurrent.futures,sys
ROOT=pathlib.Path(__file__).resolve().parents[1]
if len(sys.argv)>1:
 ns={'__file__':str(ROOT/'scripts/source-youtube.py')};exec((ROOT/'scripts/source-youtube.py').read_text().split('pending=')[0],ns)
 e=next(e for e in ns['DATA'] if e['id']==sys.argv[1]);print(json.dumps(ns['search'](e)));sys.exit()
path=ROOT/'data/youtube-search-results.json';results=json.loads(path.read_text());data=json.loads((ROOT/'public/workouts.json').read_text());pending=[e for e in data if results[e['id']]['status']=='search-error']
def task(e):
 try:
  p=subprocess.run([sys.executable,__file__,e['id']],capture_output=True,text=True,encoding='utf-8',timeout=14,env=__import__('os').environ|{'PYTHONIOENCODING':'utf-8'})
  return json.loads(p.stdout) if p.returncode==0 else {'name':e['name'],'status':'search-error','error':'worker-error'}
 except Exception as err:return {'name':e['name'],'status':'search-error','error':type(err).__name__}
print('Retrying',len(pending),'with bounded requests',flush=True)
with concurrent.futures.ThreadPoolExecutor(max_workers=12) as pool:
 futures={pool.submit(task,e):e for e in pending}
 for i,f in enumerate(concurrent.futures.as_completed(futures),1):
  e=futures[f];results[e['id']]=f.result()
  if i%10==0:
   path.write_text(json.dumps(results,indent=2),encoding='utf-8');print('Retried',i,'matched total',sum(r['status']=='matched' for r in results.values()),flush=True)
path.write_text(json.dumps(results,indent=2),encoding='utf-8');print('Done',flush=True)

