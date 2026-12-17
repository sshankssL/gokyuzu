/* Yedi Gök: internetsiz çalışma. Uygulama ilk açılışta cihaza kaydedilir;
   internet varsa her açılışta yeni sürüm kontrol edilir (4 sn içinde gelmezse kayıtlı sürüm açılır). */
const C = "gokyuzu-v0.8.4";
const FILES = ["./", "./index.html", "./manifest.webmanifest", "./manifest_en.webmanifest", "./manifest_ru.webmanifest", "./manifest_es.webmanifest", "./manifest_de.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/apple-touch-icon.png"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  if (r.mode === "navigate") {
    e.respondWith((async () => {
      const c = await caches.open(C);
      try {
        const n = await Promise.race([fetch(r), new Promise((_, no) => setTimeout(() => no(new Error("yavaş")), 4000))]);
        if (n.ok) c.put("./index.html", n.clone());
        return n;
      } catch (x) {
        return (await c.match("./index.html")) || (await c.match("./")) || Response.error();
      }
    })());
    return;
  }
  e.respondWith(caches.match(r).then(m => m || fetch(r).then(n => {
    if (n.ok) { const cp = n.clone(); caches.open(C).then(c => c.put(r, cp)); }
    return n;
  })));
});
