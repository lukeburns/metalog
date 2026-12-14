// Reaching other people, for pages. `npm run build` bundles this into /peer.js,
// which lives on disk beside the bootstrap; pages import it from there.
//
//   import { meet, ref, sendOnly, lossy } from '/peer.js';
//
//   const here = await meet('some-name');
//   here.offer({ greet: (name) => `hello ${name}` });   // what others may call
//   here.on('connection', async (other) => {            // one per person, as found
//     console.log(await other.greet('you'));            // runs on their machine
//   });
//   here.on('disconnection', (other) => console.log('gone'));
//
// `other` is an ordinary ocapnweb reference to what that person offers: call
// its methods, await the results, pass it on to someone else. Every name on
// it is theirs. Plain records and arrays are copied; functions go by
// reference; wrap an object in ref() to pass it by reference with its methods.
//
// A reference stands for one offer. When someone replaces their offer, you get
// a disconnection for the old reference and a connection for the new one.
//
// Nothing about how people are found or connected shows through. Today that
// is a Trystero room (finding, and WebRTC connections) carrying Endo's OCapN
// (the calls), and either could be replaced without changing this interface.

import { joinRoom } from 'trystero';
import { ref, sendOnly } from 'ocapnweb';
import { makePeer } from 'ocapnweb/peer';
import { formatUri } from 'ocapnweb/uri';
import { trystero, locationOf } from './netlayer-trystero.js';

export { ref, sendOnly };

const text = new TextEncoder();
const later = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const entries = new WeakMap(); // other -> its record inside meet(), for lossy()

// lossy(other).method(...args) makes the same call as other.method(...args),
// sent once with no reply: it may be lost or arrive out of order, and is never
// resent. For things only worth having now. Arguments must be plain data.
export const lossy = (other) => new Proxy({}, {
  get: (_, name) => (typeof name === 'string' && name !== 'then'
    ? (...args) => void entries.get(other)?.send(name, args)
    : undefined),
});

// Meets everyone else who asks with the same name.
//   here.offer(object)             sets, or replaces, what the others can call
//   here.on('connection', fn)      fn(other) for each person, those here already included
//   here.on('disconnection', fn)   fn(other) when one goes, or replaces their offer
//   here.others()                  the references held right now
//   here.leave()
// on() returns a function that stops the listening.
export async function meet(name, { appId = 'sw-site-peer', ...config } = {}) {
  const room = joinRoom({ appId, ...config }, name);
  const found = new Map(); // connection id -> entry (see admit)
  const connectionListeners = new Set();
  const disconnectionListeners = new Set();

  // People can turn up while the OCapN side is still starting.
  const early = [];
  let admit = (arrival) => early.push(arrival);
  room.onPeerJoin((arrival) => admit(arrival));

  const peer = await makePeer(trystero(room));

  // What each side first asks the other for: its current offer, and to be
  // told when that changes. Internal; apps only ever see the offers.
  let offered = null; // the object as given, for lossy calls
  let offeredRef = null;
  const watchers = new Set();
  await peer.publish(ref({
    offer: () => offeredRef,
    watch(changed) {
      watchers.add(changed);
    },
  }), { name: 'hello' });

  // The unreliable path: one unordered, unresent WebRTC channel per person.
  const wire = room.makeAction('lossy');
  const channels = new Map(); // connection id -> RTCDataChannel
  const deliver = ({ name: method, args }) => {
    try {
      const fn = offered?.[method];
      if (typeof fn === 'function') fn.apply(offered, args);
    } catch (error) {
      console.warn(`[peer] lossy ${method}() threw`, error);
    }
  };
  wire.onMessage(deliver);
  const openChannel = (id) => {
    const connection = room.getPeers()[id]?.connection;
    if (!connection || channels.has(id)) return;
    try {
      // negotiated: both sides open the same numbered channel, no handshake needed.
      const channel = connection.createDataChannel('lossy', { negotiated: true, id: 77, ordered: false, maxRetransmits: 0 });
      channel.onmessage = ({ data }) => deliver(JSON.parse(data));
      channels.set(id, channel);
    } catch (error) {
      console.warn('[peer] no lossy channel', error);
    }
  };
  const sendLossy = (id, method, args) => {
    const channel = channels.get(id);
    if (channel?.readyState === 'open') channel.send(JSON.stringify({ name: method, args }));
    // Until the channel is up (the first seconds), and for someone reached
    // only through others, the call takes the reliable path instead.
    else if (!channel || channel.readyState === 'connecting') wire.send({ name: method, args }, { target: id }).catch(() => {});
    // a channel that has closed: the call is dropped
  };

  // Tells listeners that the reference this entry holds is no longer good.
  const drop = (entry) => {
    const { other } = entry;
    if (!other) return;
    entry.other = null;
    for (const listener of disconnectionListeners) listener(other);
  };

  admit = ({ peerId: id }) => {
    if (found.has(id)) return;
    const entry = {
      other: null, // the reference to their offer, once they have one
      gone: false,
      queue: Promise.resolve(),
      send: (method, args) => sendLossy(id, method, args),
    };
    found.set(id, entry);
    openChannel(id);

    const hello = peer.ref(formatUri(locationOf(id), text.encode('hello')));
    // Their offer, now and each time they replace it.
    const refresh = () => {
      entry.queue = entry.queue.then(async () => {
        let next;
        for (let attempt = 0; ; attempt++) {
          try {
            next = await hello.offer();
            break;
          } catch (error) {
            // They may be found a moment before they are ready to answer.
            if (attempt === 4 || entry.gone) throw error;
            await later(600);
          }
        }
        if (entry.gone || next === entry.other) return;
        drop(entry);
        if (!next) return;
        entry.other = next;
        entries.set(next, entry);
        for (const listener of connectionListeners) listener(next);
      }).catch((error) => console.warn('[peer] could not reach someone', error));
      return entry.queue;
    };
    refresh().then(() => hello.watch(() => void refresh())).then(refresh, () => {});
  };
  early.splice(0).forEach(admit);

  room.onPeerLeave(({ peerId: id }) => {
    const entry = found.get(id);
    if (!entry) return;
    found.delete(id);
    channels.get(id)?.close();
    channels.delete(id);
    entry.gone = true;
    drop(entry);
  });

  const connected = () => [...found.values()].map((entry) => entry.other).filter(Boolean);

  return {
    offer(object) {
      offered = object;
      offeredRef = ref(object);
      for (const changed of watchers) {
        Promise.resolve(changed()).catch(() => watchers.delete(changed)); // gone: stop telling them
      }
    },
    others: connected,
    on(event, listener) {
      if (event === 'disconnection') {
        disconnectionListeners.add(listener);
        return () => disconnectionListeners.delete(listener);
      }
      if (event !== 'connection') throw Error(`No such event: ${event}`);
      connectionListeners.add(listener);
      for (const other of connected()) listener(other);
      return () => connectionListeners.delete(listener);
    },
    async leave() {
      for (const entry of [...found.values()]) {
        entry.gone = true;
        drop(entry);
      }
      found.clear();
      peer.close();
      await room.leave();
    },
  };
}

// ---------------------------------------------------------------------------
// The site's file system as capabilities. These wrap the service worker's
// GET / PUT / DELETE routes, so a write made through one hot-reloads this page
// exactly as a local write does.
// ---------------------------------------------------------------------------

// Read and write access to everything under a directory of this site.
export function makeFs(directory = '/') {
  const root = new URL(directory.endsWith('/') ? directory : `${directory}/`, location.href);
  const at = (path) => {
    const url = new URL(String(path).replace(/^\/+/, ''), root);
    if (url.origin !== root.origin || !url.pathname.startsWith(root.pathname)) {
      throw Error(`${path} is outside ${root.pathname}`);
    }
    return url;
  };
  const check = (response, path) => {
    if (!response.ok) throw Error(`${path}: HTTP ${response.status}`);
    return response;
  };
  return ref({
    async read(path) {
      return check(await fetch(at(path)), path).text();
    },
    async write(path, content) {
      check(await fetch(at(path), { method: 'PUT', body: String(content) }), path);
    },
    async remove(path) {
      check(await fetch(at(path), { method: 'DELETE' }), path);
    },
  });
}

// Only reading.
export const readOnly = (fs) => ref({ read: (path) => fs.read(path) });

// Only one file.
export const file = (fs, path) => ref({
  read: () => fs.read(path),
  write: (content) => fs.write(path, content),
});

// The same object, with a switch: after revoke() every call through it fails.
// Hand out `facet`, keep `revoke`. `names` are the methods to let through.
export function revocable(target, names) {
  let live = true;
  const methods = {};
  for (const name of names) {
    methods[name] = (...args) => {
      if (!live) throw Error('This access was revoked.');
      return target[name](...args);
    };
  }
  return {
    facet: ref(methods),
    revoke() {
      live = false;
    },
  };
}

// ---------------------------------------------------------------------------
// The event log between peers. Each browser keeps a tree of signed events (see
// src/log.js). Copying events between browsers only ever adds nodes to that
// tree: two people editing at once make two branches, and nobody's head moves
// until they choose to read another branch.
//
//   const here = await meet(name);
//   here.offer({ log: () => logFacet() });
//   followLogs(here);   // take in everyone's events, now and as they happen
// ---------------------------------------------------------------------------

const logUrl = (rest = '') => new URL(`@log${rest}`, new URL('.', import.meta.url));
const logPost = async (rest, body) => (await fetch(logUrl(rest), { method: 'POST', body: JSON.stringify(body) })).json();
const localLog = async () => (await fetch(logUrl())).json();

// What to hand a peer so they can copy this browser's events. It lets them
// read the whole history and see where this browser's head is; it does not let
// them add events or move the head.
export function logFacet() {
  const watchers = new Set();
  addEventListener('log-change', () => {
    for (const watcher of watchers) {
      Promise.resolve(watcher()).catch(() => watchers.delete(watcher)); // gone: stop telling them
    }
  });
  return ref({
    ids: async () => (await localLog()).events.map((event) => event.id),
    head: async () => (await localLog()).head,
    author: async () => (await localLog()).author,
    events: (ids) => logPost('/export', { ids }),
    // changed() is called whenever this log changes.
    watch(changed) {
      watchers.add(changed);
    },
  });
}

// Copies into this browser the events a remote log has and this one lacks.
// Every event is verified by the service worker before it is kept.
export async function pullLog(remoteLog) {
  const have = new Set((await localLog()).events.map((event) => event.id));
  let missing = (await remoteLog.ids()).filter((id) => !have.has(id));
  const added = [];
  const rejected = [];
  while (missing.length) {
    const orphans = [];
    const before = added.length;
    for (let i = 0; i < missing.length; i += 20) {
      const result = await logPost('/events', await remoteLog.events(missing.slice(i, i + 20)));
      added.push(...result.added);
      for (const item of result.rejected) {
        // A parent in a later batch: try again once the rest is in.
        if (item.reason === 'parent unknown') orphans.push(item.id);
        else rejected.push(item);
      }
    }
    if (added.length === before) {
      rejected.push(...orphans.map((id) => ({ id, reason: 'parent unknown' })));
      break;
    }
    missing = orphans;
  }
  return { added, rejected };
}

// Pulls from everyone met, when they connect and whenever their log changes.
// `logOf` gets a person's log from what they offer. After every pull, onPull
// is told what came in and where that person is now reading:
// { other, author, head, added, rejected }.
export function followLogs(here, { logOf = (other) => other.log(), onPull } = {}) {
  const following = new Map(); // other -> { timer }, while connected
  here.on('disconnection', (other) => {
    clearInterval(following.get(other)?.timer);
    following.delete(other);
  });
  return here.on('connection', async (other) => {
    const state = {};
    following.set(other, state);
    const connected = () => following.get(other) === state;
    try {
      const remoteLog = await logOf(other);
      let running = Promise.resolve();
      const pull = () => {
        running = running.then(async () => {
          if (!connected()) return;
          const result = await pullLog(remoteLog);
          const [author, head] = await Promise.all([remoteLog.author(), remoteLog.head()]);
          onPull?.({ other, author, head, ...result });
        }).catch((error) => connected() && console.warn('[peer] log pull failed', error));
        return running;
      };
      await remoteLog.watch(() => void pull());
      await pull();
      // Also ask now and then, in case a notification was lost on the way.
      if (connected()) state.timer = setInterval(pull, 15000);
    } catch (error) {
      if (connected()) console.warn('[peer] could not follow a log', error);
    }
  });
}
