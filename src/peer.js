// Peer-to-peer object capabilities for pages. `npm run build` bundles this into
// /peer.js, which lives on disk beside the bootstrap; pages import it from there.
//
// Two layers:
//   Trystero  finds the other peers in a room and gives each pair a channel.
//             session.datagrams(label, { id }) adds a lossy channel beside it.
//   CapTP     runs over that channel: each side offers one object (its bootstrap)
//             and can call whatever it has been handed a reference to. Holding a
//             reference is the permission; there is no other access check.
//
//   import { join, E, Far, makeFs, file } from '/peer.js';
//
//   const fs = makeFs('/');
//   const session = join('some-room', {
//     // What each arriving peer is offered. Hand out as little as you mean to.
//     bootstrap: ({ userId }) => Far('offer', { sim: () => file(fs, 'sim.js') }),
//   });
//   session.onPeer(async ({ userId, remote }) => {
//     const sim = await E(remote).sim();   // a reference to their file
//     await E(sim).write(newSource);       // runs on their machine
//   });

// SES is loaded for the globals Endo's packages expect (assert, harden), but
// lockdown() is NOT called: the page's built-ins stay unfrozen, so any library
// still works. That also means nothing here confines untrusted code yet.
import 'ses';
import '@endo/eventual-send/shim.js';
import { E, makeCapTP } from '@endo/captp';
import { Far } from '@endo/marshal';
import { joinRoom } from 'trystero';

export { E, Far };

// Joins a room. Every peer pair gets its own CapTP session.
//   bootstrap  the object offered to a peer, or a function from
//              { peerId, userId } to that object, to offer different peers
//              different things. userId is Trystero's signed, persistent identity.
//   appId      must be the same for everyone who should meet.
export function join(roomName, { appId = 'sw-site-peer', bootstrap, ...config } = {}) {
  const room = joinRoom({ appId, ...config }, roomName);
  const wire = room.makeAction('captp');
  const sessions = new Map(); // peerId -> { peerId, userId, remote, dispatch, abort }
  const listeners = new Set();
  const leaveListeners = new Set();

  function sessionFor(peerId, userId) {
    let session = sessions.get(peerId);
    if (!session) {
      const offer = typeof bootstrap === 'function' ? bootstrap({ peerId, userId }) : bootstrap;
      const { dispatch, getBootstrap, abort } = makeCapTP(
        `peer:${peerId}`,
        (message) => {
          wire.send(message, { target: peerId }).catch((error) => console.warn('[peer] send failed', error));
        },
        offer,
      );
      session = { peerId, userId, remote: getBootstrap(), dispatch, abort };
      sessions.set(peerId, session);
      for (const listener of listeners) listener(session);
    }
    return session;
  }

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

  room.onPeerJoin(({ peerId, userId }) => {
    sessionFor(peerId, userId);
    for (const [label, kind] of kinds) openDatagrams(kind, label, peerId);
  });
  wire.onMessage((message, { peerId, userId }) => sessionFor(peerId, userId).dispatch(message));
  room.onPeerLeave(({ peerId }) => {
    // Every reference obtained through this peer stops working here.
    const session = sessions.get(peerId);
    if (!session) return;
    session.abort(Error('The peer left the room.'));
    sessions.delete(peerId);
    for (const kind of kinds.values()) {
      kind.channels.get(peerId)?.close();
      kind.channels.delete(peerId);
    }
    for (const listener of leaveListeners) listener(session);
  });

  return {
    room,
    // Calls back for every peer, those already here and those who arrive later,
    // with { peerId, userId, remote } where remote is their bootstrap object.
    onPeer(listener) {
      listeners.add(listener);
      for (const session of sessions.values()) listener(session);
      return () => listeners.delete(listener);
    },
    // Calls back with the same { peerId, userId, remote } when a peer leaves.
    onLeave(listener) {
      leaveListeners.add(listener);
      return () => leaveListeners.delete(listener);
    },
    peers: () => [...sessions.values()],
    datagrams,
    async leave() {
      for (const session of sessions.values()) session.abort(Error('Left the room.'));
      sessions.clear();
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
  return Far('fs', {
    async read(path) {
      return check(await fetch(at(path)), path).text();
    },
    async write(path, text) {
      check(await fetch(at(path), { method: 'PUT', body: String(text) }), path);
    },
    async remove(path) {
      check(await fetch(at(path), { method: 'DELETE' }), path);
    },
  });
}

// Only reading.
export function readOnly(fs) {
  return Far('read-only fs', { read: (path) => E(fs).read(path) });
}

// Only one file.
export function file(fs, path) {
  return Far(`file ${path}`, {
    read: () => E(fs).read(path),
    write: (text) => E(fs).write(path, text),
  });
}

// The same object, with a switch: after revoke() every call through it fails.
// Hand out `facet`, keep `revoke`.
export function revocable(target) {
  let live = true;
  const methods = {};
  for (const name of Reflect.ownKeys(target)) {
    if (typeof name !== 'string' || typeof target[name] !== 'function') continue;
    methods[name] = (...args) => {
      if (!live) throw Error('This access was revoked.');
      return E(target)[name](...args);
    };
  }
  return {
    facet: Far('revocable', methods),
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
//   const session = join(room, { bootstrap: Far('offer', { log: () => logFacet() }) });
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
      E(watcher).changed().catch(() => watchers.delete(watcher)); // gone: stop telling them
    }
  });
  return Far('log', {
    ids: async () => (await localLog()).events.map((event) => event.id),
    head: async () => (await localLog()).head,
    author: async () => (await localLog()).author,
    events: (ids) => logPost('/export', { ids }),
    // watcher.changed() is called whenever this log changes.
    watch(watcher) {
      watchers.add(watcher);
    },
  });
}

// Copies into this browser the events a remote log has and this one lacks.
// Every event is verified by the service worker before it is kept.
export async function pullLog(remoteLog) {
  const have = new Set((await localLog()).events.map((event) => event.id));
  let missing = (await E(remoteLog).ids()).filter((id) => !have.has(id));
  const added = [];
  const rejected = [];
  while (missing.length) {
    const orphans = [];
    const before = added.length;
    for (let i = 0; i < missing.length; i += 20) {
      const result = await logPost('/events', await E(remoteLog).events(missing.slice(i, i + 20)));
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
export function followLogs(session, { logOf = (remote) => E(remote).log(), onPull } = {}) {
  return session.onPeer(async ({ peerId, userId, remote }) => {
    try {
      const remoteLog = await logOf(remote);
      let running = Promise.resolve();
      const pull = () => {
        running = running.then(async () => {
          const result = await pullLog(remoteLog);
          const [author, head] = await Promise.all([
            E(remoteLog).author().catch(() => undefined), // a peer on an older version
            E(remoteLog).head(),
          ]);
          onPull?.({ peerId, userId, author, head, ...result });
        }).catch((error) => console.warn('[peer] log pull failed', error));
        return running;
      };
      await E(remoteLog).watch(Far('watcher', { changed: () => void pull() }));
      await pull();
      // Also ask now and then, in case a notification was lost on the way.
      const timer = setInterval(pull, 15000);
      session.onLeave((gone) => gone.remote === remote && clearInterval(timer));
    } catch (error) {
      console.warn('[peer] could not follow a log', error);
    }
  });
}
