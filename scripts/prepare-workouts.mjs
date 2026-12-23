import { readFile, writeFile, cp, access } from 'node:fs/promises';
await cp('videos','public/videos',{recursive:true});
for(const file of ['LICENSE','NOTICE.md']){
 try{await access(`data/DATASET_${file}`);continue;}catch{}
 const r=await fetch(`https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/${file}`);
 if(!r.ok)throw Error(`Cannot fetch ${file}`);
 await writeFile(`data/DATASET_${file}`,await r.text());
}
