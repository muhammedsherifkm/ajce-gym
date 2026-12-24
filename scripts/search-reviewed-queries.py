"""Research only: gather candidates for manually chosen movement descriptions."""
import json,pathlib,concurrent.futures,sys
sys.stdout.reconfigure(encoding='utf-8')
ROOT=pathlib.Path(__file__).resolve().parents[1]
source=(ROOT/'scripts/find-video-candidates.py').read_text(encoding='utf-8')
source=source.split('pending=')[0].replace("[:3]","[:8]").replace('score>=.5','score>=.25')
ns={'__file__':str(ROOT/'scripts/find-video-candidates.py')};exec(source,ns)
queries=json.loads((ROOT/(sys.argv[1] if len(sys.argv)>1 else 'data/reviewed-video-queries.json')).read_text(encoding='utf-8'))
def search(item):
 i,q=item;ns['aliases'][i]=q;return i,ns['run']({'exerciseId':i,'name':q})
with concurrent.futures.ThreadPoolExecutor(max_workers=6) as pool:out=dict(pool.map(search,queries.items()))
(ROOT/(sys.argv[2] if len(sys.argv)>2 else 'data/reviewed-query-candidates.json')).write_text(json.dumps(out,indent=2),encoding='utf-8')
for i,items in out.items():
 print(i+' '+queries[i],flush=True)
 for v in items[:5]:print('  '+v['id']+' '+v['title'],flush=True)
