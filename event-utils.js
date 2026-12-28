/* Pure invitation helpers; also available to the Node regression suite. */
const Invitation = (() => {
 const cleanName = (value, fallback = "Tamu Undangan") => (String(value ?? "").trim() || fallback).slice(0,80);
 const firstName = name => String(name ?? "").trim().split(/\s+/)[0] || "";
 const displayNames = e => [e.brideDisplay || firstName(e.bride),e.groomDisplay || firstName(e.groom)];
 const initial = name => Array.from(name.trim())[0]?.toLocaleUpperCase("id-ID") || "";
 const monogram = e => displayNames(e).map(initial).join("&");
 const dateParts = (value, zone) => new Intl.DateTimeFormat("en-CA",{timeZone:zone,year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date(value));
 const dateKey = (value, zone) => {const p=Object.fromEntries(dateParts(value,zone).map(({type,value})=>[type,value]));return p.year+"-"+p.month+"-"+p.day};
 const dateLabel = (value, zone) => new Intl.DateTimeFormat("id-ID",{timeZone:zone,weekday:"long",day:"numeric",month:"long",year:"numeric"}).format(new Date(value));
 const icsDate = value => new Date(value).toISOString().replace(/[-:]|\.\d{3}/g,"");
 const escapeIcs = value => String(value??"").replace(/\\/g,"\\\\").replace(/\r\n|\r|\n/g,"\\n").replace(/;/g,"\\;").replace(/,/g,"\\,");
 const calendar = (e,now=Date.now()) => {
  const start=new Date(e.start),end=new Date(e.end);
  if(!Number.isFinite(+start)||!Number.isFinite(+end)||end<=start)throw new RangeError("Tanggal acara tidak valid");
  let uid=2166136261;for(const c of [e.start,e.bride,e.groom].join("|"))uid=Math.imul(uid^c.charCodeAt(0),16777619);
  const lines=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//TheVows//ID","BEGIN:VEVENT","UID:"+(uid>>>0).toString(16)+"@thevows","DTSTAMP:"+icsDate(now),"DTSTART:"+icsDate(start),"DTEND:"+icsDate(end),"SUMMARY:"+escapeIcs("Pernikahan "+e.bride+" & "+e.groom+(e.demo?" (demo)":"")),"LOCATION:"+escapeIcs(e.venue),"END:VEVENT","END:VCALENDAR"];
  // RFC 5545 physical lines are limited to 75 octets; continuation starts with a space.
  const enc=new TextEncoder();
  return lines.map(line=>{let out="",chunk="",bytes=0;for(const ch of line){const n=enc.encode(ch).length;if(bytes+n>75){out+=chunk+"\r\n";chunk=" ";bytes=1}chunk+=ch;bytes+=n}return out+chunk}).join("\r\n")+"\r\n";
 };
 const countdownParts=(start,end,now=Date.now())=>{
  const s=+new Date(start),en=+new Date(end);
  if(!Number.isFinite(s)||!Number.isFinite(en))return{state:"invalid",days:0,hours:0,minutes:0,seconds:0};
  if(now>=en)return{state:"after",days:0,hours:0,minutes:0,seconds:0};
  if(now>=s)return{state:"during",days:0,hours:0,minutes:0,seconds:0};
  let left=Math.floor((s-now)/1000);
  const days=Math.floor(left/86400);left%=86400;
  const hours=Math.floor(left/3600);left%=3600;
  const minutes=Math.floor(left/60),seconds=left%60;
  return{state:"before",days,hours,minutes,seconds};
 };
 const timeLabel=(value,zone)=>new Intl.DateTimeFormat("id-ID",{timeZone:zone,hour:"2-digit",minute:"2-digit",hour12:false}).format(new Date(value)).replace(":",".");
 return {cleanName,displayNames,monogram,dateKey,dateLabel,calendar,countdownParts,timeLabel};
})();
if(typeof module!=="undefined")module.exports=Invitation;
