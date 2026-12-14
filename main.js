// The root. This is the one file that holds everything the page can do, and
// its only job is to share that out: each part below is started with just the
// objects it needs, and can do nothing else. The parts know nothing of each
// other, and this file knows nothing of what they do.
//
//   game.js      the app: balls you can fire onto other people's stages
//   editor.js    edit the files of this site
//   history.js   every edit as a tree; go to any point; follow someone
//   room.js      meet other people by a shared name
//   sync.js      copy history between the people met
//   morph.js     apply edits to index.html without reloading
//
// A part is a module that exports, all optional:
//   start(powers, carried)   called when the page loads and again after every
//                            edit to the part. May return a stop() function.
//                            What stop() returns is passed to the next
//                            version's start as `carried`: that is how state
//                            survives an edit.
//   offer(powers)            methods that the people met may call here.
//
// Parts hear about change through window events. From the service worker:
//   fs-change     a file changed          log-change   the history changed
// and from the parts themselves:
//   room-change   someone came or went    people-change   what is known of them
//   parts-change  a part was replaced
//
// Editing a part swaps it into the running page. Editing this file reloads.
import { ready } from './app.js';
import { meet, ref, lossy } from './peer.js';
import * as game from './game.js';
import * as editor from './editor.js';
import * as history from './history.js';
import * as room from './room.js';
import * as sync from './sync.js';
import * as morph from './morph.js';

const $ = (id) => document.getElementById(id);

// Shown in the status line. Every part gets this.
function report(message, isError = false) {
  const status = $('status');
  if (!status) return;
  status.textContent = String(message?.message ?? message);
  status.classList.toggle('error', isError || message instanceof Error);
}

// Shared between the parts that are given them, and changed in place.
const others = []; // a reference to each person met; room.js keeps it
const people = new Map(); // other -> { author, head }; sync.js keeps it

let swaps = 0;

// Runs a part, and replaces it with a newer version of itself on request.
function part(module, powers) {
  let stop = null;
  const run = (carried) => {
    try {
      const result = module.start?.(powers, carried);
      stop = typeof result === 'function' ? result : null;
    } catch (error) {
      stop = null;
      report(error);
    }
  };
  return {
    start: () => run(),
    offer: () => module.offer?.(powers) ?? {},
    swap(next) {
      let carried;
      try {
        carried = stop?.();
      } catch (error) {
        console.warn('stop() threw', error);
      }
      module = next;
      run(carried);
      swaps++;
      report('Swapped in your edit.');
      dispatchEvent(new Event('parts-change'));
    },
  };
}

// Who gets what.
const parts = {
  game: part(game, { others, lossy, report }),
  editor: part(editor, { report }),
  history: part(history, { people, report }),
  sync: part(sync, { others, people, ref, report }),
  morph: part(morph, { report }),
};
// Everything the parts offer, as one object for the people met.
const offer = () => Object.assign({}, ...Object.values(parts).map((each) => each.offer()));
parts.room = part(room, { meet, others, people, offer, report });

if (import.meta.hot) {
  // Each fires for an edit to that file or to anything it imports.
  import.meta.hot.accept('./game.js', (next) => parts.game.swap(next));
  import.meta.hot.accept('./editor.js', (next) => parts.editor.swap(next));
  import.meta.hot.accept('./history.js', (next) => parts.history.swap(next));
  import.meta.hot.accept('./room.js', (next) => parts.room.swap(next));
  import.meta.hot.accept('./sync.js', (next) => parts.sync.swap(next));
  import.meta.hot.accept('./morph.js', (next) => parts.morph.swap(next));
  import.meta.hot.on('vite:error', ({ err, path }) => {
    report(`${path}: ${err.message}. The previous version is still running.`, true);
  });
}

await ready;
for (const each of Object.values(parts)) each.start();
report('Ready. Changes save as you type.');

// Proof that the page has not reloaded.
const startedAt = performance.now();
setInterval(() => {
  const meta = $('meta');
  if (!meta) return;
  const seconds = Math.floor((performance.now() - startedAt) / 1000);
  meta.textContent = `Page loaded ${seconds}s ago · ${swaps} part${swaps === 1 ? '' : 's'} swapped`;
}, 1000);
