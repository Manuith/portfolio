import test from 'node:test';
import assert from 'node:assert/strict';
import { statSync } from 'node:fs';
import { projects } from '../src/data/projects.ts';

test('project slugs are unique and safe to use in links', () => {
  const slugs = new Set<string>();

  for (const { slug } of projects) {
    assert.match(slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(!slugs.has(slug), 'Duplicate project slug: ' + slug);
    slugs.add(slug);
  }
});

test('project media have a supported kind, accessible text, and a public file', () => {
  for (const { images } of projects) {
    for (const image of images) {
      assert.ok(
        ['photo', 'screenshot', 'schematic'].includes(image.kind),
        'Unrecognized image kind: ' + image.src,
      );
      assert.ok(image.alt?.trim(), 'Missing image description: ' + image.src);
      assert.match(image.src, /^assets\/images\/projects\/.+/);
      assert.ok(
        statSync(new URL('../public/' + image.src, import.meta.url)).isFile(),
      );
    }
  }
});
