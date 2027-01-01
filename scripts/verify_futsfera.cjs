const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root,"app.html"),"utf8");
assert.equal((html.match(/<h1\b/gi)||[]).length,1);
assert.match(html, /<button[^>]+disabled[^>]+id="futsfera-download"/);
assert.doesNotMatch(html, /index\.html#join|srp-mobile-cta|href="[^"]+\.apk/);
assert.match(html, /href="https:\/\/srp-vlg\.ru\/app\.html"/);
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);
assert.equal(new Set(ids).size,ids.length);
for (const [,id] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(id),id);
for (const file of fs.readdirSync(root).filter(x=>x.endsWith(".html"))) {
  const page=fs.readFileSync(path.join(root,file),"utf8");
  assert.doesNotMatch(page, /<a\b[^>]*href="app\.html"[^>]*>\s*Приложение\s*<\/a>/i,file);
}
const source=fs.readFileSync(path.join(root,"js","futsfera-goals.js"),"utf8");
let consent="accepted", events=[],listeners=[];
const win={__srpMetrikaStarted:true,ym:(...x)=>events.push(x),localStorage:{getItem:()=>consent}};
const doc={addEventListener:(type,fn)=>{assert.equal(type,"click");listeners.push(fn)}};
vm.runInNewContext(source,{window:win,document:doc});
vm.runInNewContext(source,{window:win,document:doc});
assert.equal(listeners.length,1);
function click(name, disabled=false){listeners[0]({target:{closest:()=>({getAttribute:k=>k==="aria-disabled"?(disabled?"true":null):name})}})}
for (const name of ["vk","instructions","support","download"]) click(name);
click("download",true);click("unknown");click("constructor");
assert.deepEqual(events.map(x=>Array.from(x)),["vk","instructions","support","download"].map(x=>[114132098,"reachGoal","futsfera_"+x+"_click"]));
consent="rejected";click("vk");assert.equal(events.length,4);
consent="accepted";win.__srpMetrikaStarted=false;click("vk");assert.equal(events.length,4);
console.log("WEB-FUT-01: navigation, H1, anchors, disabled download, product goals and consent OK");
