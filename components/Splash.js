'use client';
import { useEffect, useState } from 'react';
import { Cake, PartyPopper, Wine, Sparkles, Gift, Crown, Star } from 'lucide-react';
import styles from './Splash.module.css';

const ICONS = [Cake, PartyPopper, Wine, Sparkles, Gift, Crown, Star];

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
        <span className={styles.age}>GALA</span>
        <span className={styles.ans}>2026</span>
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
