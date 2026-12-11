'use client';
import { useEffect, useRef } from 'react';

export default function HeroBackdrop() {
  const canvasRef = useRef(null);
  const barRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles = [];
    let ambient = [];
    let mouse = { x: -9999, y: -9999, active: false };
    let time = 0;
    let raf;

    function buildParticles() {
      particles = [];
      const offscreen = document.createElement('canvas');
      const offCtx = offscreen.getContext('2d');
      offscreen.width = width;
      offscreen.height = height;

      const fontSize = Math.min(width * 0.34, height * 0.48);
      offCtx.clearRect(0, 0, width, height);
      offCtx.fillStyle = '#ffffff';
      offCtx.textAlign = 'center';
      offCtx.textBaseline = 'middle';
      offCtx.font = `900 ${fontSize}px 'Barlow Condensed', 'Barlow', sans-serif`;
      offCtx.fillText('MIFA', width / 2, height * 0.5);

      const imageData = offCtx.getImageData(0, 0, width, height).data;
      const step = Math.max(5, Math.round(Math.min(width, height) / 145));

      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          const idx = (y * width + x) * 4;
          if (imageData[idx + 3] > 128) {
            const nx = x / width;
            const ny = y / height;
            const waveOffset = Math.sin(nx * 14 + ny * 8) * 6;
            particles.push({
              baseX: x + waveOffset * 0.4,
              baseY: y,
              x: x + (Math.random() - 0.5) * 30,
              y: y + (Math.random() - 0.5) * 30,
              size: Math.random() * 1.8 + 1.3,
              phase: nx * 10 + ny * 6,
              alpha: Math.random() * 0.30 + 0.50,
              isGold: Math.random() > 0.35,
            });
          }
        }
      }

      // Ambient floating golden dust
      const ambCount = Math.min(36, Math.floor((width * height) / 30000));
      ambient = Array.from({ length: ambCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 1.5 + Math.random() * 3,
        vy: -(0.18 + Math.random() * 0.35),
        phase: Math.random() * Math.PI * 2,
        alpha: 0.2 + Math.random() * 0.35,
      }));
    }

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildParticles();
    }

    function onPointerMove(e) {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    }
    function onPointerLeave() {
      mouse.active = false;
    }

    function render() {
      time += 0.022;
      ctx.clearRect(0, 0, width, height);

      // Subtle interactive cursor glow
      if (mouse.active) {
        const g = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 220);
        g.addColorStop(0, 'rgba(200, 162, 75, 0.14)');
        g.addColorStop(0.55, 'rgba(166, 75, 42, 0.05)');
        g.addColorStop(1, 'rgba(200, 162, 75, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, width, height);
      }

      // Render giant interactive "60" particles
      const radius = 125;
      const radiusSq = radius * radius;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const waveX = Math.sin(time + p.phase) * 3.2;
        const waveY = Math.cos(time * 0.85 + p.phase * 1.2) * 2.4;

        let targetX = p.baseX + waveX;
        let targetY = p.baseY + waveY;

        if (mouse.active) {
          const dx = targetX - mouse.x;
          const dy = targetY - mouse.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < radiusSq && distSq > 1) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / radius) * 38;
            targetX += (dx / dist) * force;
            targetY += (dy / dist) * force;
          }
        }

        p.x += (targetX - p.x) * 0.11;
        p.y += (targetY - p.y) * 0.11;

        const twinkle = 0.72 + 0.28 * Math.sin(time * 1.8 + p.phase);
        ctx.fillStyle = p.isGold
          ? `rgba(200, 162, 75, ${(p.alpha * twinkle).toFixed(3)})`
          : `rgba(166, 75, 42, ${(p.alpha * 0.85 * twinkle).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Render floating golden dust
      for (let i = 0; i < ambient.length; i++) {
        const a = ambient[i];
        a.phase += 0.015;
        a.y += a.vy;
        a.x += Math.sin(a.phase) * 0.25;
        if (a.y < -10) { a.y = height + 10; a.x = Math.random() * width; }
        ctx.fillStyle = `rgba(200, 162, 75, ${(a.alpha * (0.5 + 0.5 * Math.sin(a.phase * 2))).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(render);
    }

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);
    raf = requestAnimationFrame(render);

    // Top scroll progress bar
    const main = document.querySelector('main');
    const onScroll = () => {
      if (!main || !barRef.current) return;
      const max = Math.max(1, main.scrollHeight - main.clientHeight);
      const prog = Math.min(1, Math.max(0, main.scrollTop / max));
      barRef.current.style.transform = `scaleX(${prog.toFixed(4)})`;
    };
    main?.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      main?.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <>
      <div
        ref={barRef}
        aria-hidden="true"
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, height: 3, zIndex: 200,
          background: 'linear-gradient(90deg, #a64b2a, #c8a24b, #f3e5c8, #c8a24b)',
          transformOrigin: 'left center', transform: 'scaleX(0)',
          transition: 'transform 0.12s cubic-bezier(0.22, 1, 0.36, 1)',
          pointerEvents: 'none',
        }}
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{
          position: 'absolute', inset: 0, width: '100%', height: '100%',
          pointerEvents: 'none', zIndex: 0,
        }}
      />
    </>
  );
}
