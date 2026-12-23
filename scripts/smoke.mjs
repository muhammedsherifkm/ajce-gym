import { chromium } from 'playwright';
const browser = await chromium.launch({headless:true, executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});
const page = await browser.newPage({viewport:{width:1600,height:900},deviceScaleFactor:1});
const errors=[];
page.on('pageerror', e=>errors.push(e.message));
await page.goto(process.env.AJCE_URL ?? 'http://localhost:5173/ajce-gym/',{waitUntil:'networkidle'});
await page.waitForTimeout(1500);
await page.screenshot({path:'preview.png'});
const count=await page.locator('.machine-item').count();
console.log(JSON.stringify({title:await page.title(),count,canvas:await page.locator('canvas').count(),errors}));
await page.getByRole('searchbox').fill('leg press');
console.log('leg press search results:',await page.locator('.machine-item').count());
if(process.env.AJCE_CAPTURE_PLAN){
  await page.getByRole('button',{name:'Floor plan'}).click();
  await page.waitForTimeout(1100);
  await page.screenshot({path:process.env.AJCE_CAPTURE_PLAN});
}
await browser.close();
if(errors.length||count!==57)process.exitCode=1;
