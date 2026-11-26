export interface Point {
  x: number;
  y: number;
}
export interface Viewport {
  width: number;
  height: number;
}
export interface Camera {
  zoom: number;
  pan: Point;
}
export interface MapNode {
  id: string;
  label: string;
  description: string;
  desktop: Point;
  mobile: Point;
}
export const clampZoom = (zoom: number) => Math.min(4, Math.max(0.3, zoom));
export function fitCamera({ width, height }: Viewport): Camera {
  const zoom =
    width <= 680
      ? Math.max(
          0.7,
          Math.min(
            1.3,
            (width - 130) / (width * 0.5),
            (height - 180) / (height * 0.52),
          ),
        )
      : Math.min(
          2.05,
          Math.max(1.58, 2.12 * Math.min(width / 1920, height / 1080)),
        );
  return { zoom, pan: { x: 0, y: 0 } };
}
export function projectNode(node: MapNode, viewport: Viewport, camera: Camera) {
  const position = viewport.width <= 680 ? node.mobile : node.desktop;
  const scale = Math.min(1.55, Math.max(1, camera.zoom ** 0.4));
  const root = node.id === 'root';
  return {
    x:
      viewport.width / 2 +
      (position.x - 0.5) * viewport.width * camera.zoom +
      camera.pan.x,
    y:
      viewport.height / 2 +
      (position.y - 0.5) * viewport.height * camera.zoom +
      camera.pan.y,
    width: (root ? 40 : Math.max(76, node.label.length * 6.7 + 24)) * scale,
    height: (root ? 40 : 28) * scale,
    fontSize: (root ? 14 : 11) * scale,
  };
}
export function zoomAt(
  camera: Camera,
  zoom: number,
  pivot: Point,
  viewport: Viewport,
): Camera {
  const nextZoom = clampZoom(zoom);
  const ratio = nextZoom / camera.zoom;
  const x = pivot.x - viewport.width / 2;
  const y = pivot.y - viewport.height / 2;
  return {
    zoom: nextZoom,
    pan: {
      x: x - ratio * (x - camera.pan.x),
      y: y - ratio * (y - camera.pan.y),
    },
  };
}
export function connectionPath(
  root: ReturnType<typeof projectNode>,
  node: ReturnType<typeof projectNode>,
  seed: number,
) {
  const dx = node.x - root.x,
    dy = node.y - root.y;
  const length = Math.hypot(dx, dy) || 1;
  const start = {
    x: root.x + ((dx / length) * root.width) / 2,
    y: root.y + ((dy / length) * root.height) / 2,
  };
  const boundary = Math.min(
    node.width / 2 / Math.max(Math.abs(dx), 0.001),
    node.height / 2 / Math.max(Math.abs(dy), 0.001),
  );
  const end = { x: node.x - dx * boundary, y: node.y - dy * boundary };
  return (
    'M ' +
    start.x +
    ' ' +
    start.y +
    ' Q ' +
    ((start.x + end.x) / 2 + seed) +
    ' ' +
    ((start.y + end.y) / 2 + seed * 0.6) +
    ' ' +
    end.x +
    ' ' +
    end.y
  );
}
