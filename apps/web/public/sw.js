const CACHE_NAME = "tonelab-shell-v1";
const OFFLINE_DB = "tonelab-offline";
const MUTATION_STORE = "mutations";
const APP_SHELL = ["/", "/manifest.webmanifest", "/favico.svg"];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))),
      ),
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (
    event.request.method !== "GET" ||
    new URL(event.request.url).origin !== self.location.origin
  ) {
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        return response;
      })
      .catch(async () => (await caches.match(event.request)) || Response.error()),
  );
});

async function syncMutations() {
  const database = await new Promise((resolve, reject) => {
    const request = indexedDB.open(OFFLINE_DB, 1);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
  const mutations = await new Promise((resolve, reject) => {
    const transaction = database.transaction(MUTATION_STORE, "readonly");
    const request = transaction.objectStore(MUTATION_STORE).getAll();
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });

  for (const mutation of mutations) {
    try {
      const response = await fetch(mutation.url, {
        method: mutation.method,
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: mutation.body === undefined ? undefined : JSON.stringify(mutation.body),
      });
      if (!response.ok) continue;
      await new Promise((resolve, reject) => {
        const transaction = database.transaction(MUTATION_STORE, "readwrite");
        transaction.objectStore(MUTATION_STORE).delete(mutation.id);
        transaction.oncomplete = () => resolve();
        transaction.onerror = () => reject(transaction.error);
      });
    } catch {
      break;
    }
  }
  database.close();
  const clients = await self.clients.matchAll();
  for (const client of clients) {
    client.postMessage({ type: "OFFLINE_MUTATIONS_SYNCED" });
  }
}

self.addEventListener("message", (event) => {
  if (event.data?.type === "SYNC_MUTATIONS") {
    event.waitUntil(syncMutations());
  }
});

self.addEventListener("sync", (event) => {
  if (event.tag === "tonelab-mutations") {
    event.waitUntil(syncMutations());
  }
});
