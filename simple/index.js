import '../app.js'; // starts the service worker
import { meet } from '../peer.js';

const say = (text) => {
  const line = document.createElement('li');
  line.textContent = text;
  document.getElementById('said').append(line);
};

// Everyone who opens this page meets under the same name.
const here = await meet('hello');
const others = new Set();

here.offer({ wave: () => say('Someone waved at you.') }); // what others may call
here.on('connection', (other) => {
  others.add(other);
  say('Someone arrived.');
});
here.on('disconnection', (other) => {
  others.delete(other);
  say('Someone left.');
});

document.getElementById('wave').onclick = () => {
  for (const other of others) other.wave(); // runs on their machine
};

// The editor: each box reads its file with GET. Save writes the changed ones
// with PUT, and the page reloads.
const boxes = [...document.querySelectorAll('textarea[data-file]')];
for (const box of boxes) {
  box.value = box.defaultValue = await (await fetch(box.dataset.file)).text();
}
document.getElementById('save').onclick = () => {
  for (const box of boxes) {
    if (box.value === box.defaultValue) continue;
    fetch(box.dataset.file, { method: 'PUT', body: box.value, keepalive: true });
  }
};

// Revert: move back to the start of the history, which is the files as served
// before any edit. The edits stay in the history.
document.getElementById('revert').onclick = () =>
  fetch('../@log/head', { method: 'POST', body: JSON.stringify({ id: null }) });
