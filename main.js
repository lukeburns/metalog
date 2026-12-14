// Demo of the two kinds of hot reload the service worker makes possible:
//   - sim.js is replaced as a hot module (import.meta.hot.accept below)
//   - index.html is morphed into the live document with Idiomorph (hmr-reload below)
// This file itself is not hot: editing it reloads the page.
import { ready } from './app.js';
import * as firstSim from './sim.js';
import { Idiomorph } from './idiomorph.js';

const FILES = ['sim.js', 'index.html'];
const startedAt = performance.now();
let hotUpdates = 0;
let morphs = 0;

// Looked up again on every use: after a morph these may be different elements.
const $ = (id) => document.getElementById(id);

function setStatus(text, isError = false) {
  const status = $('status');
  if (!status) return;
  status.textContent = text;
  status.classList.toggle('error', isError);
}

// ---------------------------------------------------------------------------
// Hot JS. The state (the balls) lives here; the behaviour lives in sim.js.
// When sim.js changes, this module is handed the new version and uses it from
// the next frame on. Nothing here re-runs, so the state is untouched.
// ---------------------------------------------------------------------------

let sim = firstSim;

if (import.meta.hot) {
  import.meta.hot.accept('./sim.js', (next) => {
    sim = next;
    publishOffer();
    hotUpdates++;
    simError = null;
    setStatus('sim.js hot-swapped.');
  });
  import.meta.hot.on('vite:error', ({ err, path }) => {
    setStatus(`${path}: ${err.message}. The previous version is still running.`, true);
  });
}

const balls = [];
function addBall(x, y) {
  const ball = { x, y, vx: (Math.random() - 0.5) * 500, vy: -Math.random() * 300, r: 8 + Math.random() * 14 };
  balls.push(ball);
  return ball;
}

// ---------------------------------------------------------------------------
// What sim.js is given. The edited code never touches the network or the
// page; it is handed these objects and can do only what they allow.
//
//   stage    add(ball) puts a ball on this page's stage. x and y are fractions
//            of the stage (0 to 1), since stages differ in size.
//   others   one object per peer in the room: calling a method on it calls
//            the same-named method of what that peer's sim.js offers, on
//            their machine, and returns a promise for the result.
//   lossy    lossy(other).method(...) is the same call sent once with no
//            reply: it may be lost, and is never late. Plain data only.
//
// sim.js exports:
//   offer(powers)       returns the methods other peers may call here
//   click(at, powers)   called when this page's stage is clicked
// ---------------------------------------------------------------------------

const stage = {
  add(ball) {
    const { x, y, vx, vy, r } = ball;
    const canvas = $('stage');
    if (![x, y, vx, vy, r].every(Number.isFinite) || !canvas) throw Error('A ball needs numbers for x, y, vx, vy and r.');
    if (balls.length >= 200) balls.shift();
    balls.push({ x: x * canvas.clientWidth, y: y * canvas.clientHeight, vx, vy, r: Math.min(Math.max(r, 2), 40) });
    return ball;
  },
};

let calls = null; // the lossy channel, while in a room
const peerOf = new WeakMap(); // an entry of `others` -> its peerId
const powers = {
  stage,
  get others() {
    return session ? session.peers().map((peer) => peer.offer) : [];
  },
  lossy: (other) => new Proxy({}, {
    get: (_, name) => (...args) => calls?.send({ name, args }, { target: peerOf.get(other) }),
  }),
};

const currentOffer = () => {
  try {
    return sim.offer?.(powers) ?? {};
  } catch (error) {
    setStatus(`sim.js offer() threw: ${error.message}`, true);
    return {};
  }
};

// What peers hold is a forwarder to whatever sim.js offers right now, so an
// edit to sim.js takes effect for them without their doing anything. It is
// replaced only when the set of method names changes.
let offered = '';
async function publishOffer() {
  if (!session) return;
  const names = Object.keys(currentOffer()).sort();
  if (names.join() === offered) return;
  offered = names.join();
  const forwarder = Object.fromEntries(names.map((name) => [name, (...args) => {
    const method = currentOffer()[name];
    if (typeof method !== 'function') throw Error(`Nothing called ${name} is offered here now.`);
    return method(...args);
  }]));
  await session.setOffer(forwarder).catch((error) => console.warn('[room] could not offer', error));
}

function onStageClick(x, y) {
  const at = { x, y };
  if (typeof sim.click !== 'function') {
    // A sim.js from before this interface: just add a ball here.
    stage.add({ ...at, vx: (Math.random() - 0.5) * 500, vy: -Math.random() * 300, r: 8 + Math.random() * 14 });
    return;
  }
  try {
    sim.click(at, powers);
  } catch (error) {
    setStatus(`sim.js click() threw: ${error.message}`, true);
  }
}

let simError = null;
let lastFrame = performance.now();

function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min((now - lastFrame) / 1000, 0.05);
  lastFrame = now;

  const canvas = $('stage');
  if (canvas) {
    // A morph resets the canvas's attributes, so its size is checked every frame.
    const scale = devicePixelRatio || 1;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (canvas.width !== Math.round(width * scale) || canvas.height !== Math.round(height * scale)) {
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
    }
    if (!balls.length && width) for (let i = 0; i < 6; i++) addBall(Math.random() * width, height / 3);

    const ctx = canvas.getContext('2d');
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.clearRect(0, 0, width, height);
    try {
      for (const ball of balls) {
        sim.update(ball, dt, width, height);
        sim.draw(ctx, ball);
      }
    } catch (error) {
      if (simError !== error.message) {
        simError = error.message;
        setStatus(`sim.js threw: ${error.message}`, true);
      }
    }
  }

  const meta = $('meta');
  if (meta) {
    const seconds = Math.floor((now - startedAt) / 1000);
    meta.textContent =
      `Page loaded ${seconds}s ago · ${balls.length} balls · ` +
      `${hotUpdates} hot JS update${hotUpdates === 1 ? '' : 's'} · ` +
      `${morphs} HTML morph${morphs === 1 ? '' : 's'}`;
  }
}

document.addEventListener('pointerdown', (event) => {
  const canvas = $('stage');
  if (event.target !== canvas) return;
  const box = canvas.getBoundingClientRect();
  onStageClick((event.clientX - box.left) / box.width, (event.clientY - box.top) / box.height);
});

// ---------------------------------------------------------------------------
// Hot HTML. Before any full reload the hot-reload runtime fires a cancellable
// `hmr-reload` event. When the reason is that this page's HTML changed, cancel
// the reload and morph the new markup into the document instead.
// ---------------------------------------------------------------------------

const keep = (node) => !(node instanceof Element && node.hasAttribute('data-morph-ignore'));

addEventListener('hmr-reload', (event) => {
  if (event.detail.kind !== 'html') return; // anything else: let the page reload
  event.preventDefault();
  morphPage().catch((error) => setStatus(`Morph failed: ${error.message}`, true));
});

async function morphPage() {
  const response = await fetch(location.href);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  Idiomorph.morph(document.documentElement, await response.text(), {
    head: { style: 'merge' },
    callbacks: {
      // Elements marked data-morph-ignore belong to JS: the editor and the counters.
      beforeNodeMorphed: keep,
      beforeNodeRemoved: keep,
    },
  });
  morphs++;
  setStatus('index.html morphed into the page.');
}

// ---------------------------------------------------------------------------
// The editor: a textarea that reads a file with GET and saves it with PUT.
// fetch() gets the file exactly as stored; only module loads are rewritten.
// ---------------------------------------------------------------------------

let current = FILES[0];
const saved = {}; // file -> the text last read or written by this tab
let saveTimer = null;

async function load(file) {
  const response = await fetch(file);
  if (!response.ok) throw new Error(`${file}: HTTP ${response.status}`);
  saved[file] = await response.text();
  return saved[file];
}

async function show(file) {
  current = file;
  for (const tab of document.querySelectorAll('[data-file]')) {
    tab.setAttribute('aria-selected', String(tab.dataset.file === file));
  }
  $('source').value = await load(file);
}

async function save() {
  const file = current;
  const text = $('source').value;
  if (text === saved[file]) return;
  saved[file] = text;
  unfollow('you made an edit'); // your edit starts from where they were, and is yours
  const response = await fetch(file, { method: 'PUT', body: text });
  if (!response.ok) setStatus(`Saving ${file} failed: HTTP ${response.status}`, true);
}

async function startEditor() {
  const source = $('source');

  source.addEventListener('input', () => {
    setStatus('Typing…');
    clearTimeout(saveTimer);
    saveTimer = setTimeout(save, 400);
  });

  source.addEventListener('keydown', (event) => {
    if (event.key === 'Tab') {
      event.preventDefault();
      source.setRangeText('  ', source.selectionStart, source.selectionEnd, 'end');
      source.dispatchEvent(new Event('input'));
    }
    if (event.key === 's' && (event.metaKey || event.ctrlKey)) {
      event.preventDefault();
      clearTimeout(saveTimer);
      save();
    }
  });

  $('editor').addEventListener('click', async (event) => {
    const tab = event.target.closest('[data-file]');
    if (tab) {
      clearTimeout(saveTimer);
      await save();
      await show(tab.dataset.file);
    }
    if (event.target.id === 'reset') {
      // The files on disk are the start of the history. Going back there
      // takes away every edit at once; the edits stay in the log.
      clearTimeout(saveTimer);
      unfollow();
      await moveHead(null);
    }
    const entry = event.target.closest('[data-event]');
    if (entry) {
      clearTimeout(saveTimer);
      await save();
      unfollow();
      await moveHead(entry.dataset.event || null);
    }
  });

  // Another tab, the console or an agent wrote the open file: show their version.
  addEventListener('fs-change', async ({ detail }) => {
    const here = decodeURIComponent(new URL(current, location.href).pathname);
    renderHistory();
    if (detail.path !== here) return; // a delete shows the disk copy again
    const before = saved[current];
    const text = await load(current).catch(() => null);
    if (text !== null && text !== before) $('source').value = text;
  });

  await renderHistory();
  return show(current);
}

// ---------------------------------------------------------------------------
// History. Every save is an event in the service worker's log, each one
// following the event that was current when it was made. Clicking an event
// makes it current: the files become what they were then, hot-reloaded into
// the page. Saving from an old event starts a branch beside the newer ones.
// ---------------------------------------------------------------------------

async function moveHead(id) {
  const response = await fetch('@log/head', { method: 'POST', body: JSON.stringify({ id }) });
  if (!response.ok) return setStatus(`Could not go to that event: HTTP ${response.status}`, true);
  await renderHistory();
  await show(current);
  setStatus(id ? `At event ${id.slice(0, 7)}.` : 'Back to the files on disk.');
}

// The room. Everyone who opens the page with the same #room=<name> shares
// history: their events arrive as more branches of the tree, and the tree
// shows where each of them is reading. Nothing of theirs is applied here
// until you click one of their events.
let session = null;
const peers = new Map(); // peerId -> { author, head } once their log has been read, else {}

// Following: your head goes wherever theirs goes, so you read what they read
// and see their edits land as they make them. They are followed by key, so it
// survives them reloading. It ends when you edit or pick an event yourself.
let following = null; // an author key

function unfollow(why) {
  if (!following) return;
  const who = following.split(':')[1].slice(0, 4);
  following = null;
  renderPeers();
  if (why) setStatus(`Stopped following ${who}: ${why}.`);
}

let catchingUp = Promise.resolve();
function catchUp() {
  catchingUp = catchingUp.then(async () => {
    const peer = [...peers.values()].find((candidate) => candidate.author === following);
    if (!peer) return;
    const { head, events } = await (await fetch('@log')).json();
    const target = peer.head ?? null;
    if (target === head) return;
    // Their head may be an event that has not been accepted here.
    if (target !== null && !events.some((event) => event.id === target)) return;
    if (peer.author !== following) return; // stopped following while this was checking
    const who = following.split(':')[1].slice(0, 4);
    await moveHead(target);
    setStatus(`Following ${who}.`);
  }).catch((error) => console.warn('[follow]', error));
}

function renderPeers() {
  const name = new URLSearchParams(location.hash.slice(1)).get('room') ?? '';
  if (document.activeElement !== $('room-name')) $('room-name').value = name;
  const line = $('peers');
  if (!session) return line.replaceChildren('Not in a room.');
  if (!peers.size) return line.replaceChildren(following ? `Waiting for ${following.split(':')[1].slice(0, 4)}…` : 'Waiting for others…');
  const parts = [`Connected to ${peers.size}:`];
  for (const peer of new Map([...peers.values()].map((entry) => [entry.author, entry])).values()) {
    if (!peer.author) {
      parts.push(' connecting…');
      continue;
    }
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.follow = peer.author;
    button.setAttribute('aria-pressed', String(peer.author === following));
    const who = peer.author.split(':')[1].slice(0, 4);
    button.textContent = peer.author === following ? `following ${who}` : who;
    button.title = peer.author === following ? 'Stop following' : `Follow ${who}: read whatever they are reading`;
    parts.push(' ', button);
  }
  line.replaceChildren(...parts);
  $('peers').title = calls ? `Lossy channel: ${Object.values(calls.paths()).join(', ') || 'no peers'}` : '';
}

async function startRoom() {
  await session?.leave().catch(() => {});
  session = null;
  calls = null;
  offered = '';
  peers.clear();
  const name = new URLSearchParams(location.hash.slice(1)).get('room');
  if (name) {
    const { join, logFacet, followLogs } = await import('./peer.js');
    startRoom.log ??= logFacet();
    // Everyone in the room may copy this browser's history. That is all the
    // page itself offers; anything more comes from sim.js (see publishOffer).
    const joined = await join(name, { host: { log: () => startRoom.log } });
    session = joined;
    calls = joined.datagrams('call', { id: 77 });
    calls.onMessage(({ name: method, args }) => {
      try {
        currentOffer()[method]?.(...args);
      } catch (error) {
        setStatus(`sim.js ${method}() threw: ${error.message}`, true);
      }
    });
    await publishOffer();
    joined.onPeer(({ peerId, offer }) => {
      peerOf.set(offer, peerId);
      if (!peers.has(peerId)) peers.set(peerId, {});
      renderPeers();
    });
    joined.onLeave(({ peerId }) => {
      peers.delete(peerId);
      renderPeers();
      renderHistory();
    });
    followLogs(joined, {
      onPull: ({ peerId, author, head, added, rejected }) => {
        if (session !== joined) return;
        const known = peers.get(peerId);
        const same = known?.author === author && known?.head === head && !added.length && !rejected.length;
        if (same) return; // the periodic check found nothing new
        peers.set(peerId, { author, head });
        renderPeers();
        renderHistory();
        if (author === following) catchUp();
        if (rejected.length) setStatus(`${rejected.length} of a peer's events could not be accepted: ${rejected[0].reason}.`, true);
        else if (added.length) setStatus(`${added.length} event${added.length === 1 ? '' : 's'} arrived from a peer.`);
      },
    });
  }
  renderPeers();
  renderHistory();
}

// Draws the log as a tree, oldest at the top. Each row is one event; the
// gutter on the left shows what follows what, one column per branch. The first
// event made after a point continues its column, later ones start a new column
// to the right, so the picture stays put as the head moves. The path from the
// start to the head is drawn in the accent colour.
const ROW = 22; // px, matches .history button in demo.css
const LANE = 14;

async function renderHistory() {
  const list = $('history');
  if (!list) return;
  const { head, author, events } = await (await fetch('@log')).json();
  $('me').textContent = `You are ${author.split(':')[1].slice(0, 4)}.`;
  const byId = new Map(events.map((event) => [event.id, event]));
  const onPath = new Set();
  for (let at = head; at; at = byId.get(at)?.parent) onPath.add(at);

  const children = new Map(); // parent id (null for the start) -> events, oldest first
  for (const event of [...events].sort((x, y) => x.time - y.time)) {
    if (!children.has(event.parent)) children.set(event.parent, []);
    children.get(event.parent).push(event);
  }

  // Walk the tree: a whole branch, then the next branch off the same point.
  const placed = [{ id: null, lane: 0, row: 0, parent: null }];
  const at = new Map([[null, placed[0]]]);
  let lanes = 1;
  const stack = [...(children.get(null) ?? [])].reverse().map((event, i, all) => ({ event, first: i === all.length - 1 }));
  while (stack.length) {
    const { event, first } = stack.pop();
    const parent = at.get(event.parent);
    const place = { id: event.id, event, lane: first ? parent.lane : lanes++, row: placed.length, parent };
    placed.push(place);
    at.set(event.id, place);
    const next = children.get(event.id) ?? [];
    for (let i = next.length - 1; i >= 0; i--) stack.push({ event: next[i], first: i === 0 });
  }

  const x = (lane) => 8 + lane * LANE;
  const y = (row) => row * ROW + ROW / 2;
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('width', x(lanes));
  svg.setAttribute('height', placed.length * ROW);
  svg.setAttribute('aria-hidden', 'true');
  const draw = (name, attributes, classes) => {
    const shape = document.createElementNS(svg.namespaceURI, name);
    for (const [key, value] of Object.entries(attributes)) shape.setAttribute(key, value);
    shape.setAttribute('class', classes);
    return shape;
  };
  const lines = [];
  const dots = [];
  for (const place of placed) {
    const state = place.id === head ? 'head' : place.id === null || onPath.has(place.id) ? 'on-path' : 'off-path';
    if (place.parent) {
      const from = place.parent;
      // Out of the parent, across to this branch's column, then down.
      const d = from.lane === place.lane
        ? `M${x(from.lane)} ${y(from.row)}V${y(place.row)}`
        : `M${x(from.lane)} ${y(from.row)}C${x(from.lane)} ${y(from.row) + ROW} ${x(place.lane)} ${y(from.row)} ${x(place.lane)} ${y(from.row) + ROW}V${y(place.row)}`;
      // Lines on the way to the head go last so they are drawn on top.
      lines[state === 'off-path' ? 'unshift' : 'push'](draw('path', { d, fill: 'none' }, state === 'off-path' ? 'off-path' : 'on-path'));
    }
    dots.push(draw('circle', { cx: x(place.lane), cy: y(place.row), r: place.id === head ? 4.5 : 3.5 }, state));
  }
  svg.append(...lines, ...dots);

  const rows = placed.map((place) => {
    const { event } = place;
    const state = place.id === head ? 'head' : place.id === null || onPath.has(place.id) ? 'on-path' : 'off-path';
    const item = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.event = place.id ?? '';
    button.className = state;
    button.style.paddingLeft = `${x(lanes) + 4}px`;
    const who = !event || event.author === author ? '' : `${event.author.split(':')[1].slice(0, 4)}: `;
    button.append(event ? `${who}${event.op} ${event.path}${event.note ? ` (${event.note})` : ''}` : 'files on disk');
    // Peers who are reading this point right now.
    for (const peer of peers.values()) {
      if (!peer.author || (peer.head ?? null) !== place.id) continue;
      const reader = document.createElement('em');
      reader.textContent = `${peer.author.split(':')[1].slice(0, 4)} is here`;
      button.append(reader);
    }
    const small = document.createElement('span');
    small.textContent = event ? `${new Date(event.time).toLocaleTimeString()} · ${event.id.slice(0, 7)}` : 'start';
    button.append(small);
    item.append(button);
    return item;
  });
  const graph = document.createElement('li');
  graph.className = 'graph';
  graph.append(svg);
  const scrolled = [list.scrollTop, list.scrollLeft];
  list.replaceChildren(graph, ...rows);
  [list.scrollTop, list.scrollLeft] = scrolled;
  // Bring the head into view only when it has moved, and only by scrolling
  // this list: redrawing for other reasons must not take the view away.
  if (renderHistory.head !== head) {
    renderHistory.head = head;
    const row = placed.findIndex((place) => place.id === head) * ROW;
    if (row < list.scrollTop) list.scrollTop = row;
    else if (row + ROW > list.scrollTop + list.clientHeight) list.scrollTop = row + ROW - list.clientHeight;
  }
}

// Resolves once the service worker controls the page; until then app.js is
// busy installing it and reloading.
await ready;
{
  await startEditor();
  addEventListener('log-change', renderHistory);
  addEventListener('hashchange', startRoom);
  $('peers').addEventListener('click', async (event) => {
    const author = event.target.closest('[data-follow]')?.dataset.follow;
    if (!author) return;
    if (author === following) return unfollow();
    clearTimeout(saveTimer);
    await save();
    following = author;
    renderPeers();
    catchUp();
  });
  $('room').addEventListener('submit', (event) => {
    event.preventDefault();
    const name = $('room-name').value.trim();
    const next = name ? `#room=${encodeURIComponent(name)}` : '';
    if (next === location.hash) return;
    if (next) location.hash = next;
    else {
      history.replaceState(null, '', location.pathname + location.search);
      startRoom();
    }
  });
  startRoom();
  setStatus('Ready. Changes save as you type.');
  requestAnimationFrame(frame);
}
