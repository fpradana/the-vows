// Phase 0 visual QA: real Chromium rendering checks (no test framework).
// Usage: CHROME_BIN=/path/to/chrome node scripts/visual-qa.mjs [outDir]
// Checks rendered outcomes: overflow, gallery tile/caption geometry, story
// caption contrast, hero photo share, CTA overlap, long-name overflow.
import {spawn} from 'node:child_process';
import fs from 'node:fs'; import path from 'node:path'; import {fileURLToPath} from 'node:url';
const root=path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const out=process.argv[2]||path.join(root,'qa-screenshots');
fs.mkdirSync(out,{recursive:true});
const chromeBin=process.env.CHROME_BIN||['google-chrome','chromium','chromium-browser'].find(()=>false);
if(!chromeBin){console.error('Set CHROME_BIN to a Chromium/Chrome binary.');process.exit(2)}
const chrome=spawn(chromeBin,['--headless=new','--no-sandbox','--disable-gpu','--hide-scrollbars','--remote-debugging-port=9341',`--user-data-dir=${out}/.profile`,'about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let targets;for(let i=0;i<60;i++){try{targets=await(await fetch('http://127.0.0.1:9341/json')).json();break}catch{await sleep(200)}}
const ws=new WebSocket(targets[0].webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
let id=0;const pending=new Map();
ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&pending.has(m.id)){pending.get(m.id)(m);pending.delete(m.id)}};
const send=(method,params={})=>new Promise(r=>{const i=++id;pending.set(i,r);ws.send(JSON.stringify({id:i,method,params}))});
const ev=async expr=>{const m=await send('Runtime.evaluate',{expression:expr,returnByValue:true,awaitPromise:true});
 if(m.result?.exceptionDetails)throw new Error(JSON.stringify(m.result.exceptionDetails).slice(0,500));
 return m.result?.result?.value};
await send('Page.enable');await send('Runtime.enable');
const failures=[];const check=(ok,label)=>{console.log(`${ok?'PASS':'FAIL'} ${label}`);if(!ok)failures.push(label)};
const shot=async name=>{const m=await send('Page.captureScreenshot',{format:'png'});
 fs.writeFileSync(path.join(out,name),Buffer.from(m.result.data,'base64'))};
async function viewport(name,w,h){
 await send('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:1,mobile:w<600});
 await send('Page.navigate',{url:'file://'+path.join(root,'index.html')});
 await sleep(4200); // curtains + name reveal settle
 await shot(`${name}-hero.png`);
 await ev(`(async()=>{const H=document.documentElement.scrollHeight;
   for(let y=0;y<H;y+=innerHeight*.7){scrollTo({top:y,behavior:'instant'});await new Promise(r=>setTimeout(r,240))}
   scrollTo({top:0,behavior:'instant'})})()`);
 await sleep(1000);
 const r=JSON.parse(await ev(`JSON.stringify((()=>{
  const de=document.documentElement;
  const tiles=[...document.querySelectorAll('.gallery-item')].map(t=>{const b=t.getBoundingClientRect();
    const c=t.querySelector('figcaption');return{w:Math.round(b.width),h:Math.round(b.height),
    capClip:c.scrollHeight>c.clientHeight+1||c.scrollWidth>c.clientWidth+1||c.getBoundingClientRect().bottom>b.bottom+1||c.getBoundingClientRect().height<20}});
  const lum=s=>{const c=s.match(/[\\d.]+/g).slice(0,3).map(v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4});
    return .2126*c[0]+.7152*c[1]+.0722*c[2]};
  const sheet=document.querySelector('.story .sheet>p');const cs=getComputedStyle(sheet);
  const bg=cs.backgroundImage.match(/rgba?\\([^)]+\\)/)[0];
  const contrast=(Math.max(lum(cs.color),lum(bg))+.05)/(Math.min(lum(cs.color),lum(bg))+.05);
  const heroBg=document.querySelector('.hero .bg').getBoundingClientRect();
  const a=document.querySelector('.hero .title a').getBoundingClientRect();
  const b=document.querySelector('.hero .title button').getBoundingClientRect();
  const overlap=!(a.bottom<=b.top||b.bottom<=a.top||a.right<=b.left||b.right<=a.left);
  return{overflow:de.scrollWidth>de.clientWidth,tiles,contrast:+contrast.toFixed(2),
   heroPhotoShare:+(heroBg.height/innerHeight).toFixed(2),ctaOverlap:overlap,
   ctaH:[Math.round(a.height),Math.round(b.height)],
   photos:new Set([...document.querySelectorAll('[data-photo]')].map(e=>e.dataset.photo)).size};
 })())`));
 console.log(name,JSON.stringify(r));
 check(!r.overflow,`${name}: no horizontal overflow`);
 check(r.tiles.length===6&&r.tiles.every(t=>t.w>100&&t.h>100),`${name}: no collapsed gallery tile`);
 check(r.tiles.every(t=>!t.capClip),`${name}: no gallery caption clipping`);
 check(r.contrast>=4.5,`${name}: story caption contrast ${r.contrast}:1 >= 4.5`);
 check(!r.ctaOverlap&&r.ctaH.every(v=>v>=48),`${name}: CTA no overlap, >=48px targets`);
 check(r.photos===12,`${name}: 12 unique photographs present`);
 if(w<900)check(r.heroPhotoShare>=.5,`${name}: hero photograph share ${r.heroPhotoShare} of viewport`);
 // gallery + story screenshots
 const gy=await ev(`document.querySelector('.gallery').offsetTop`);
 await ev(`scrollTo({top:${gy},behavior:'instant'})`);await sleep(900);await shot(`${name}-gallery.png`);
 const sy=await ev(`document.querySelector('.story .sheet').getBoundingClientRect().top+scrollY-innerHeight*.25`);
 await ev(`scrollTo({top:${sy},behavior:'instant'})`);await sleep(900);await shot(`${name}-story.png`);
 // long names
 await ev(`scrollTo({top:0,behavior:'instant'});
   document.getElementById('bride-display').textContent='Anindya Prameswari';
   document.getElementById('groom-display').textContent='Muhammad Rizky Ramadhan'`);
 await sleep(600);
 const longOk=await ev(`document.documentElement.scrollWidth<=document.documentElement.clientWidth`);
 check(longOk,`${name}: long names no overflow`);
 await shot(`${name}-long-names.png`);
}
await viewport('mobile-390',390,844);
await viewport('mobile-360',360,740);
await viewport('tablet-768',768,1024);
await viewport('desktop-1440',1440,900);
ws.close();chrome.kill();
console.log(failures.length?`\n${failures.length} FAILURES`:'\nALL VISUAL QA CHECKS PASSED');
process.exit(failures.length?1:0);
