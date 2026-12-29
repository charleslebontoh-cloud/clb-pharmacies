// CLB Voix 2.7.0 · notifications « TITAN t'appelle » (pas de cache : tout vient du réseau)
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("push", e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch { d = { body: e.data ? e.data.text() : "" }; }
  e.waitUntil(self.registration.showNotification(d.title || "📞 TITAN t'appelle", {
    body: d.body || "Djo veut te parler.",
    icon: "../icon-192.png", badge: "../icon-192.png",
    tag: "titan-appel", renotify: true, requireInteraction: true,
    data: { url: d.url || "./?appel=1" }
  }));
});
self.addEventListener("notificationclick", e => {
  const url = new URL((e.notification.data && e.notification.data.url) || "./?appel=1", self.registration.scope).href;
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(cs => {
    for (const c of cs) if (c.url.startsWith(self.registration.scope) && "focus" in c) return (c.navigate ? c.navigate(url) : Promise.resolve()).then(() => c.focus());
    return self.clients.openWindow(url);
  }));
});
