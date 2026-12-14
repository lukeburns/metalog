// Source for the service worker. `npm run build` bundles this into /sw.js.
//
// The site is served from a file system in the browser (ZenFS on top of the
// Origin Private File System). The real web server holds only the bootstrap:
// a blank index.html, app.js, and this script. Nothing is copied from it into
// the file system; a request for a file the file system doesn't have is passed
// on to the web server instead, which is how the bootstrap shows through in a
// browser that has no site yet.
import { Wayne } from '@jcubic/wayne';
import { configureSingle, fs } from '@zenfs/core';
import { resolve, dirname, join } from '@zenfs/core/path';
import { WebAccess } from '@zenfs/dom';
import mime from 'mime';
import { parse as parseModule } from 'es-module-lexer/js';
import hmrClientSource from './hmr-client.js' with { type: 'text' };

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
const hmrChannel = new BroadcastChannel(`hmr:${scopeUrl}`);

const isJs = (path) => /\.m?js$/.test(path);

// File system path -> the id the page uses for it (its decoded URL path).
const idOf = (path) => scopePath + path;
const hrefOf = (path) => idOf(path).split('/').map(encodeURIComponent).join('/');

// Caches, all dropped on any write. Modification times are read straight from
// OPFS so they are identical before and after a restart of the service worker.
const mtimes = new Map();
const analyses = new Map();
const versions = new Map();
function forgetVersions() {
  mtimes.clear();
  analyses.clear();
  versions.clear();
}

async function readMtime(path) {
  try {
    const parts = path.split('/').filter(Boolean);
    const name = parts.pop();
    let dir = await navigator.storage.getDirectory();
    for (const part of parts) dir = await dir.getDirectoryHandle(part);
    return (await (await dir.getFileHandle(name)).getFile()).lastModified;
  } catch {
    return null; // missing, or a directory
  }
}

function mtimeOf(path) {
  if (!mtimes.has(path)) mtimes.set(path, readMtime(path));
  return mtimes.get(path);
}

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

// What a module imports and accepts. Cached per file until the next write.
function analyse(path) {
  if (!analyses.has(path)) analyses.set(path, readAnalysis(path));
  return analyses.get(path);
}

async function readAnalysis(path) {
  const analysis = { source: null, imports: [], deps: [], self: false, accepted: [], hasDefault: false, error: null };
  if ((await mtimeOf(path)) === null) return null;
  analysis.source = await fs.promises.readFile(path, 'utf8');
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

// Tells every open page that a file changed.
async function announce(path, deleted) {
  const change = { id: idOf(path), deleted };
  if (!deleted && isJs(path)) {
    const analysis = await analyse(path);
    if (analysis) change.info = { self: analysis.self, accepted: analysis.accepted.map(idOf) };
  }
  hmrChannel.postMessage({ type: 'change', changes: [change] });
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
//
// Other methods, and requests outside the scope, go to the network.
// ---------------------------------------------------------------------------

async function sendFile(res, path) {
  const data = await fs.promises.readFile(path);
  res.send(data, { type: mime.getType(path) ?? 'application/octet-stream' });
}

// Wraps a handler so the file system is mounted first and errors become responses.
function route(handler) {
  return async (req, res) => {
    try {
      await mount();
      await handler(req, res, fsPath(req));
    } catch (error) {
      if (error?.code === 'ENOENT') {
        res.text('Not Found', { status: 404 });
      } else {
        console.error(error);
        res.text(String(error?.message ?? error), { status: 500 });
      }
    }
  };
}

const app = new Wayne({ filter: (request) => scopedPath(request) !== null });

app.get('*', route(async (req, res, path) => {
  if (path === HMR_CLIENT) return res.send(hmrClientSource, { type: 'text/javascript' });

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
    // Not in the file system: ask the web server, which has the bootstrap files.
    // Revalidated on every use, so an edit to the bootstrap is never masked by the HTTP cache.
    const response = await fetch(req.url, { cache: 'no-cache' }).catch(() => null);
    if (response?.ok) return res.respond(response);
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
  await sendFile(res, file);
}));

app.put('*', route(async (req, res, path) => {
  if (path === '/') return res.text('Cannot write to the root directory', { status: 400 });
  await writeFile(path, new Uint8Array(await req.arrayBuffer()));
  await announce(path, false);
  res.text('Created', { status: 201 });
}));

app.delete('*', route(async (req, res, path) => {
  if (path === '/') return res.text('Cannot delete the root directory', { status: 400 });
  await fs.promises.rm(path, { recursive: true });
  forgetVersions();
  await announce(path, true);
  res.send(null, { status: 204 });
}));
