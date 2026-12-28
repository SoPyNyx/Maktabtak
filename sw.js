var C="lib-039529de-s2",CORE=["./","index.html","manifest.webmanifest","icon-192.png"],CDN=/^https:\/\/(cdnjs\.cloudflare\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)\//;
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(CORE)}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!=C}).map(function(n){return caches.delete(n)}))}).then(function(){return clients.claim()}))});
/* app files: network first so updates arrive; libraries and fonts: cache first */
self.addEventListener("fetch",function(e){var q=e.request,own=q.url.indexOf(self.registration.scope)===0;if(q.method!="GET"||(!own&&!CDN.test(q.url)))return;
  function net(){return fetch(q).then(function(r){if(r.ok||r.type=="opaque"){var y=r.clone();caches.open(C).then(function(c){c.put(q,y)})}return r})}
  e.respondWith(own?net().catch(function(){return caches.match(q)}):caches.match(q).then(function(h){return h||net()}))});
