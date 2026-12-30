// Sengaja tanpa cache: supaya cache Malika Cam (sw.js di folder utama) tidak berlaku di folder ini.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
