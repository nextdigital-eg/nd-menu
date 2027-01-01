const V='sketo-pwa-v1-dash';
const SHELL=['./','./index.html','./menu-data.js','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).catch(()=>{}).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET') return;
  let u; try{u=new URL(req.url)}catch(_){return}
  if(u.origin!==self.location.origin) return;
  if(/\/(api|admin|order|orders|menu|license|customer|auth|ops|staff)\b/.test(u.pathname)) return;
  const isHTML = req.mode==='navigate' || (req.headers.get('accept')||'').indexOf('text/html')>=0;
  if(isHTML){
    e.respondWith(fetch(req).then(r=>{const cp=r.clone();caches.open(V).then(c=>c.put(req,cp)).catch(()=>{});return r;})
      .catch(()=>caches.match(req).then(m=>m||caches.match('./index.html'))));
    return;
  }
  e.respondWith(caches.match(req).then(m=>m||fetch(req).then(r=>{const cp=r.clone();caches.open(V).then(c=>c.put(req,cp)).catch(()=>{});return r;}).catch(()=>m)));
});
