import test from 'node:test';
import assert from 'node:assert/strict';
import { nodes } from '../src/data/map.ts';
import {
  clampZoom,
  fitCamera,
  projectNode,
  zoomAt,
} from '../src/features/map/geometry.ts';

test('the initial mobile camera keeps every node inside the viewport', () => {
  for (const viewport of [
    { width: 320, height: 568 },
    { width: 375, height: 812 },
    { width: 680, height: 900 },
  ]) {
    const camera = fitCamera(viewport);
    for (const node of nodes) {
      const box = projectNode(node, viewport, camera);
      assert.ok(
        box.x - box.width / 2 >= 8,
        node.label + ' is clipped on the left',
      );
      assert.ok(
        box.x + box.width / 2 <= viewport.width - 8,
        node.label + ' is clipped on the right',
      );
      assert.ok(
        box.y - box.height / 2 >= 60,
        node.label + ' overlaps the top controls',
      );
      assert.ok(
        box.y + box.height / 2 <= viewport.height - 50,
        node.label + ' overlaps the footer',
      );
    }
  }
});

test('zooming around a node keeps that node under the pointer', () => {
  const viewport = { width: 1440, height: 960 };
  const camera = { zoom: 1.58, pan: { x: 83, y: -47 } };
  const node = nodes[2];
  const before = projectNode(node, viewport, camera);
  const after = projectNode(
    node,
    viewport,
    zoomAt(camera, 2.75, before, viewport),
  );
  assert.ok(Math.abs(before.x - after.x) < 0.000001);
  assert.ok(Math.abs(before.y - after.y) < 0.000001);
});

test('zoom has safe lower and upper limits', () => {
  assert.equal(clampZoom(0), 0.3);
  assert.equal(clampZoom(100), 4);
});
