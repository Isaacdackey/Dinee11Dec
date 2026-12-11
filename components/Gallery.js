'use client';
import { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Camera, Download, X } from 'lucide-react';
import { supabase, BUCKET, photoUrl } from '@/lib/supabase';
import styles from '@/app/page.module.css';

const PER_PAGE = 9;

export default function Gallery() {
  const [files, setFiles] = useState(null);
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(null);

  const load = useCallback(async () => {
    const { data } = await supabase.storage.from(BUCKET).list('', { limit: 1000, sortBy: { column: 'created_at', order: 'desc' } });
    setFiles((data || []).filter((f) => f.name && !f.name.startsWith('.') && /\.(jpe?g|png|webp|gif|avif)$/i.test(f.name)));
  }, []);
  useEffect(() => { load(); }, [load]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  async function download(name) {
    try {
      const blob = await (await fetch(photoUrl(name))).blob();
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = name;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    } catch { window.open(photoUrl(name), '_blank'); }
  }

  if (!files) return <p className={styles.muted}>Chargement des photos…</p>;
  if (!files.length) return (
    <div className={styles.emptyBox}>
      <span className={styles.emptyIcon} aria-hidden="true"><Camera size={40} strokeWidth={1.5} /></span>
      <p className={styles.emptyText}>Les photos de la soirée arrivent bientôt...</p>
    </div>
  );

  const pages = Math.ceil(files.length / PER_PAGE);
  const view = files.slice(page * PER_PAGE, page * PER_PAGE + PER_PAGE);
  return (
    <>
      <div className={styles.grid}>
        {view.map((f) => (
          <figure key={f.name}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photoUrl(f.name)} alt="Souvenir de la soirée" loading="lazy" onClick={() => setOpen(f.name)} />
            <button className={styles.dl} onClick={(e) => { e.stopPropagation(); download(f.name); }} aria-label="Télécharger la photo"><Download size={15} strokeWidth={2} /></button>
          </figure>
        ))}
      </div>
      {view.length > 1 && <p className={styles.scrollHint}>← Glissez pour voir les photos →</p>}
      {pages > 1 && (
        <div className={styles.pager}>
          <button disabled={page === 0} onClick={() => setPage(page - 1)}>‹</button>
          <span>{page + 1} / {pages}</span>
          <button disabled={page >= pages - 1} onClick={() => setPage(page + 1)}>›</button>
        </div>
      )}
      {open && typeof document !== 'undefined' && createPortal(
        <div className={styles.lightbox} onClick={() => setOpen(null)} role="dialog" aria-modal="true">
          <button
            className={styles.lightboxClose}
            onClick={(e) => { e.stopPropagation(); setOpen(null); }}
            aria-label="Fermer"
          >
            <X size={24} strokeWidth={2} />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photoUrl(open)} alt="Photo en grand" onClick={(e) => e.stopPropagation()} />
        </div>,
        document.body
      )}
    </>
  );
}
