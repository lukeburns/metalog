import './app.js'; // starts the service worker
import { meet } from './peer.js';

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
