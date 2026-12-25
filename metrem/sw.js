const C='metrem-22',B='beden-1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.json','icon-192.png','icon-512.png'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>(x.startsWith('metrem-')&&x!==C)||(x.startsWith('beden-')&&x!==B)).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
/* vücut tanıma dosyaları büyük: bir kez iner, sonra telefondan açılır */
if(e.request.url.includes('/beden/'))return e.respondWith(caches.open(B).then(c=>c.match(e.request.url).then(m=>m||fetch(e.request.url).then(r=>{if(r.ok)e.waitUntil(c.put(e.request.url,r.clone()));return r}))));
e.respondWith(fetch(e.request.url,{cache:'no-cache'}).then(r=>{if(r.ok&&!e.request.url.includes('?g=')){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
