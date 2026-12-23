import { chromium } from 'playwright';
import { machines } from '../src/catalog.js';
import { videoFor } from '../src/demoVideos.js';
import { existsSync } from 'node:fs';

const browser=await chromium.launch({headless:true,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});
const base=process.env.AJCE_SMOKE_BASE??'http://localhost:4173/ajce-gym/';
const errors=[];
try{
  const page=await browser.newPage({viewport:{width:1440,height:900},deviceScaleFactor:1});
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(base);
  await page.locator('.machine-card').first().waitFor();
  if(await page.locator('.machine-card').count()!==57)throw new Error('Home does not show 57 cards');
  await page.screenshot({path:'guide-home.png',fullPage:true});
  await page.locator('#machine-search').fill('pec deck');
  if(await page.locator('.machine-card:visible').count()!==1)throw new Error('Search did not isolate pec deck');
  await page.goto(base+'pecdeck/');
  await page.locator('.guide-hero h1').waitFor();
  await page.locator('.reference-iframe').waitFor();
  if(!(await page.locator('.reference-iframe').getAttribute('src')).includes('eGjt4lk6g34'))throw new Error('Wrong pec deck demo');
  await page.screenshot({path:'guide-pecdeck.png',fullPage:true});
  await page.locator('#show-qr').click();
  await page.locator('#qr-art svg').waitFor();
  if(!(await page.locator('#qr-url').textContent()).endsWith('/pecdeck/'))throw new Error('Wrong QR URL');
  await page.locator('#qr-close').click();
  await page.goto(base+'red-seated-upper-body-press/');
  await page.locator('.video-placeholder').waitFor();
  if(await page.locator('.reference-iframe').count())throw new Error('Unidentified station has a demo');
  const mobile=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:1});
  mobile.on('pageerror',e=>errors.push(e.message));
  await mobile.goto(base+'cablefly/');
  await mobile.locator('.guide-hero h1').waitFor();
  await mobile.screenshot({path:'guide-mobile.png',fullPage:true});
  if(await mobile.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))throw new Error('Mobile horizontal overflow');
  for(const m of machines){
    if(!existsSync(new URL(`../dist/${m.slug}/index.html`,import.meta.url)))throw new Error(`Missing static page: ${m.slug}`);
    if(m.verified&&!videoFor(m))throw new Error(`Missing exercise demo: ${m.slug}`);
    if(!m.verified&&videoFor(m))throw new Error(`Unsafe demo on unidentified station: ${m.slug}`);
  }
  if(errors.length)throw new Error(errors.join('\n'));
  console.log('Passed: 57 cards, search, direct guides, QR, exercise video embeds, mobile width, 57 static pages.');
}finally{await browser.close();}
