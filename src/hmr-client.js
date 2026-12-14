// Hot module replacement runtime. Runs in the page; the service worker serves it at
// <scope>/@hmr/client.js and injects an import of it into every module it serves.
//
// It implements the `import.meta.hot` API from Vite (https://vite.dev/guide/api-hmr):
// accept, dispose, data, invalidate, on/off. Differences from Vite are noted inline.
//
// Module ids are URL paths with the query removed and decoded: "/enemy.js".

const scope = new URL('..', import.meta.url); // the service worker scope

// This page is running under the service worker, so the bootstrap's reload (see
// app.js) worked. Clear its marker so the next hard reload can recover the same way.
try {
  sessionStorage.removeItem('sw-bootstrap-reloaded-at');
} catch {
  // no sessionStorage here (a worker, or storage blocked)
}
const channel = new BroadcastChannel(`hmr:${scope.href}`);

const idOf = (url, base) => decodeURIComponent(new URL(url, base).pathname);
const hrefOf = (id) => encodeURI(id).replace(/[?#]/g, encodeURIComponent);

// The module graph of this page, built as modules load.
//   deps / importers  static imports only; a module loaded with import() is a root
//   self / accepted   what the service worker found by reading the source for
//                     import.meta.hot.accept(...) calls
const nodes = new Map();
function node(id) {
  let n = nodes.get(id);
  if (!n) {
    n = {
      id, deps: new Set(), importers: new Set(), self: false, accepted: new Set(),
      selfCallbacks: [], depCallbacks: [], disposers: [], data: {},
    };
    nodes.set(id, n);
  }
  return n;
}

// Listeners added with hot.on(), remembered per module so that they are dropped
// when the module is replaced.
const listeners = new Map(); // event -> Map(callback -> owner id)
function emit(event, payload) {
  for (const callback of [...(listeners.get(event)?.keys() ?? [])]) {
    try {
      callback(payload);
    } catch (error) {
      console.error(error);
    }
  }
}

function reportError(error, id) {
  console.error(`[hmr] ${id}:`, error);
  emit('vite:error', { err: error, path: id });
}

// Every full reload is announced first with a cancellable `hmr-reload` event on
// the window. A page that can apply the change itself (say, by morphing new HTML
// into the document) calls event.preventDefault() and the reload is skipped.
//   detail.kind    'html' (this page's document changed), 'module' (a change no
//                  module accepts) or 'invalidate' (a module asked for it)
//   detail.path    the file that changed
//   detail.reason  the same, as a sentence
function fullReload(kind, path, reason) {
  if (typeof dispatchEvent === 'function') {
    const event = new CustomEvent('hmr-reload', { cancelable: true, detail: { kind, path, reason } });
    if (!dispatchEvent(event)) {
      console.log(`[hmr] full reload cancelled by the page: ${reason}`);
      return;
    }
  }
  console.log(`[hmr] full reload: ${reason}`);
  emit('vite:beforeFullReload', { type: 'full-reload' });
  if (typeof location !== 'undefined' && location.reload) location.reload();
}

// Called by the line the service worker adds to the top of every module.
export function createHotContext(url, info) {
  const id = idOf(url);
  const n = node(id);

  // A new version of the module is starting: replace what the previous one registered.
  for (const dep of n.deps) node(dep).importers.delete(id);
  n.deps = new Set(info.deps);
  for (const dep of n.deps) node(dep).importers.add(id);
  n.self = info.self;
  n.accepted = new Set(info.accepted);
  n.selfCallbacks = [];
  n.depCallbacks = [];
  n.disposers = [];
  for (const callbacks of listeners.values()) {
    for (const [callback, owner] of callbacks) if (owner === id) callbacks.delete(callback);
  }

  const undetected = (what) => console.warn(
    `[hmr] ${id}: ${what} was not found by reading the source, so it will be ignored. ` +
    'Write the call out literally: import.meta.hot.accept(...) with string literal paths.'
  );

  return {
    // Survives from dispose() of the old version to the new version.
    get data() {
      return n.data;
    },

    // accept()                 this module can replace itself
    // accept(callback)         same; the old version's callback gets the new module
    // accept('./dep.js', cb)   this module handles a new version of a dependency
    // accept(['./a.js'], cb)   same for several; cb gets an array
    accept(deps, callback) {
      if (deps === undefined || typeof deps === 'function') {
        if (!n.self) undetected('accept()');
        n.selfCallbacks.push(deps ?? (() => {}));
        return;
      }
      const single = typeof deps === 'string';
      const ids = (single ? [deps] : deps).map((dep) => idOf(dep, url));
      for (const dep of ids) if (!n.accepted.has(dep)) undetected(`accept('${dep}')`);
      n.depCallbacks.push({ ids, single, callback: callback ?? (() => {}) });
    },

    // Runs before this version is replaced. Undo side effects here (timers,
    // listeners, DOM) and stash anything the next version needs in `data`.
    dispose(callback) {
      n.disposers.push(callback);
    },

    // Vite re-runs the importers instead. Here that needs a full reload.
    invalidate(message) {
      fullReload('invalidate', id, `${id} invalidated${message ? `: ${message}` : ''}`);
    },

    // Events: vite:beforeUpdate, vite:afterUpdate, vite:beforeFullReload, vite:error.
    on(event, callback) {
      if (!listeners.has(event)) listeners.set(event, new Map());
      listeners.get(event).set(callback, id);
    },
    off(event, callback) {
      listeners.get(event)?.delete(callback);
    },

    // Accepted for compatibility with Vite; they do nothing here.
    prune() {},
    decline() {},
    send() {},
  };
}

// Walks up from a changed module to the modules that accept the change.
// Every module visited will be re-run. Returns true if the change reaches a
// module nothing accepts, which means only a full reload can apply it.
function propagate(n, boundaries, invalidated) {
  invalidated.add(n);
  if (n.self) {
    boundaries.push({ boundary: n, accepted: n });
    return false;
  }
  if (!n.importers.size) return true;
  for (const importerId of n.importers) {
    const importer = node(importerId);
    if (importer.accepted.has(n.id)) {
      boundaries.push({ boundary: importer, accepted: n });
    } else if (!invalidated.has(importer) && propagate(importer, boundaries, invalidated)) {
      return true;
    }
  }
  return false;
}

let stamp = 0;

async function applyChanges(changes) {
  const roots = new Set();
  for (const change of changes) {
    let isModule = false;
    for (const n of nodes.values()) {
      if (n.id === change.id || (change.deleted && n.id.startsWith(`${change.id}/`))) {
        roots.add(n);
        isModule = true;
      }
    }
    // The file's accept() calls may have changed along with the rest of it.
    if (change.info && nodes.has(change.id)) {
      const n = node(change.id);
      n.self = change.info.self;
      n.accepted = new Set(change.info.accepted);
    }
    if (!isModule && typeof document !== 'undefined') applyAssetChange(change);
  }
  if (!roots.size) return;

  const boundaries = [];
  const invalidated = new Set();
  for (const root of roots) {
    if (propagate(root, boundaries, invalidated)) {
      return fullReload('module', root.id, `nothing accepts changes to ${root.id}`);
    }
  }

  // The old versions' callbacks handle the update; collect them before the new
  // versions run and register their own.
  const updates = boundaries.map(({ boundary, accepted }) => ({
    boundary,
    accepted,
    callbacks: boundary === accepted
      ? boundary.selfCallbacks.map((callback) => ({ single: true, ids: [accepted.id], callback }))
      : boundary.depCallbacks.filter(({ ids }) => ids.includes(accepted.id)),
  }));
  const summary = updates.map(({ boundary, accepted }) => ({
    type: 'js-update', path: boundary.id, acceptedPath: accepted.id,
  }));
  emit('vite:beforeUpdate', { type: 'update', updates: summary });

  for (const n of invalidated) {
    n.data = {};
    for (const dispose of n.disposers) {
      try {
        await dispose(n.data);
      } catch (error) {
        reportError(error, n.id);
      }
    }
    n.disposers = [];
  }

  // Importing without a version asks the service worker for the current one;
  // the ?t= only makes the URL new so the browser asks at all.
  const t = `${Date.now()}-${stamp++}`;
  const imported = new Map();
  for (const { accepted, callbacks } of updates) {
    try {
      if (!imported.has(accepted.id)) {
        imported.set(accepted.id, await import(`${hrefOf(accepted.id)}?t=${t}`));
      }
      const module = imported.get(accepted.id);
      for (const { single, ids, callback } of callbacks) {
        await callback(single ? module : ids.map((id) => (id === accepted.id ? module : undefined)));
      }
      console.log(`[hmr] hot updated: ${accepted.id}`);
    } catch (error) {
      reportError(error, accepted.id);
    }
  }
  emit('vite:afterUpdate', { type: 'update', updates: summary });
}

// Files that are not modules of this page: stylesheets are swapped in place,
// a change to the current document reloads it, anything else is left to the app.
function applyAssetChange(change) {
  for (const link of document.querySelectorAll('link[rel~="stylesheet"][href]')) {
    const url = new URL(link.href);
    if (url.origin === location.origin && idOf(url) === change.id) {
      url.searchParams.set('t', Date.now());
      link.href = url.href;
      console.log(`[hmr] stylesheet updated: ${change.id}`);
    }
  }
  const page = idOf(location.href);
  const isPage = change.id === page || change.id === `${page.replace(/\/$/, '')}/index.html`;
  const containsPage = change.deleted && page.startsWith(`${change.id}/`);
  if (isPage || containsPage) fullReload('html', change.id, `${change.id} changed`);
}

// Changes arriving close together (an agent writing several files) are applied
// as one update, and updates never overlap.
let pending = [];
let timer = null;
let queue = Promise.resolve();

channel.onmessage = ({ data }) => {
  // The event log gained an event or its head moved.
  if (data?.type === 'log' && typeof dispatchEvent === 'function') dispatchEvent(new CustomEvent('log-change'));
  if (data?.type !== 'change') return;
  // For app code that wants to react to any file changing (saves, levels, ...).
  if (typeof dispatchEvent === 'function') {
    for (const change of data.changes) {
      dispatchEvent(new CustomEvent('fs-change', { detail: { path: change.id, deleted: change.deleted } }));
    }
  }
  pending.push(...data.changes);
  clearTimeout(timer);
  timer = setTimeout(() => {
    const changes = pending;
    pending = [];
    queue = queue.then(() => applyChanges(changes)).catch((error) => console.error('[hmr]', error));
  }, 20);
};
