const CACHE_NAME = "mca-cache-v18";
const APP_SHELL = [
  "./",
  "./index.html",
  "./css/style.css",
  "./js/app.js",
  "./manifest.json",
  "./icons/icon-192.png",
  "./icons/icon-512-maskable.png",
  "./fonts/barlow-400.woff2",
  "./fonts/barlow-500.woff2",
  "./fonts/barlow-600.woff2",
  "./fonts/barlow-700.woff2",
  "./fonts/barlow-condensed-600.woff2",
  "./fonts/barlow-condensed-700.woff2",
  "./fonts/barlow-condensed-800.woff2",
  "./fonts/barlow-semi-condensed-500.woff2",
  "./fonts/barlow-semi-condensed-600.woff2",
  "./fonts/barlow-semi-condensed-700.woff2"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  // Network-first: always try to fetch the latest version online first,
  // so updates show up immediately. Only fall back to the offline cache
  // if there's no connection (e.g. no signal in the gym).
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.status === 200 && response.type === "basic") {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});

// Notification click.
// - Rest-finished notification: focuses the app or opens it.
// - Workout reminder: sends the chosen action to the open app (Apri,
//   Segna fatto, Rinvia...), or opens the app with the action in the URL
//   when no tab is open. The page handles the action (localStorage lives
//   there, not in the service worker).
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const data = event.notification.data || {};
  const action = event.action || "open";
  event.waitUntil((async () => {
    const clientList = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    if (data.reminder) {
      for (const client of clientList) {
        if ("focus" in client) {
          client.postMessage({ type: "mca-reminder-action", action, data });
          return client.focus();
        }
      }
      if (self.clients.openWindow) {
        const params = new URLSearchParams();
        params.set("rem_action", action);
        if (data.entryId) params.set("rem_entry", data.entryId);
        if (data.kind) params.set("rem_kind", data.kind);
        return self.clients.openWindow("./index.html?" + params.toString() + "#/workout");
      }
      return;
    }
    for (const client of clientList) {
      if ("focus" in client) return client.focus();
    }
    if (self.clients.openWindow) return self.clients.openWindow("./index.html");
  })());
});
