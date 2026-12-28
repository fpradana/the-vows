// Phase 0 outcome guards: contrast math on declared colours + dead-rule absence.
// Rendered geometry is verified by scripts/visual-qa.mjs in a real browser.
const test=require("node:test");const assert=require("node:assert/strict");
const fs=require("node:fs");const path=require("node:path");
const css=fs.readFileSync(path.join(__dirname,"..","style.css"),"utf8");
const phase0=css.split("Phase 0 — critical visual defect remediation")[1]||"";
const lum=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255)
 .map(v=>v<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2]};
const contrast=(a,b)=>{const[x,y]=[lum(a),lum(b)];return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
test("phase 0 block exists and story sheet caption meets AA",()=>{
 assert.ok(phase0.length>500);
 assert.match(phase0,/\.story \.sheet>p\{[^}]*color:#fff8eb/);
 assert.ok(contrast("#fff8eb","#173328")>=4.5);
});
test("gallery eyebrow and caption colours meet AA on ivory",()=>{
 assert.match(phase0,/\.gallery-head \.eyebrow\{color:#7a5a22\}/);
 assert.ok(contrast("#7a5a22","#f4f0e8")>=4.5);
 assert.ok(contrast("#4e4037","#fffaf0")>=4.5);
});
test("gallery grid is portrait-first with captions below photographs",()=>{
 assert.match(css,/grid-template-areas:\s*"a a a a a b b b c c c c"/);
 assert.match(phase0,/\.gallery-item img\{[^}]*aspect-ratio:3\/4/);
 assert.match(phase0,/\.gallery-item figcaption\{[^}]*position:static/);
 assert.ok(!css.includes(".gallery-item:nth-child(6){aspect-ratio:4/5"));
});
test("hero mobile/tablet composition and CTA hierarchy rules present",()=>{
 assert.match(phase0,/@media\(max-width:759px\)\{[\s\S]*\.hero \.bg\{[^}]*height:56svh/);
 assert.match(phase0,/margin-top:-40px/);
 assert.match(phase0,/@media\(min-width:760px\) and \(max-width:899px\)\{[\s\S]*grid-template-columns:1\.05fr \.95fr/);
 assert.match(phase0,/\.hero \.title \.demo-note\{[^}]*border:0;background:none/);
 assert.match(phase0,/\.hero \.title a\{font-size:1\.05rem;min-height:52px\}/);
});
test("proven-dead selectors removed",()=>{
 for(const dead of [".band{",".side{","footer .bg","footer>.t"])
  assert.ok(!css.includes(dead),dead+" still present");
});
