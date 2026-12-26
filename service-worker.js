const CACHE='cantieri-v2';
const ASSETS=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png',
  'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
// cancella solo le vecchie cache di Cantieri, non quelle di altre app sullo stesso sito
self.addEventListener('activate',e=>e.waitUntil(caches.keys()
  .then(ks=>Promise.all(ks.filter(k=>k.startsWith('cantieri-')&&k!==CACHE).map(k=>caches.delete(k))))
  .then(()=>self.clients.claim())));
// prima la rete (così gli aggiornamenti arrivano subito), senza rete la copia salvata
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.open(CACHE).then(c=>fetch(e.request).then(res=>{
    if(res.ok||res.type==='opaque')c.put(e.request,res.clone());
    return res;
  }).catch(()=>c.match(e.request).then(r=>r||Response.error()))));
});
