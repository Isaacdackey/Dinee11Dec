'use client';
import { useEffect, useRef } from 'react';

export default function SectionBackdrop() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let w = 0;
    let h = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles = [];
    let raf;

    const resize = () => {
      const parent = canvas.parentElement;
      w = parent ? parent.clientWidth : window.innerWidth;
      h = parent ? parent.clientHeight : window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(34, Math.floor((w * h) / 26000));
      particles = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: i % 4 === 0 ? 5 + Math.random() * 8 : 1.5 + Math.random() * 2.5,
        vy: -(0.18 + Math.random() * 0.32),
        phase: Math.random() * Math.PI * 2,
        speed: 0.012 + Math.random() * 0.016,
        alpha: i % 4 === 0 ? 0.1 + Math.random() * 0.1 : 0.28 + Math.random() * 0.38,
        gold: i % 3 !== 0,
        bokeh: i % 4 === 0,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.phase += p.speed;
        p.y += p.vy;
        p.x += Math.sin(p.phase) * 0.28;
        if (p.y < -20) {
          p.y = h + 20;
          p.x = Math.random() * w;
        }
        const a = p.alpha * (p.bokeh ? 1 : 0.55 + 0.45 * Math.sin(p.phase * 2));
        ctx.fillStyle = p.gold
          ? `rgba(200, 162, 75, ${a.toFixed(3)})`
          : `rgba(166, 75, 42, ${(a * 0.8).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener('resize', resize);
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'absolute', inset: 0, width: '100%', height: '100%',
        pointerEvents: 'none', zIndex: 0,
      }}
    />
  );
}
