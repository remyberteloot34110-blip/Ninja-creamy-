const V='creami-1';
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(['./','manifest.json','icone-192.png','icone-512.png'])).then(()=>skipWaiting())));
self.addEventListener('fetch',e=>e.respondWith(fetch(e.request).then(r=>{const c=r.clone();if(r.ok)caches.open(V).then(k=>k.put(e.request,c));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}))));
