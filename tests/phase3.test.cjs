const test=require("node:test");const assert=require("node:assert/strict");
const fs=require("node:fs");const path=require("node:path");
const Invitation=require("../event-utils.js");
test("countdown states: before, during, after, invalid — never negative",()=>{
 const s="2027-06-19T09:00:00+07:00",e="2027-06-19T14:00:00+07:00";
 const before=Invitation.countdownParts(s,e,+new Date("2027-06-18T08:00:00+07:00"));
 assert.deepEqual(before,{state:"before",days:1,hours:1,minutes:0,seconds:0});
 assert.equal(Invitation.countdownParts(s,e,+new Date("2027-06-19T10:00:00+07:00")).state,"during");
 const after=Invitation.countdownParts(s,e,+new Date("2027-06-20T00:00:00+07:00"));
 assert.equal(after.state,"after");assert.ok(after.days>=0&&after.seconds>=0);
 assert.equal(Invitation.countdownParts("x","y").state,"invalid");
});
test("programme is config-driven with fictional demo venue info",()=>{
 const config=fs.readFileSync(path.join(__dirname,"..","config.js"),"utf8");
 assert.match(config,/events:\[/);assert.match(config,/Akad Nikah/);assert.match(config,/Resepsi/);
 assert.match(config,/fiktif/);assert.match(config,/mapsUrl/);
 const html=fs.readFileSync(path.join(__dirname,"..","index.html"),"utf8");
 assert.match(html,/class="seal"/);assert.match(html,/cd-seconds/);
 assert.match(html,/rel="noopener noreferrer"/);
});
