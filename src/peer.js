// Peer-to-peer object capabilities for pages. `npm run build` bundles this into
// /peer.js, which lives on disk beside the bootstrap; pages import it from there.
//
// Three layers:
//   Trystero   finds the other peers in a room and connects each pair.
//   OCapN      (Endo's implementation) runs over those connections: a peer can
//              call whatever it holds a reference to. Holding a reference is
//              the permission; there is no other access check.
//   ocapnweb   (../ocapnweb) makes those references ordinary JavaScript: call
//              methods on them directly, pass functions and objects as
//              arguments, await the results.
//
//   import { join, ref } from '/peer.js';
//
//   const session = await join('some-room', {
//     host: { greet: (name) => `hello ${name}` },   // offered to everyone in the room
//   });
//   session.onPeer(async ({ userId, remote }) => {
//     console.log(await remote.greet('you'));       // runs on their machine
//   });
//
// Passing rules (ocapnweb's): plain records and arrays are copied; functions
// are passed by reference; wrap an object in ref() to pass it by reference
// with its methods.

import { joinRoom } from 'trystero';
import { ref, sendOnly } from '../../ocapnweb/src/index.js';
import { makePeer } from '../../ocapnweb/src/peer.js';
import { formatUri } from '../../ocapnweb/src/uri.js';
import { trystero, locationOf } from './netlayer-trystero.js';

export { ref, sendOnly };

const text = new TextEncoder();
const uriOf = (peerId, name) => formatUri(locationOf(peerId), text.encode(name));

// Joins a room.
//   host    an object offered to every peer for as long as the session lasts
//           (they get it as `remote`). Hand out as little as you mean to.
//   appId   must be the same for everyone who should meet.
// A second, replaceable object can be offered with session.setOffer(); peers
// reach whichever is current through session.offers().
export async function join(roomName, { appId = 'sw-site-peer', host, ...config } = {}) {
  const room = joinRoom({ appId, ...config }, roomName);
  const sessions = new Map(); // peerId -> { peerId, userId, remote, offer }
  const listeners = new Set();
  const leaveListeners = new Set();

  // Peers can arrive while the OCapN side is still starting.
  const early = [];
  let admit = (arrival) => early.push(arrival);
  room.onPeerJoin((arrival) => admit(arrival));

  const peer = await makePeer(trystero(room));
  if (host) await peer.publish(ref(host), { name: 'host' });

  // Calls go to whatever the peer is offering at that moment, so they keep
  // working when the peer replaces its offer (after a hot swap, say).
  const offerOf = (peerId) => new Proxy({}, {
    get: (_, name) => (typeof name === 'string' && name !== 'then'
      ? (...args) => peer.ref(uriOf(peerId, 'offer'))[name](...args)
      : undefined),
  });

  // Datagrams: messages that may be lost or arrive out of order, and are never
  // resent. For things only worth having now (a shot fired, a cursor, a
  // position), where a late copy is worse than none. Each kind gets its own
  // unreliable WebRTC channel beside Trystero's reliable one; a peer reached
  // only through others gets the reliable path instead.
  const kinds = new Map(); // label -> { id, listeners, channels: Map<peerId, RTCDataChannel>, relay }
  function openDatagrams(kind, label, peerId) {
    if (kind.channels.has(peerId)) return;
    const connection = room.getPeers()[peerId]?.connection;
    if (!connection) return;
    try {
      // negotiated: both sides open the same numbered channel, no handshake needed.
      const channel = connection.createDataChannel(`datagram:${label}`, {
        negotiated: true, id: kind.id, ordered: false, maxRetransmits: 0,
      });
      channel.onmessage = ({ data }) => {
        const session = sessions.get(peerId);
        const message = JSON.parse(data);
        for (const listener of kind.listeners) listener(message, { peerId, userId: session?.userId });
      };
      kind.channels.set(peerId, channel);
    } catch (error) {
      console.warn('[peer] no datagram channel to', peerId, error);
    }
  }
  // id: a channel number from 2 to 1000 that every peer uses for this label.
  function datagrams(label, { id }) {
    let kind = kinds.get(label);
    if (!kind) {
      kind = { id, listeners: new Set(), channels: new Map(), relay: room.makeAction(`dg:${label}`.slice(0, 12)) };
      kind.relay.onMessage((message, { peerId, userId }) => {
        for (const listener of kind.listeners) listener(message, { peerId, userId });
      });
      kinds.set(label, kind);
      for (const peerId of sessions.keys()) openDatagrams(kind, label, peerId);
    }
    return {
      // To everyone, or to one peer with { target: peerId }. Never throws, never waits.
      send(message, { target } = {}) {
        const text = JSON.stringify(message);
        for (const peerId of target ? [target] : sessions.keys()) {
          const channel = kind.channels.get(peerId);
          if (channel?.readyState === 'open') channel.send(text);
          else if (!channel) kind.relay.send(message, { target: peerId }).catch(() => {});
          // a channel still opening or already closed: the message is dropped
        }
      },
      // How each peer is reached: 'open' (lossy channel), 'connecting', or 'relayed'.
      paths: () => Object.fromEntries([...sessions.keys()].map((peerId) => [peerId, kind.channels.get(peerId)?.readyState ?? 'relayed'])),
      onMessage(listener) {
        kind.listeners.add(listener);
        return () => kind.listeners.delete(listener);
      },
    };
  }

  admit = ({ peerId, userId }) => {
    if (sessions.has(peerId)) return;
    const session = { peerId, userId, remote: peer.ref(uriOf(peerId, 'host')), offer: offerOf(peerId) };
    sessions.set(peerId, session);
    for (const [label, kind] of kinds) openDatagrams(kind, label, peerId);
    for (const listener of listeners) listener(session);
  };
  early.splice(0).forEach(admit);

  room.onPeerLeave(({ peerId }) => {
    const session = sessions.get(peerId);
    if (!session) return;
    sessions.delete(peerId);
    for (const kind of kinds.values()) {
      kind.channels.get(peerId)?.close();
      kind.channels.delete(peerId);
    }
    for (const listener of leaveListeners) listener(session);
  });

  let offerUri = null;
  return {
    room,
    peer,
    // Calls back for every peer, those already here and those who arrive later,
    // with { peerId, userId, remote, offer }: remote is their host object, offer
    // reaches whatever they currently offer with setOffer.
    onPeer(listener) {
      listeners.add(listener);
      for (const session of sessions.values()) listener(session);
      return () => listeners.delete(listener);
    },
    // Calls back with the same record when a peer leaves.
    onLeave(listener) {
      leaveListeners.add(listener);
      return () => leaveListeners.delete(listener);
    },
    peers: () => [...sessions.values()],
    // Replaces what this page offers besides its host object.
    async setOffer(object) {
      if (offerUri) peer.unpublish(offerUri);
      offerUri = await peer.publish(ref(object), { name: 'offer' });
    },
    datagrams,
    async leave() {
      sessions.clear();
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
//   const session = await join(room, { host: { log: () => logFacet() } });
//   followLogs(session);   // take in every peer's events, now and as they happen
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

// Pulls from every peer in the session, when they arrive and whenever their
// log changes. `logOf` gets a peer's log from what they offer. After every
// pull, onPull is told what came in and where that peer is now reading:
// { peerId, userId, author, head, added, rejected }.
export function followLogs(session, { logOf = (remote) => remote.log(), onPull } = {}) {
  return session.onPeer(async ({ peerId, userId, remote }) => {
    try {
      // They may have joined the room a moment before offering anything.
      let remoteLog;
      for (let attempt = 0; ; attempt++) {
        try {
          remoteLog = await logOf(remote);
          break;
        } catch (error) {
          if (attempt === 4) throw error;
          await new Promise((resolve) => setTimeout(resolve, 600));
        }
      }
      let running = Promise.resolve();
      const pull = () => {
        running = running.then(async () => {
          const result = await pullLog(remoteLog);
          const [author, head] = await Promise.all([remoteLog.author(), remoteLog.head()]);
          onPull?.({ peerId, userId, author, head, ...result });
        }).catch((error) => console.warn('[peer] log pull failed', error));
        return running;
      };
      await remoteLog.watch(() => void pull());
      await pull();
      // Also ask now and then, in case a notification was lost on the way.
      const timer = setInterval(pull, 15000);
      session.onLeave((gone) => gone.peerId === peerId && clearInterval(timer));
    } catch (error) {
      console.warn('[peer] could not follow a log', error);
    }
  });
}
