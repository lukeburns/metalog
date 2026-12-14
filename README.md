# metalog

A site that lives in the browser and can be edited from inside itself, with a
history of every change and a way to reach other people running the same
thing.

- **A service worker is the web server.** Files written by the page are kept
  in the browser's own file system and served from there. Files that have not
  been written come from the real web server underneath (this folder).
- **Edits take effect at once.** Modules are hot-replaced where they accept it
  (the `import.meta.hot` API, as in Vite); otherwise the page reloads.
- **Every change is an event in a signed, append-only log.** Events form a
  tree. The page reads one point in it and can move to any other.
- **People meet by a name** and call objects each other offers, over WebRTC.

## Run it

Serve this folder with any static file server and open it:

```sh
python3 -m http.server 8083 --bind 127.0.0.1
# then open http://127.0.0.1:8083/
```

Open the same address in a second browser to see two people meet. The built
files (`sw.js`, `peer.js`) are committed, so nothing needs installing to run.

To change anything under `src/`:

```sh
npm install
npm run build
```

## What is on the page

Two examples, each with an editor for its own files and no others.

**The main page** (`/`) is a small game, split into parts that each do one
thing, with a root (`main.js`) that hands each part only what it needs:

| File | Part |
|---|---|
| `game.js`, `sim.js` | bouncing balls; click to add one, and to fire one at everyone else |
| `editor.js` | reads a file with `GET`, saves it with `PUT` |
| `history.js` | the tree of changes; choose an event to go to it |
| `room.js` | meets everyone else on the page; `#room=<name>` in the address picks a room of your own |
| `sync.js` | copies history between people, and follows another person |
| `morph.js` | applies an edit to `index.html` without reloading |

Each part can be edited while it runs and is swapped in place.

**The simpler example** (`/simple/`) is two files: a Wave button that calls a
function on everyone else's machine, and both files shown side by side to
edit. Saving reloads the page.

Both examples share one history, since it belongs to the whole site.

## Interfaces

**Files**, with `fetch`:

| Request | Does |
|---|---|
| `GET /<path>` | reads a file |
| `PUT /<path>` | writes it and appends an event; an `X-Note` header is kept as words about the change |
| `DELETE /<path>` | removes it |

**History**, with `fetch`:

| Request | Does |
|---|---|
| `GET /@log` | the point being read (`head`) and all events; `?verify` checks signatures |
| `POST /@log/head` with `{ id }` | moves to that event; `null` is the files on disk |
| `POST /@log/export` with `{ ids }` | those events with their file contents |
| `POST /@log/events` | takes in events from elsewhere, checking each |

**History, from the console** of any page:

```js
site.log()       // the tree; * marks what the page is reading
site.go('3a53')  // read the event whose id starts with that
site.back()      // read the one before
site.start()     // read the files on disk
```

**People**, from `peer.js`:

```js
import { meet } from './peer.js';

const here = await meet('some-name');
here.offer({ greet: (name) => `hello ${name}` });   // what others may call
here.on('connection', async (other) => {
  console.log(await other.greet('you'));            // runs on their machine
});
here.on('disconnection', (other) => {});
```

`ref`, `sendOnly` and `lossy` are also exported; see the top of `src/peer.js`.

## Layout

| Path | What |
|---|---|
| `index.html`, `main.js`, the parts, `demo.css` | the main example; meant to be edited |
| `simple/` | the two-file example |
| `app.js` | starts the service worker |
| `src/sw.js` → `sw.js` | the service worker: routes, the two file layers, hot replacement |
| `src/log.js` | the event log |
| `src/hmr-client.js` | the page side of hot replacement |
| `src/site.js` | the console helper, added to every page served |
| `src/peer.js` → `peer.js` | `meet`, over [Trystero](https://github.com/dmotz/trystero) and [ocapnweb](https://www.npmjs.com/package/ocapnweb) |
| `src/netlayer-trystero.js` | carries OCapN over a Trystero room |
| `build.mjs` | builds `sw.js` and `peer.js`, each headed by a notice of the packages inside it |

## Branches

| Branch | What |
|---|---|
| `main` | this |
| `init` | the blank start: service worker and hot replacement only |
| `assistant` | an experiment in letting an agent join as a peer from the terminal |

## Things to know

- Anyone who meets under the same name can call whatever the page offers.
  Names are not secret unless you make them hard to guess.
- Each browser profile has its own signing key and its own copy of the
  history. `sync.js` shows one way to copy it between people.
- Peers are found through public relays (Trystero's defaults).
- In the simpler example, saving both files at once makes two events and two
  reloads.

## Licence

0BSD; see `LICENSE`.

The built files `sw.js` and `peer.js` also contain the packages this project
uses, which stay under their own licences: MIT and BSD for most, Apache-2.0
for Endo and SES (in `peer.js`), and LGPL-3.0-or-later for ZenFS and its
helpers (in `sw.js`). Each built file begins with the list, with versions and
where the source is; `npm run build` rebuilds them from that source.
`idiomorph.js` is a copy of Idiomorph (0BSD).
