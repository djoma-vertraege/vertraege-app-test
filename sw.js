/* Nur Testseite: Empfang wie in der App, erfundene Inhalte */
self.addEventListener('install', () => self.skipWaiting()); self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
/* Mitteilungen (29.12.2026): der PC schickt nur eine Anzahl. Rote Zahl = Neues seit dem letzten Oeffnen; die App setzt sie beim Oeffnen zurueck.
   iOS verlangt zu jedem Push eine sichtbare Mitteilung, sonst entzieht es die Erlaubnis. */
self.addEventListener('push', e => e.waitUntil((async () => {
  let n = 1; try { n = Math.min(99, Math.max(1, Math.floor(e.data.json().n) || 1)); } catch (x) {}
  try {
    const c = await caches.open('vapp-push'), alt = await c.match('./zahl'); n += alt ? Number(await alt.text()) || 0 : 0;
    await c.put('./zahl', new Response(String(n)));
    if (self.navigator.setAppBadge) await self.navigator.setAppBadge(n);
  } catch (x) {}
  await self.registration.showNotification('Neues in der Test-App', {body: n === 1 ? '1 neuer Eintrag' : n + ' neue Einträge', tag: 'neues', renotify: true, icon: './icon-192.png'});
  (await self.clients.matchAll({type: 'window'})).forEach(c => c.postMessage({typ: 'neues'}));
})()));
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil(self.clients.matchAll({type: 'window'}).then(l => l.length ? l[0].focus() : self.clients.openWindow('./'))); });
