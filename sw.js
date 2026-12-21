// Service worker: makes repeat visits faster and lets the site be installed as an app.
// Pages, CSS and JS are always fetched fresh first (so your updates show up), with a saved copy only as an offline fallback.
var V='zy-v1';
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(V).then(function(c){return c.addAll(['./','index.html','css/style.css','js/main.js','js/config.js']).catch(function(){})}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==V}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
function put(r,res){if(res&&res.ok){var c=res.clone();caches.open(V).then(function(x){x.put(r,c).then(function(){return x.keys()}).then(function(ks){if(ks.length>180)x.delete(ks[5])})})}return res}
self.addEventListener('fetch',function(e){
  var r=e.request;if(r.method!=='GET')return;
  var u=new URL(r.url);if(u.origin!==location.origin)return;           // only this site (not GitHub API, not the image resizer)
  var isImg=/\.(jpe?g|png|webp|gif|avif|svg|woff2?)$/i.test(u.pathname);
  if(isImg&&u.search.indexOf('v=')>-1){                                // images with a version stamp never change: cache first
    e.respondWith(caches.match(r).then(function(h){return h||fetch(r).then(function(res){return put(r,res)})}));return}
  if(isImg){                                                           // other images (logos...): show saved copy, refresh in background
    e.respondWith(caches.match(r).then(function(h){var n=fetch(r).then(function(res){return put(r,res)}).catch(function(){return h});return h||n}));return}
  e.respondWith(fetch(r,{cache:'no-cache'}).then(function(res){return put(r,res)}).catch(function(){return caches.match(r).then(function(h){return h||caches.match('index.html')})}));
});
