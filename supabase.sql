begin;
create table if not exists public.arena_progress (
 user_id uuid primary key references auth.users(id) on delete cascade,
 progress jsonb not null default '{}'::jsonb check (jsonb_typeof(progress)='object' and octet_length(progress::text)<200000),
 updated_at timestamptz not null default now()
);
alter table public.arena_progress enable row level security;
revoke all on public.arena_progress from anon, authenticated;
grant select,insert,update on public.arena_progress to authenticated;
drop policy if exists arena_read_own on public.arena_progress;
create policy arena_read_own on public.arena_progress for select to authenticated using (auth.uid()=user_id);
drop policy if exists arena_insert_own on public.arena_progress;
create policy arena_insert_own on public.arena_progress for insert to authenticated with check (auth.uid()=user_id);
drop policy if exists arena_update_own on public.arena_progress;
create policy arena_update_own on public.arena_progress for update to authenticated using (auth.uid()=user_id) with check (auth.uid()=user_id);
create table if not exists public.arena_content (
 id text primary key, kind text not null check (kind in ('question','character','place','event','book','achievement','campaign','mode')),
 payload jsonb not null, reference text, reviewed boolean not null default false
);
alter table public.arena_content enable row level security;
revoke all on public.arena_content from anon,authenticated;
grant select on public.arena_content to anon,authenticated;
drop policy if exists arena_reviewed_content on public.arena_content;
create policy arena_reviewed_content on public.arena_content for select to anon,authenticated using (reviewed);
commit;
