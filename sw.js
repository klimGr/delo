const CACHE='plintus-shell-20261203-3';
const files=['plintus.html','manifest.webmanifest','pwa.js','icon-180.png','icon-192.png','icon-512.png','studio/navigation.js','studio/launch.js','studio/telegram-web-app.js','studio/telegram-sdk-LICENSE.txt','studio/orders.js','studio/orders.css','studio/tools.js','studio/tools.css','studio/tips.js','studio/crown-measure.png','studio/saw-concepts.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(files)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const key of await caches.keys())if(key.startsWith('plintus-shell-')&&key!==CACHE)await caches.delete(key);
  await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
  const url=new URL(event.request.url),base=new URL(self.registration.scope);
  if(event.request.method!=='GET'||url.origin!==base.origin||!url.pathname.startsWith(base.pathname))return;
  const path=url.pathname.slice(base.pathname.length);
  const key=event.request.mode==='navigate'&&['','index.html','plintus.html'].includes(path)?'plintus.html':path;
  if(files.includes(key))event.respondWith(caches.open(CACHE).then(async cache=>(await cache.match(new URL(key,base).href))||fetch(event.request)));
});
self.addEventListener('fetch',event=>{
  const req=event.request,u=new URL(req.url);
  if(req.method!=='GET'||u.hostname!=='uizymjtflqoicpnifoue.supabase.co'||!u.pathname.startsWith('/storage/v1/object/sign/'))return;
  event.respondWith((async()=>{
    const cache=await caches.open('plintus-signed-photos-v1');
    const saved=await cache.match(req);
    if(saved)return saved;
    const res=await fetch(req);
    if(res.ok||res.type==='opaque')await cache.put(req,res.clone());
    return res;
  })());
});
