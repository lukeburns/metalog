// The event log. Used by the service worker (src/sw.js).
//
// Every change to the site is an event: a signed, append-only record that names
// its parent. Events form a tree. A node of the tree stands for a whole state of
// the site: fold the writes and deletes on the path from the root down to that
// node and you have a set of files (a "reading"). The node being read right now
// is the head. Writing appends under the head and moves it forward; moving the
// head anywhere else is time travel, and writing from there starts a branch.
//
//   event = {
//     id,       sha-256 of the fields below (so an id names exactly one event)
//     parent,   id of the event this follows, or null for the first
//     author,   public key of the browser profile that made it: "ed25519:<hex>"
//     time,     milliseconds since 1970, as the author's clock had it (informational)
//     op,       "write" or "delete"
//     path,     the file, e.g. "/sim.js"
//     content,  for a write: sha-256 of the file's bytes, which are stored apart
//     note,     optional words about the change
//     sig,      the author's signature over id
//   }
//
// The root (parent null, no events) reads as the files on disk and nothing more.
// A delete removes an override; it cannot hide a file that is on disk.
//
// Storage is IndexedDB, not the site's file system, so the log is never served
// as a file. The file system holds the reading at the head.

const DB_NAME = 'event-log';

let opening;
function db() {
  opening ??= new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      request.result.createObjectStore('events', { keyPath: 'id' });
      request.result.createObjectStore('blobs'); // content hash -> bytes
      request.result.createObjectStore('meta'); // 'head', 'identity'
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
  return opening;
}

const done = (request) => new Promise((resolve, reject) => {
  request.onsuccess = () => resolve(request.result);
  request.onerror = () => reject(request.error);
});
const read = async (store) => (await db()).transaction(store).objectStore(store);
const write = async (store) => (await db()).transaction(store, 'readwrite').objectStore(store);

const hex = (bytes) => [...new Uint8Array(bytes)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
const unhex = (text) => Uint8Array.from(text.match(/../g) ?? [], (pair) => parseInt(pair, 16));
const sha256 = async (bytes) => hex(await crypto.subtle.digest('SHA-256', bytes));

// ---------------------------------------------------------------------------
// Identity: one signing key per browser profile, made on first use. The private
// key is non-extractable: it can sign, but no script can read it out.
// ---------------------------------------------------------------------------

const ALGORITHMS = {
  ed25519: { key: { name: 'Ed25519' }, sign: { name: 'Ed25519' } },
  // For browsers whose WebCrypto has no Ed25519 yet.
  p256: { key: { name: 'ECDSA', namedCurve: 'P-256' }, sign: { name: 'ECDSA', hash: 'SHA-256' } },
};

let identifying;
function identity() {
  identifying ??= (async () => {
    const stored = await done((await read('meta')).get('identity'));
    if (stored) return stored;
    for (const [name, algorithm] of Object.entries(ALGORITHMS)) {
      try {
        const pair = await crypto.subtle.generateKey(algorithm.key, false, ['sign', 'verify']);
        const publicKey = hex(await crypto.subtle.exportKey('raw', pair.publicKey));
        const made = { author: `${name}:${publicKey}`, privateKey: pair.privateKey };
        await done((await write('meta')).put(made, 'identity'));
        return made;
      } catch (error) {
        if (name === 'p256') throw error;
      }
    }
  })();
  return identifying;
}

// The exact text that is hashed to make an event's id.
const canonical = (event) => JSON.stringify([
  event.parent, event.author, event.time, event.op, event.path, event.content ?? null, event.note ?? null,
]);

// True if the id matches the fields and the signature is the author's.
export async function verify(event) {
  try {
    if (event.id !== (await sha256(new TextEncoder().encode(canonical(event))))) return false;
    const [name, publicKey] = event.author.split(':');
    const algorithm = ALGORITHMS[name];
    const key = await crypto.subtle.importKey('raw', unhex(publicKey), algorithm.key, true, ['verify']);
    return await crypto.subtle.verify(algorithm.sign, key, unhex(event.sig), unhex(event.id));
  } catch {
    return false;
  }
}

// ---------------------------------------------------------------------------
// Events
// ---------------------------------------------------------------------------

// Reported by the service worker as 404.
const missing = (id) => Object.assign(Error(`No such event: ${id}`), { code: 'ENOENT' });

let loading;
function events() {
  loading ??= (async () => {
    const map = new Map();
    for (const event of await done((await read('events')).getAll())) map.set(event.id, event);
    return map;
  })();
  return loading;
}

export async function getHead() {
  return (await done((await read('meta')).get('head'))) ?? null;
}

export async function setHead(id) {
  if (id !== null && !(await events()).has(id)) throw missing(id);
  await done((await write('meta')).put(id, 'head'));
}

export async function blob(hash) {
  return done((await read('blobs')).get(hash));
}

// Appends an event under the head and moves the head to it. The caller must
// not run two of these at once, or both would name the same parent.
export async function append({ op, path, bytes, note }) {
  const { author, privateKey } = await identity();
  const event = { parent: await getHead(), author, time: Date.now(), op, path };
  if (op === 'write') {
    event.content = await sha256(bytes);
    await done((await write('blobs')).put(bytes, event.content));
  }
  if (note) event.note = note;
  event.id = await sha256(new TextEncoder().encode(canonical(event)));
  const algorithm = ALGORITHMS[author.split(':')[0]];
  event.sig = hex(await crypto.subtle.sign(algorithm.sign, privateKey, unhex(event.id)));

  await done((await write('events')).put(event));
  (await events()).set(event.id, event);
  await setHead(event.id);
  return event;
}

// The events from the root down to `id`, oldest first.
export async function pathTo(id) {
  const all = await events();
  const path = [];
  for (let at = id; at !== null; at = all.get(at).parent) {
    if (!all.has(at)) throw missing(at);
    path.push(all.get(at));
  }
  return path.reverse();
}

// The files at `id`: a Map from path to content hash, for every file that
// differs from the disk. Files not in the map are as they are on disk.
export async function reading(id) {
  const files = new Map();
  for (const event of await pathTo(id)) {
    if (event.op === 'write') files.set(event.path, event.content);
    else files.delete(event.path);
  }
  return files;
}

// Everything, for showing: the head, this profile's author key, and all events
// oldest first. With `checked`, each event also says whether it verifies.
export async function describe({ checked = false } = {}) {
  const all = [...(await events()).values()].sort((a, b) => a.time - b.time);
  const list = checked
    ? await Promise.all(all.map(async (event) => ({ ...event, valid: await verify(event) })))
    : all;
  return { head: await getHead(), author: (await identity()).author, events: list };
}
