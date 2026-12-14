// History. Every save is a signed event in the service worker's log, and each
// event follows the one that was current when it was made, so the log is a
// tree. The files you see are the reading at one event, the head.
//
//   GET  @log         { head, author, events }
//   POST @log/head    { id }: make that event the head. The files become what
//                     they were then, swapped into the running page.
//
// This part draws the tree, moves the head when you click an event, and lets
// you follow someone: your head then goes wherever theirs goes.
const ROW = 22; // px, matches .history .row in demo.css
const LANE = 14;
const short = (author) => author.split(':')[1].slice(0, 4);

export function start({ people, report }, carried) {
  const list = document.getElementById('history');
  let following = carried?.following ?? null; // an author key
  let expected; // the head this part last asked for
  let shown; // the head last drawn, to scroll only when it moves
  let busy = Promise.resolve();

  const log = async () => (await fetch('@log')).json();

  async function move(id) {
    expected = id;
    const response = await fetch('@log/head', { method: 'POST', body: JSON.stringify({ id }) });
    if (!response.ok) report(`Could not go to that event: HTTP ${response.status}`, true);
  }

  // Go where the person followed is, if that event has reached this browser.
  async function catchUp() {
    const person = [...people.values()].find((each) => each.author === following);
    if (!person) return;
    const { head, events } = await log();
    const target = person.head ?? null;
    if (target === head) return;
    if (target !== null && !events.some((event) => event.id === target)) return;
    await move(target);
    report(`Following ${short(following)}.`);
  }

  async function draw() {
    const { head, author, events } = await log();

    // A head this part did not ask for means you edited or moved elsewhere:
    // that is yours, so stop following.
    if (following && expected !== undefined && head !== expected) {
      report(`Stopped following ${short(following)}.`);
      following = null;
    }
    expected = head;

    const byId = new Map(events.map((event) => [event.id, event]));
    const onPath = new Set();
    for (let at = head; at; at = byId.get(at)?.parent) onPath.add(at);

    const children = new Map(); // parent id (null for the start) -> events, oldest first
    for (const event of [...events].sort((x, y) => x.time - y.time)) {
      if (!children.has(event.parent)) children.set(event.parent, []);
      children.get(event.parent).push(event);
    }

    // Walk the tree: a whole branch, then the next branch off the same point.
    // The first event made after a point continues its column; later ones
    // start a new column, so the picture stays put as the head moves.
    const placed = [{ id: null, lane: 0, row: 0, parent: null }];
    const at = new Map([[null, placed[0]]]);
    let lanes = 1;
    const stack = (children.get(null) ?? []).map((event, i) => ({ event, first: i === 0 })).reverse();
    while (stack.length) {
      const { event, first } = stack.pop();
      const parent = at.get(event.parent);
      const place = { id: event.id, event, lane: first ? parent.lane : lanes++, row: placed.length, parent };
      placed.push(place);
      at.set(event.id, place);
      const next = children.get(event.id) ?? [];
      for (let i = next.length - 1; i >= 0; i--) stack.push({ event: next[i], first: i === 0 });
    }
    const stateOf = (place) => (place.id === head ? 'head' : place.id === null || onPath.has(place.id) ? 'on-path' : 'off-path');

    const x = (lane) => 8 + lane * LANE;
    const y = (row) => row * ROW + ROW / 2;
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('width', x(lanes));
    svg.setAttribute('height', placed.length * ROW);
    svg.setAttribute('aria-hidden', 'true');
    const shape = (name, attributes, classes) => {
      const node = document.createElementNS(svg.namespaceURI, name);
      for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
      node.setAttribute('class', classes);
      return node;
    };
    const lines = [];
    const dots = [];
    for (const place of placed) {
      const state = stateOf(place);
      if (place.parent) {
        const from = place.parent;
        // Out of the parent, across to this branch's column, then down.
        const d = from.lane === place.lane
          ? `M${x(from.lane)} ${y(from.row)}V${y(place.row)}`
          : `M${x(from.lane)} ${y(from.row)}C${x(from.lane)} ${y(from.row) + ROW} ${x(place.lane)} ${y(from.row)} ${x(place.lane)} ${y(from.row) + ROW}V${y(place.row)}`;
        // Lines on the way to the head go last so they are drawn on top.
        lines[state === 'off-path' ? 'unshift' : 'push'](shape('path', { d, fill: 'none' }, state === 'off-path' ? 'off-path' : 'on-path'));
      }
      dots.push(shape('circle', { cx: x(place.lane), cy: y(place.row), r: place.id === head ? 4.5 : 3.5 }, state));
    }
    svg.append(...lines, ...dots);

    const rows = placed.map((place) => {
      const { event } = place;
      const item = document.createElement('li');
      const row = document.createElement('button');
      row.type = 'button';
      row.dataset.event = place.id ?? '';
      row.className = `row ${stateOf(place)}`;
      row.style.paddingLeft = `${x(lanes) + 4}px`;
      const who = !event || event.author === author ? '' : `${short(event.author)}: `;
      row.append(event ? `${who}${event.op} ${event.path}${event.note ? ` (${event.note})` : ''}` : 'files on disk');
      const when = document.createElement('span');
      when.textContent = event ? `${new Date(event.time).toLocaleTimeString()} · ${event.id.slice(0, 7)}` : 'start';
      row.append(when);
      item.append(row);
      // People who are reading this point right now. Click one to follow them.
      for (const person of new Map([...people.values()].map((each) => [each.author, each])).values()) {
        if (!person.author || (person.head ?? null) !== place.id) continue;
        const reader = document.createElement('button');
        reader.type = 'button';
        reader.className = 'reader';
        reader.dataset.follow = person.author;
        const followed = person.author === following;
        reader.setAttribute('aria-pressed', String(followed));
        reader.textContent = followed ? `following ${short(person.author)}` : `${short(person.author)} is here`;
        reader.title = followed ? 'Stop following' : 'Follow: read whatever they are reading';
        item.append(reader);
      }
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
    if (shown !== head) {
      shown = head;
      const top = placed.findIndex((place) => place.id === head) * ROW;
      if (top < list.scrollTop) list.scrollTop = top;
      else if (top + ROW > list.scrollTop + list.clientHeight) list.scrollTop = top + ROW - list.clientHeight;
    }
  }

  // One thing at a time, in order.
  const soon = (task) => {
    busy = busy.then(task).catch((error) => report(error));
  };
  const onLog = () => soon(draw);
  const onPeople = () => soon(async () => {
    if (following) await catchUp();
    await draw();
  });

  function onClick(event) {
    const reader = event.target.closest('[data-follow]');
    if (reader) {
      following = reader.dataset.follow === following ? null : reader.dataset.follow;
      return onPeople();
    }
    const row = event.target.closest('[data-event]');
    if (!row) return;
    following = null;
    soon(() => move(row.dataset.event || null));
  }

  list.addEventListener('click', onClick);
  addEventListener('log-change', onLog);
  addEventListener('people-change', onPeople);
  onPeople();

  return function stop() {
    list.removeEventListener('click', onClick);
    removeEventListener('log-change', onLog);
    removeEventListener('people-change', onPeople);
    return { following };
  };
}
