'use client';
import { useMemo } from 'react';
import { Utensils, CakeSlice, Wine, Sparkles, Salad, Flame } from 'lucide-react';

const ICONS = [Utensils, CakeSlice, Wine, Sparkles, Salad, Flame];

// Pluie d'icônes (déclenchée par la prop `active`)
export default function EmojiRain({ active, runId }) {
  const drops = useMemo(
    () => Array.from({ length: 28 }, (_, i) => ({
      Icon: ICONS[i % ICONS.length], left: Math.random() * 100,
      delay: Math.random() * 1.6, dur: 3 + Math.random() * 2.5, size: 18 + Math.random() * 16,
    })), [runId]);
  if (!active) return null;
  return (
    <div aria-hidden="true" style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 3, color: 'var(--gold)' }}>
      {drops.map(({ Icon, ...d }, i) => (
        <span key={`${runId}-${i}`} style={{
          position: 'absolute', top: '-10%', left: `${d.left}%`,
          animation: `rain ${d.dur}s linear ${d.delay}s forwards`, opacity: 0,
        }}><Icon size={d.size} strokeWidth={1.6} /></span>
      ))}
      <style>{`@keyframes rain{0%{transform:translateY(0) rotate(0);opacity:0}10%{opacity:.85}100%{transform:translateY(120vh) rotate(360deg);opacity:0}}`}</style>
    </div>
  );
}
