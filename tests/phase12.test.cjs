// Phase 1-2 guards: authoritative direction + signature composition hooks.
const test=require("node:test");const assert=require("node:assert/strict");
const fs=require("node:fs");const path=require("node:path");
const read=f=>fs.readFileSync(path.join(__dirname,"..",f),"utf8");
test("one authoritative art direction, old direction superseded",()=>{
 assert.match(read("ART_DIRECTION.md"),/Arched Garden Invitation/);
 assert.match(read("ART_DIRECTION.md"),/one motif per section/i);
 assert.match(read("docs/ART_DIRECTION.md"),/Superseded/);
});
test("hero arch signature and closing finale present",()=>{
 const css=read("style.css"),html=read("index.html");
 assert.match(css,/\.hero \.title\{[^}]*border-radius:190px 190px 20px 20px/);
 assert.match(html,/closing-photo/);
 assert.match(html,/MEMPELAI/);assert.match(html,/KISAH KAMI/);
 assert.equal((html.match(/class="beat"/g)||[]).length,3);
});
