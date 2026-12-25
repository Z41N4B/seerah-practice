// The timeline's old service worker. /sw.js now looks after the whole site, so this one steps aside.
// Keep this file: devices that installed the old one still check it.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => { e.waitUntil(self.registration.unregister()); });
