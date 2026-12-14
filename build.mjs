// Builds sw.js and peer.js. Each is one file holding this project's code and
// the packages it uses, so each starts with a notice naming those packages,
// their licences and where their source is.
import { readFile, writeFile } from 'node:fs/promises';
import { build } from 'esbuild';

const bundles = [
  { entry: 'src/sw.js', out: 'sw.js', options: { format: 'iife' } },
  {
    entry: 'src/peer.js',
    out: 'peer.js',
    options: { format: 'esm', platform: 'browser', alias: { 'node:crypto': './src/node-crypto-shim.js' } },
  },
];

// The packages whose files went into a bundle, from esbuild's own account.
async function notice(inputs) {
  const names = new Set();
  for (const path of Object.keys(inputs)) {
    const found = path.match(/.*node_modules\/((?:@[^/]+\/)?[^/]+)\//);
    if (found) names.add(found[1]);
  }
  const lines = [];
  for (const name of [...names].sort()) {
    const { version, license, repository, homepage } = JSON.parse(await readFile(`node_modules/${name}/package.json`, 'utf8'));
    const source = (typeof repository === 'string' ? repository : repository?.url)?.replace(/^git\+/, '').replace(/\.git$/, '') ?? homepage ?? `https://www.npmjs.com/package/${name}`;
    lines.push(` *   ${name} ${version}  (${license})  ${source}`);
  }
  return [
    '/*',
    ' * Built file: metalog (0BSD, see LICENSE) bundled with the packages below.',
    ' * Each remains under its own licence, whose text is in the package at the',
    ' * address given, and at https://spdx.org/licenses/<identifier>.html',
    ' *',
    ...lines,
    ' */',
  ].join('\n');
}

for (const { entry, out, options } of bundles) {
  const result = await build({ entryPoints: [entry], bundle: true, target: 'es2022', write: false, metafile: true, ...options });
  await writeFile(out, `${await notice(result.metafile.inputs)}\n${result.outputFiles[0].text}`);
  console.log(`${out}  ${(result.outputFiles[0].text.length / 1024).toFixed(1)}kb`);
}
