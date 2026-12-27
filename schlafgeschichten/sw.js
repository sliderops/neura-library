const V='schlaf-2',KERN=['./','stories.js','shop.js','manifest.webmanifest','icon-192.png','fonts/literata-latin-500-normal.woff2','fonts/figtree-latin-400-normal.woff2','fonts/figtree-latin-600-normal.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(KERN)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('schlaf-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 const holen=()=>fetch(e.request).then(r=>{if(r.status===200){const k=r.clone();e.waitUntil(caches.open(V).then(c=>c.put(e.request,k)))}return r});
 e.respondWith(e.request.url.includes('/audio/')?caches.match(e.request).then(r=>r||holen()):holen().catch(()=>caches.match(e.request,{ignoreSearch:true})))});
