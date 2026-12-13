-- DevHub Studio — Powered by Skyfall
-- Esquema completo para instalación limpia en Supabase SQL Editor.
-- Si ya tienes la tabla devhub_items previa, ejecuta en su lugar:
-- supabase/migrations/20261213_skyfall_upgrade.sql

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

create table if not exists public.devhub_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  kind text not null check (kind in ('resource', 'project')),
  title text not null check (length(trim(title)) between 1 and 120),
  url text not null default '',
  cover_url text not null default '',
  category text not null default 'General',
  type text not null default 'Documentación',
  status text not null default 'Pendiente' check (status in ('Pendiente', 'En progreso', 'Completado')),
  project_stage text not null default 'En desarrollo' check (project_stage in ('Idea', 'En desarrollo', 'En revisión', 'Producción', 'Archivado')),
  technologies text[] not null default '{}',
  progress integer not null default 0 check (progress between 0 and 100),
  modules jsonb not null default '[]'::jsonb,
  favorite boolean not null default false,
  notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists devhub_items_user_id_idx on public.devhub_items(user_id);
create index if not exists devhub_items_user_updated_idx on public.devhub_items(user_id, updated_at desc);
create index if not exists devhub_items_technologies_gin on public.devhub_items using gin(technologies);

drop trigger if exists devhub_profiles_set_updated_at on public.devhub_profiles;
create trigger devhub_profiles_set_updated_at
  before update on public.devhub_profiles
  for each row execute function public.set_updated_at();

drop trigger if exists devhub_items_set_updated_at on public.devhub_items;
create trigger devhub_items_set_updated_at
  before update on public.devhub_items
  for each row execute function public.set_updated_at();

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
   left(coalesce(nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''), ''), 120)
  )
  on conflict (user_id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created_devhub on auth.users;
create trigger on_auth_user_created_devhub
  after insert on auth.users
  for each row execute function public.handle_new_devhub_user();

alter table public.devhub_profiles enable row level security;
revoke all on public.devhub_profiles from anon, authenticated;
grant select, insert, update on public.devhub_profiles to authenticated;
drop policy if exists "Own profile" on public.devhub_profiles;
create policy "Own profile" on public.devhub_profiles
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

alter table public.devhub_items enable row level security;
revoke all on public.devhub_items from anon, authenticated;
grant select, insert, update, delete on public.devhub_items to authenticated;
drop policy if exists "Own items" on public.devhub_items;
create policy "Own items" on public.devhub_items
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
  
-- Seguridad adicional de funciones internas
revoke execute on function public.handle_new_devhub_user()
from public, anon, authenticated;

revoke execute on function public.set_updated_at()
from public, anon, authenticated;