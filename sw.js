const VERSION="grc-v1";
const FILES=["./","index.html","manifest.json","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png",
"data/2026-01.json","data/2026-02.json","data/2026-03.json","data/2026-04.json","data/2026-05.json","data/2026-06.json",
"data/2026-07.json","data/2026-08.json","data/2026-09.json","data/2026-10.json","data/2026-11.json","data/2026-12.json"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>{
    const net=fetch(e.request).then(r=>{if(r&&r.ok){const cp=r.clone();caches.open(VERSION).then(c=>c.put(e.request,cp))}return r}).catch(()=>hit);
    return hit||net}))});
