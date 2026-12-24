/* Yedi Gök V0.8.5 (V0.8.6 küçük düzeltme): internetsiz çalışma.
   - İlk açılışta uygulama (index.html) bir kez cihaza kaydedilir; sonraki açılışlar internet beklemeden cihazdan açılır.
   - Yeni sürüm: tarayıcı bu dosyanın değiştiğini görünce yenisini arka planda indirir; bir sonraki açılışta yeni sürüm açılır.
   - Dil paketleri (dil/xx.js) ve tarot kartları (img/t/) yalnızca gerektiğinde iner ve saklanır; telefon başka dilleri indirmez.
   - Sürüm değişince önceden inmiş dil ve kartlar yeni önbelleğe taşınır (internet yoksa eskisi silinmez).
   - V0.9.3: yeni dil paketi inemezse eski paket yeni adla kopyalanır; o da olmazsa eski önbellek silinmez ve dil isteği eski sürümün paketiyle karşılanır. */
const SV = "0936", C = "gokyuzu-v" + SV;
const CEKIRDEK = ["./manifest.webmanifest", "./manifest_en.webmanifest", "./manifest_ru.webmanifest", "./manifest_es.webmanifest", "./manifest_de.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/apple-touch-icon.png"];
const dilUrl = d => new URL("dil/" + d + ".js?v=" + SV, self.registration.scope).href;
self.addEventListener("install", e => {
  e.waitUntil((async () => {
    const c = await caches.open(C);
    // V0.8.6: önce kapsam adresi ("./", ana ekrandan açılan adres): tarayıcı bunu az önce indirdiyse yalnız doğrular (304), sayfa ikinci kez inmez.
    let n = null;
    try { n = await fetch(new Request("./", { cache: "no-cache" })); } catch (x) {}
    if (!n || !n.ok || !/text\/html/.test(n.headers.get("content-type") || "")) n = await fetch(new Request("./index.html", { cache: "no-cache" }));
    if (!n.ok) throw new Error("index " + n.status);
    await c.put("./index.html", n);
    await c.addAll(CEKIRDEK);
    // önceki sürümden: hangi diller inmişse yenisini indir, kart görsellerini kopyala.
    // V0.9.3: yeni dil paketi inemezse (internet yok, yarıda kesildi) eski paket yeni adla bu önbelleğe kopyalanır; kopya da olmazsa
    // eski önbellek activate'te silinmez (aşağıda). Hata artık sessizce kaybolmuyor: eksik kalan dosya eski önbellekte durur.
    for (const k of await caches.keys()) {
      if (k === C || !k.startsWith("gokyuzu-")) continue;
      const e2 = await caches.open(k);
      for (const r of await e2.keys()) {
        const u = new URL(r.url), m = /\/dil\/(en|ru|es|de)\.js$/.exec(u.pathname);
        if (m) {
          const yeni = dilUrl(m[1]);
          if (await c.match(yeni)) continue;
          try { await c.add(yeni); }
          catch (x) { try { const v = await e2.match(r); if (v) await c.put(yeni, v); } catch (y) {} }
        } else if (u.pathname.includes("/img/t/")) {
          if (await c.match(r)) continue;
          try { const v = await e2.match(r); if (v) await c.put(r, v); } catch (x) {}
        }
      }
    }
    await self.skipWaiting();
  })());
});
// V0.9.3: eski önbellek yalnız içindeki dil paketlerinin ve kart görsellerinin hepsi yeni önbellekte varsa silinir (internet yoksa eskisi silinmez).
const eksikYok = async (yeni, eski) => {
  for (const r of await eski.keys()) {
    const u = new URL(r.url), m = /\/dil\/(en|ru|es|de)\.js$/.exec(u.pathname);
    const key = m ? dilUrl(m[1]) : u.pathname.includes("/img/t/") ? r : null;
    if (key && !(await yeni.match(key))) return false;
  }
  return true;
};
self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    const yeni = await caches.open(C);
    for (const k of await caches.keys()) {
      if (k === C || !k.startsWith("gokyuzu-")) continue;
      try { if (await eksikYok(yeni, await caches.open(k))) await caches.delete(k); } catch (x) {}
    }
    await self.clients.claim();
  })());
});
async function sakla(r) {
  const n = await fetch(r);
  if (n.ok) { const cp = n.clone(); caches.open(C).then(c => c.put(r, cp)).catch(() => {}); }
  return n;
}
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET") return;
  const u = new URL(r.url);
  if (u.origin !== location.origin) return;
  if (r.mode === "navigate") {
    const p = u.pathname, kapsam = new URL(self.registration.scope).pathname;
    if (!(p === kapsam || p === kapsam + "index.html")) return;
    e.respondWith((async () => {
      const m = await caches.match("./index.html", { cacheName: C }) || await caches.match("./index.html", { ignoreSearch: true });
      if (m) return m;
      try { return await sakla(new Request("./index.html")); } catch (x) { return Response.error(); }
    })());
    return;
  }
  // V0.9.3: dil paketi ağdan da inemezse, eski bir sürümün aynı dildeki paketi (adres sonu ?v= farklı) kullanılır
  const dilMi = /\/dil\/(en|ru|es|de)\.js$/.test(u.pathname);
  e.respondWith(caches.match(r).then(m => m || sakla(r).catch(async x => {
    if (dilMi) { const y = await caches.match(r, { ignoreSearch: true }); if (y) return y; }
    throw x;
  })));
});
self.addEventListener("message", e => {
  const d = e.data || {};
  if (d.tip === "dil" && d.url) e.waitUntil(caches.open(C).then(async c => { if (!(await c.match(d.url))) await c.add(d.url); }).catch(() => {}));
  if (d.tip === "tarot" && Array.isArray(d.urls)) e.waitUntil((async () => {
    const c = await caches.open(C);
    for (const x of d.urls) {
      if (typeof x !== "string" || !/^img\/t\/[a-z0-9]+\.webp$/.test(x)) continue;
      try { if (!(await c.match(x))) await c.add(x); } catch (y) { break; }
    }
  })());
});
