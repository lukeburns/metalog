// Hot HTML. Before any full reload the service worker's page runtime fires a
// cancellable `hmr-reload` event. When the reason is that this page's HTML
// changed, cancel the reload and morph the new markup into the document.
// Elements marked data-morph-ignore are left alone: their contents belong to
// the parts that fill them.
import { Idiomorph } from './idiomorph.js';

const keep = (node) => !(node instanceof Element && node.hasAttribute('data-morph-ignore'));

export function start({ report }) {
  async function onReload(event) {
    if (event.detail.kind !== 'html') return; // anything else: let the page reload
    event.preventDefault();
    try {
      const response = await fetch(location.href);
      if (!response.ok) throw Error(`HTTP ${response.status}`);
      Idiomorph.morph(document.documentElement, await response.text(), {
        head: { style: 'merge' },
        callbacks: { beforeNodeMorphed: keep, beforeNodeRemoved: keep },
      });
      report('index.html morphed into the page.');
    } catch (error) {
      report(`Morph failed: ${error.message}`, true);
    }
  }
  addEventListener('hmr-reload', onReload);
  return () => removeEventListener('hmr-reload', onReload);
}
