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
    const motion=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'no-preference'});
    await motion.goto('http://127.0.0.1:8765/',{waitUntil:'domcontentloaded'});
    const timings=await motion.evaluate(()=>new Promise(resolve=>{
      const frames=[];let previous;const start=performance.now();
      function tick(now){if(previous!==undefined)frames.push(now-previous);previous=now;if(now-start<4000)requestAnimationFrame(tick);else{frames.sort((a,b)=>a-b);resolve({samples:frames.length,median:frames[Math.floor(frames.length*.5)],p95:frames[Math.floor(frames.length*.95)],max:frames.at(-1)});}}
      requestAnimationFrame(tick);
    }));
    await motion.screenshot({path:'qa-evidence/motion-390.png'});
    fs.writeFileSync('qa-evidence/motion.json',JSON.stringify(timings,null,2));
    console.log('MOTION_TIMINGS',JSON.stringify(timings));
    await motion.close();
  } finally {
    console.log('VIEWPORT_RESULTS',JSON.stringify(results));
    fs.writeFileSync('qa-evidence/results.json',JSON.stringify(results,null,2));
    await browser.close();
  }
  if(results.some(r=>r.documentWidth>r.viewport+1||r.errors.length||r.broken.length||!r.flora))process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1});
