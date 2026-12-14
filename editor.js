// The editor: a textarea that reads a file with GET and saves it with PUT.
// That is the whole interface to the site's files; fetch() gets a file exactly
// as stored. Every save becomes an event in the history (see history.js).
const FILES = [
  'game.js', 'sim.js', 'index.html', 'demo.css',
  'editor.js', 'history.js', 'room.js', 'sync.js', 'morph.js', 'main.js',
];

export function start({ report }, carried) {
  const picker = document.getElementById('file');
  const source = document.getElementById('source');
  let current = carried?.current ?? FILES[0];
  let saved = null; // the text last read or written here
  let timer = null;

  picker.replaceChildren(...FILES.map((file) => new Option(file, file)));

  async function show(file) {
    current = file;
    picker.value = file;
    source.readOnly = true; // nothing typed while it loads can be lost
    try {
      const response = await fetch(file);
      if (!response.ok) return report(`${file}: HTTP ${response.status}`, true);
      saved = await response.text();
      source.value = saved;
    } finally {
      source.readOnly = false;
    }
  }

  async function save() {
    clearTimeout(timer);
    if (source.value === saved) return;
    saved = source.value;
    const response = await fetch(current, { method: 'PUT', body: saved });
    if (!response.ok) report(`Saving ${current} failed: HTTP ${response.status}`, true);
  }

  function onInput() {
    report('Typing…');
    clearTimeout(timer);
    timer = setTimeout(save, 400);
  }

  function onKeyDown(event) {
    if (event.key === 'Tab') {
      event.preventDefault();
      source.setRangeText('  ', source.selectionStart, source.selectionEnd, 'end');
      onInput();
    }
    if (event.key === 's' && (event.metaKey || event.ctrlKey)) {
      event.preventDefault();
      save();
    }
  }

  async function onPick() {
    await save();
    await show(picker.value);
  }

  // Someone else wrote the open file (another tab, a move through history,
  // an agent): show their version, unless you have typed since.
  async function onFileChange({ detail }) {
    if (detail.path !== new URL(current, location.href).pathname) return;
    if (source.value !== saved) return;
    await show(current);
  }

  source.addEventListener('input', onInput);
  source.addEventListener('keydown', onKeyDown);
  picker.addEventListener('change', onPick);
  addEventListener('fs-change', onFileChange);
  show(current);

  return function stop() {
    clearTimeout(timer);
    source.removeEventListener('input', onInput);
    source.removeEventListener('keydown', onKeyDown);
    picker.removeEventListener('change', onPick);
    removeEventListener('fs-change', onFileChange);
    return { current };
  };
}
