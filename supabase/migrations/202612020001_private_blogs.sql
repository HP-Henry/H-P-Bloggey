-- Enable this migration in Supabase SQL Editor (or apply with Supabase CLI).
create extension if not exists pgcrypto with schema extensions;

create table if not exists public.blogs (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 100),
  description text not null default '' check (char_length(description) <= 500),
  visibility text not null default 'public' check (visibility in ('public','private')),
  password_hash text,
  created_at timestamptz not null default now(),
  constraint private_blog_password_check check ((visibility='private' and password_hash is not null) or (visibility='public' and password_hash is null))
);
create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  blog_id uuid not null references public.blogs(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 160),
  body text not null check (char_length(body) between 1 and 20000),
  created_at timestamptz not null default now()
);
create index if not exists blogs_created_at_idx on public.blogs(created_at desc);
create index if not exists posts_blog_created_idx on public.posts(blog_id,created_at desc);

alter table public.blogs enable row level security;
alter table public.posts enable row level security;
revoke all on public.blogs,public.posts from anon,authenticated;
grant select on public.blogs to authenticated,anon;
grant select,insert,delete on public.posts to authenticated;

-- Authenticated members can discover private blog metadata, but never read its posts without unlock.
drop policy if exists "blogs readable metadata" on public.blogs;
create policy "blogs readable metadata" on public.blogs for select using (visibility='public' or auth.uid() is not null);
drop policy if exists "posts readable public or owner" on public.posts;
create policy "posts readable public or owner" on public.posts for select using (
  exists(select 1 from public.blogs b where b.id=blog_id and (b.visibility='public' or b.owner_id=auth.uid()))
);
drop policy if exists "verified owners write posts" on public.posts;
create policy "verified owners write posts" on public.posts for insert to authenticated with check (
  auth.jwt()->>'email_verified'='true' and exists(select 1 from public.blogs b where b.id=blog_id and b.owner_id=auth.uid())
);

create or replace function public.create_blog(p_title text,p_description text,p_visibility text,p_password text default null)
returns uuid language plpgsql security definer set search_path=public,extensions,pg_temp as $$
declare new_id uuid;
begin
  if auth.uid() is null or auth.jwt()->>'email_verified'<>'true' then raise exception 'Verified email required'; end if;
  if p_visibility not in ('public','private') then raise exception 'Invalid visibility'; end if;
  if char_length(trim(p_title)) not between 1 and 100 then raise exception 'Title must be 1-100 characters'; end if;
  if char_length(coalesce(p_description,''))>500 then raise exception 'Description is too long'; end if;
  if p_visibility='private' and char_length(coalesce(p_password,''))<8 then raise exception 'Private blog password must contain at least 8 characters'; end if;
  insert into public.blogs(owner_id,title,description,visibility,password_hash)
  values(auth.uid(),trim(p_title),coalesce(p_description,''),p_visibility,case when p_visibility='private' then extensions.crypt(p_password,extensions.gen_salt('bf')) else null end)
  returning id into new_id;
  return new_id;
end $$;
revoke all on function public.create_blog(text,text,text,text) from public,anon;
grant execute on function public.create_blog(text,text,text,text) to authenticated;

create or replace function public.unlock_private_blog(p_blog_id uuid,p_password text)
returns jsonb language plpgsql security definer set search_path=public,extensions,pg_temp as $$
declare result jsonb;
begin
  if auth.uid() is null then raise exception 'Sign in required'; end if;
  select jsonb_build_object('posts',coalesce((select jsonb_agg(jsonb_build_object('id',p.id,'blog_id',p.blog_id,'title',p.title,'body',p.body,'created_at',p.created_at) order by p.created_at desc) from public.posts p where p.blog_id=b.id),'[]'::jsonb))
    into result from public.blogs b where b.id=p_blog_id and b.visibility='private' and extensions.crypt(coalesce(p_password,''),b.password_hash)=b.password_hash;
  if result is null then raise exception 'Private blog password is incorrect'; end if;
  return result;
end $$;
revoke all on function public.unlock_private_blog(uuid,text) from public,anon;
grant execute on function public.unlock_private_blog(uuid,text) to authenticated;

-- Browsers must never read hashes. Remove them from public select using a safe view,
-- and expose only non-secret fields to clients via grants/views in the next patch.
