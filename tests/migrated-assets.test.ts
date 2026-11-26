import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

interface Asset {
  path: string;
  bytes: number;
  gitBlobSha: string;
}
const manifest = JSON.parse(
  readFileSync(
    new URL('../docs/research/legacy-portfolio-assets.json', import.meta.url),
    'utf8',
  ),
) as { assets: Asset[] };
for (const asset of manifest.assets) {
  test('migrated asset matches the original: ' + asset.path, () => {
    const bytes = readFileSync(
      new URL('../public/' + asset.path, import.meta.url),
    );
    assert.equal(bytes.length, asset.bytes);
    const hash = createHash('sha1')
      .update('blob ' + bytes.length + '\0')
      .update(bytes)
      .digest('hex');
    assert.equal(hash, asset.gitBlobSha);
  });
}
