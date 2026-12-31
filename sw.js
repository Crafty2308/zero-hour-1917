// Keeps the whole game on the device. Change the number when index.html changes.
const C='zerohour-21',F=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
// Another app on the same site may clear caches, so a missing file is fetched and stored again.
const fill=()=>caches.open(C).then(c=>c.addAll(F));
self.addEventListener('install',e=>e.waitUntil(fill().then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('zerohour-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>{if(r)return r;if(e.request.mode==='navigate')e.waitUntil(fill().catch(()=>{}));return fetch(e.request)}))});
