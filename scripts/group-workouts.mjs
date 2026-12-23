import fs from 'node:fs';
import matches from '../src/workoutMatches.json' with {type:'json'};
const workouts=JSON.parse(fs.readFileSync('public/workouts.json','utf8'));
const clean=n=>n.replace(/в°/g,'°').replace(/\bv\.\s*\d+/g,'').replace(/\([^)]*\)/g,'').replace(/\b(one arm|one-arm|single arm|single-arm|alternating|alternate|two arm|two-arm|one leg|single leg)\b/g,'').replace(/\s+/g,' ').trim();
const groups=new Map();
for(const e of workouts){
 let name=clean(e.name);
 // Group explicit variations within the same equipment and movement only.
 const root=name.replace(/\b(reverse grip|close grip|wide grip|narrow grip|neutral grip|hammer grip|parallel grip|overhand|underhand)\b/g,'').replace(/\s+/g,' ').trim();
 const key=e.equipment+'|'+root;
 if(!groups.has(key))groups.set(key,{name:root,equipment:e.equipment,ids:[],slug:'',family:null});
 groups.get(key).ids.push(e.id);
}
const out=[...groups.values()];
for(const g of out){g.slug=g.name.normalize('NFKD').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')+'-'+g.ids[0];for(const [f,es] of Object.entries(matches))if(es.some(e=>g.ids.includes(e.id))){g.family=f;break;}}
fs.writeFileSync('public/workout-groups.json',JSON.stringify(out));
console.log(`${workouts.length} exercises in ${out.length} movement groups; ${out.filter(g=>g.ids.length>1).length} groups with variations.`);
