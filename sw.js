const C='fs-tattooaria-v1';
const CORE=['.','index.html','manifest.json',
'img/hero-costas-oriental.jpg','img/realismo-braco-leao-aguia.jpg','img/realismo-jesus-antebraco.jpg',
'img/anime-vegeta.jpg','img/anime-nanami.jpg','img/fineline-lobo-floral.jpg',
'img/processo-espartano-disciplina.jpg','img/realismo-one-life.jpg','img/processo-fechamento-leao.jpg',
'icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).then(r=>{var cp=r.clone();caches.open(C).then(c=>c.put('index.html',cp));return r}).catch(()=>caches.match('index.html')));return}
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
