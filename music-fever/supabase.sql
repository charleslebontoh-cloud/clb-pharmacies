-- Music Fever : base partagée (à coller une fois dans Supabase > SQL Editor > New query > Run)
-- Principe : un client sans compte peut seulement DÉPOSER une commande.
-- Lire, modifier ou supprimer est réservé au compte du gérant (Authentication > Users).

create table if not exists public.commandes (
  id uuid primary key,
  created_at timestamptz not null default now(),
  data jsonb not null,
  constraint taille_raisonnable check (octet_length(data::text) < 20000)
);
create table if not exists public.reglages (
  id int primary key check (id = 1),
  data jsonb not null
);

alter table public.commandes enable row level security;
alter table public.reglages enable row level security;

-- Le lien client : dépôt seulement, uniquement une commande neuve et non cotée.
create policy "client depose une commande" on public.commandes
  for insert to anon
  with check (data->>'status' = 'nouvelle' and coalesce((data->>'price')::numeric, 0) = 0
              and jsonb_array_length(coalesce(data->'payments', '[]'::jsonb)) = 0);

-- Le gérant connecté : tout.
create policy "gerant lit" on public.commandes for select to authenticated using (true);
create policy "gerant ajoute" on public.commandes for insert to authenticated with check (true);
create policy "gerant modifie" on public.commandes for update to authenticated using (true) with check (true);
create policy "gerant supprime" on public.commandes for delete to authenticated using (true);
create policy "gerant reglages" on public.reglages for all to authenticated using (true) with check (true);

-- Droits d'accès explicites (au cas où les nouvelles tables ne sont pas exposées par défaut)
grant insert on public.commandes to anon;
grant select, insert, update, delete on public.commandes to authenticated;
grant select, insert, update, delete on public.reglages to authenticated;

-- Penser à désactiver l'inscription libre dans les réglages d'Authentication (option « Allow new users to sign up »).
