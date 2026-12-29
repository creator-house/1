/* 크리에이터 보드: 항상 새 화면을 먼저 받고, 못 받을 때만 이 폰에 저장해 둔 마지막 화면을 보여줘요 */
var C='board-1';
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return c.addAll(['./','sky.css?v=2','stamp.webp'])}).catch(function(){}))});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){
  var q=e.request,u=new URL(q.url);
  if(q.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(caches.open(C).then(function(c){
    var old=function(){return c.match(q,{ignoreSearch:q.mode==='navigate'})};
    var net=fetch(q).then(function(r){if(r.ok)c.put(q.mode==='navigate'?u.pathname:q,r.clone());if(r.status>=500)return old().then(function(o){return o||r});return r});
    var slow=new Promise(function(ok){setTimeout(ok,8000)}).then(old).then(function(o){return o||net});
    return Promise.race([net,slow]).catch(function(){return old().then(function(o){return o||Response.error()})});
  }));
});
