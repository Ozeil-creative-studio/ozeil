-- Ozeil — messages du formulaire de contact (section « Nous écrire »).
-- À exécuter dans le SQL Editor de Supabase (projet Ozeil).

create table if not exists messages (
  id uuid primary key default gen_random_uuid(),
  prenom text,
  nom text,
  courriel text not null,
  message text not null,
  lu boolean not null default false,
  created_at timestamptz not null default now()
);

alter table messages enable row level security;

-- Le public peut déposer un message, mais ne peut jamais en lire aucun :
-- il n'y a volontairement pas de policy de lecture pour le rôle anonyme.
create policy "public insert messages" on messages
  for insert with check (true);

create policy "authenticated read messages" on messages
  for select using (auth.role() = 'authenticated');

create policy "authenticated update messages" on messages
  for update using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

create policy "authenticated delete messages" on messages
  for delete using (auth.role() = 'authenticated');

create index if not exists messages_created_at_idx on messages (created_at desc);
