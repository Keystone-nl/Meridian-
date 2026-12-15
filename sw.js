/* Needed for installing. Nothing is cached, so no banking data is stored on the device. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(() => new Response(
    '<meta name="viewport" content="width=device-width"><p style="font:18px sans-serif;padding:24px">You are offline. Reconnect and reopen the app.</p>',
    { headers: { 'Content-Type': 'text/html' } })));
});
