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
  balls.push({ x, y, vx: (Math.random() - 0.5) * 500, vy: -Math.random() * 300, r: 8 + Math.random() * 14 });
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
  addBall(event.clientX - box.left, event.clientY - box.top);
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
  const response = await fetch(file, { method: 'PUT', body: text });
  if (!response.ok) setStatus(`Saving ${file} failed: HTTP ${response.status}`, true);
}

function startEditor() {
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
      // The files on disk are the originals; a saved edit is a copy in the browser's
      // file system that overrides one. Deleting the copies brings the originals back.
      clearTimeout(saveTimer);
      for (const file of FILES) await fetch(file, { method: 'DELETE' });
      await show(current);
    }
  });

  // Another tab, the console or an agent wrote the open file: show their version.
  addEventListener('fs-change', async ({ detail }) => {
    const here = decodeURIComponent(new URL(current, location.href).pathname);
    if (detail.deleted || detail.path !== here) return;
    const before = saved[current];
    const text = await load(current).catch(() => null);
    if (text !== null && text !== before) $('source').value = text;
  });

  return show(current);
}

// Resolves once the service worker controls the page; until then app.js is
// busy installing it and reloading.
await ready;
{
  await startEditor();
  setStatus('Ready. Changes save as you type.');
  requestAnimationFrame(frame);
}
