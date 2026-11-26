import { useEffect, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import { nodes } from '../../data/map';
import type { NodeId } from '../../data/map';
import { Particles } from './Particles';
import { connectionPath, fitCamera, projectNode, zoomAt } from './geometry';
import type { Camera, Point, Viewport } from './geometry';

interface MapViewProps {
  selected: NodeId | null;
  onSelect: (id: NodeId) => void;
}
interface Gesture {
  origin: Point;
  camera: Camera;
  distance: number;
}
export function MapView({ selected, onSelect }: MapViewProps) {
  const container = useRef<HTMLElement>(null);
  const [viewport, setViewport] = useState<Viewport>(() => ({
    width: innerWidth,
    height: innerHeight,
  }));
  const [manualCamera, setCamera] = useState<Camera | null>(null);
  const [hovered, setHovered] = useState<NodeId | null>(null);
  const pointers = useRef(new Map<number, Point>());
  const gesture = useRef<Gesture | null>(null);
  const camera = manualCamera ?? fitCamera(viewport);
  useEffect(() => {
    const element = container.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry)
        setViewport({
          width: entry.contentRect.width,
          height: entry.contentRect.height,
        });
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const element = container.current;
    if (!element) return;
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      const box = element.getBoundingClientRect();
      const pivot = { x: event.clientX - box.left, y: event.clientY - box.top };
      setCamera((previous) => {
        const current = previous ?? fitCamera(viewport);
        return zoomAt(
          current,
          current.zoom * (event.deltaY > 0 ? 0.9 : 1.1),
          pivot,
          viewport,
        );
      });
    };
    element.addEventListener('wheel', onWheel, { passive: false });
    return () => element.removeEventListener('wheel', onWheel);
  }, [viewport]);
  function beginGesture(event: ReactPointerEvent<HTMLElement>) {
    if (event.target instanceof Element && event.target.closest('button,a'))
      return;
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    pointers.current.set(event.pointerId, {
      x: event.clientX,
      y: event.clientY,
    });
    const points = [...pointers.current.values()];
    const a = points[0];
    const b = points[1];
    if (!a) return;
    gesture.current = {
      origin: b ? { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 } : a,
      camera,
      distance: b ? Math.hypot(b.x - a.x, b.y - a.y) : 0,
    };
  }
  function moveGesture(event: ReactPointerEvent<HTMLElement>) {
    if (!pointers.current.has(event.pointerId) || !gesture.current) return;
    pointers.current.set(event.pointerId, {
      x: event.clientX,
      y: event.clientY,
    });
    const [a, b] = [...pointers.current.values()];
    if (!a) return;
    const start = gesture.current;
    if (b && start.distance > 0) {
      const center = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      const next = zoomAt(
        start.camera,
        (start.camera.zoom * Math.hypot(b.x - a.x, b.y - a.y)) / start.distance,
        start.origin,
        viewport,
      );
      setCamera({
        ...next,
        pan: {
          x: next.pan.x + center.x - start.origin.x,
          y: next.pan.y + center.y - start.origin.y,
        },
      });
    } else
      setCamera({
        ...start.camera,
        pan: {
          x: start.camera.pan.x + a.x - start.origin.x,
          y: start.camera.pan.y + a.y - start.origin.y,
        },
      });
  }
  function endGesture(event: ReactPointerEvent<HTMLElement>) {
    pointers.current.delete(event.pointerId);
    const [remaining] = [...pointers.current.values()];
    gesture.current = remaining
      ? { origin: remaining, camera, distance: 0 }
      : null;
  }
  function zoom(factor: number) {
    setCamera(
      zoomAt(
        camera,
        camera.zoom * factor,
        { x: viewport.width / 2, y: viewport.height / 2 },
        viewport,
      ),
    );
  }
  const root = projectNode(nodes[0], viewport, camera);
  return (
    <>
      <main
        ref={container}
        id="portfolio-map"
        className="mindmap-canvas"
        aria-label="Interactive portfolio map"
        tabIndex={-1}
        onPointerDown={beginGesture}
        onPointerMove={moveGesture}
        onPointerUp={endGesture}
        onPointerCancel={endGesture}
      >
        <Particles />
        <svg
          className="map-connections"
          width={viewport.width}
          height={viewport.height}
          aria-hidden="true"
        >
          {nodes.slice(1).map((node) => {
            const active = selected === 'root' || selected === node.id;
            const seed = ((114 * 3 + node.id.charCodeAt(0) * 7) % 60) - 30;
            return (
              <path
                key={node.id}
                className={
                  'map-connection' +
                  (active ? ' active' : '') +
                  (hovered === node.id ? ' hovered' : '')
                }
                d={connectionPath(
                  root,
                  projectNode(node, viewport, camera),
                  seed,
                )}
              />
            );
          })}
        </svg>
        <nav className="map-nodes" aria-label="Portfolio sections">
          {nodes.map((node) => {
            const box = projectNode(node, viewport, camera);
            return (
              <button
                key={node.id}
                type="button"
                className={
                  'map-node' +
                  (node.id === 'root' ? ' map-node-root' : '') +
                  (selected === node.id ? ' active' : '')
                }
                style={{
                  left: box.x,
                  top: box.y,
                  width: box.width,
                  height: box.height,
                  fontSize: box.fontSize,
                }}
                onClick={(event) => {
                  event.currentTarget.focus();
                  onSelect(node.id);
                }}
                onPointerEnter={() => setHovered(node.id)}
                onPointerLeave={() => setHovered(null)}
                onFocus={() => setHovered(node.id)}
                onBlur={() => setHovered(null)}
                aria-label={node.id === 'root' ? 'ME — About me' : node.label}
                aria-describedby="map-instructions"
                aria-haspopup="dialog"
                aria-expanded={selected === node.id}
              >
                {node.label}
              </button>
            );
          })}
        </nav>
        <p id="map-instructions" className="sr-only">
          Scroll or pinch to zoom. Drag the background to pan. Select a node to
          open its section. All nodes are accessible with Tab and Enter.
        </p>
      </main>
      <div className="hud-counter" aria-label="Portfolio map, 8 nodes">
        <div className="hud-title">Portfolio Map</div>
        <strong>8</strong> <span>/8 nodes</span>
      </div>
      <div className="zoom-controls" aria-label="Map controls">
        <button
          type="button"
          className="zoom-btn"
          aria-label="Zoom in"
          title="Zoom in"
          onClick={() => zoom(1.1)}
        >
          +
        </button>
        <button
          type="button"
          className="zoom-btn"
          aria-label="Zoom out"
          title="Zoom out"
          onClick={() => zoom(0.9)}
        >
          −
        </button>
        <button
          type="button"
          className="zoom-btn"
          aria-label="Reset map view"
          title="Reset view"
          onClick={() => setCamera(null)}
        >
          ↺
        </button>
      </div>
    </>
  );
}
