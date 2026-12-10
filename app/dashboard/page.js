'use client';
import { useCallback, useEffect, useState } from 'react';
import { supabase, T_FEEDBACKS, T_VISITORS, BUCKET, photoUrl } from '@/lib/supabase';
import { compressImage, formatSize } from '@/lib/compress';
import styles from './dashboard.module.css';

const PASSWORD = process.env.NEXT_PUBLIC_DASHBOARD_PASSWORD || 'kiki2026';
const PER_PAGE = 10;
const IMG_RE = /\.(jpe?g|png|webp|gif|avif)$/i;
const OK_UPLOAD = /\.(jpe?g|png|webp|gif|avif|heic|arw)$/i;

const fmt = (d) => new Date(d).toLocaleString('fr-FR');
const avg = (rows, k) => rows.length ? (rows.reduce((s, r) => s + (r[k] || 0), 0) / rows.length).toFixed(1) : '–';

export default function Dashboard() {
  const [authed, setAuthed] = useState(false);
  const [pwd, setPwd] = useState('');
  const [bad, setBad] = useState(false);
  const [visitors, setVisitors] = useState(0);
  const [fb, setFb] = useState([]);
  const [photos, setPhotos] = useState([]);
  const [sel, setSel] = useState(new Set());
  const [page, setPage] = useState(0);
  const [modal, setModal] = useState(null);
  const [confirmDlg, setConfirmDlg] = useState(null);
  const [busy, setBusy] = useState('');

  useEffect(() => { try { if (sessionStorage.getItem('kiki_admin') === '1') setAuthed(true); } catch {} }, []);

  const load = useCallback(async () => {
    const [v, f, p] = await Promise.all([
      supabase.from(T_VISITORS).select('*', { count: 'exact', head: true }),
      supabase.from(T_FEEDBACKS).select('*').order('created_at', { ascending: false }),
      supabase.storage.from(BUCKET).list('', { limit: 1000, sortBy: { column: 'created_at', order: 'desc' } }),
    ]);
    setVisitors(v.count || 0);
    setFb(f.data || []);
    setPhotos((p.data || []).filter((x) => x.name && !x.name.startsWith('.')));
  }, []);
  useEffect(() => { if (authed) load(); }, [authed, load]);

  function login(e) {
    e.preventDefault();
    if (pwd === PASSWORD) { try { sessionStorage.setItem('kiki_admin', '1'); } catch {} setAuthed(true); }
    else setBad(true);
  }

  async function upload(e) {
    const files = [...e.target.files].filter((f) => OK_UPLOAD.test(f.name));
    e.target.value = '';
    if (!files.length) return;
    let done = 0, before = 0, after = 0, failed = 0;
    setBusy(`Compression et envoi : 0/${files.length}…`);
    // 3 photos à la fois : rapide sans saturer la mémoire du téléphone
    const queue = files.map((f, i) => [f, i]);
    const worker = async () => {
      for (let item; (item = queue.shift()); ) {
        const [f, i] = item;
        const small = await compressImage(f);
        before += f.size; after += small.size;
        const { error } = await supabase.storage.from(BUCKET)
          .upload(`${Date.now()}_${i}_${small.name.replace(/[^\w.-]/g, '_')}`, small, { upsert: false });
        if (error) failed++;
        setBusy(`Compression et envoi : ${++done}/${files.length}…`);
      }
    };
    await Promise.all([worker(), worker(), worker()]);
    setBusy(`✓ ${files.length - failed} photo(s) envoyée(s) : ${formatSize(before)} → ${formatSize(after)}${failed ? ` · ${failed} échec(s)` : ''}`);
    load();
  }

  function removeSelected() {
    if (!sel.size) return;
    setConfirmDlg({
      message: `Supprimer ${sel.size} photo(s) sélectionnée(s) ?`,
      onConfirm: async () => {
        await supabase.storage.from(BUCKET).remove([...sel]);
        setSel(new Set());
        load();
      },
    });
  }

  function exportCsv() {
    const esc = (s) => `"${String(s ?? '').replace(/"/g, '""')}"`;
    const rows = [['Date', 'Restauration', 'Décoration', 'Ambiance', 'Commentaire'],
      ...fb.map((r) => [fmt(r.created_at), r.rating_food, r.rating_deco, r.rating_ambiance, r.comment])];
    const csv = '﻿' + rows.map((r) => r.map(esc).join(';')).join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    a.download = 'avis_anniversaire_kiki.csv';
    a.click();
  }

  function reset(table, label) {
    setConfirmDlg({
      message: `Réinitialiser : ${label} ? Cette action est irréversible.`,
      onConfirm: async () => {
        await supabase.from(table).delete().not('id', 'is', null);
        load();
      },
    });
  }

  if (!authed) {
    return (
      <main className={styles.login}>
        <form onSubmit={login}>
          <h1>Dashboard</h1>
          <p>Kiki Anniversaire · Accès admin</p>
          <input type="password" value={pwd} onChange={(e) => { setPwd(e.target.value); setBad(false); }} placeholder="Mot de passe" autoFocus />
          {bad && <span className={styles.err}>Mot de passe incorrect</span>}
          <button>Entrer</button>
        </form>
        {confirmDlg && (
        <div className={styles.modal} onClick={() => setConfirmDlg(null)}>
          <div onClick={(e) => e.stopPropagation()}>
            <h3 style={{ color: '#f3e5c8', fontFamily: 'var(--font-display)', fontSize: '1.25rem', letterSpacing: '.04em', textTransform: 'uppercase' }}>Confirmation</h3>
            <p style={{ color: 'rgba(246, 239, 230, .88)', lineHeight: 1.5 }}>{confirmDlg.message}</p>
            <div className={styles.row} style={{ justifyContent: 'flex-end', margin: 0 }}>
              <button className={styles.ghost} onClick={() => setConfirmDlg(null)}>Annuler</button>
              <button className={styles.danger} onClick={async () => { const fn = confirmDlg.onConfirm; setConfirmDlg(null); await fn(); }}>Confirmer</button>
            </div>
          </div>
        </div>
      )}
    </main>
    );
  }

  const pages = Math.max(1, Math.ceil(fb.length / PER_PAGE));
  const view = fb.slice(page * PER_PAGE, (page + 1) * PER_PAGE);
  const toggle = (n) => setSel((s) => { const x = new Set(s); x.has(n) ? x.delete(n) : x.add(n); return x; });

  return (
    <main className={styles.page}>
      <header><h1>Dashboard · Anniversaire Mme Kadja Mireille</h1><a href="/">← Site</a></header>

      <section className={styles.stats}>
        <div><b>{visitors}</b><span>Visiteurs</span></div>
        <div><b>{fb.length}</b><span>Avis</span></div>
        <div><b>{photos.length}</b><span>Photos</span></div>
        <div><b>{avg(fb, 'rating_food')}</b><span>Restauration</span></div>
        <div><b>{avg(fb, 'rating_deco')}</b><span>Déco</span></div>
        <div><b>{avg(fb, 'rating_ambiance')}</b><span>Ambiance</span></div>
      </section>

      <section className={styles.panel}>
        <h2>Photos</h2>
        <div className={styles.row}>
          <label className={styles.btn}>＋ Ajouter des photos
            <input type="file" multiple accept="image/*,.arw,.heic" hidden onChange={upload} />
          </label>
          <button className={styles.danger} disabled={!sel.size} onClick={removeSelected}>Supprimer ({sel.size})</button>
          <button className={styles.ghost} onClick={() => setSel(new Set(photos.filter((p) => IMG_RE.test(p.name)).map((p) => p.name)))}>Tout sélectionner</button>
          {busy && <span>{busy}</span>}
        </div>
        <div className={styles.grid}>
          {photos.map((p) => (
            <div key={p.name} className={`${styles.thumb} ${sel.has(p.name) ? styles.sel : ''}`} onClick={() => toggle(p.name)}>
              {IMG_RE.test(p.name)
                // eslint-disable-next-line @next/next/no-img-element
                ? <img src={photoUrl(p.name)} alt="" loading="lazy" />
                : <span className={styles.raw}>{p.name.split('.').pop().toUpperCase()}</span>}
            </div>
          ))}
        </div>
      </section>

      <section className={styles.panel}>
        <h2>Avis</h2>
        <div className={styles.row}>
          <button className={styles.btn} onClick={exportCsv} disabled={!fb.length}>Exporter CSV</button>
          <button className={styles.danger} onClick={() => reset(T_FEEDBACKS, 'vider tous les avis')}>Vider les avis</button>
          <button className={styles.danger} onClick={() => reset(T_VISITORS, 'remettre le compteur de visiteurs à 0')}>Compteur à 0</button>
        </div>
        <div className={styles.tableWrap}>
          <table>
            <thead><tr><th>Date</th><th>Resto</th><th>Déco</th><th>Ambiance</th><th>Commentaire</th></tr></thead>
            <tbody>
              {view.map((r) => (
                <tr key={r.id}>
                  <td>{fmt(r.created_at)}</td><td>{r.rating_food}★</td><td>{r.rating_deco}★</td><td>{r.rating_ambiance}★</td>
                  <td>{r.comment ? <button className={styles.link} onClick={() => setModal(r)}>{r.comment.length > 40 ? r.comment.slice(0, 40) + '…' : r.comment}</button> : '–'}</td>
                </tr>
              ))}
              {!view.length && <tr><td colSpan={5}>Aucun avis pour le moment.</td></tr>}
            </tbody>
          </table>
        </div>
        <div className={styles.row}>
          <button className={styles.ghost} disabled={page === 0} onClick={() => setPage(page - 1)}>‹</button>
          <span>{page + 1} / {pages}</span>
          <button className={styles.ghost} disabled={page >= pages - 1} onClick={() => setPage(page + 1)}>›</button>
        </div>
      </section>

      {modal && (
        <div className={styles.modal} onClick={() => setModal(null)}>
          <div onClick={(e) => e.stopPropagation()}>
            <p><small>{fmt(modal.created_at)} · Resto {modal.rating_food}★ · Déco {modal.rating_deco}★ · Ambiance {modal.rating_ambiance}★</small></p>
            <p>{modal.comment}</p>
            <button className={styles.btn} onClick={() => setModal(null)}>Fermer</button>
          </div>
        </div>
      )}
      {confirmDlg && (
        <div className={styles.modal} onClick={() => setConfirmDlg(null)}>
          <div onClick={(e) => e.stopPropagation()}>
            <h3 style={{ color: '#f3e5c8', fontFamily: 'var(--font-display)', fontSize: '1.25rem', letterSpacing: '.04em', textTransform: 'uppercase' }}>Confirmation</h3>
            <p style={{ color: 'rgba(246, 239, 230, .88)', lineHeight: 1.5 }}>{confirmDlg.message}</p>
            <div className={styles.row} style={{ justifyContent: 'flex-end', margin: 0 }}>
              <button className={styles.ghost} onClick={() => setConfirmDlg(null)}>Annuler</button>
              <button className={styles.danger} onClick={async () => { const fn = confirmDlg.onConfirm; setConfirmDlg(null); await fn(); }}>Confirmer</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
