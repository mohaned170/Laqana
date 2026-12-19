var C='laqana-v1',A=['./','./manifest.json'];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('fetch',e=>{if(e.request.method=='GET')e.respondWith(caches.open(C).then(c=>c.match(e.request).then(h=>{var n=fetch(e.request).then(r=>{if(r.status==200)c.put(e.request,r.clone());return r}).catch(()=>h||c.match('./'));return h||n})))});
