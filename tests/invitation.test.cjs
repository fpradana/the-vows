const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const root=path.resolve(__dirname,".."),read=f=>fs.readFileSync(path.join(root,f),"utf8"),U=require("../event-utils.js");
const event=vm.runInNewContext(read("config.js")+"\nEVENT");
const html=read("index.html");
test("demo config date uses event timezone, not guest device timezone",()=>{
 assert.equal(U.dateKey("2027-06-18T18:00:00Z","Asia/Jakarta"),"2027-06-19");
 assert.match(U.dateLabel(event.start,event.timeZone),/19 Juni 2027/);
});
test("guest names are trimmed, bounded and use fallback for empty guest",()=>{
 assert.equal(U.cleanName("   ","Tamu"),"Tamu");
 assert.equal(U.cleanName("  Nama Tamu  "),"Nama Tamu");
 assert.equal(U.cleanName("a".repeat(100)).length,80);
});
test("monogram and display names derive from event configuration",()=>{
 assert.deepEqual(U.displayNames({bride:"Siti Aminah",groom:"Rizky Putra"}),["Siti","Rizky"]);
 assert.equal(U.monogram({bride:"Siti Aminah",groom:"Rizky Putra"}),"S&R");
 assert.equal(U.monogram(event),"R&F");
});
test("calendar timezone, escaping, RFC physical line length and deterministic UID",()=>{
 const calendar=U.calendar({...event,venue:"Gedung, Jakarta; lantai 2\nRuang A",bride:"É".repeat(100)},0);
 assert.match(calendar,/DTSTART:20270619T020000Z/);
 assert.match(calendar,/DTEND:20270619T070000Z/);
 assert.match(calendar,/LOCATION:Gedung\\, Jakarta\\; lantai 2\\nRuang A/);
 assert.match(calendar,/DTSTAMP:19700101T000000Z/);
 assert.ok(calendar.split("\r\n").every(line=>Buffer.byteLength(line)<=75));
 assert.equal(U.calendar(event,0).match(/UID:.+/)[0],U.calendar(event,1000).match(/UID:.+/)[0]);
});
test("calendar refuses invalid or reversed dates",()=>{
 assert.throws(()=>U.calendar({...event,start:"invalid"}),RangeError);
 assert.throws(()=>U.calendar({...event,end:event.start}),RangeError);
});
test("all twelve configured photos exist and are genuine WebP",()=>{
 assert.equal(Object.keys(event.photoFiles).length,12);
 for(const [slot,file] of Object.entries(event.photoFiles)){
  const data=fs.readFileSync(path.join(root,"assets/photos",file));
  assert.equal(data.toString("ascii",0,4),"RIFF",slot);
  assert.equal(data.toString("ascii",8,12),"WEBP",slot);
 }
});
test("static photo URLs match configured slots and lazy-load offscreen assets",()=>{
 const entries=[...html.matchAll(/data-photo="(\d+)"[^>]*>\s*<img\s+([^>]+)/g)];
 assert.equal(entries.length,12);
 for(const [,slot,attrs] of entries){
  assert.ok(attrs.includes("assets/photos/"+event.photoFiles[slot]));
  if(slot==="01")assert.match(attrs,/fetchpriority="high"/);
  else assert.match(attrs,/loading="lazy"/);
 }
});
test("keyboard main target, static visible names, noindex and helper load order",()=>{
 assert.match(html,/<main id="main-content" tabindex="-1">/);
 assert.match(html,/<h1><span id="bride-display">Rachma<\/span>/);
 assert.match(html,/name="robots" content="index,follow,max-image-preview:large"/);
 assert.match(html,/rel="canonical" href="https:\/\/fpradana\.github\.io\/the-vows\//);
 assert.match(html,/property="og:image" content="https:\/\/fpradana\.github\.io\/the-vows\/assets\/photos\/01\.webp"/);
 assert.match(html,/name="twitter:card" content="summary_large_image"/);
 assert.match(html,/rel="preload" as="image" href="assets\/photos\/01\.webp"/);
 assert.ok(html.indexOf('src="event-utils.js"')<html.indexOf('src="app.js"'));
});

test("primary interactive controls retain keyboard focus visibility and touch sizing",()=>{
 const css=read("style.css");
 assert.match(css,/a:focus-visible,button:focus-visible/);
 assert.match(css,/button\{min-height:44px\}/);
 assert.match(css,/\.title a,\.title button\{min-height:48px/);
 assert.match(css,/@media\(prefers-reduced-motion:reduce\)/);
 assert.match(css,/a:hover,button:hover/);
});
test("public metadata has no contradictory noindex directive",()=>{
 assert.doesNotMatch(html,/name="robots" content="noindex"/);
 assert.match(html,/property="og:title"/);
 assert.match(html,/property="og:description"/);
 assert.match(html,/name="twitter:card"/);
});

test("each bundled photograph appears once across the complete invitation",()=>{
 const slots=[...html.matchAll(/data-photo="([0-9]+)"/g)].map(match=>match[1]);
 assert.equal(slots.length,12);
 assert.equal(new Set(slots).size,12);
 assert.deepEqual([...slots].sort(),Object.keys(event.photoFiles).sort());
});
test("story and gallery use separate photographic chapters",()=>{
 const story=html.split('<section class="story">')[1].split('<section class="gallery"')[0];
 const gallery=html.split('<section class="gallery"')[1].split('<section class="promise"')[0];
 const storySlots=[...story.matchAll(/data-photo="([0-9]+)"/g)].map(m=>m[1]);
 const gallerySlots=[...gallery.matchAll(/data-photo="([0-9]+)"/g)].map(m=>m[1]);
 assert.equal(new Set([...storySlots,...gallerySlots]).size,storySlots.length+gallerySlots.length);
 assert.deepEqual(gallerySlots,["08","09","11","10","12","13"]);
});
test("editorial photo framing remains responsive at desktop, tablet and mobile",()=>{
 const css=read("style.css");
 assert.ok(css.includes("grid-template-columns:repeat(12,minmax(0,1fr))"));
 assert.ok(css.includes("@media(min-width:760px) and (max-width:899px)"));
 assert.ok(css.includes("@media(max-width:759px)"));
 assert.match(css,/\.strip \.ph\{\s*flex:0 1 620px/);
});

test("story reveal is progressive enhancement with a no-observer fallback",()=>{
 const app=read("app.js");
 assert.match(app,/"IntersectionObserver" in window/);
 assert.match(app,/scenes\.forEach\(e=>e\.classList\.add\("seen"\)\)/);
 assert.match(app,/photoQuery\.addListener\?\.\(applyPhotos\)/);
});

test("ornamental richness remains layered without replacing the established palette",()=>{
 const css=read("style.css");
 assert.match(css,/\.gallery::before/);
 assert.match(css,/\.gallery::after/);
 assert.match(css,/url\("assets\/kawung\.svg"\)/);
 assert.match(css,/url\("assets\/truntum\.svg"\)/);
 assert.match(css,/\.sheet\{[\s\S]*inset 0 0 0 7px/);
 assert.match(css,/\.carve::before/);
 assert.match(css,/\.day \.card::before/);
});
test("hero cover keeps its layered invitation frame and legible paired actions",()=>{
 const css=read("style.css");
 assert.match(css,/\.hero \.title::before/);
 assert.match(css,/\.hero \.title::after/);
 assert.match(css,/\.hero \.title a\{[\s\S]*linear-gradient/);
 assert.match(css,/\.hero \.title button\{[\s\S]*#10251dce/);
 assert.match(css,/@media\(max-width:759px\)/);
});

test("reading hierarchy constrains long copy and balances display headings",()=>{
 const css=read("style.css");
 assert.match(css,/text-wrap:balance/);
 assert.match(css,/text-wrap:pretty/);
 assert.match(css,/\.story \.rain>p,.story \.yes>p/);
 assert.match(css,/\.day \.card #programme/);
 assert.match(css,/@media\(max-width:759px\)/);
});
test("photograph captions remain legible over bright and dark image areas",()=>{
 const css=read("style.css");
 assert.match(css,/\.gallery-item figcaption\{[\s\S]*background:linear-gradient/);
 assert.match(css,/\.gallery-item figcaption\{[\s\S]*line-height:1\.24/);
 assert.match(css,/\.gallery-item figcaption\{[\s\S]*text-wrap:balance/);
});
test("ornamental layers stay behind readable content and preserve contrast modes",()=>{
 const css=read("style.css");
 assert.match(css,/\.gallery\{[\s\S]*isolation:isolate/);
 assert.match(css,/\.gallery-grid\{[\s\S]*z-index:2/);
 assert.match(css,/@media\(prefers-contrast:more\)/);
 assert.match(css,/\.carve p\{[\s\S]*text-shadow/);
});

test("batik textile patterns are softened behind content rather than used as raw wallpaper",()=>{
 const css=read("style.css");
 assert.match(css,/\.batik \.lives\{[\s\S]*linear-gradient\(rgba\(244,240,232,\.91\)/);
 assert.match(css,/\.batik \.story\{[\s\S]*linear-gradient\(rgba\(29,58,47,\.92\)/);
 assert.match(css,/\.batik \.day\{[\s\S]*linear-gradient\(rgba\(112,44,56,\.91\)/);
});
test("story copy uses consistent high-contrast reading plaques",()=>{
 const css=read("style.css");
 assert.match(css,/\.story \.rain>p,.story \.yes>p\{[\s\S]*color:#fff8eb/);
 assert.match(css,/\.story \.rain>p::before,.story \.yes>p::before/);
 assert.match(css,/\.story \.rain>p em,.story \.yes>p em/);
});
test("wedding programme and actions maintain readable contrast and touch size",()=>{
 const css=read("style.css");
 assert.match(css,/\.day \.card #programme\{[\s\S]*color:#3f3329/);
 assert.match(css,/\.day \.card #blessing\{[\s\S]*color:#5b4b3c/);
 assert.match(css,/\.day \.card button\{[\s\S]*min-height:48px/);
});
test("gallery eyebrow has a single consistent ornamental divider system",()=>{
 const css=read("style.css");
 assert.match(css,/\.gallery-head \.eyebrow::before,.gallery-head \.eyebrow::after/);
 assert.match(css,/\.gallery-head h2\{[\s\S]*margin-top:\.7rem/);
});

test("batik mode uses textile motifs as subdued material texture",()=>{
 const css=read("style.css");
 assert.match(css,/\.batik \.lives\{[\s\S]*background-size:auto,180px 180px/);
 assert.match(css,/\.batik \.story\{[\s\S]*background-size:auto,220px 220px/);
 assert.match(css,/\.batik \.day\{[\s\S]*background-size:auto,190px 190px/);
});
test("story captions have a consistent readable plate and accent treatment",()=>{
 const css=read("style.css");
 assert.match(css,/\.story \.rain>p,.story \.yes>p\{[\s\S]*background:linear-gradient/);
 assert.match(css,/\.story \.rain>p::before,.story \.yes>p::before/);
 assert.match(css,/\.story \.rain>p em,.story \.yes>p em/);
});
test("mobile botanical overlays are deliberately softened",()=>{
 const css=read("style.css");
 assert.match(css,/@media\(max-width:759px\)\{[\s\S]*\.lives>\.flora\{opacity:\.58\}/);
 assert.match(css,/@media\(max-width:759px\)\{[\s\S]*\.story>\.flora\{opacity:\.5\}/);
 assert.match(css,/\.gallery-item figcaption\{[\s\S]*font-size:1rem/);
});
test("demo notice and programme typography remain readable on phones",()=>{
 const css=read("style.css");
 assert.match(css,/\.hero \.title \.demo-note\{[\s\S]*background:#10251dcc/);
 assert.match(css,/\.day \.card #programme\{[\s\S]*font-size:clamp/);
 assert.match(css,/\.day \.card button\{[\s\S]*min-height:48px/);
});
