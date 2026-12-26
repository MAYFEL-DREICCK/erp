/* ERP Central A&A · trabajador sin conexión · versión 1.0.0 (8e966db60c) */
const V='erp-1.0.0-8e966db60c';
const CORE=['./','./index.html','./app.js?v=1.0.0','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/maskable-192.png','./icons/maskable-512.png','./icons/apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('erp-')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('message',e=>{if(e.data==='skip')self.skipWaiting()});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==self.location.origin)return;
  e.respondWith(caches.open(V).then(async c=>{
    const hit=await c.match(r.mode==='navigate'?'./index.html':r);if(hit)return hit;
    try{const res=await fetch(r);if(res.ok&&res.type==='basic')c.put(r,res.clone());return res}
    catch(err){const i=await c.match('./index.html');if(r.mode==='navigate'&&i)return i;throw err}
  }));
});
