// For the console, on every page. The service worker adds this to each page it
// serves, so there is always a way around the history, including on a page
// that has no navigation of its own or is broken.
//
//   site.log()        the history as a tree; * marks what this page is reading
//   site.go('3a53')   read the event whose id starts with that
//   site.back()       read the one before
//   site.start()      read the files on disk, before any change
//
// Each is a fetch the page could make itself (see /@log in src/sw.js). A page
// that defines its own `site` keeps it.

const scope = new URL('.', import.meta.url);

{
  const logAt = new URL('@log', scope);
  const history = async () => (await fetch(logAt)).json();
  const move = async (id) => {
    const response = await fetch(new URL('@log/head', scope), { method: 'POST', body: JSON.stringify({ id }), keepalive: true });
    if (!response.ok) throw Error(await response.text());
    return id ? id.slice(0, 8) : 'start';
  };
  globalThis.site ??= {
    async log() {
      const { head, events } = await history();
      const children = new Map();
      for (const event of events) children.set(event.parent, [...(children.get(event.parent) ?? []), event]);
      const lines = [`${head === null ? '*' : ' '} start (the files on disk)`];
      const draw = (parent, depth) => {
        const next = (children.get(parent) ?? []).sort((a, b) => a.time - b.time);
        for (const event of next) {
          const when = new Date(event.time).toLocaleString();
          lines.push(`${event.id === head ? '*' : ' '} ${'  '.repeat(depth)}${event.id.slice(0, 8)} ${event.op} ${event.path}  ${event.author.split(':')[1].slice(0, 6)}  ${when}${event.note ? `  — ${event.note}` : ''}`);
          draw(event.id, depth + (next.length > 1 ? 1 : 0));
        }
      };
      draw(null, 1);
      console.log(lines.join('\n'));
    },
    async go(start) {
      const matches = (await history()).events.filter((event) => event.id.startsWith(String(start)));
      if (matches.length !== 1) throw Error(matches.length ? `"${start}" matches ${matches.length} events.` : `No event starts with "${start}".`);
      return move(matches[0].id);
    },
    async back() {
      const { head, events } = await history();
      if (head === null) return 'already at the start';
      return move(events.find((event) => event.id === head).parent);
    },
    start: () => move(null),
  };
}

// A page with no modules of its own has nothing listening for changes, and
// would not reload when the history moves. This is the page side of hot
// replacement, spelled as the service worker spells it.
import(new URL('%40hmr/client.js', scope)).catch((error) => console.error(error));
