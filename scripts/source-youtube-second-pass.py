from pathlib import Path
code=Path('scripts/source-youtube.py').read_text().split('pending=')[0]
code=code.replace("q='\"'+e['name'].replace('в°',' degree ').replace('°',' degree ')+'\" exercise'", "q=e['name'].replace('в°',' degree ').replace('°',' degree ')+' exercise demonstration'")
ns={'__file__':str(Path('scripts/source-youtube.py').resolve())};exec(code,ns)
import json,concurrent.futures
existing=json.load(open('data/youtube-search-results.json'));pending=[e for e in ns['DATA'] if existing[e['id']]['status']=='no-short-exact-match'];out={}
with concurrent.futures.ThreadPoolExecutor(max_workers=3) as pool:
 futures={pool.submit(ns['search'],e):e for e in pending}
 for f in concurrent.futures.as_completed(futures):
  e=futures[f];out[e['id']]=f.result()
  if len(out)%10==0:Path('data/youtube-second-pass.json').write_text(json.dumps(out),encoding='utf-8');print('Second pass',len(out),'matched',sum(r['status']=='matched' for r in out.values()),flush=True)
Path('data/youtube-second-pass.json').write_text(json.dumps(out),encoding='utf-8');print('Second pass done',len(out),flush=True)
