const cacheName='uk-guide-v1'
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(cacheName)
 await cache.add(new Request('./index.html',{cache:'reload'}))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 if(e.request.mode!=='navigate'||![self.registration.scope,self.registration.scope+'index.html'].includes(u.origin+u.pathname))return
 e.respondWith((async()=>{
 const cache=await caches.open(cacheName)
 try{
 const r=await fetch(e.request)
 if(r.ok){await cache.put('./index.html',r.clone());return r}
 return await cache.match('./index.html')||r
 }catch{return await cache.match('./index.html')}
 })())
})
