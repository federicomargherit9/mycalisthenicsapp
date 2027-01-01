const CACHE_NAME = "mca-cache-v25";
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
  // Navigations and local assets bypass the browser HTTP cache, so a new
  // deploy is picked up on the first reload even if GitHub Pages sends
  // cache-control: max-age=600.
  let netPromise;
  if (event.request.mode === "navigate") {
    netPromise = fetch(event.request, { cache: "no-store" });
  } else {
    try {
      const u = new URL(event.request.url);
      netPromise = u.origin === self.location.origin
        ? fetch(event.request, { cache: "no-cache" })
        : fetch(event.request);
    } catch (e) {
      netPromise = fetch(event.request);
    }
  }
  event.respondWith(
    netPromise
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

// Web Push received from the Cloudflare Worker (works with the app closed).
self.addEventListener("push", (event) => {
  let payload = {};
  try { payload = event.data ? event.data.json() : {}; } catch (e) {
    try { payload = { title: "Promemoria allenamento", body: event.data ? event.data.text() : "" }; } catch (err) { payload = {}; }
  }
  const data = payload.data && typeof payload.data === "object" ? payload.data : {};
  const title = payload.title || data.title || "Promemoria allenamento";
  const body = payload.body || data.body || "";
  const opts = {
    body,
    icon: "icons/icon-192.png",
    badge: "icons/icon-192.png",
    tag: payload.tag || ("mca-push-" + Date.now()),
    renotify: true,
    data: Object.assign({ reminder: true, title, body }, data)
  };
  if (data.kind !== "test") {
    opts.actions = [
      { action: "open", title: "Apri allenamento" },
      { action: "done", title: "Segna fatto" },
      { action: "snooze1h", title: "Rinvia 1 ora" },
      { action: "snoozeEve", title: "Stasera" },
      { action: "snoozeMorning", title: "Domani mattina" }
    ];
  }
  event.waitUntil(self.registration.showNotification(title, opts));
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
