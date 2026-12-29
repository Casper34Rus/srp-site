const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const root = path.join(__dirname, "..");
const script = path.join(root, "js", "recruitment-goals.js");
const pages = ["index", "contacts", "football-centralny", "football-voroshilovskiy", "parents", "football-age", "choose-football-school", "first-football-training", "football-6-7", "football-8-10", "football-for-girls", "winter-football", "app", "documents", "hall", "matches", "nominations", "reports", "stats", "tournaments"];
assert.ok(fs.existsSync(script), "Shared recruitment goal tracking must exist");
const source = fs.readFileSync(script, "utf8");
for (const name of pages) {
  const html = fs.readFileSync(path.join(root, name + ".html"), "utf8");
  assert.equal((html.match(/\/js\/recruitment-goals\.js/g) || []).length, 1, name);
  assert.ok(!html.includes("SRP_METRIKA_GOALS_START"), name + " must not duplicate shared goals");
}
function session(page, accepted = true, started = true) {
  const events = [], listeners = [];
  let consent = accepted ? "accepted" : "rejected";
  const win = { location: { href: "https://srp-vlg.ru/" + page, origin: "https://srp-vlg.ru" },
    __srpMetrikaStarted: started, ym: (...args) => events.push(args),
    localStorage: { getItem: () => consent } };
  const doc = { addEventListener(type, cb) { assert.equal(type, "click"); listeners.push(cb); } };
  vm.runInNewContext(source, { window: win, document: doc, URL });
  vm.runInNewContext(source, { window: win, document: doc, URL });
  assert.equal(listeners.length, 1, "Script must not register twice");
  return { events, refuse: () => { consent = "rejected"; },
    click: href => listeners[0]({ target: { closest: () => ({ getAttribute: () => href }) } }) };
}
const s = session("football-centralny.html");
for (const href of ["tel:+79375357501", "https://vk.com/srpkids", "https://vk.ru/srpkids/", "index.html#join", "/#join"]) s.click(href);
for (const href of ["https://vk.com/club243212402", "https://vk.com/srpkids-fake", "https://unrelated.test/#join", "contacts.html", "mailto:ano-srp@yandex.ru", "#join"]) s.click(href);
assert.deepEqual(s.events.map(x => Array.from(x)), ["srp_phone_click","srp_vk_click","srp_vk_click","srp_trial_click","srp_trial_click"].map(n=>[114132098,"reachGoal",n]));
const home = session("");
home.click("#join"); assert.equal(home.events[0][2], "srp_trial_click");
home.refuse(); home.click("tel:+79375357501"); assert.equal(home.events.length, 1);
const no = session("contacts.html", false); no.click("tel:+79375357501"); assert.equal(no.events.length, 0);
const unloaded = session("contacts.html", true, false); unloaded.click("https://vk.com/srpkids"); assert.equal(unloaded.events.length, 0);
console.log("Recruitment goals: page coverage, consent, correct click attribution, no duplicates OK");
