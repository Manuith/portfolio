import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';

const source = 'https://manuith.github.io/my-portfolio/';
const snapshot = 'docs/research/original-site';
const manifest = JSON.parse(
  await readFile('docs/research/legacy-portfolio-assets.json', 'utf8'),
);
const downloads = [
  ...['index.html', 'styles.css', 'script.js'].map((name) => ({
    url: new URL(name, source),
    path: `${snapshot}/${name}`,
  })),
  ...manifest.assets.map((asset) => ({
    url: asset.url,
    path: `public/${asset.path}`,
  })),
];

for (const item of downloads) {
  const response = await fetch(item.url);
  if (!response.ok) throw new Error(`${response.status}: ${item.url}`);
  const content = new Uint8Array(await response.arrayBuffer());
  await mkdir(dirname(item.path), { recursive: true });
  await writeFile(item.path, content);
  console.log(`${item.path}: ${content.length} bytes`);
}
