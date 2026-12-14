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

// ---------------------------------------------------------------------------
// Exchange with other logs. Events are self-describing and signed, so they can
// be copied between browsers in any order of arrival and from any source: an
// event is accepted when its id and signature check out, its parent is already
// here, and (for a write) the bytes match the content hash. Taking in events
// never moves the head; the tree just gains nodes.
// ---------------------------------------------------------------------------

const toBase64 = (bytes) => {
  let text = '';
  for (let i = 0; i < bytes.length; i += 0x8000) text += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(text);
};
const fromBase64 = (text) => Uint8Array.from(atob(text), (char) => char.charCodeAt(0));

// The named events with their file contents: [{ event, content? }], content in base64.
export async function exportEvents(ids) {
  const all = await events();
  const items = [];
  for (const id of ids) {
    const event = all.get(id);
    if (!event) continue;
    const item = { event };
    if (event.op === 'write') item.content = toBase64(new Uint8Array(await blob(event.content)));
    items.push(item);
  }
  return items;
}

// Takes in [{ event, content? }]. Returns { added: [ids], rejected: [{ id, reason }] }.
export async function importEvents(items) {
  const all = await events();
  const added = [];
  const rejected = [];
  let waiting = items.filter((item) => item?.event?.id && !all.has(item.event.id));

  // Parents before children, whatever order they came in.
  for (let progressed = true; progressed && waiting.length; ) {
    progressed = false;
    const later = [];
    for (const item of waiting) {
      const { event } = item;
      if (event.parent !== null && !all.has(event.parent)) {
        later.push(item);
        continue;
      }
      progressed = true;
      if (!(await verify(event))) {
        rejected.push({ id: event.id, reason: 'bad id or signature' });
        continue;
      }
      if (event.op === 'write') {
        let bytes = await blob(event.content);
        if (!bytes && item.content) {
          bytes = fromBase64(item.content);
          if ((await sha256(bytes)) !== event.content) bytes = null;
          else await done((await write('blobs')).put(bytes, event.content));
        }
        if (!bytes) {
          rejected.push({ id: event.id, reason: 'content missing or does not match its hash' });
          continue;
        }
      }
      // Stored exactly as signed; anything extra the sender attached is dropped.
      const { id, parent, author, time, op, path, content, note, sig } = event;
      const clean = { id, parent, author, time, op, path, sig };
      if (content !== undefined) clean.content = content;
      if (note !== undefined) clean.note = note;
      await done((await write('events')).put(clean));
      all.set(id, clean);
      added.push(id);
    }
    waiting = later;
  }
  for (const item of waiting) rejected.push({ id: item.event.id, reason: 'parent unknown' });
  return { added, rejected };
}
