-- Run once in a fresh Supabase project's SQL editor, never in the browser.
begin;
create table public.cellio_staff (
 id uuid primary key references auth.users(id) on delete cascade
);
create table public.cellio_builds (
 owner uuid not null references auth.users(id) on delete cascade,
 id uuid not null,
 payload jsonb not null check (jsonb_typeof(payload)='object' and octet_length(payload::text)<=500000),
 updated_at timestamptz not null default now(),
 primary key (owner,id)
);
create table public.cellio_messages (
 id uuid primary key default gen_random_uuid(),
 owner uuid not null references auth.users(id) on delete cascade,
 author uuid not null references auth.users(id) on delete cascade,
 body text not null check (length(trim(body)) between 1 and 1800),
 created_at timestamptz not null default now()
);
create index cellio_msg_owner on public.cellio_messages(owner,created_at desc);
create table public.cellio_posts (
 id uuid primary key default gen_random_uuid(),
 author uuid not null references auth.users(id) on delete cascade,
 topic text not null check (topic in ('Build help','Robotics','Automation','Classroom','Show your build')),
 parent uuid references public.cellio_posts(id) on delete cascade,
 body text not null check(length(trim(body)) between 1 and 1800),
 created_at timestamptz not null default now()
);
create index cellio_topic on public.cellio_posts(topic,created_at desc);
create index cellio_parent on public.cellio_posts(parent);
alter table public.cellio_staff enable row level security;
alter table public.cellio_builds enable row level security;
alter table public.cellio_messages enable row level security;
alter table public.cellio_posts enable row level security;
revoke all on public.cellio_staff, public.cellio_builds, public.cellio_posts, public.cellio_messages from public,anon,authenticated;
grant select on public.cellio_staff, public.cellio_builds, public.cellio_posts, public.cellio_messages to authenticated;
grant insert, update, delete on public.cellio_builds to authenticated;
grant insert(owner,author,body) on public.cellio_messages to authenticated;
grant insert(author,topic,parent,body), delete on public.cellio_posts to authenticated;

create policy own_role on public.cellio_staff for select to authenticated using(id=(select auth.uid()));
create policy own_builds on public.cellio_builds for all to authenticated
 using(owner=(select auth.uid())) with check(owner=(select auth.uid()));
create policy support_read on public.cellio_messages for select to authenticated
 using(owner=(select auth.uid()) or exists(select 1 from public.cellio_staff where id=(select auth.uid())));
create policy support_write on public.cellio_messages for insert to authenticated
 with check(author=(select auth.uid()) and (owner=(select auth.uid()) or exists(select 1 from public.cellio_staff where id=(select auth.uid()))));
create policy member_read on public.cellio_posts for select to authenticated using(true);
create policy member_write on public.cellio_posts for insert to authenticated with check(author=(select auth.uid()));
create policy member_remove on public.cellio_posts for delete to authenticated
 using(author=(select auth.uid()) or exists(select 1 from public.cellio_staff where id=(select auth.uid())));
create function public.cellio_check_reply() returns trigger language plpgsql set search_path='' as $$
begin
 if new.parent is not null and not exists(
 select 1 from public.cellio_posts where id=new.parent and parent is null and topic=new.topic
 ) then raise exception 'Choose an existing discussion in this topic'; end if;
 return new;
end;
$$;
create trigger cellio_limit_threads before insert on public.cellio_posts
 for each row execute function public.cellio_check_reply();
commit;
-- To assign a verified team member, substitute their real Auth Users UUID below in the SQL editor.
-- insert into public.cellio_staff(id) values ('REPLACE_WITH_USER_UUID');
