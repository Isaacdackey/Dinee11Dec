'use client';
import { useEffect, useRef, useState } from 'react';
import { Salad, Flame, UtensilsCrossed, CakeSlice } from 'lucide-react';
import { MENU } from '@/lib/event';
import EmojiRain from './EmojiRain';
import styles from '@/app/page.module.css';

const MENU_ICONS = {
  'Entrées': Salad,
  'Plats Chauds': Flame,
  'Accompagnements': UtensilsCrossed,
  'Desserts': CakeSlice,
};

export default function MenuSection() {
  const ref = useRef(null);
  const [rain, setRain] = useState({ active: false, id: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let t;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        el.classList.add('in');
        setRain((r) => ({ active: true, id: r.id + 1 }));
        clearTimeout(t);
        t = setTimeout(() => setRain((r) => ({ ...r, active: false })), 7000);
      }
    }, { threshold: 0.35 });
    io.observe(el);
    return () => { io.disconnect(); clearTimeout(t); };
  }, []);

  return (
    <section id="menu" className={`${styles.section} ${styles.menu}`}>
      <div className={styles.bubbles} aria-hidden="true">
        {Array.from({ length: 16 }, (_, i) => (
          <i key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i % 8) * 0.9}s`, animationDuration: `${7 + (i % 5)}s`, width: 6 + (i % 4) * 4, height: 6 + (i % 4) * 4 }} />
        ))}
      </div>
      <EmojiRain active={rain.active} runId={rain.id} />
      <div ref={ref} className={`wow ${styles.menuInner}`}>
        <h2 className={styles.menuTitle}>Le Menu</h2>
        <div className={styles.menuGrid}>
          {MENU.map((c) => {
            const Icon = MENU_ICONS[c.title] || UtensilsCrossed;
            return (
              <article key={c.title} className={styles.cat}>
                <h3><span className={styles.catEmoji}><Icon size={20} strokeWidth={1.8} style={{ display: 'inline', verticalAlign: '-3px' }} /></span> {c.title}</h3>
                <ul>{c.items.map((it) => <li key={it}>{it}</li>)}</ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
