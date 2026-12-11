'use client';
import { useEffect, useState } from 'react';
import { Utensils, Wine, Sparkles, Heart, ChefHat, Star } from 'lucide-react';
import styles from './Splash.module.css';

const ICONS = [Utensils, Wine, Sparkles, Heart, ChefHat, Star];

export default function Splash() {
  const [visible, setVisible] = useState(true);
  const [parts] = useState(() =>
    Array.from({ length: 36 }, (_, i) => {
      const a = (i / 36) * Math.PI * 2 + Math.random() * 0.4;
      const d = 140 + Math.random() * 260;
      return {
        Icon: ICONS[i % ICONS.length],
        x: Math.cos(a) * d, y: Math.sin(a) * d,
        z: 80 + Math.random() * 260,
        s: 1.2 + Math.random() * 1.6,
        delay: Math.random() * 0.4,
      };
    })
  );
  useEffect(() => {
    const t = setTimeout(() => setVisible(false), 3200);
    return () => clearTimeout(t);
  }, []);
  if (!visible) return null;
  return (
    <div className={styles.splash} aria-hidden="true" onClick={() => setVisible(false)}>
      <div className={styles.center}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/logo-mifa-blanc.png"
          alt="MIFA - Ministère des Familles"
          style={{ width: 'min(72vw, 340px)', height: 'auto', mixBlendMode: 'screen', filter: 'drop-shadow(0 0 24px rgba(255,255,255,0.35))' }}
        />
      </div>
      {parts.map(({ Icon, ...p }, i) => (
        <span key={i} className={styles.p}
          style={{ '--x': `${p.x}px`, '--y': `${p.y}px`, '--z': `${p.z}px`, '--s': p.s, animationDelay: `${p.delay}s`, color: 'var(--gold-soft)' }}>
          <Icon size={Math.round(p.s * 20)} strokeWidth={1.6} />
        </span>
      ))}
    </div>
  );
}
