'use client';
import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import styles from '@/app/page.module.css';

function Inner() {
  const table = useSearchParams().get('table');
  if (!table) return null;
  return <p className={styles.tableBadge}>Table « {table.slice(0, 30)} »</p>;
}
// Le QR code des tables peut pointer vers /?table=Gentillesse
export default function TableBadge() {
  return <Suspense fallback={null}><Inner /></Suspense>;
}
