/* Lets the portfolio open without a connection (shows the "You're offline" screen instead of Safari's error).
   Online, everything always comes fresh from the network first, so updates appear as usual. */
const CACHE = "lucasndrn-v4";
const SHELL = ["./", "index.html", "lang.json", "fonts/Asul-Regular.woff2", "fonts/Asul-Bold.woff2", "fonts/DMSans-Variable.woff2", "grain.png", "logo-ln.png", "emblem.png", "favicon-32.png", "apple-touch-icon.png"];
const MAX_PHOTOS = 80;                                           // photos kept for offline viewing (the most recently seen)

self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });

self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin) return;          // GitHub, stats etc.: untouched
  if (/\/engine\//.test(url.pathname)) return;                                  // the depth tool of the helper page: large, the browser keeps it itself
  if (/\/add-[^/]*\.html$/.test(url.pathname)) return;                         // the helper page: never cached
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    try {
      const res = await fetch(req, { cache: "no-cache" });          // always ask the server if the file changed (skips the browser's own 10-minute copy), so a new version shows at once
      if (res.ok) {
        const key = req.mode === "navigate" ? "index.html" : req;
        c.put(key, res.clone()).then(() => trim(c)).catch(() => {});
      }
      return res;
    } catch (err) {                                                             // offline: use the saved copy
      return (await c.match(req.mode === "navigate" ? "index.html" : req, { ignoreSearch: req.mode === "navigate" })) || (req.mode === "navigate" ? c.match("./") : Response.error());
    }
  })());
});

async function trim(c) {
  const keys = (await c.keys()).filter(r => /\/(photos|web|crown\/all)\//.test(new URL(r.url).pathname));
  for (let i = 0; i < keys.length - MAX_PHOTOS; i++) await c.delete(keys[i]);
}
