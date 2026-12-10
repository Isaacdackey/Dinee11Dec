-- Kiki Anniversaire : tables + RLS + bucket (à exécuter dans l'éditeur SQL Supabase)

create table if not exists public.anniversaire_kiki_feedbacks (
  id uuid primary key default gen_random_uuid(),
  rating_food int check (rating_food between 1 and 5),
  rating_deco int check (rating_deco between 1 and 5),
  rating_ambiance int check (rating_ambiance between 1 and 5),
  comment text,
  created_at timestamptz default now()
);

create table if not exists public.anniversaire_kiki_visitors (
  id uuid primary key default gen_random_uuid(),
  visited_at timestamptz default now()
);

alter table public.anniversaire_kiki_feedbacks enable row level security;
alter table public.anniversaire_kiki_visitors enable row level security;

create policy "fb select" on public.anniversaire_kiki_feedbacks for select using (true);
create policy "fb insert" on public.anniversaire_kiki_feedbacks for insert with check (true);
create policy "fb delete" on public.anniversaire_kiki_feedbacks for delete using (true);
create policy "vis select" on public.anniversaire_kiki_visitors for select using (true);
create policy "vis insert" on public.anniversaire_kiki_visitors for insert with check (true);
create policy "vis delete" on public.anniversaire_kiki_visitors for delete using (true);

insert into storage.buckets (id, name, public)
values ('anniversaire_kiki_photos', 'anniversaire_kiki_photos', true)
on conflict (id) do nothing;

create policy "photos select" on storage.objects for select using (bucket_id = 'anniversaire_kiki_photos');
create policy "photos insert" on storage.objects for insert with check (bucket_id = 'anniversaire_kiki_photos');
create policy "photos delete" on storage.objects for delete using (bucket_id = 'anniversaire_kiki_photos');
