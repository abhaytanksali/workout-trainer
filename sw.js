// Offline copy of the app. The page is checked for updates each time it opens with internet; the big figure files are kept apart
// and fetched again only when they change, so a small update stays small.
const VERSION = "home-trainer-v62-2026-12-25", FIGURES = "home-trainer-figures-0351d0b932";
const FILES = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png"];
const BIG = ["body-man.js", "body-woman.js", "figures.js", "pics-man.js", "pics-woman.js", "tech-arms.js", "tech-balmob.js", "tech-core.js", "tech-figures.js", "tech-hips.js", "tech-legs.js", "tech-upper.js", "technique.js"];
const fill = (name, list) => caches.open(name).then(c => Promise.all(list.map(f => c.match(f).then(hit => hit || fetch(new Request(f, { cache: "reload" })).then(r => { if (!r.ok) throw Error(f); return c.put(f, r); })))));
self.addEventListener("install", e => { e.waitUntil(Promise.all([fill(VERSION, FILES), fill(FIGURES, BIG)]).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => /^home-trainer/.test(k) && k !== VERSION && k !== FIGURES).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return; // videos play from YouTube and are never saved on the phone
  if (e.request.mode === "navigate" || url.pathname.endsWith("/index.html")) {
    // page: try the network so updates arrive, fall back to the saved copy offline
    e.respondWith(fetch(e.request).then(r => { if (r.ok) { const cp = r.clone(); caches.open(VERSION).then(c => c.put("index.html", cp)); } return r; }).catch(() => caches.match("index.html")));
    return;
  }
  // everything else: the saved copy first, then the network
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request)));
});
