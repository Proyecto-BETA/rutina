var V="rutina-v1";
var FILES=["/rutina/","/rutina/index.html","/rutina/manifest.webmanifest","/rutina/icon-192.png","/rutina/icon-512.png","/rutina/privacy.html"];
self.addEventListener("install",function(e){
  e.waitUntil(caches.open(V).then(function(c){
    return c.addAll(FILES.map(function(u){return new Request(u,{cache:"reload"})}));
  }).then(function(){return self.skipWaiting()}));
});
self.addEventListener("activate",function(e){
  e.waitUntil(caches.keys().then(function(k){
    return Promise.all(k.filter(function(x){return x.indexOf("rutina-")===0&&x!==V}).map(function(x){return caches.delete(x)}));
  }).then(function(){return self.clients.claim()}));
});
self.addEventListener("fetch",function(e){
  var r=e.request,u=new URL(r.url);
  if(r.method!=="GET"||u.origin!==location.origin||u.pathname.indexOf("/rutina/")!==0)return;
  e.respondWith(
    fetch(new Request(r.url,{cache:"no-cache"})).then(function(res){
      if(res&&res.ok){var cp=res.clone();caches.open(V).then(function(c){c.put(r,cp)})}
      return res;
    }).catch(function(){
      return caches.match(r,{ignoreSearch:true}).then(function(h){return h||caches.match("/rutina/index.html")});
    })
  );
});
