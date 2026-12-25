/* Keeps the app working offline. It only ever stores the app's own files and the typefaces. */
const C = 'palace-3546144b2c', F = ['./', 'index.html', 'manifest.webmanifest', 'icon-180.png', 'icon-512.png', 'bow-64.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(F)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('palace-') && x !== C && x !== 'palace-fonts').map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET') return;
  const font = /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname); if (!font && u.origin !== location.origin) return;
  if (font) return e.respondWith(caches.open('palace-fonts').then(async c => (await c.match(e.request)) || fetch(e.request).then(r => { c.put(e.request, r.clone()); return r; })));
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)); } return r; }).catch(async () => (await caches.match(e.request, {ignoreSearch: true})) || caches.match('index.html')));
});
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil(self.clients.matchAll({type: 'window', includeUncontrolled: true}).then(l => l[0] ? l[0].focus() : self.clients.openWindow('./'))); });
