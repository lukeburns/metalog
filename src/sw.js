// Source for the service worker. `npm run build` bundles this into /sw.js.
//
// The site is served from two layers. On top is a file system in the browser
// (ZenFS on the Origin Private File System), which holds whatever has been
// written. Underneath is the real web server, i.e. the files on disk, which this
// worker only reads. A request for a file the file system lacks is answered
// from disk; nothing is ever copied from disk into the file system. So the disk
// is the starting point, an edit overrides it, and deleting the edit reveals it.
import { Wayne } from '@jcubic/wayne';
import { configureSingle, fs } from '@zenfs/core';
import { resolve, dirname, join } from '@zenfs/core/path';
import { WebAccess } from '@zenfs/dom';
import mime from 'mime';
import { parse as parseModule } from 'es-module-lexer/js';
import hmrClientSource from './hmr-client.js' with { type: 'text' };
import siteHelperSource from './site.js' with { type: 'text' };
import * as log from './log.js';

// ZenFS uses Error.isError, which older browsers lack.
Error.isError ??= (value) => value instanceof Error;

const scopeUrl = self.registration.scope; // ends with "/"
const scopePath = new URL(scopeUrl).pathname.replace(/\/$/, '');

// Path of a request relative to the scope ("/saves/a.json"), or null if outside it.
function scopedPath(request) {
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return null;
  if (!url.pathname.startsWith(scopePath + '/')) return null;
  return url.pathname.slice(scopePath.length);
}

// ---------------------------------------------------------------------------
// File system
//
// The service worker is the only thing that touches the file system. ZenFS keeps
// an in-memory index of what is on disk, so a second instance (e.g. in the page)
// writing behind its back would leave this one serving stale data. Pages read and
// write through the HTTP routes below instead.
// ---------------------------------------------------------------------------

// Service workers can't use top-level await, and are restarted often, so the
// file system is mounted lazily on the first request after each start.
let mounted;
function mount() {
  mounted ??= navigator.storage
    .getDirectory()
    .then((handle) => configureSingle({ backend: WebAccess, handle }))
    .catch((error) => {
      mounted = undefined; // let the next request retry
      throw error;
    });
  return mounted;
}

// "/saves/slot%201.json" -> "/saves/slot 1.json"
function fsPath(req) {
  return resolve('/', decodeURIComponent(scopedPath(req)));
}

async function exists(path) {
  try {
    await fs.promises.stat(path);
    return true;
  } catch {
    return false;
  }
}

async function writeFile(path, data) {
  await fs.promises.mkdir(dirname(path), { recursive: true });
  await fs.promises.writeFile(path, data);
  forgetVersions();
}

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    // Remove the Cache Storage shell used by earlier versions.
    caches.keys()
      .then((keys) => Promise.all(keys.map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

// ---------------------------------------------------------------------------
// Hot module replacement, server side. The page side is src/hmr-client.js.
//
// A browser never replaces a module it has loaded, so every static import is
// rewritten to carry a version: `import './enemy.js'` is served as
// `import './enemy.js?v=1765668000000'`. A new version is a new URL, which the
// browser loads as a new module.
//
// A module's version is the newest modification time among itself and the
// modules it imports, followed through every import that is not an accept
// boundary. That makes it change exactly when the page has to re-run the
// module, and it is computed from the files alone, so it survives restarts of
// the service worker.
//
// Accept boundaries are found by reading the source, as Vite does: the call must
// be written literally as `import.meta.hot.accept(...)` with string literal paths.
// ---------------------------------------------------------------------------

const HMR_CLIENT = '/@hmr/client.js';

// A helper for the console (src/site.js) is added to every page this worker
// serves, so the history can be navigated whatever the page being read contains.
const SITE_HELPER = '/@site.js';
const isPageRequest = (req) => req.mode === 'navigate';
function withSiteHelper(html) {
  const tag = `<script type="module" src="${scopePath}${SITE_HELPER}"></script>`;
  const doctype = html.match(/^\s*<!doctype[^>]*>/i);
  return doctype ? doctype[0] + tag + html.slice(doctype[0].length) : tag + html;
}
const hmrChannel = new BroadcastChannel(`hmr:${scopeUrl}`);

const isJs = (path) => /\.m?js$/.test(path);

// File system path -> the id the page uses for it (its decoded URL path).
const idOf = (path) => scopePath + path;
const hrefOf = (path) => idOf(path).split('/').map(encodeURIComponent).join('/');

// Files come from two layers. The browser's file system is on top and holds
// whatever has been written. Underneath is the web server (the disk), read-only
// from here: a file the file system lacks is read from there. So an edit
// overrides the disk copy, and deleting the edit reveals the disk copy again.
//
// Modification times for the top layer are read straight from OPFS, so they are
// identical before and after a restart of the service worker. Those entries stay
// cached until the next write. The disk can change without this worker hearing
// of it, so anything read from it is looked up again after DISK_TTL.
const DISK_TTL = 2000;
const stats = new Map(); // path -> { value: Promise<{ mtime, layer } | null>, at, settled }
const analyses = new Map(); // path -> { mtime, layer, value: Promise<analysis> }
const versions = new Map();
function forgetVersions() {
  stats.clear();
  analyses.clear();
  versions.clear();
}

async function readStat(path) {
  try {
    const parts = path.split('/').filter(Boolean);
    const name = parts.pop();
    let dir = await navigator.storage.getDirectory();
    for (const part of parts) dir = await dir.getDirectoryHandle(part);
    return { mtime: (await (await dir.getFileHandle(name)).getFile()).lastModified, layer: 'fs' };
  } catch {
    // Not in the file system (or a directory there): try the disk.
  }
  try {
    const response = await fetch(hrefOf(path), { method: 'HEAD', cache: 'no-cache' });
    if (!response.ok) return null;
    return { mtime: Date.parse(response.headers.get('last-modified') ?? '') || 1, layer: 'disk' };
  } catch {
    return null;
  }
}

function statOf(path) {
  const hit = stats.get(path);
  if (hit && (hit.settled === 'fs' || Date.now() - hit.at < DISK_TTL)) return hit.value;
  const entry = { at: Date.now(), settled: null };
  entry.value = readStat(path).then(async (stat) => {
    entry.settled = stat?.layer ?? 'missing';
    const before = await hit?.value;
    if (hit && (before?.mtime !== stat?.mtime || before?.layer !== stat?.layer)) {
      versions.clear(); // a disk file changed, appeared or went away
    }
    return stat;
  });
  stats.set(path, entry);
  return entry.value;
}

const mtimeOf = async (path) => (await statOf(path))?.mtime ?? null;

// The file a relative import refers to, or null if it is not one of ours
// (a bare specifier, another origin, outside the scope).
function resolveImport(specifier, fromPath) {
  if (!/^\.{0,2}\//.test(specifier)) return null;
  const url = new URL(specifier, new URL(hrefOf(fromPath), self.location.origin));
  if (url.origin !== self.location.origin) return null;
  if (!url.pathname.startsWith(scopePath + '/')) return null;
  if (url.searchParams.has('v')) return null;
  return resolve('/', decodeURIComponent(url.pathname.slice(scopePath.length)));
}

// The paths in `import.meta.hot.accept(...)`, given the position just after
// `import.meta`. Returns { self: true }, { deps: [...] }, or null if it is not an accept call.
function readAccept(source, position) {
  const call = /^\s*\.\s*hot\s*\??\.\s*accept\s*\(\s*/.exec(source.slice(position, position + 200));
  if (!call) return null;
  const start = position + call[0].length;
  const first = source[start];
  if (first === '"' || first === "'" || first === '`') {
    return { deps: [source.slice(start + 1, source.indexOf(first, start + 1))] };
  }
  if (first === '[') {
    const list = source.slice(start, source.indexOf(']', start));
    return { deps: [...list.matchAll(/(['"`])(.*?)\1/g)].map((match) => match[2]) };
  }
  return { self: true };
}

// What each module accepted the last time it parsed. While a file has a syntax
// error its accept calls can't be read; treating it as accepting nothing would
// turn a typo in a hot module into a full page reload.
const lastAccepts = new Map();

// What a module imports and accepts. Cached for as long as the file is unchanged.
async function analyse(path) {
  const stat = await statOf(path);
  if (!stat) return null;
  const hit = analyses.get(path);
  if (hit && hit.mtime === stat.mtime && hit.layer === stat.layer) return hit.value;
  const value = readAnalysis(path, stat.layer);
  analyses.set(path, { ...stat, value });
  return value;
}

async function readAnalysis(path, layer) {
  const analysis = { source: null, imports: [], deps: [], self: false, accepted: [], hasDefault: false, error: null };
  analysis.source = layer === 'fs'
    ? await fs.promises.readFile(path, 'utf8')
    : await (await fetch(hrefOf(path), { cache: 'no-cache' })).text();
  try {
    const [imports, exports] = parseModule(analysis.source);
    analysis.hasDefault = exports.some((entry) => entry.name === 'default');
    for (const entry of imports) {
      if (entry.type === 'import-meta') {
        const accept = readAccept(analysis.source, entry.end);
        if (accept?.self) analysis.self = true;
        for (const specifier of accept?.deps ?? []) {
          const dep = resolveImport(specifier, path);
          if (dep) analysis.accepted.push(dep);
        }
      } else if (entry.type === 'static' || entry.type === 'reexport-star') {
        // Dynamic import() is left alone: it asks for the current version when it runs.
        const dep = resolveImport(entry.specifier, path);
        if (!dep) continue;
        analysis.imports.push({ start: entry.start, end: entry.end, specifier: entry.specifier, dep });
        analysis.deps.push(dep);
      }
    }
    lastAccepts.set(path, { self: analysis.self, accepted: analysis.accepted });
  } catch (error) {
    // A syntax error: serve the file as it is and let the browser report it.
    analysis.error = error;
    Object.assign(analysis, { imports: [], deps: [] }, lastAccepts.get(path) ?? { self: false, accepted: [] });
  }
  return analysis;
}

// Returns [version, complete]. `complete` is false when an import cycle cut the
// walk short; such results depend on where the walk started and are not cached.
async function versionWalk(path, trail) {
  if (versions.has(path)) return [versions.get(path), true];
  let version = await mtimeOf(path);
  if (version === null) return [null, true];
  let complete = true;
  const analysis = isJs(path) ? await analyse(path) : null;
  for (const dep of analysis?.deps ?? []) {
    if (dep === path || trail.includes(dep)) {
      complete = false;
      continue;
    }
    // An accept boundary: the importer keeps running when this dependency changes.
    if (analysis.accepted.includes(dep)) continue;
    if (isJs(dep) && (await analyse(dep))?.self) continue;
    const [depVersion, depComplete] = await versionWalk(dep, [...trail, path]);
    if (depVersion !== null && depVersion > version) version = depVersion;
    complete &&= depComplete;
  }
  if (complete) versions.set(path, version);
  return [version, complete];
}

const versionOf = async (path) => (await versionWalk(path, []))[0];

const withVersion = (specifier, version) =>
  `${specifier}${specifier.includes('?') ? '&' : '?'}v=${version}`;

// Module scripts and import() fetch with mode "cors"; classic scripts and fetch() don't
// look like this, so they (and editors reading a file) get the source untouched.
const isModuleRequest = (req) => req.destination === 'script' && req.mode === 'cors';

async function sendModule(req, res, path) {
  const type = 'text/javascript';
  const analysis = await analyse(path);
  const url = new URL(req.url);

  // Without a version (the entry script in the HTML, import(), a hot update):
  // forward to the current version, so that every route to a module lands on
  // the same instance.
  if (!url.searchParams.has('v')) {
    const target = JSON.stringify(withVersion(hrefOf(path), await versionOf(path)));
    const lines = [`export * from ${target};`];
    if (analysis.hasDefault) lines.push(`export { default } from ${target};`);
    return res.send(lines.join('\n'), { type });
  }

  if (analysis.error) return res.send(analysis.source, { type });

  let code = analysis.source;
  for (const { start, end, specifier, dep } of [...analysis.imports].reverse()) {
    const version = await versionOf(dep);
    if (version !== null) code = code.slice(0, start) + withVersion(specifier, version) + code.slice(end);
  }
  const info = JSON.stringify({
    deps: analysis.deps.map(idOf),
    self: analysis.self,
    accepted: analysis.accepted.map(idOf),
  });
  // Kept on the first line so that line numbers in errors and the debugger still match.
  const preamble =
    `import { createHotContext as __hmr__ } from ${JSON.stringify(hrefOf(HMR_CLIENT))}; ` +
    `import.meta.hot = __hmr__(import.meta.url, ${info}); `;
  res.send(preamble + code, { type });
}

// Tells every open page which files changed: a list of { path, deleted }.
async function announce(changed) {
  if (!changed.length) return;
  const changes = await Promise.all(changed.map(async ({ path, deleted }) => {
    const change = { id: idOf(path), deleted };
    if (isJs(path)) {
      // After a delete this is the disk copy, if there is one.
      const analysis = await analyse(path);
      if (analysis) change.info = { self: analysis.self, accepted: analysis.accepted.map(idOf) };
    }
    return change;
  }));
  hmrChannel.postMessage({ type: 'change', changes });
}

// ---------------------------------------------------------------------------
// The event log (src/log.js) and the file system.
//
// Every write and delete is first appended to the log as a signed event under
// the current head, then applied to the file system. The file system is
// therefore always the reading at the head, and moving the head (checkout)
// rewrites just the files that differ, which hot-reloads the open pages.
// ---------------------------------------------------------------------------

const LOG = '/@log'; // GET: the head and all events. Add ?verify to check signatures.
const LOG_HEAD = '/@log/head'; // POST { id }: move the head. id null is the disk alone.
const LOG_EXPORT = '/@log/export'; // POST { ids }: those events with their file contents
const LOG_EVENTS = '/@log/events'; // POST [{ event, content }]: take in events from elsewhere

// Tells pages that the log changed (an event was added or the head moved), for
// things that watch the log itself, like the peer sync in src/peer.js.
const logChanged = () => hmrChannel.postMessage({ type: 'log' });

// Changes are applied one at a time: each event names the head as its parent.
let lastChange = Promise.resolve();
function exclusive(task) {
  const run = lastChange.then(task, task);
  lastChange = run.catch(() => {});
  return run;
}

const noteOf = (req) => {
  const note = req.headers.get('x-note');
  return note ? decodeURIComponent(note) : undefined;
};

function checkout(target) {
  return exclusive(async () => {
    const from = await log.reading(await log.getHead());
    const to = await log.reading(target);
    const changed = [];
    for (const path of new Set([...from.keys(), ...to.keys()])) {
      if (from.get(path) === to.get(path)) continue;
      if (to.has(path)) {
        await writeFile(path, await log.blob(to.get(path)));
        changed.push({ path, deleted: false });
      } else {
        await fs.promises.rm(path).catch(() => {});
        changed.push({ path, deleted: true });
      }
    }
    forgetVersions();
    await log.setHead(target);
    logChanged();
    return changed;
  });
}

// ---------------------------------------------------------------------------
// Routes (Wayne). Paths are relative to the service worker scope and map
// directly onto the file system: /index.html is the file /index.html.
//
//   GET    /<path>   file contents; a directory serves its index.html. What the
//                    file system lacks comes from the web server; a directory
//                    with no page on either side gets a JSON listing. JavaScript
//                    requested as a module is prepared for hot replacement (see above).
//   PUT    /<path>   write the request body to the file, creating parent directories
//   DELETE /<path>   remove the file or directory (recursively)
//   GET    /@log     the event log: { head, author, events }
//   POST   /@log/head   move the head: { id }
//   POST   /@log/export and /@log/events   copy events out of and into the log
//
// PUT and DELETE append to the event log; an X-Note header (URI-encoded) is
// kept on the event as words about the change.
//
// Other methods, and requests outside the scope, go to the network.
// ---------------------------------------------------------------------------

async function sendFile(res, path) {
  const data = await fs.promises.readFile(path);
  res.send(data, { type: mime.getType(path) ?? 'application/octet-stream' });
}

// True for OPFS's "not found", including when ZenFS reports it wrapped inside
// another error (a SuppressedError from cleanup, or a cause).
function isStale(error, depth = 0) {
  if (!error || depth > 4) return false;
  if (error.name === 'NotFoundError' || /could not be found/i.test(String(error.message))) return true;
  return [error.error, error.suppressed, error.cause].some((inner) => isStale(inner, depth + 1));
}

// Wraps a handler so the file system is mounted first and errors become responses.
function route(handler) {
  return async (req, res) => {
    for (let attempt = 0; ; attempt++) {
      try {
        await mount();
        return await handler(req, res, fsPath(req));
      } catch (error) {
        if (error?.code === 'ENOENT') return res.text('Not Found', { status: 404 });

        // OPFS says a file ZenFS believed in is gone: something changed the
        // file system behind this worker's back (DevTools, another script).
        // ZenFS's picture of it is stale, so build it again and retry once.
        if (isStale(error) && attempt === 0) {
          mounted = undefined;
          forgetVersions();
          continue;
        }
        console.error(error);
        return res.text(String(error?.message ?? error), { status: 500 });
      }
    }
  };
}

const app = new Wayne({ filter: (request) => scopedPath(request) !== null });

app.get('*', route(async (req, res, path) => {
  if (path === HMR_CLIENT) return res.send(hmrClientSource, { type: 'text/javascript' });
  if (path === SITE_HELPER) return res.send(siteHelperSource, { type: 'text/javascript' });
  if (path === LOG) {
    return res.json(await log.describe({ checked: new URL(req.url).searchParams.has('verify') }));
  }

  // A directory is served by its index.html.
  let file = path;
  let isDirectory = false;
  try {
    isDirectory = (await fs.promises.stat(path)).isDirectory();
  } catch (error) {
    if (error?.code !== 'ENOENT') throw error;
  }
  if (isDirectory) file = join(path, 'index.html');

  if (!(await exists(file))) {
    // Not in the file system, so it comes from the disk layer. A module gets the
    // same preparation for hot replacement as one from the file system.
    if (!isDirectory && isJs(file) && isModuleRequest(req) && (await statOf(file))) {
      return sendModule(req, res, file);
    }
    // Revalidated on every use, so an edit to the bootstrap is never masked by the HTTP cache.
    const response = await fetch(req.url, { cache: 'no-cache' }).catch(() => null);
    if (response?.ok) {
      // The web server's own caching advice would let the browser reuse a page's
      // stylesheet or script without asking here again.
      const headers = new Headers(response.headers);
      headers.set('cache-control', 'no-cache');
      if (isPageRequest(req) && /html/.test(headers.get('content-type') ?? '')) {
        headers.delete('content-length');
        return res.respond(new Response(withSiteHelper(await response.text()), { status: response.status, headers }));
      }
      return res.respond(new Response(response.body, { status: response.status, headers }));
    }
    if (!isDirectory) return response ? res.respond(response) : res.text('Not Found', { status: 404 });

    // A directory that neither side has a page for: list it.
    const names = await fs.promises.readdir(path);
    const entries = await Promise.all(names.map(async (name) => {
      const entry = await fs.promises.stat(join(path, name));
      return entry.isDirectory() ? `${name}/` : name;
    }));
    return res.json(entries.sort());
  }
  if (isJs(file) && isModuleRequest(req)) return sendModule(req, res, file);
  if (isPageRequest(req) && /\.html?$/.test(file)) {
    return res.send(withSiteHelper(await fs.promises.readFile(file, 'utf8')), { type: 'text/html' });
  }
  await sendFile(res, file);
}));

app.put('*', route(async (req, res, path) => {
  if (path === '/' || path.startsWith('/@')) return res.text('Cannot write there', { status: 400 });
  const bytes = new Uint8Array(await req.arrayBuffer());
  const note = noteOf(req);
  const event = await exclusive(async () => {
    const appended = await log.append({ op: 'write', path, bytes, note });
    await writeFile(path, bytes);
    return appended;
  });
  await announce([{ path, deleted: false }]);
  logChanged();
  res.json({ id: event.id }, { status: 201 });
}));

app.delete('*', route(async (req, res, path) => {
  if (path === '/' || path.startsWith('/@')) return res.text('Cannot delete that', { status: 400 });
  const note = noteOf(req);
  const removed = await exclusive(async () => {
    // One delete event for each file the log has at or under this path.
    const files = await log.reading(await log.getHead());
    const paths = [...files.keys()].filter((file) => file === path || file.startsWith(`${path}/`));
    for (const file of paths) await log.append({ op: 'delete', path: file, note });
    // Also clears anything there that the log doesn't know about.
    await fs.promises.rm(path, { recursive: true }).catch((error) => {
      if (!paths.length) throw error;
    });
    forgetVersions();
    return paths;
  });
  await announce(removed.length ? removed.map((file) => ({ path: file, deleted: true })) : [{ path, deleted: true }]);
  if (removed.length) logChanged();
  res.send(null, { status: 204 });
}));

app.post('*', route(async (req, res, path) => {
  if (path === LOG_EXPORT) return res.json(await log.exportEvents((await req.json()).ids));
  if (path === LOG_EVENTS) {
    const result = await exclusive(async () => log.importEvents(await req.json()));
    if (result.added.length) logChanged();
    return res.json(result);
  }
  if (path !== LOG_HEAD) return res.fetch(req); // not ours: on to the web server
  const { id } = await req.json();
  const changed = await checkout(id ?? null);
  await announce(changed);
  res.json({ head: id ?? null, changed: changed.map((change) => change.path) });
}));
