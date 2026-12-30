-- Jalankan di Supabase SQL Editor. Buat akun editor dari Authentication > Users.
create table if not exists public.posts (
  slug text primary key,
  title text not null,
  excerpt text not null,
  body text not null,
  date date not null default current_date,
  author text not null default 'Atmanara',
  category text not null default 'Retret',
  read_time text not null default '5 menit',
  published boolean not null default false,
  updated_at timestamptz not null default now()
);
alter table public.posts add column if not exists body text not null default '';
alter table public.posts add column if not exists read_count bigint not null default 0;
alter table public.posts enable row level security;
drop policy if exists "Published posts are public" on public.posts;
create policy "Published posts are public" on public.posts for select using (published = true);
drop policy if exists "Authenticated editors manage posts" on public.posts;
drop policy if exists "Editors manage posts" on public.posts;
create policy "Editors manage posts" on public.posts for all to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'editor')
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'editor');
grant select on public.posts to anon;
grant select, insert, update, delete on public.posts to authenticated;

create or replace function public.record_post_read(post_slug text)
returns void language plpgsql security definer set search_path = public as $$
begin
  update public.posts set read_count = read_count + 1
  where slug = post_slug and published = true;
end;
$$;
revoke all on function public.record_post_read(text) from public;
grant execute on function public.record_post_read(text) to anon, authenticated;
