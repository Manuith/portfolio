import { useEffect, useRef } from 'react';
export function Particles() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const particles = Array.from({ length: 340 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.000012,
      vy: (Math.random() - 0.5) * 0.000012,
      r: Math.random() * 1.5 + 0.3,
      alpha: Math.random() * 0.28 + 0.06,
    }));
    let frame = 0,
      width = 0,
      height = 0,
      last = 0;
    const paint = (time: number) => {
      const dt = Math.min(40, Math.max(0, time - last));
      last = time;
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p) => {
        if (!media.matches) {
          p.x = (p.x + p.vx * dt + 1) % 1;
          p.y = (p.y + p.vy * dt + 1) % 1;
        }
        ctx.beginPath();
        ctx.arc(p.x * width, p.y * height, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(155,155,155,' + p.alpha + ')';
        ctx.fill();
      });
      if (!media.matches && !document.hidden)
        frame = requestAnimationFrame(paint);
    };
    const restart = () => {
      cancelAnimationFrame(frame);
      last = performance.now();
      paint(last);
    };
    const resize = () => {
      const box = canvas.getBoundingClientRect();
      width = box.width;
      height = box.height;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      restart();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    media.addEventListener('change', restart);
    document.addEventListener('visibilitychange', restart);
    resize();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      media.removeEventListener('change', restart);
      document.removeEventListener('visibilitychange', restart);
    };
  }, []);
  return <canvas ref={ref} className="particle-field" aria-hidden="true" />;
}
