const VERSION = "home-trainer-v71-2026-12-31", FIGURES = "home-trainer-figures-0c42aed012";
const FILES = ["./", "index.html", "manifest.webmanifest", "app-icon-192.png", "app-icon-512.png", "app-icon-round.png", "app-icon-iphone.png", "app-icon-tab.png"];
const BIG = ["body-man.js", "body-woman.js", "figures.js", "pics-man.js", "pics-woman.js", "tech-arms.js", "tech-balmob.js", "tech-core.js", "tech-figures.js", "tech-hips.js", "tech-legs.js", "tech-upper.js", "technique.js"];
const fill = (name, list) => caches.open(name).then(c => Promise.all(list.map(f => c.match(f).then(hit => hit || fetch(new Request(f, { cache: "reload" })).then(r => { if (!r.ok) throw Error(f); return c.put(f, r); })))));
self.addEventListener("install", e => { e.waitUntil(Promise.all([fill(VERSION, FILES), fill(FIGURES, BIG)]).then(() => self.skipWaiting())); });
const keep = async k => { const p = /^home-trainer-v/.test(k) && await (await caches.open(k)).match("./"); if (p && /const (PROFILE|LOADS) = \{/.test(await p.clone().text())) await (await caches.open("home-trainer-before")).put("./", p); };
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(async ks => { for (const k of ks.filter(k => /^home-trainer/.test(k) && k !== VERSION && k !== FIGURES && k !== "home-trainer-before")) { await keep(k).catch(() => { }); await caches.delete(k); } }).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return; // videos play from YouTube and are never saved on the phone
  if (e.request.mode === "navigate" || url.pathname.endsWith("/index.html")) {
    e.respondWith(fetch(e.request).then(r => { if (r.ok) { const cp = r.clone(); caches.open(VERSION).then(c => c.put("index.html", cp)); } return r; }).catch(() => caches.match("index.html")));
    return;
  }
  const f = url.pathname.split("/").pop(), again = url.search.startsWith("?again");
  const net = () => fetch(again ? new Request(f, { cache: "reload" }) : e.request).then(r => { if (r.ok && r.status === 200 && BIG.includes(f)) { const cp = r.clone(); e.waitUntil(caches.open(FIGURES).then(c => c.put(f, cp)).catch(() => { })); } return r; });
  e.respondWith(again ? net() : caches.match(e.request, { ignoreSearch: true }).then(hit => hit || net()));
});
