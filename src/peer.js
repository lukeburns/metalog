// Peer-to-peer object capabilities for pages. `npm run build` bundles this into
// /peer.js, which lives on disk beside the bootstrap; pages import it from there.
//
// Two layers:
//   Trystero  finds the other peers in a room and gives each pair a channel.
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

  room.onPeerJoin(({ peerId, userId }) => sessionFor(peerId, userId));
  wire.onMessage((message, { peerId, userId }) => sessionFor(peerId, userId).dispatch(message));
  room.onPeerLeave(({ peerId }) => {
    // Every reference obtained through this peer stops working here.
    sessions.get(peerId)?.abort(Error('The peer left the room.'));
    sessions.delete(peerId);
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
    peers: () => [...sessions.values()],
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
