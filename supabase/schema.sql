-- =====================================================================
-- Association El Amel CPMC — schéma backend (Supabase / PostgreSQL)
-- Active : réception sécurisée des formulaires + rôles des administrateurs.
-- À exécuter dans Supabase > SQL Editor. Puis définir dans .env :
--   VITE_SUPABASE_URL=...  VITE_SUPABASE_ANON_KEY=...
-- =====================================================================

-- 1. Rôles des comptes d'administration ------------------------------
create type public.app_role as enum ('superadmin', 'admin', 'editor', 'communication');

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  role public.app_role not null default 'editor',
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create or replace function public.current_role() returns public.app_role
language sql stable security definer set search_path = public as $$
  select role from public.profiles where id = auth.uid()
$$;

create policy "profil visible par son titulaire et les super admins" on public.profiles
  for select using (id = auth.uid() or public.current_role() = 'superadmin');
create policy "rôles gérés par les super admins" on public.profiles
  for all using (public.current_role() = 'superadmin') with check (public.current_role() = 'superadmin');

-- 2. Formulaires reçus (contact, accompagnement, bénévoles, partenaires, newsletter)
create table public.submissions (
  id bigint generated always as identity primary key,
  type text not null check (type in ('contact', 'support', 'volunteer', 'partner', 'newsletter')),
  lang text not null default 'fr' check (lang in ('fr', 'ar', 'en')),
  payload jsonb not null,
  status text not null default 'new' check (status in ('new', 'done')),
  created_at timestamptz not null default now()
);

alter table public.submissions enable row level security;

-- Les visiteurs anonymes peuvent UNIQUEMENT déposer une demande (jamais lire).
create policy "dépôt anonyme" on public.submissions
  for insert to anon with check (
    octet_length(payload::text) < 8000
  );

-- Lecture / traitement : administrateurs (toutes demandes) et communication (newsletter seulement).
create policy "lecture admin" on public.submissions
  for select to authenticated using (
    public.current_role() in ('superadmin', 'admin')
    or (public.current_role() = 'communication' and type = 'newsletter')
  );
create policy "traitement admin" on public.submissions
  for update to authenticated using (public.current_role() in ('superadmin', 'admin'));
create policy "suppression admin" on public.submissions
  for delete to authenticated using (public.current_role() in ('superadmin', 'admin'));

-- 3. Contenus multilingues (pour un futur CMS connecté) ----------------
create table public.contents (
  id text primary key,
  collection text not null,
  status text not null default 'draft' check (status in ('draft', 'published', 'scheduled', 'archived')),
  publish_at timestamptz,
  data jsonb not null,             -- champs {fr, ar, en}, slug, image, SEO…
  updated_by uuid references auth.users (id),
  updated_at timestamptz not null default now()
);

alter table public.contents enable row level security;

create policy "public : contenus publiés" on public.contents
  for select using (status = 'published' or (status = 'scheduled' and publish_at <= now()));
create policy "équipe : lecture de tout" on public.contents
  for select to authenticated using (public.current_role() is not null);
create policy "équipe : rédaction" on public.contents
  for insert to authenticated with check (
    public.current_role() in ('superadmin', 'admin')
    or (public.current_role() = 'editor' and status = 'draft')
    or (public.current_role() = 'communication' and collection in ('news', 'actions', 'gallery', 'testimonials', 'partners'))
  );
create policy "équipe : modification" on public.contents
  for update to authenticated using (public.current_role() is not null) with check (
    public.current_role() in ('superadmin', 'admin')
    or (public.current_role() = 'editor' and status = 'draft')
    or (public.current_role() = 'communication' and collection in ('news', 'actions', 'gallery', 'testimonials', 'partners'))
  );
create policy "admins : suppression" on public.contents
  for delete to authenticated using (public.current_role() in ('superadmin', 'admin'));
