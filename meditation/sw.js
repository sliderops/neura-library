const V='meditation-2',KERN=['./','manifest.webmanifest','icon-192.png','bilder/aquarell.webp'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(KERN)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('meditation-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
/* Seite immer frisch holen, Ton aus dem Speicher; ohne Internet alles aus dem Speicher */
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 const holen=()=>fetch(e.request).then(r=>{if(r.status===200){const k=r.clone();e.waitUntil(caches.open(V).then(c=>c.put(e.request,k)))}return r});
 e.respondWith(/\.mp3$/.test(new URL(e.request.url).pathname)?caches.match(e.request).then(r=>r||holen()):holen().catch(()=>caches.match(e.request,{ignoreSearch:true})))});
