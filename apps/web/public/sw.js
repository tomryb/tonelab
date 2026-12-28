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
        if (response.ok) {
          const copy = response.clone();
          event.waitUntil(
            caches
              .open(CACHE_NAME)
              .then((cache) => cache.put(event.request, copy))
              .catch(() => undefined),
          );
        }
        return response;
      })
      .catch(async () => (await caches.match(event.request)) || Response.error()),
  );
});

const MUTATION_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const MAX_ATTEMPTS = 10;
let syncing = false;

function requestToPromise(request) {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function transactionDone(transaction) {
  return new Promise((resolve, reject) => {
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
    transaction.onabort = () => reject(transaction.error);
  });
}

// Mutations are replayed in the order they were queued. A transient failure (network, 5xx,
// auth, throttling) stops the run so later mutations never overtake earlier ones; a permanent
// rejection (other 4xx) or an expired entry is dropped because retrying cannot succeed.
async function syncMutations() {
  if (syncing) return;
  syncing = true;
  let database;
  try {
    database = await requestToPromise(indexedDB.open(OFFLINE_DB, 1));
    const stored = await requestToPromise(
      database.transaction(MUTATION_STORE, "readonly").objectStore(MUTATION_STORE).getAll(),
    );
    const mutations = stored.sort((left, right) => left.createdAt - right.createdAt);

    for (const mutation of mutations) {
      const remove = () => {
        const transaction = database.transaction(MUTATION_STORE, "readwrite");
        transaction.objectStore(MUTATION_STORE).delete(mutation.id);
        return transactionDone(transaction);
      };

      if (Date.now() - mutation.createdAt > MUTATION_TTL_MS || mutation.attempts >= MAX_ATTEMPTS) {
        await remove();
        continue;
      }

      let response;
      try {
        response = await fetch(mutation.url, {
          method: mutation.method,
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: mutation.body === undefined ? undefined : JSON.stringify(mutation.body),
        });
      } catch {
        break;
      }

      if (response.ok) {
        await remove();
        continue;
      }

      const transient =
        response.status >= 500 ||
        response.status === 401 ||
        response.status === 408 ||
        response.status === 429;
      if (!transient) {
        await remove();
        continue;
      }

      const transaction = database.transaction(MUTATION_STORE, "readwrite");
      transaction.objectStore(MUTATION_STORE).put({ ...mutation, attempts: mutation.attempts + 1 });
      await transactionDone(transaction);
      break;
    }
  } finally {
    database?.close();
    syncing = false;
  }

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
