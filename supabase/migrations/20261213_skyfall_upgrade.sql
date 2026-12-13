-- Migración segura y no destructiva para actualizar DevHub Studio a Skyfall + Creative Studio.
-- Conserva todos los registros existentes en public.devhub_items y mantiene/refuerza RLS.
-- No ejecutar en remoto hasta revisión y aprobación.

begin;

-- 1. Función compartida para mantener updated_at actualizado automáticamente
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- 2. Tabla de perfil y preferencias visuales del desarrollador
create table if not exists public.devhub_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '' check (length(trim(full_name)) <= 120),
  avatar_url text not null default '',
  visual_theme text not null default 'dark' check (visual_theme in ('dark', 'light')),
  reduced_motion boolean not null default false,
  compact_density boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists devhub_profiles_set_updated_at on public.devhub_profiles;
create trigger devhub_profiles_set_updated_at
  before update on public.devhub_profiles
  for each row execute function public.set_updated_at();

alter table public.devhub_profiles enable row level security;
revoke all on public.devhub_profiles from anon, authenticated;
grant select, insert, update on public.devhub_profiles to authenticated;
drop policy if exists "Own profile" on public.devhub_profiles;
create policy "Own profile" on public.devhub_profiles
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- Backfill seguro de perfiles para usuarios ya registrados
insert into public.devhub_profiles (user_id, full_name)
select
  u.id,
  coalesce(nullif(trim(u.raw_user_meta_data ->> 'full_name'), ''), '')
from auth.users u
on conflict (user_id) do nothing;

-- Trigger para nuevos usuarios registrados en Supabase Auth
create or replace function public.handle_new_devhub_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.devhub_profiles (user_id, full_name)
  values (
    new.id,
    coalesce(nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''), '')
  )
  on conflict (user_id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created_devhub on auth.users;
create trigger on_auth_user_created_devhub
  after insert on auth.users
  for each row execute function public.handle_new_devhub_user();

-- 3. Ampliación aditiva de public.devhub_items (sin eliminar datos existentes)
alter table public.devhub_items
  add column if not exists cover_url text not null default '',
  add column if not exists technologies text[] not null default '{}',
  add column if not exists progress integer not null default 0,
  add column if not exists modules jsonb not null default '[]'::jsonb,
  add column if not exists project_stage text not null default 'En desarrollo',
  add column if not exists updated_at timestamptz not null default now();

-- Añadir constraints de dominio de forma idempotente
do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'devhub_items_progress_check' and conrelid = 'public.devhub_items'::regclass
  ) then
    alter table public.devhub_items
      add constraint devhub_items_progress_check check (progress between 0 and 100);
  end if;

  if not exists (
    select 1 from pg_constraint
    where conname = 'devhub_items_project_stage_check' and conrelid = 'public.devhub_items'::regclass
  ) then
    alter table public.devhub_items
      add constraint devhub_items_project_stage_check
      check (project_stage in ('Idea', 'En desarrollo', 'En revisión', 'Producción', 'Archivado'));
  end if;
end $$;

-- 4. Backfill inteligente de registros existentes
update public.devhub_items
set
  progress = case
    when status = 'Completado' and progress = 0 then 100
    when status = 'En progreso' and progress = 0 then 50
    else progress
  end,
  project_stage = case
    when kind = 'project' and status = 'Completado' then 'Producción'
    when kind = 'project' and status = 'Pendiente' then 'Idea'
    else project_stage
  end,
  technologies = case
    when cardinality(technologies) = 0 and category <> 'General' then array[category]
    else technologies
  end,
  updated_at = coalesce(updated_at, created_at, now());

-- 5. Índices y trigger updated_at en devhub_items
create index if not exists devhub_items_user_updated_idx on public.devhub_items(user_id, updated_at desc);
create index if not exists devhub_items_technologies_gin on public.devhub_items using gin(technologies);

drop trigger if exists devhub_items_set_updated_at on public.devhub_items;
create trigger devhub_items_set_updated_at
  before update on public.devhub_items
  for each row execute function public.set_updated_at();

-- 6. Verificación de políticas RLS en devhub_items
alter table public.devhub_items enable row level security;
revoke all on public.devhub_items from anon, authenticated;
grant select, insert, update, delete on public.devhub_items to authenticated;
drop policy if exists "Own items" on public.devhub_items;
create policy "Own items" on public.devhub_items
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

commit;
