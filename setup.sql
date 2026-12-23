-- Run once in Supabase: SQL Editor
create table public.lessons (
  id bigint generated always as identity primary key,
  position int not null,
  title text not null,
  file text not null
);
alter table public.lessons enable row level security;
create policy "logged in can read lessons" on public.lessons
  for select to authenticated using (true);
