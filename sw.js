"use strict";
const VERSION="0.2.16",CACHE="escalc-web-"+VERSION;
const FILES=["./index.html","./engine.js?v="+VERSION,"./app.js?v="+VERSION,"./features.js?v="+VERSION,"./updater.js?v="+VERSION,"./manifest.webmanifest","./escalc-icon-192.png","./escalc-icon-512.png","./escalc-maskable-512.png"];
self.addEventListener("install",e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);const reqs=FILES.map(path=>new Request(new URL(path,self.registration.scope),{cache:"reload"}));const responses=await Promise.all(reqs.map(r=>fetch(r)));if(responses.some(r=>!r.ok))throw Error("Missing shell");const html=await responses[0].clone().text();if(!html.includes('name="escalc-version" content="'+VERSION+'"'))throw Error("Deploy not ready");await Promise.all(reqs.map((r,i)=>c.put(r,responses[i])));await self.skipWaiting()})()));
self.addEventListener("activate",e=>e.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(k=>k.startsWith("escalc-web-")&&k!==CACHE).map(k=>caches.delete(k)));await self.clients.claim()})()));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==self.location.origin)return;const scope=new URL(self.registration.scope),relative=u.pathname.slice(scope.pathname.length);
 if(relative==="version.json"||relative==="sw.js"){e.respondWith(fetch(e.request,{cache:"no-store"}));return}
 if(e.request.mode==="navigate"){e.respondWith((async()=>{try{const r=await fetch(e.request,{cache:"no-store"});if(r.ok)return r;throw Error("navigation")}catch{const cached=await caches.match(new URL("./index.html",self.registration.scope));return cached||Response.error()}})());return}
 const isVersioned=["engine.js","app.js","features.js","updater.js"].includes(relative);if(isVersioned){e.respondWith((async()=>{const cache=await caches.open(CACHE),hit=await cache.match(e.request);if(hit)return hit;return fetch(e.request,{cache:"no-store"})})());return}
 e.respondWith((async()=>{const cache=await caches.open(CACHE);const hit=await cache.match(e.request);if(hit)return hit;return fetch(e.request)})())
});
