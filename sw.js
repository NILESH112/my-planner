const CACHE='my-planner-shell-v1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('push',event=>{
 let payload={title:'My Planner',body:'You have a reminder.',url:'https://nilesh112.github.io/my-planner/'};
 try{if(event.data)payload={...payload,...event.data.json()}}catch(e){}
 event.waitUntil(self.registration.showNotification(payload.title,{body:payload.body,icon:'./icon.svg',badge:'./icon.svg',tag:'planner-'+Date.now(),data:{url:payload.url||'./'}}));
});
self.addEventListener('notificationclick',event=>{
 event.notification.close();
 event.waitUntil((async()=>{const url=new URL(event.notification.data?.url||'./',self.location.origin);if(url.origin!==self.location.origin)return;const windows=await clients.matchAll({type:'window',includeUncontrolled:true});for(const win of windows){if(win.url.startsWith(url.origin+url.pathname)&&'focus'in win)return win.focus()}return clients.openWindow(url.href)})());
});
