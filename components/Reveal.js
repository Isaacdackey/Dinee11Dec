'use client';
import { useEffect, useRef } from 'react';

// Ajoute la classe .in (wowScaleIn) quand l'élément entre dans l'écran
export default function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.classList.add('in'); io.disconnect(); } },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <Tag ref={ref} className={`wow ${className}`} {...rest}>{children}</Tag>;
}
