// An OCapN netlayer over a Trystero room, for @endo/ocapn (via ../ocapnweb).
//
// OCapN wants what TCP gives: a peer can be dialled by its address, and a
// connection carries whole messages in order. Here the address is a peer's
// Trystero id in the room, and connections are numbered streams multiplexed
// over one Trystero action, so two peers dialling each other at the same
// moment get two separate connections, as they would with sockets. OCapN
// itself then decides which one to keep.
//
//   location:  { type: 'ocapn-peer', transport: 'trystero', designator: <peerId>, hints: false }
//   URI:       ocapn://<peerId>.trystero
//
// A peer id belongs to one page load, so these addresses do not survive a
// reload. Nothing here authenticates beyond what Trystero and OCapN's own
// handshake do.

export const TRANSPORT = 'trystero';

export const locationOf = (peerId) => ({ type: 'ocapn-peer', transport: TRANSPORT, designator: peerId, hints: false });

// room: a Trystero room. Returns what @endo/ocapn's registerNetlayer expects.
export const trystero = (room) => async (handlers, logger) => {
  const { peerId: selfId } = await room.getSelf();
  const wire = room.makeAction('ocapn');
  const location = locationOf(selfId);
  const connections = new Map(); // `${peerId} out|in ${n}` -> { connection, close }
  const dialled = new Map(); // peerId -> the connection this side opened to them
  let count = 0;
  let netlayer;

  // dialler: true if this side opened the stream.
  function open(peerId, n, dialler) {
    const key = `${peerId} ${dialler ? 'out' : 'in'} ${n}`;
    let closed = false;
    const tell = (bytes, end) => {
      // `d` says who opened the stream, so the two directions' numbers never collide.
      wire.send(bytes, { target: peerId, metadata: { n, d: dialler ? 1 : 0, ...(end && { end: 1 }) } })
        .catch((error) => logger.info('trystero netlayer: send failed', error));
    };
    const forget = () => {
      closed = true;
      connections.delete(key);
      if (dialled.get(peerId) === connection) dialled.delete(peerId);
    };
    const connection = handlers.makeConnection(netlayer, dialler, {
      write(bytes) {
        if (!closed) tell(bytes.slice());
      },
      end() {
        if (closed) return;
        forget();
        tell(new Uint8Array([0]), true);
      },
    });
    // The other side ended it, or left.
    const close = () => {
      if (closed) return;
      forget();
      connection.end();
      handlers.handleConnectionClose(connection);
    };
    connections.set(key, { connection, close });
    return connection;
  }

  wire.onMessage((bytes, { peerId, metadata }) => {
    const { n, d, end } = metadata ?? {};
    // A stream they dialled is incoming here, and the other way round.
    const key = `${peerId} ${d ? 'in' : 'out'} ${n}`;
    let entry = connections.get(key);
    if (end) return entry?.close();
    if (!entry) {
      if (!d) return; // data for a stream this side opened and has since closed
      open(peerId, n, false);
      entry = connections.get(key);
    }
    // OCapN's decoder wants a view that starts at the beginning of its buffer.
    handlers.handleMessageData(entry.connection, new Uint8Array(bytes).slice());
  });

  room.onPeerLeave(({ peerId }) => {
    for (const [key, entry] of [...connections]) if (key.startsWith(`${peerId} `)) entry.close();
  });

  netlayer = {
    location,
    locationId: `ocapn://${selfId}.${TRANSPORT}`,
    connect(remote) {
      if (remote.transport !== TRANSPORT) throw Error(`Unsupported transport: ${remote.transport}`);
      const existing = dialled.get(remote.designator);
      if (existing && !existing.isDestroyed) return existing;
      const connection = open(remote.designator, count++, true);
      dialled.set(remote.designator, connection);
      return connection;
    },
    shutdown() {
      for (const entry of [...connections.values()]) entry.close();
    },
  };
  return netlayer;
};
