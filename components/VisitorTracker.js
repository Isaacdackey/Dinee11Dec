'use client';
import { useEffect } from 'react';
import { supabase, T_VISITORS } from '@/lib/supabase';

// Enregistre une visite par session (anti-spam), de façon invisible
export default function VisitorTracker() {
  useEffect(() => {
    try {
      if (sessionStorage.getItem('kiki_visited')) return;
      sessionStorage.setItem('kiki_visited', '1');
    } catch {}
    supabase.from(T_VISITORS).insert({}).then(() => {});
  }, []);
  return null;
}
