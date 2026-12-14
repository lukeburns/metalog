// Sharing history. Each browser keeps its own tree of signed events. This part
// lets the people met copy this browser's events, and copies theirs. Copying
// only ever adds events to the tree: two people editing at once make two
// branches, and nobody's head moves unless they move it (see history.js).
//
//   POST @log/export   { ids }: those events with their file contents
//   POST @log/events   take events in. The service worker keeps only those
//                      whose signature, parent and contents check out.
const log = async () => (await fetch('@log')).json();
const post = async (path, body) => (await fetch(path, { method: 'POST', body: JSON.stringify(body) })).json();

let watchers = new Set(); // functions the people met gave us, to call when this log changes
let facet = null;

// What the people met may call here: log() returns an object that lets them
// read this browser's history and where its head is. Nothing in it can add an
// event or move the head.
export function offer({ ref }) {
  facet ??= ref({
    ids: async () => (await log()).events.map((event) => event.id),
    head: async () => (await log()).head,
    author: async () => (await log()).author,
    events: (ids) => post('@log/export', { ids }),
    watch(changed) {
      watchers.add(changed);
    },
  });
  return { log: () => facet };
}

// Copies in the events a remote log has and this browser lacks.
async function pull(theirs) {
  const have = new Set((await log()).events.map((event) => event.id));
  let missing = (await theirs.ids()).filter((id) => !have.has(id));
  const added = [];
  const rejected = [];
  while (missing.length) {
    const orphans = [];
    const before = added.length;
    for (let i = 0; i < missing.length; i += 20) {
      const result = await post('@log/events', await theirs.events(missing.slice(i, i + 20)));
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

export function start({ others, people, report }, carried) {
  watchers = carried?.watchers ?? watchers;
  const following = new Map(); // other -> { timer }, for everyone being copied from
  let stopped = false;

  async function follow(other) {
    const state = {};
    following.set(other, state);
    const current = () => !stopped && following.get(other) === state;
    try {
      const theirs = await other.log();
      let running = Promise.resolve();
      const again = () => {
        running = running.then(async () => {
          if (!current()) return;
          const { added, rejected } = await pull(theirs);
          const [author, head] = await Promise.all([theirs.author(), theirs.head()]);
          if (!current()) return;
          const known = people.get(other);
          if (!added.length && !rejected.length && known?.author === author && known?.head === head) return;
          people.set(other, { author, head });
          dispatchEvent(new Event('people-change'));
          if (rejected.length) report(`${rejected.length} of someone's events could not be accepted: ${rejected[0].reason}.`, true);
          else if (added.length) report(`${added.length} event${added.length === 1 ? '' : 's'} arrived.`);
        }).catch((error) => current() && console.warn('[sync] pull failed', error));
        return running;
      };
      await theirs.watch(() => void again()); // they call this when their log changes
      await again();
      // Also ask now and then, in case a notification was lost on the way.
      if (current()) state.timer = setInterval(again, 15000);
    } catch (error) {
      if (current()) console.warn('[sync] could not copy from someone', error);
    }
  }

  // Start copying from whoever is new, stop for whoever has gone.
  function onRoom() {
    for (const other of others) if (!following.has(other)) follow(other);
    for (const [other, state] of following) {
      if (others.includes(other)) continue;
      clearInterval(state.timer);
      following.delete(other);
      if (people.delete(other)) dispatchEvent(new Event('people-change'));
    }
  }

  function onLog() {
    for (const changed of watchers) {
      Promise.resolve(changed()).catch(() => watchers.delete(changed)); // gone: stop telling them
    }
  }

  addEventListener('room-change', onRoom);
  addEventListener('log-change', onLog);
  onRoom();

  return function stop() {
    stopped = true;
    removeEventListener('room-change', onRoom);
    removeEventListener('log-change', onLog);
    for (const state of following.values()) clearInterval(state.timer);
    return { watchers };
  };
}
