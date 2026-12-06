const C='mn-chat-v4';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin===location.origin){
    e.respondWith(fetch(r,{cache:'no-store'}).then(res=>{const c=res.clone();caches.open(C).then(x=>x.put(r,c));return res}).catch(()=>caches.match(r)));
  }else if(/(^|\.)gstatic\.com$|(^|\.)googleapis\.com$/.test(u.hostname)&&!/firestore|identitytoolkit|securetoken|firebaseio/.test(u.hostname)){
    e.respondWith(caches.match(r).then(c=>c||fetch(r).then(res=>{const k=res.clone();caches.open(C).then(x=>x.put(r,k));return res})));
  }
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{
    for(const c of l){if('focus'in c)return c.focus()}
    return clients.openWindow('./')}));
});
