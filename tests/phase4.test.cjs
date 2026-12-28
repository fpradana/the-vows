const test=require("node:test");const assert=require("node:assert/strict");
const fs=require("node:fs");const path=require("node:path");
const Engine=require("../engine.js");
test("RSVP validation: required fields, guest limits, deadline",()=>{
 assert.equal(Engine.validateRsvp({name:"",attendance:"attending",guests:1},{}).ok,false);
 assert.equal(Engine.validateRsvp({name:"A",attendance:"attending",guests:5},{maxGuests:2}).ok,false);
 assert.equal(Engine.validateRsvp({name:"A",attendance:"unable",guests:9},{}).value.guests,0);
 const closed=Engine.validateRsvp({name:"A",attendance:"attending",guests:1},
  {deadline:"2020-01-01T00:00:00Z"});
 assert.equal(closed.ok,false);assert.ok(closed.errors.deadline);
 assert.equal(Engine.validateRsvp({name:"A",attendance:"attending",guests:2},{maxGuests:2}).ok,true);
});
test("wish validation caps lengths; demo adapter dedupes RSVP",async()=>{
 assert.equal(Engine.validateWish({name:"A",message:""}).ok,false);
 assert.equal(Engine.validateWish({name:"A",message:"x".repeat(999)}).value.message.length,280);
 const store={};const fake={getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=v};
 const a=Engine.demoAdapter(fake);
 assert.equal((await a.submitRsvp({name:"Budi",attendance:"attending",guests:1,message:""})).updated,false);
 assert.equal((await a.submitRsvp({name:"budi",attendance:"unable",guests:0,message:""})).updated,true);
 await a.submitWish({name:"<script>alert(1)</script>",message:"<b>Selamat</b>",status:"pending"});
 const wishes=await a.listWishes();assert.equal(wishes.length,1);
});
test("UI renders user content as text; demo labelled; fictional gift",()=>{
 const app=fs.readFileSync(path.join(__dirname,"..","app.js"),"utf8");
 assert.doesNotMatch(app,/innerHTML/);
 const html=fs.readFileSync(path.join(__dirname,"..","index.html"),"utf8");
 assert.match(html,/Mode demo/);assert.match(html,/id="rsvp-form"/);
 const config=fs.readFileSync(path.join(__dirname,"..","config.js"),"utf8");
 assert.match(config,/Bank Contoh \(demo\)/);assert.match(config,/music:\{enabled:false/);
});
