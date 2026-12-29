// Online: fetch the newest files. Offline: use the saved copy.
const C='study-journal';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.json','icon-192.png','icon-512.png'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
 const own=new URL(r.url).origin===location.origin;
 e.respondWith(fetch(r,own?{cache:'no-cache'}:{}).then(x=>{if(x.ok||x.type==='opaque'){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x})
 .catch(()=>caches.match(r,{ignoreSearch:own}).then(x=>x||(r.mode==='navigate'?caches.match('./'):Response.error()))))});
