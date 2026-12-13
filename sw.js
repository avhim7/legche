const cachePrefix='legche-app-'
importScripts('./releases.js')
const latest=releases[0]
const release={version:latest.version,changes:[...latest.added,...(latest.fixed||[])]}
const current=cachePrefix+release.version
const assets=['./','./index.html','./app.css','./app.js','./releases.js','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png']
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(current).then(cache=>cache.addAll(assets.map(path=>new Request(path,{cache:'reload'})))))
})
self.addEventListener('message',event=>{
 if(event.data==='release')event.ports[0]?.postMessage(release)
 if(event.data==='activate')event.waitUntil(self.skipWaiting())
})
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const keys=await caches.keys()
 await Promise.all(keys.filter(k=>k.startsWith(cachePrefix)&&k!==current).map(k=>caches.delete(k)))
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const req=event.request
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return
 event.respondWith((async()=>{
  const cache=await caches.open(current)
  const hit=await cache.match(req,{ignoreSearch:true})
  if(hit)return hit
  try{return await fetch(req)}
  catch{return (req.mode==='navigate'&&await cache.match('./'))||Response.error()}
 })())
})
