// Offline-Speicher. Seite und Programm kommen immer frisch aus dem Netz (falls erreichbar), die großen Kartendaten aus dem Speicher.
const V='vulcan-v5';
const FILES=['./','index.html','app.js','routes.json','map.json','signals.json','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(FILES.map(f=>fetch(f,{cache:'no-cache'}).then(r=>r.ok&&c.put(f,r)).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const req=e.request,u=new URL(req.url);if(req.method!=='GET'||u.origin!==location.origin)return;
 const big=/\.(json|png)$/.test(u.pathname)&&!/manifest/.test(u.pathname);
 e.respondWith(caches.open(V).then(async c=>{
  if(big){const hit=await c.match(req,{ignoreSearch:true});const net=fetch(req).then(r=>{if(r.ok)c.put(req,r.clone());return r}).catch(()=>null);return hit||(await net)||fetch(req)}
  try{const r=await fetch(req,{cache:'no-cache'});if(r.ok)c.put(req.mode==='navigate'?'index.html':req,r.clone());return r}
  catch(_){return (await c.match(req.mode==='navigate'?'index.html':req,{ignoreSearch:true}))||(await c.match('./'))||Response.error()}}))});
