import { createClient } from '@supabase/supabase-js';

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || 'http://localhost',
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || 'missing'
);

export const T_FEEDBACKS = 'anniversaire_kiki_feedbacks';
export const T_VISITORS = 'anniversaire_kiki_visitors';
export const BUCKET = 'anniversaire_kiki_photos';

export const photoUrl = (name) =>
  supabase.storage.from(BUCKET).getPublicUrl(name).data.publicUrl;
