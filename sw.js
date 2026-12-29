const C="ma-musique-11";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(["./","icon-192.png"])))});
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
// Network first, so an update shows at once. The copy is for offline.
self.addEventListener("fetch",e=>{if(e.request.mode==="navigate")e.respondWith(fetch(e.request).catch(()=>caches.match("./")))});
