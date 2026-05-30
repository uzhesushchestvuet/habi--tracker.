const CACHE = 'habits-v2';
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(['./']))
  );
  self.skipWaiting();
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request))
  );
});

// Push-уведомления (если захотите серверную часть, но сейчас просто заглушка)
self.addEventListener('push', e => {
  const data = e.data?.json() || { title: 'Напоминание', body: 'Проверьте трекер!' };
  e.waitUntil(
    self.registration.showNotification(data.title, {
      body: data.body,
      icon: 'data:image/svg+xml,...'
    })
  );
});