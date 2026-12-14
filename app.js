// Bootstrap. This file is what runs when the page comes from the real web server
// instead of the service worker's file system: on the first visit, and after a
// hard reload (Shift+Reload), which bypasses service workers for the life of the
// page. In both cases it gets the service worker in place and then reloads
// normally, so that the page is served from the file system.
//
// `ready` resolves once the service worker controls this page. Await it before
// reading or writing files:
//
//   import { ready } from './app.js';
//   await ready;
//   await fetch('saves/slot1.json', { method: 'PUT', body: '{}' });

const RELOADED_AT = 'sw-bootstrap-reloaded-at';

export const ready = (async () => {
  if (!('serviceWorker' in navigator)) {
    throw new Error('Service workers are not supported in this browser.');
  }
  if (navigator.serviceWorker.controller) {
    sessionStorage.removeItem(RELOADED_AT);
    return;
  }

  // Was a worker already active before this page loaded? Then this is a hard
  // reload: the worker is fine but will never take control of this page.
  const existing = await navigator.serviceWorker.getRegistration();
  const hardReload = Boolean(existing?.active);

  // Beside this file, whichever page loaded it, so that its scope is the whole site.
  await navigator.serviceWorker.register(new URL('sw.js', import.meta.url));
  await navigator.serviceWorker.ready;

  if (!hardReload && !navigator.serviceWorker.controller) {
    // First visit: the worker takes control of this page moments after activating.
    await new Promise((resolve) => {
      navigator.serviceWorker.addEventListener('controllerchange', resolve, { once: true });
      setTimeout(resolve, 3000);
    });
  }

  // Reload normally, once. If the page still isn't controlled straight after
  // that (DevTools "Bypass for network", for example), stop rather than loop.
  // A page that does load under the service worker never runs this file, so
  // the marker is also cleared by the hot-reload runtime (src/hmr-client.js);
  // the short window covers pages that don't load it.
  const last = Number(sessionStorage.getItem(RELOADED_AT));
  if (Date.now() - last < 3000) {
    throw new Error('The service worker is not controlling this page, even after a normal reload.');
  }
  sessionStorage.setItem(RELOADED_AT, String(Date.now()));
  location.reload();
  await new Promise(() => {}); // the page is going away
})();

ready.catch((error) => console.error(error));
