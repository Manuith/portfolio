import { useEffect, useRef } from 'react';
import './circuit-glow.css';

const tileSize = 176;
const traces = [
  [
    [12, 24],
    [44, 24],
    [64, 44],
    [64, 76],
    [82, 94],
    [122, 94],
    [148, 68],
    [168, 68],
  ],
  [
    [14, 50],
    [32, 50],
    [48, 66],
    [48, 96],
    [76, 124],
    [130, 124],
    [166, 88],
  ],
  [
    [10, 144],
    [36, 144],
    [58, 166],
    [108, 166],
    [142, 132],
    [168, 132],
  ],
  [
    [84, 12],
    [108, 12],
    [126, 30],
    [126, 58],
    [108, 76],
    [94, 76],
  ],
] as const;

function drawTile(color: string) {
  const tile = document.createElement('canvas');
  tile.width = tile.height = tileSize * 2;
  const context = tile.getContext('2d');
  if (!context) return;

  context.scale(2, 2);
  context.strokeStyle = color;
  context.lineWidth = 2;
  context.lineJoin = 'round';

  for (const trace of traces) {
    const [start, ...segments] = trace;
    const end = trace[trace.length - 1]!;
    context.beginPath();
    context.moveTo(start[0], start[1]);
    for (const [x, y] of segments) context.lineTo(x, y);
    context.stroke();

    for (const [x, y] of [start, end]) {
      context.clearRect(x - 4, y - 4, 8, 8);
      context.beginPath();
      context.arc(x, y, 3, 0, 2 * Math.PI);
      context.stroke();
    }
  }

  return tile.toDataURL();
}

export function CircuitGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const glow = ref.current;
    if (!glow) return;

    const color = getComputedStyle(glow).getPropertyValue('--color-action');
    const tile = drawTile(color);
    if (!tile) return;
    glow.style.setProperty('--circuit-tile', `url(${tile})`);
    glow.style.setProperty('--circuit-tile-size', tileSize + 'px');

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const deactivate = () => glow.removeAttribute('data-active');

    const updatePosition = (event: PointerEvent) => {
      if (event.pointerType === 'touch') {
        deactivate();
        return;
      }
      if (reducedMotion.matches) return;
      glow.style.setProperty('--circuit-x', event.clientX + 'px');
      glow.style.setProperty('--circuit-y', event.clientY + 'px');
      if (!glow.hasAttribute('data-active'))
        glow.setAttribute('data-active', '');
    };

    const viewport = document.documentElement;
    reducedMotion.addEventListener('change', deactivate);
    window.addEventListener('pointermove', updatePosition, { passive: true });
    viewport.addEventListener('pointerleave', deactivate);
    window.addEventListener('blur', deactivate);
    return () => {
      reducedMotion.removeEventListener('change', deactivate);
      window.removeEventListener('pointermove', updatePosition);
      viewport.removeEventListener('pointerleave', deactivate);
      window.removeEventListener('blur', deactivate);
      deactivate();
    };
  }, []);

  return <div ref={ref} className="circuit-glow" aria-hidden="true" />;
}
