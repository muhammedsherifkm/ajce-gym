import { defineConfig } from 'vite';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { machines } from './src/catalog.js';

function machinePages(){
  return {name:'machine-pages',apply:'build',async closeBundle(){
    const out=resolve('dist');
    const html=await readFile(resolve(out,'index.html'),'utf8');
    await Promise.all(machines.map(async m=>{
      const dir=resolve(out,m.slug);
      await mkdir(dir,{recursive:true});
      const page=html.replace(/<title>.*?<\/title>/,`<title>${m.name.replaceAll('&','&amp;')} | AJCE Gym</title>`);
      await writeFile(resolve(dir,'index.html'),page);
    }));
    await mkdir(resolve(out,'workouts'),{recursive:true});
    await writeFile(resolve(out,'workouts/index.html'),html);
    const groups=JSON.parse(await readFile(resolve('public/workout-groups.json'),'utf8'));
    await Promise.all(groups.map(async g=>{const dir=resolve(out,'workouts',g.slug);await mkdir(dir,{recursive:true});await writeFile(resolve(dir,'index.html'),html);}));
    await writeFile(resolve(out,'404.html'),html);
  }};
}

export default defineConfig({
  base: '/ajce-gym/',
  plugins:[machinePages()]
});
