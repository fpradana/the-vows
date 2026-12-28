const $=id=>document.getElementById(id);
const guestName=Invitation.cleanName(new URLSearchParams(location.search).get("to"),EVENT.guest||"Tamu Undangan");
for(const [id,v] of Object.entries({guest:guestName,bride:EVENT.bride,groom:EVENT.groom,bp:EVENT.brideParents,gp:EVENT.groomParents,venue:EVENT.venue}))$(id).textContent=v;
const [brideDisplay,groomDisplay]=Invitation.displayNames(EVENT);
$("bride-display").textContent=brideDisplay;
$("groom-display").textContent=groomDisplay;
for(const mono of document.querySelectorAll("svg.mono")){
 mono.setAttribute("aria-label",brideDisplay+" dan "+groomDisplay);
 mono.querySelector("text").textContent=Invitation.monogram(EVENT);
}
const eventDate=document.querySelector(".date time");
eventDate.dateTime=Invitation.dateKey(EVENT.start,EVENT.timeZone||"Asia/Jakarta");
eventDate.textContent=Invitation.dateLabel(EVENT.start,EVENT.timeZone||"Asia/Jakarta");
$("programme").replaceChildren(...(EVENT.programme||[]).flatMap((line,i)=>i?[document.createElement("br"),document.createTextNode(line)]:[document.createTextNode(line)]));
document.querySelector(".demo-note").hidden=!EVENT.demo;
document.title=`The Vows: ${EVENT.bride} & ${EVENT.groom}`;
const shareButton=$("share");
shareButton?.addEventListener("click",async()=>{
 const url=new URL(location.href);url.search="";url.hash="";url.searchParams.set("to",guestName);
 const payload={title:document.title,text:`Undangan pernikahan ${EVENT.bride} & ${EVENT.groom}`,url:url.href};
 try{
  if(navigator.share)await navigator.share(payload);
  else if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(url.href);shareButton.textContent="Tautan tersalin";$("share-status").textContent="Tautan undangan tersalin.";}
  else{$("share-status").textContent="Salin alamat undangan dari bilah alamat.";shareButton.textContent="Salin alamat undangan";}
 }catch(error){if(error.name!=="AbortError"){shareButton.textContent="Coba bagikan kembali";$("share-status").textContent="Tautan belum dibagikan. Silakan coba lagi.";}}
});
let countdownTimer;
function count(){
 const left=new Date(EVENT.start)-Date.now(),el=$("count");
 if(!Number.isFinite(left)){el.textContent="Jadwal belum tersedia";return;}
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
// Real photo URLs are available immediately in static HTML. Apply optional owner overrides
// directly to the image instead of creating eager Image probes for off-screen photographs.
const photoQuery=matchMedia("(max-width:759px)");
function applyPhotos(){
 for(const box of document.querySelectorAll("[data-photo]")){
  const n=box.dataset.photo,img=box.querySelector("img");
  const focus=EVENT.focus?.[n]||["50% 50%","50% 50%"];
  img.style.objectPosition=focus[photoQuery.matches?0:1];
  img.alt=EVENT.photoAlt?.[n]||img.alt||"Foto pernikahan";
  const file=EVENT.photoFiles?.[n]||n+".webp";
  const mobile=photoQuery.matches&&EVENT.mobileFiles?.[n];
  const candidates=[...new Set([mobile,file,"../plates/"+(box.dataset.photo==="01"?"01":"02")+".svg"].filter(Boolean))];
  const select=i=>{
   if(i>=candidates.length)return;
   const src="assets/photos/"+candidates[i];
   img.onerror=()=>select(i+1);
   if(img.getAttribute("src")!==src)img.setAttribute("src",src);
   else if(img.complete&&!img.naturalWidth)select(i+1);
  };
  img.onload=()=>box.classList.add("in");
  select(0);if(img.complete&&img.naturalWidth)box.classList.add("in");
 }
}
applyPhotos();
if(photoQuery.addEventListener)photoQuery.addEventListener("change",applyPhotos);else photoQuery.addListener?.(applyPhotos);
$("vow").textContent=EVENT.vow;
// Carved borders: a scalloped line that draws itself when seen.
function scallop(n,rx,ry){let d="";for(let k=0;k<=n;k++){const a=k/n*6.2832,m=(k-.5)/n*6.2832,x=(200+rx*Math.cos(a)).toFixed(1),y=(250+ry*Math.sin(a)).toFixed(1);d+=k?`Q${(200+rx*1.13*Math.cos(m)).toFixed(1)} ${(250+ry*1.11*Math.sin(m)).toFixed(1)} ${x} ${y}`:`M${x} ${y}`}return d}
for(const el of document.querySelectorAll("[data-draw]")){const m=el.classList.contains("medal");el.insertAdjacentHTML("afterbegin",`<svg viewBox="0 0 400 500" preserveAspectRatio="none" aria-hidden="true">${[[175,218],[163,205],[156,196]].map((r,i)=>`<path pathLength="1" d="${scallop(m?8+i*8:22,r[0],r[1])}"/>`).join("")}</svg>`)}
const still=matchMedia("(prefers-reduced-motion:reduce)").matches,live=new Set();
document.documentElement.classList.add("has-motion");
const scenes=[...document.querySelectorAll("header,section,footer")];
if("IntersectionObserver" in window){
 const io=new IntersectionObserver(es=>{for(const e of es){e.isIntersecting?(live.add(e.target),e.target.classList.add("seen")):live.delete(e.target)}drift()},{threshold:.15});
 scenes.forEach(e=>io.observe(e));
}else{
 // Older browsers still receive the complete invitation; motion is progressive enhancement.
 scenes.forEach(e=>e.classList.add("seen"));
}
function drift(){if(still)return;for(const s of live){const r=s.getBoundingClientRect(),q=(r.top+r.height/2-innerHeight/2)/(innerHeight+r.height);for(const f of s.querySelectorAll(".f"))f.style.translate=`0 ${(q*f.dataset.d*2).toFixed(1)}px`}}
addEventListener("scroll",()=>requestAnimationFrame(drift),{passive:true});
$("ics").onclick=()=>{
 try{
  const contents=Invitation.calendar(EVENT);
  const a=document.createElement("a");
  const url=URL.createObjectURL(new Blob([contents],{type:"text/calendar;charset=utf-8"}));
  a.href=url;a.download="the-vows.ics";document.body.append(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
 }catch(error){$("ics").textContent="Jadwal belum valid";}
};

$("blessing").textContent=EVENT.blessing;document.body.classList.toggle("batik",EVENT.batik);
