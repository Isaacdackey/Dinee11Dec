'use client';
import { useEffect, useRef, useState } from 'react';

const CHAPTERS = [
  { id: 'hero', label: 'Accueil' },
  { id: 'menu', label: 'Menu' },
  { id: 'avis', label: 'Avis' },
  { id: 'galerie', label: 'Photos' },
  { id: 'partner', label: 'Traiteur' },
];

export default function MotionEngine() {
  const [active, setActive] = useState('hero');
  const ringRef = useRef(null);

  useEffect(() => {
    const main = document.querySelector('main');
    if (!main) return;

    // 1. Track active chapter via IntersectionObserver
    const sections = CHAPTERS.map((c) => document.getElementById(c.id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { root: main, threshold: 0.45 }
    );
    sections.forEach((s) => io.observe(s));

    // 2. Smooth luxury cursor follower (desktop pointer only)
    let mx = -100, my = -100, rx = -100, ry = -100;
    let raf;
    const isFine = window.matchMedia('(pointer: fine)').matches;

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
    };

    const tick = () => {
      rx += (mx - rx) * 0.14;
      ry += (my - ry) * 0.14;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx - 18}px, ${ry - 18}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };

    if (isFine) {
      window.addEventListener('pointermove', onMove, { passive: true });
      raf = requestAnimationFrame(tick);
    }

    // 3. 3D Perspective Tilt on interactive luxury cards
    const tiltEls = Array.from(document.querySelectorAll('[data-tilt]'));
    const cleanups = tiltEls.map((el) => {
      const handleMove = (e) => {
        const rect = el.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        el.style.transform = `perspective(900px) rotateX(${(-py * 10).toFixed(2)}deg) rotateY(${(px * 10).toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`;
      };
      const handleLeave = () => {
        el.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      };
      el.style.transition = 'transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)';
      el.addEventListener('pointermove', handleMove);
      el.addEventListener('pointerleave', handleLeave);
      return () => {
        el.removeEventListener('pointermove', handleMove);
        el.removeEventListener('pointerleave', handleLeave);
      };
    });

    return () => {
      io.disconnect();
      if (isFine) {
        window.removeEventListener('pointermove', onMove);
        cancelAnimationFrame(raf);
      }
      cleanups.forEach((fn) => fn());
    };
  }, []);

  const jumpTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Smooth gold cursor ring */}
      <div
        ref={ringRef}
        aria-hidden="true"
        style={{
          position: 'fixed', top: 0, left: 0, width: 36, height: 36,
          borderRadius: '50%', border: '1.5px solid rgba(200, 162, 75, 0.65)',
          boxShadow: '0 0 18px rgba(200, 162, 75, 0.25)',
          pointerEvents: 'none', zIndex: 999,
          transform: 'translate3d(-100px, -100px, 0)',
          mixBlendMode: 'difference',
        }}
      />

      {/* Luxury Chapter Rail (right side) */}
      <nav
        aria-label="Navigation des sections"
        style={{
          position: 'fixed', right: 14, top: '50%', transform: 'translateY(-50%)',
          zIndex: 150, display: 'flex', flexDirection: 'column', gap: 12,
          padding: '10px 7px', borderRadius: 999,
          background: 'rgba(26, 18, 14, 0.35)', backdropFilter: 'blur(8px)',
          border: '1px solid rgba(200, 162, 75, 0.3)',
        }}
      >
        {CHAPTERS.map((c) => {
          const isAct = active === c.id;
          return (
            <button
              key={c.id}
              onClick={() => jumpTo(c.id)}
              title={c.label}
              aria-label={c.label}
              style={{
                width: isAct ? 10 : 7, height: isAct ? 10 : 7,
                borderRadius: '50%', border: 0, padding: 0,
                margin: '0 auto',
                background: isAct ? '#c8a24b' : 'rgba(243, 229, 200, 0.45)',
                boxShadow: isAct ? '0 0 12px rgba(200, 162, 75, 0.9)' : 'none',
                transition: 'all 0.3s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            />
          );
        })}
      </nav>
    </>
  );
}
