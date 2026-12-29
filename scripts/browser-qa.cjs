const { chromium } = require('playwright');
const fs = require('node:fs');
(async () => {
  fs.mkdirSync('qa-evidence', {recursive:true});
  const browser = await chromium.launch({headless:true});
  const results = [];
  try {
    for (const width of [320,360,390,414,768,1024,1280,1440]) {
      const page = await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
      const errors=[];
      page.on('pageerror', e=>errors.push(e.message));
      await page.goto('http://127.0.0.1:8765/',{waitUntil:'networkidle'});
      await page.screenshot({path:'qa-evidence/open-'+width+'.png'});
      await page.locator('.hero .title a[href="#dua"]').click();
      await page.waitForFunction(()=>location.hash==='#dua');
      for(const section of await page.locator('main section, main footer').all()){
        await section.scrollIntoViewIfNeeded();
        await page.waitForTimeout(100);
      }
      await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].filter(i=>i.complete).map(i=>i.decode().catch(()=>{})));});
      const result=await page.evaluate(()=>({viewport:innerWidth,documentWidth:document.documentElement.scrollWidth,flora:document.querySelectorAll('.flora img').length,broken:[...document.images].filter(i=>i.complete&&!i.naturalWidth).map(i=>i.getAttribute('src'))}));
      results.push({width,...result,errors});
      await page.screenshot({path:'qa-evidence/full-'+width+'.png',fullPage:true});
      await page.close();
    }
  } finally {
    fs.writeFileSync('qa-evidence/results.json',JSON.stringify(results,null,2));
    await browser.close();
  }
  if(results.some(r=>r.documentWidth>r.viewport+1||r.errors.length||r.broken.length||!r.flora))process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1});
