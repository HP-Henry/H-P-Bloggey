-- Add after 202612020001_private_blogs.sql in Supabase SQL Editor.
-- Correct email-confirmation checks; Supabase's email_verified JWT claim is not universal.
create or replace function public.is_verified_user()
returns boolean language sql stable security definer set search_path=public,auth,pg_temp as $$
  select exists(select 1 from auth.users u where u.id=auth.uid() and u.email_confirmed_at is not null)
$$;
revoke all on function public.is_verified_user() from public,anon;
grant execute on function public.is_verified_user() to authenticated;

alter table public.blogs add column if not exists category text not null default 'Other';
alter table public.blogs drop constraint if exists blogs_category_check;
alter table public.blogs add constraint blogs_category_check check (category in ('Personal','Writing','Learning','Technology','Arts','Lifestyle','Community','Other'));

-- Do not let clients select the password hash column, even though the UI never requests it.
revoke select on public.blogs from anon,authenticated;
grant select(id,owner_id,title,description,category,visibility,created_at) on public.blogs to anon,authenticated;

create table if not exists public.likes(
  blog_id uuid not null references public.blogs(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key(blog_id,user_id)
);
create table if not exists public.favorites(
  blog_id uuid not null references public.blogs(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key(blog_id,user_id)
);
alter table public.likes enable row level security;
alter table public.favorites enable row level security;
revoke all on public.likes,public.favorites from anon,authenticated;
grant select on public.likes to anon,authenticated;
grant insert,delete on public.likes to authenticated;
grant select,insert,delete on public.favorites to authenticated;
drop policy if exists "likes public count" on public.likes;
create policy "likes public count" on public.likes for select using(true);
drop policy if exists "verified members like" on public.likes;
create policy "verified members like" on public.likes for insert to authenticated with check(user_id=auth.uid() and public.is_verified_user());
drop policy if exists "members remove own likes" on public.likes;
create policy "members remove own likes" on public.likes for delete to authenticated using(user_id=auth.uid());
drop policy if exists "members read own favorites" on public.favorites;
create policy "members read own favorites" on public.favorites for select to authenticated using(user_id=auth.uid());
drop policy if exists "verified members save favorites" on public.favorites;
create policy "verified members save favorites" on public.favorites for insert to authenticated with check(user_id=auth.uid() and public.is_verified_user());
drop policy if exists "members remove own favorites" on public.favorites;
create policy "members remove own favorites" on public.favorites for delete to authenticated using(user_id=auth.uid());

create or replace function public.create_blog(p_title text,p_description text,p_visibility text,p_password text default null,p_category text default 'Other')
returns uuid language plpgsql security definer set search_path=public,extensions,pg_temp as $$
declare new_id uuid;
begin
  if auth.uid() is null or not public.is_verified_user() then raise exception 'Verified email required'; end if;
  if p_visibility not in ('public','private') then raise exception 'Invalid visibility'; end if;
  if p_category not in ('Personal','Writing','Learning','Technology','Arts','Lifestyle','Community','Other') then raise exception 'Invalid category'; end if;
  if char_length(trim(p_title)) not between 1 and 100 then raise exception 'Title must be 1-100 characters'; end if;
  if char_length(coalesce(p_description,''))>500 then raise exception 'Description is too long'; end if;
  if p_visibility='private' and char_length(coalesce(p_password,''))<8 then raise exception 'Private blog password must contain at least 8 characters'; end if;
  insert into public.blogs(owner_id,title,description,category,visibility,password_hash)
  values(auth.uid(),trim(p_title),coalesce(p_description,''),p_category,p_visibility,case when p_visibility='private' then extensions.crypt(p_password,extensions.gen_salt('bf')) else null end)
  returning id into new_id;
  return new_id;
end $$;
revoke all on function public.create_blog(text,text,text,text,text) from public,anon;
grant execute on function public.create_blog(text,text,text,text,text) to authenticated;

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

create or replace function public.create_blog(p_title text,p_description text,p_visibility text,p_password text default null,p_category text default 'Other')
returns uuid language plpgsql security definer set search_path=public,extensions,pg_temp as $$
declare new_id uuid;
begin
  if auth.uid() is null or not public.is_verified_user() then raise exception 'Verified email required'; end if;
  if p_visibility not in ('public','private') then raise exception 'Invalid visibility'; end if;
  if p_category not in ('Personal','Writing','Learning','Technology','Arts','Lifestyle','Community','Other') then raise exception 'Invalid category'; end if;
  if char_length(trim(p_title)) not between 1 and 100 then raise exception 'Title must be 1-100 characters'; end if;
  if char_length(coalesce(p_description,''))>500 then raise exception 'Description is too long'; end if;
  if p_visibility='private' and char_length(coalesce(p_password,''))<8 then raise exception 'Private blog password must contain at least 8 characters'; end if;
  insert into public.blogs(owner_id,title,description,category,visibility,password_hash)
  values(auth.uid(),trim(p_title),coalesce(p_description,''),p_category,p_visibility,case when p_visibility='private' then extensions.crypt(p_password,extensions.gen_salt('bf')) else null end)
  returning id into new_id;
  return new_id;
end $$;
revoke all on function public.create_blog(text,text,text,text,text) from public,anon;
grant execute on function public.create_blog(text,text,text,text,text) to authenticated;
