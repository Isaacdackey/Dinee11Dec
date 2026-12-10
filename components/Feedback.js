'use client';
import { useState } from 'react';
import { PartyPopper } from 'lucide-react';
import { supabase, T_FEEDBACKS } from '@/lib/supabase';
import styles from '@/app/page.module.css';

const CRITERIA = [
  ['rating_food', 'Restauration'],
  ['rating_deco', 'Décoration'],
  ['rating_ambiance', 'Ambiance'],
];

function Stars({ value, onChange, label }) {
  return (
    <div className={styles.stars} role="radiogroup" aria-label={label}>
      {[1, 2, 3, 4, 5].map((n) => (
        <button key={n} type="button" role="radio" aria-checked={value === n} aria-label={`${n} sur 5`}
          className={n <= value ? styles.starOn : ''} onClick={() => onChange(n)}>★</button>
      ))}
    </div>
  );
}

export default function Feedback() {
  const [r, setR] = useState({ rating_food: 0, rating_deco: 0, rating_ambiance: 0 });
  const [comment, setComment] = useState('');
  const [state, setState] = useState('idle'); // idle | sending | done | error

  async function submit(e) {
    e.preventDefault();
    if (CRITERIA.some(([k]) => !r[k])) return setState('missing');
    setState('sending');
    const { error } = await supabase.from(T_FEEDBACKS).insert({ ...r, comment: comment.trim() || null });
    setState(error ? 'error' : 'done');
  }

  if (state === 'done') {
    return <div className={styles.card}><p className={styles.thanks}>Merci infiniment ! <PartyPopper size={20} strokeWidth={2} style={{ display: 'inline', verticalAlign: '-3px', color: 'var(--gold)' }} aria-hidden="true" /><br />Votre avis a bien été enregistré.</p></div>;
  }
  return (
    <form className={styles.card} onSubmit={submit}>
      {CRITERIA.map(([k, label]) => (
        <div key={k} className={styles.rateRow}>
          <span>{label}</span>
          <Stars value={r[k]} label={label} onChange={(n) => setR({ ...r, [k]: n })} />
        </div>
      ))}
      <textarea value={comment} onChange={(e) => setComment(e.target.value)} maxLength={1000}
        placeholder="Un petit mot pour Mme Kadja Mireille ou pour Kiki Traiteur…" rows={4} />
      {state === 'missing' && <p className={styles.err}>Merci de noter les 3 critères.</p>}
      {state === 'error' && <p className={styles.err}>Oups, l'envoi a échoué. Réessayez.</p>}
      <button className={styles.btn} disabled={state === 'sending'}>{state === 'sending' ? 'Envoi…' : 'Envoyer mon avis'}</button>
    </form>
  );
}
