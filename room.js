// Meeting people. Everyone who opens the page is in the same room and is
// handed a reference to everyone else; #room=<name> in the address picks
// another room, shared only by those who use that name. This part owns the
// name field and the line that says who is here; what people then do with
// each other is up to the other parts.
//
//   meet(name)   from peer.js. Returns `here`:
//     here.offer(object)             what the others may call
//     here.on('connection', fn)      fn(other), a reference to what they offer
//     here.on('disconnection', fn)
const EVERYONE = 'everyone'; // the room for a page opened without a name
const short = (author) => author.split(':')[1].slice(0, 4);

export function start({ meet, others, people, offer, report }, carried) {
  const $ = (id) => document.getElementById(id);
  let here = carried?.here ?? null;
  let name = carried?.name ?? null;
  let offered = null; // the method names last offered
  let unlisten = [];

  function show() {
    if (document.activeElement !== $('room-name')) $('room-name').value = name ?? '';
    const names = others.map((other) => (people.get(other)?.author ? short(people.get(other).author) : 'connecting…'));
    $('peers').textContent = !here ? 'Not in a room.' : others.length ? `Connected to ${others.length}: ${names.join(', ')}` : 'Waiting for others…';
  }

  // The others hold a forwarder to whatever the parts offer at the moment of
  // each call, so an edit to a part reaches them without anything being
  // offered again. Only a change in the method names needs a new offer.
  function publish() {
    if (!here) return;
    const names = Object.keys(offer()).sort();
    if (names.join() === offered) return;
    offered = names.join();
    here.offer(Object.fromEntries(names.map((method) => [method, (...args) => {
      const current = offer()[method];
      if (typeof current !== 'function') throw Error(`Nothing called ${method} is offered here now.`);
      return current(...args);
    }])));
  }

  function listen() {
    const changed = () => {
      show();
      dispatchEvent(new Event('room-change'));
    };
    unlisten = [
      here.on('connection', (other) => {
        if (!others.includes(other)) others.push(other);
        changed();
      }),
      here.on('disconnection', (other) => {
        if (others.includes(other)) others.splice(others.indexOf(other), 1);
        changed();
      }),
    ];
  }

  let joining = Promise.resolve();
  function join() {
    joining = joining.then(async () => {
      const wanted = new URLSearchParams(location.hash.slice(1)).get('room') || EVERYONE;
      if (wanted === name && here) return;
      for (const off of unlisten) off();
      unlisten = [];
      await here?.leave().catch(() => {});
      here = null;
      offered = null;
      name = wanted;
      others.length = 0;
      dispatchEvent(new Event('room-change'));
      show();
      here = await meet(name);
      publish();
      listen();
      show();
    }).catch((error) => report(error));
  }

  function onSubmit(event) {
    event.preventDefault();
    const wanted = $('room-name').value.trim();
    if (wanted && wanted !== EVERYONE) location.hash = `room=${encodeURIComponent(wanted)}`;
    else history.replaceState(null, '', location.pathname + location.search);
    join();
  }

  $('room').addEventListener('submit', onSubmit);
  addEventListener('hashchange', join);
  addEventListener('parts-change', publish);
  addEventListener('people-change', show);
  fetch('@log').then((response) => response.json()).then(({ author }) => {
    $('me').textContent = `You are ${short(author)}.`;
  });
  if (here) {
    // Carried over from the version of this file just replaced: still met.
    offered = carried.offered;
    listen();
    show();
  } else {
    join();
  }

  return function stop() {
    for (const off of unlisten) off();
    $('room').removeEventListener('submit', onSubmit);
    removeEventListener('hashchange', join);
    removeEventListener('parts-change', publish);
    removeEventListener('people-change', show);
    return { here, name, offered };
  };
}
