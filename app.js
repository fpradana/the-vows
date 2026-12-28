const $=id=>document.getElementById(id);
const guestName=(new URLSearchParams(location.search).get("to")||EVENT.guest||"Tamu Undangan").trim().slice(0,80);
for(const [id,v] of Object.entries({guest:guestName,bride:EVENT.bride,groom:EVENT.groom,bp:EVENT.brideParents,gp:EVENT.groomParents,venue:EVENT.venue}))$(id).textContent=v;
document.title=`The Vows: ${EVENT.bride} & ${EVENT.groom}`;
const shareButton=$("share");
shareButton?.addEventListener("click",async()=>{
 const url=new URL(location.href);url.search="";url.hash="";url.searchParams.set("to",guestName);
 const payload={title:document.title,text:`Undangan pernikahan ${EVENT.bride} & ${EVENT.groom}`,url:url.href};
 try{
  if(navigator.share)await navigator.share(payload);
  else if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(url.href);shareButton.textContent="Tautan tersalin";}
  else{shareButton.textContent="Salin alamat undangan dari bilah alamat";}
 }catch(error){if(error.name!=="AbortError")shareButton.textContent="Coba bagikan kembali";}
});
let countdownTimer;
function count(){
 const left=new Date(EVENT.start)-Date.now(),el=$("count");
 if(left<=0){
  const message=document.createElement("small");
  message.textContent="Hari bahagia telah tiba. Terima kasih atas doanya.";
  el.replaceChildren(message);
  if(countdownTimer)clearInterval(countdownTimer);
  return;
 }
 const detail=document.createElement("small");
 detail.textContent="hari, "+Math.floor(left/36e5%24)+" jam, "+Math.floor(left/6e4%60)+" menit lagi";
 el.replaceChildren(document.createTextNode(String(Math.floor(left/864e5))),detail);
}
count();
if(new Date(EVENT.start)>Date.now())countdownTimer=setInterval(count,30000);
let queued;function move(){queued=0;for(const e of document.querySelectorAll("[data-scene]")){const r=e.getBoundingClientRect();e.style.setProperty("--p",Math.max(0,Math.min(1,(innerHeight-r.top)/(innerHeight*.9))).toFixed(3))}}
const ask=()=>queued||=requestAnimationFrame(move);addEventListener("scroll",ask,{passive:true});addEventListener("resize",ask);move();
// Owner-supplied photographs are local WebP assets; optional -m.webp variants can override mobile crops.
const narrow=matchMedia("(max-width:759px)").matches;
for(const box of document.querySelectorAll("[data-photo]")){
 const n=box.dataset.photo,img=box.querySelector("img");
 const focus=EVENT.focus?.[n]||["50% 50%","50% 50%"];
 img.style.objectPosition=focus[narrow?0:1];
 img.alt=EVENT.photoAlt?.[n]||`Foto pernikahan ${n}`;
 const file=EVENT.photoFiles?.[n]||`${n}.jpg`;
 const mobile=narrow&&EVENT.mobileFiles?.[n];
 const candidates=mobile?[mobile,file]:[file];
 const tryLoad=(index=0)=>{
   if(index>=candidates.length)return;
   const candidate=candidates[index],probe=new Image();
   probe.onload=()=>{img.src=probe.src;img.alt=img.alt||`Foto pernikahan ${n}`;box.classList.add("in")};
   probe.onerror=()=>tryLoad(index+1);
   probe.src=`assets/photos/${candidate}`;
 };
 tryLoad();
}
$("vow").textContent=EVENT.vow;
// Carved borders: a scalloped line that draws itself when seen.
function scallop(n,rx,ry){let d="";for(let k=0;k<=n;k++){const a=k/n*6.2832,m=(k-.5)/n*6.2832,x=(200+rx*Math.cos(a)).toFixed(1),y=(250+ry*Math.sin(a)).toFixed(1);d+=k?`Q${(200+rx*1.13*Math.cos(m)).toFixed(1)} ${(250+ry*1.11*Math.sin(m)).toFixed(1)} ${x} ${y}`:`M${x} ${y}`}return d}
for(const el of document.querySelectorAll("[data-draw]")){const m=el.classList.contains("medal");el.insertAdjacentHTML("afterbegin",`<svg viewBox="0 0 400 500" preserveAspectRatio="none" aria-hidden="true">${[[175,218],[163,205],[156,196]].map((r,i)=>`<path pathLength="1" d="${scallop(m?8+i*8:22,r[0],r[1])}"/>`).join("")}</svg>`)}
const still=matchMedia("(prefers-reduced-motion:reduce)").matches,live=new Set();
const io=new IntersectionObserver(es=>{for(const e of es){e.isIntersecting?(live.add(e.target),e.target.classList.add("seen")):live.delete(e.target)}drift()},{threshold:.15});
document.querySelectorAll("header,section,footer").forEach(e=>io.observe(e));
function drift(){if(still)return;for(const s of live){const r=s.getBoundingClientRect(),q=(r.top+r.height/2-innerHeight/2)/(innerHeight+r.height);for(const f of s.querySelectorAll(".f"))f.style.translate=`0 ${(q*f.dataset.d*2).toFixed(1)}px`}}
addEventListener("scroll",()=>requestAnimationFrame(drift),{passive:true});
$("ics").onclick=()=>{const f=s=>new Date(s).toISOString().replace(/[-:]|\.\d{3}/g,"");
 const t=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//TheVows//ID","BEGIN:VEVENT","UID:demo@thevows","DTSTAMP:"+f(Date.now()),"DTSTART:"+f(EVENT.start),"DTEND:"+f(EVENT.end),"SUMMARY:"+`Pernikahan ${EVENT.bride} & ${EVENT.groom} (demo)`,"LOCATION:"+EVENT.venue.replace(/,/g,"\\,"),"END:VEVENT","END:VCALENDAR",""].join("\r\n");
 const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([t],{type:"text/calendar"}));a.download="the-vows.ics";a.click()};

$("blessing").textContent=EVENT.blessing;document.body.classList.toggle("batik",EVENT.batik);
