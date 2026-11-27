const CACHE='institut-v1';
const SHELL=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png'];
const CDN=[
 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js',
 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js',
 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js',
 'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js'];
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){
    return Promise.all(SHELL.concat(CDN).map(function(u){return c.add(u).catch(function(){});}));
  }).then(function(){return self.skipWaiting();}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(ks){
    return Promise.all(ks.filter(function(k){return k!==CACHE;}).map(function(k){return caches.delete(k);}));
  }).then(function(){return self.clients.claim();}));
});
self.addEventListener('fetch',function(e){
  const req=e.request;
  if(req.method!=='GET')return;
  const url=new URL(req.url);
  // الصفحة الرئيسية: من الشبكة إن توفرت، وإلا من الكاش
  if(req.mode==='navigate'){
    e.respondWith(fetch(req).then(function(r){
      const copy=r.clone();caches.open(CACHE).then(function(c){c.put('./index.html',copy);});return r;
    }).catch(function(){return caches.match('./index.html');}));
    return;
  }
  // واجهات Firebase (المصادقة وقاعدة البيانات) تتولاها المكتبة نفسها
  if(url.hostname.endsWith('googleapis.com')&&!url.hostname.includes('fonts'))return;
  // الملفات الثابتة: من الكاش أولًا
  e.respondWith(caches.match(req).then(function(hit){
    if(hit)return hit;
    return fetch(req).then(function(r){
      if(r.ok&&(url.origin===self.location.origin||/gstatic|cdnjs|fonts\.g/.test(url.hostname))){
        const copy=r.clone();caches.open(CACHE).then(function(c){c.put(req,copy);});
      }
      return r;
    });
  }));
});
