import fs from 'node:fs';import {chromium} from 'playwright';
const all=JSON.parse(fs.readFileSync('public/workouts.json'));const entries=JSON.parse(fs.readFileSync(process.argv[2]??'data/focused-review-selection.json'));
const b=await chromium.launch({headless:true,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});const p=await b.newPage({viewport:{width:1500,height:1200}});
for(let n=0;n<Math.ceil(entries.length/6);n++){
 await p.goto('http://localhost:4173/ajce-gym/');await p.setContent(`<style>body{font:16px Arial;background:#eee}.grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}.tile{background:white;padding:10px}.tile>div{display:flex;align-items:center;gap:8px}img{width:180px;height:180px}iframe{width:490px;height:270px;border:0}h3{font-size:15px;margin:5px 0 10px}</style><div class="grid">${entries.slice(n*6,n*6+6).map(([id,vid])=>{const e=all.find(e=>e.id===id);return `<section class="tile"><h3>${id} · ${e.name} · ${vid}</h3><div><img src="http://localhost:4173/ajce-gym/${e.gif}"><iframe src="https://www.youtube-nocookie.com/embed/${vid}?autoplay=1&mute=1&enablejsapi=1" allow="autoplay; encrypted-media"></iframe></div></section>`}).join('')}</div>`);
 await p.waitForTimeout(5500);
 for(const [frameIndex,frame] of p.frames().filter(f=>f.url().includes('youtube-nocookie.com/embed/')).entries()){try{const item=entries[n*6+frameIndex];console.log(JSON.stringify(await frame.locator('video').evaluate((v,t)=>{let d=v.duration;if(Number.isFinite(d)){v.pause();v.currentTime=Math.min(d-.2,t??d*.5);}return {url:location.href,duration:d};},item?.[2]??null,{timeout:1000})));}catch{}}
 await p.waitForTimeout(1000);await p.screenshot({path:`${process.argv[3]??'focused'}-review-${n+1}.png`,fullPage:true});console.log('Review',n+1);
}
await b.close();
