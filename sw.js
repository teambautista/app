// Copia de la app en el celular: arranca aunque la señal sea mala.
// Avisos al celular (OneSignal). Si no carga (sin señal), la app sigue funcionando.
try{importScripts('https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js');}catch(e){}
var C='tb-app-1',BASE=['./','./manifest.json','./icon.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(BASE);}).catch(function(){}).then(function(){return self.skipWaiting();}));});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==C;}).map(function(k){return caches.delete(k);}));}).then(function(){return self.clients.claim();}));});
function guarda(k,x){if(x&&(x.ok||x.type==='opaque')){var y=x.clone();caches.open(C).then(function(c){c.put(k,y);});}return x;}
// Página: primero internet (si contesta en 3.5 s), si no, la copia guardada.
function pagina(r){return new Promise(function(res){var listo=false,fin=function(x){if(!listo&&x){listo=true;res(x);}};
  var t=setTimeout(function(){caches.match('./').then(fin);},3500);
  fetch(r).then(function(x){clearTimeout(t);if(x.ok)guarda('./',x);fin(x);}).catch(function(){clearTimeout(t);caches.match('./').then(function(m){fin(m||Response.error());});});});}
self.addEventListener('fetch',function(e){var r=e.request;if(r.method!=='GET')return;var u=new URL(r.url);
  if(u.origin===self.location.origin){if(/version\.json$/.test(u.pathname)||/sw\.js$/.test(u.pathname))return;
    if(r.mode==='navigate'||/\/(index\.html)?$/.test(u.pathname)){e.respondWith(pagina(r));return;}
    e.respondWith(fetch(r).then(function(x){return guarda(r,x);}).catch(function(){return caches.match(r);}));return;}
  if(/(^|\.)(googleusercontent\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)$/.test(u.hostname)){
    e.respondWith(caches.match(r).then(function(m){return m||fetch(r).then(function(x){return guarda(r,x);});}));}
});
// Notificación del descanso (la pone la app): al tocarla, abre la app.
self.addEventListener('notificationclick',function(e){if(e.notification.tag!=='tb-descanso')return;e.notification.close();
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(function(cs){for(var i=0;i<cs.length;i++){if(cs[i].url.indexOf('/app/')>=0&&cs[i].focus)return cs[i].focus();}return self.clients.openWindow('./');}));});
