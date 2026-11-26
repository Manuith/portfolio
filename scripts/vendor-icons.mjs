import { mkdir, writeFile } from 'node:fs/promises';
import { basename } from 'node:path';

const url =
  'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css';
const response = await fetch(url);
if (!response.ok) throw new Error(`Devicon stylesheet: ${response.status}`);
let css = await response.text();
await mkdir('public/assets/devicon', { recursive: true });
const resources = [
  ...new Set(
    [...css.matchAll(/url\(["']?([^)'"\s]+)["']?\)/g)]
      .map((match) => match[1])
      .filter((path) => !path.startsWith('data:')),
  ),
];
for (const path of resources) {
  const resourceUrl = new URL(path, url);
  const fontResponse = await fetch(resourceUrl);
  if (!fontResponse.ok)
    throw new Error(`${resourceUrl}: ${fontResponse.status}`);
  const file = basename(resourceUrl.pathname);
  await writeFile(
    `public/assets/devicon/${file}`,
    new Uint8Array(await fontResponse.arrayBuffer()),
  );
  css = css.replaceAll(path, file);
  console.log(`Devicon: ${file}`);
}
await writeFile('public/assets/devicon/devicon.css', css);
await writeFile(
  'public/assets/devicon/SOURCE.txt',
  `Captured from ${url}\nLicense: MIT (Devicon font); individual brand marks belong to their owners.\n`,
);
