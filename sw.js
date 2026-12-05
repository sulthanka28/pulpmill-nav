/* sw.js — service worker: cache agar aplikasi bisa dibuka offline.
   Ubah angka VERSI setiap kali Anda mengedit file, supaya cache diperbarui. */
const VERSI="pulpmill-v1";
const FILE=["./", "index.html", "style.css", "manifest.json", "icon-192.png", "icon-512.png", "lang.js", "data.js", "core.js", "map2d.js", "ui.js", "alert.js", "gps.js", "map3d.js", "main.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(VERSI).then(c=>c.addAll(FILE)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==VERSI).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{const cp=res.clone();caches.open(VERSI).then(c=>c.put(e.request,cp));return res}).catch(()=>caches.match("index.html"))));
});
