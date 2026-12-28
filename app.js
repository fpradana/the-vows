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
const tz=EVENT.timeZone||"Asia/Jakarta";
$("programme-date").textContent=Invitation.dateLabel(EVENT.start,tz);
$("count-date").textContent=Invitation.dateLabel(EVENT.start,tz);
const events=(EVENT.events&&EVENT.events.length)?EVENT.events:
 [{name:"Akad / Pemberkatan",start:EVENT.start,end:EVENT.end,note:""}];
$("programme").replaceChildren(...events.flatMap((ev,i)=>{
 const wrap=document.createElement("article");wrap.className="event";
 const time=document.createElement("p");time.className="event-time";
 time.textContent=Invitation.timeLabel(ev.start,tz)+"–"+Invitation.timeLabel(ev.end,tz)+" WIB";
 const name=document.createElement("h3");name.textContent=ev.name;
 wrap.append(time,name);
 if(ev.note){const note=document.createElement("p");note.className="event-note";note.textContent=ev.note;wrap.append(note)}
 return i?[Object.assign(document.createElement("div"),{className:"event-sep",textContent:"✦ ❧ ✦"}),wrap]:[wrap];
}));
$("address").textContent=EVENT.address||"";
const dir=$("directions");
if(EVENT.mapsUrl){dir.href=EVENT.mapsUrl}else{dir.hidden=true}
const info=[["Busana",EVENT.dressCode],["Parkir",EVENT.parking],["Untuk Tamu",EVENT.guestInfo]]
 .filter(([,v])=>v);
$("guest-info").replaceChildren(...info.flatMap(([k,v])=>{
 const dt=document.createElement("dt");dt.textContent=k;
 const dd=document.createElement("dd");dd.textContent=v;return[dt,dd];
}));
// Opening ritual: embossed seal; repeat visits in the same session open faster.
try{
 if(sessionStorage.getItem("the-vows-opened"))document.body.classList.add("returning");
 sessionStorage.setItem("the-vows-opened","1");
}catch(e){}
document.querySelector(".seal span").textContent=Invitation.monogram(EVENT);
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
let countdownTimer,lastMinute=-1;
function count(){
 const p=Invitation.countdownParts(EVENT.start,EVENT.end);
 const pad=n=>String(n).padStart(2,"0");
 $("cd-days").textContent=p.days;$("cd-hours").textContent=pad(p.hours);
 $("cd-minutes").textContent=pad(p.minutes);$("cd-seconds").textContent=pad(p.seconds);
 const status={before:"menuju hari bahagia kami",during:"Hari bahagia telah tiba — terima kasih atas doanya",
  after:"Terima kasih telah menjadi bagian dari hari kami",invalid:"Jadwal belum tersedia"}[p.state];
 $("count-status").textContent=status;
 if(p.minutes!==lastMinute){lastMinute=p.minutes;
  $("count-sr").textContent=p.state==="before"
   ?`Masih ${p.days} hari, ${p.hours} jam, ${p.minutes} menit menuju pernikahan.`:status}
 if(p.state==="after"&&countdownTimer)clearInterval(countdownTimer);
}
count();countdownTimer=setInterval(count,1000);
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
const motionPreference=matchMedia("(prefers-reduced-motion:reduce)"),live=new Set();
document.documentElement.classList.add("has-motion");
const scenes=[...document.querySelectorAll("header,section,footer")];
if("IntersectionObserver" in window){
 const io=new IntersectionObserver(es=>{for(const e of es){e.isIntersecting?(live.add(e.target),e.target.classList.add("seen")):live.delete(e.target)}drift()},{threshold:0,rootMargin:"0px 0px -5% 0px"});
 scenes.forEach(e=>io.observe(e));
}else{
 // Older browsers still receive the complete invitation; motion is progressive enhancement.
 scenes.forEach(e=>e.classList.add("seen"));
}
function drift(){if(motionPreference.matches){for(const f of document.querySelectorAll(".f"))f.style.removeProperty("translate");return;}for(const s of live){const r=s.getBoundingClientRect(),q=(r.top+r.height/2-innerHeight/2)/(innerHeight+r.height);for(const f of s.querySelectorAll(".f"))f.style.translate=`0 ${(q*f.dataset.d*2).toFixed(1)}px`}}
let driftFrame=0;
function scheduleDrift(){if(!driftFrame)driftFrame=requestAnimationFrame(()=>{driftFrame=0;drift()})}
addEventListener("scroll",scheduleDrift,{passive:true});
addEventListener("resize",scheduleDrift,{passive:true});
motionPreference.addEventListener?.("change",scheduleDrift);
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

/* Phase 4 — RSVP, guestbook, gift, music (demo adapter; see docs/ARCHITECTURE.md) */
(() => {
 const adapter = Engine.demoAdapter();
 const guestParam = new URLSearchParams(location.search).get("to");
 const guestDisplay = Invitation.cleanName(guestParam, EVENT.guest);
 if (guestParam) { $("rsvp-name").value = guestDisplay; $("wish-name").value = guestDisplay; }
 document.querySelectorAll('input[name="attendance"]').forEach(r =>
  r.addEventListener("change", () => {
   $("rsvp-guests-wrap").hidden =
    document.querySelector('input[name="attendance"]:checked')?.value === "unable";
  }));
 const showError = (id, errors) => {
  const el = $(id), msgs = Object.values(errors);
  el.hidden = !msgs.length; el.textContent = msgs.join(" ");
 };
 $("rsvp-form").addEventListener("submit", async e => {
  e.preventDefault();
  const input = { name: $("rsvp-name").value,
   attendance: document.querySelector('input[name="attendance"]:checked')?.value,
   guests: $("rsvp-guests").value, message: $("rsvp-message").value };
  const v = Engine.validateRsvp(input, EVENT.rsvp || {});
  showError("rsvp-error", v.errors);
  if (!v.ok) return;
  const btn = e.target.querySelector(".submit");
  btn.disabled = true; btn.textContent = "Mengirim…";
  try {
   const r = await adapter.submitRsvp(v.value);
   const s = $("rsvp-success"); s.hidden = false;
   s.textContent = (r.updated ? "Konfirmasi Anda telah diperbarui. " : "Terima kasih, konfirmasi Anda tercatat. ")
    + "(Demo: tersimpan hanya di perangkat ini.)";
   e.target.hidden = true;
  } catch {
   showError("rsvp-error", { x: "Gagal mengirim. Silakan coba lagi." });
   btn.disabled = false; btn.textContent = "Kirim Konfirmasi";
  }
 });
 const renderWishes = async () => {
  const wishes = await adapter.listWishes();
  const list = $("wish-list");
  if (!wishes.length) {
   const p = document.createElement("p"); p.className = "wish-empty";
   p.textContent = "Belum ada ucapan. Jadilah yang pertama menyampaikan doa.";
   list.replaceChildren(p); return;
  }
  list.replaceChildren(...wishes.map(w => {
   const note = document.createElement("article"); note.className = "wish-note";
   const msg = document.createElement("p"); msg.textContent = w.message;
   const from = document.createElement("footer"); from.textContent = "— " + w.name;
   note.append(msg, from); return note;
  }));
 };
 renderWishes();
 $("wish-form").addEventListener("submit", async e => {
  e.preventDefault();
  const v = Engine.validateWish({ name: $("wish-name").value, message: $("wish-message").value });
  showError("wish-error", v.errors);
  if (!v.ok) return;
  await adapter.submitWish(v.value);
  $("wish-message").value = "";
  renderWishes();
 });
 if (EVENT.gift?.enabled) {
  $("gift-note").textContent = EVENT.gift.note || "";
  $("gift-bank").textContent = EVENT.gift.bank || "";
  $("gift-account").textContent = EVENT.gift.account || "";
  $("gift-holder").textContent = EVENT.gift.holder ? "a.n. " + EVENT.gift.holder : "";
  $("copy-account").addEventListener("click", async () => {
   try {
    await navigator.clipboard.writeText((EVENT.gift.account || "").replace(/\s/g, ""));
    $("copy-status").textContent = "Nomor rekening tersalin.";
   } catch { $("copy-status").textContent = "Gagal menyalin — silakan salin manual."; }
  });
 } else { $("gift").hidden = true; }
 if (EVENT.music?.enabled && EVENT.music.src) {
  const audio = new Audio(EVENT.music.src); audio.loop = true;
  const btn = $("music-toggle"); btn.hidden = false;
  btn.addEventListener("click", async () => {
   if (audio.paused) { await audio.play().catch(() => {}); }
   else audio.pause();
   btn.setAttribute("aria-pressed", String(!audio.paused));
   btn.setAttribute("aria-label", audio.paused ? "Putar musik latar" : "Jeda musik latar");
  });
 }
})();
