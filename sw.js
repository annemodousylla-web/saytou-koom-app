var V="sk-v2",A=["./","index.html","config.js","manifest.json","icon-192.png","icon-512.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(A)}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!=V}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){if(e.request.method!="GET")return;
 e.respondWith(caches.open(V).then(function(c){return c.match(e.request).then(function(r){
  var n=fetch(e.request).then(function(x){if(x&&x.ok)c.put(e.request,x.clone());return x}).catch(function(){return r||c.match("index.html")});
  return r||n})}))});
