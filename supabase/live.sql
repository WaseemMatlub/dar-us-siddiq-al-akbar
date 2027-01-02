-- The first part. Approved teachers, admins and kept recordings came later: migrations live_teachers_and_admins and usage_counts_and_admin_overview (counts for the admins' dashboard: st_put, ad_stats) in the project.
-- Live Classes. A teacher goes live inside the app: public (on the page for everybody) or private (only with the code).
-- Only a teacher with a code from the madrasa can go live. Pupils have no account, no camera and no messages; the teacher sees their first name and may let one speak.
-- Picture and sound go straight from the teacher's device to the pupils; what is kept here is only how they find each other, and the recordings (bucket "live", closed).
create table if not exists public.lc_teacher (id uuid primary key default gen_random_uuid(), name text not null, code_hash text not null unique, active boolean not null default true, at timestamptz not null default now());
create table if not exists public.lc_class (id uuid primary key default gen_random_uuid(), teacher uuid not null references public.lc_teacher(id) on delete cascade, kind text not null check (kind in ('public','private')), code text, book text, title text not null, topic text,
  starts_at timestamptz not null default now(), status text not null default 'scheduled' check (status in ('scheduled','live','ended')), run integer not null default 0, host_seen timestamptz, started_at timestamptz, ended_at timestamptz, at timestamptz not null default now(),
  check ((kind = 'private') = (code is not null)));
create index if not exists lc_class_code on public.lc_class(code) where code is not null; create index if not exists lc_class_when on public.lc_class(kind, starts_at desc); create index if not exists lc_class_teacher on public.lc_class(teacher);
create table if not exists public.lc_peer (id uuid primary key default gen_random_uuid(), class uuid not null references public.lc_class(id) on delete cascade, dev text not null, tok text not null, name text not null, offer text not null, answer text, round integer not null default 1, off boolean not null default false, seen timestamptz not null default now(), at timestamptz not null default now(), unique (class, dev));
create table if not exists public.lc_rec (id uuid primary key default gen_random_uuid(), class uuid not null references public.lc_class(id) on delete cascade, n integer not null, path text not null unique, pic boolean not null, secs integer not null, bytes bigint not null, ok boolean not null default false, at timestamptz not null default now());
create index if not exists lc_rec_class on public.lc_rec(class, n);
alter table public.lc_teacher enable row level security; alter table public.lc_class enable row level security; alter table public.lc_peer enable row level security; alter table public.lc_rec enable row level security;
revoke all on public.lc_teacher, public.lc_class, public.lc_peer, public.lc_rec from public, anon, authenticated;
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values ('live', 'live', false, 52428800, array['video/mp4','video/webm','audio/mp4','audio/webm']) on conflict (id) do nothing;

create or replace function public.lc_norm(p text) returns text language sql immutable set search_path to '' as $f$ select upper(regexp_replace(coalesce(p, ''), '[^A-Za-z0-9]', '', 'g')) $f$;
create or replace function public.lc_signs(p_n integer) returns text language plpgsql volatile set search_path to '' as $f$
declare a text := 'BCDFGHJKMNPQRSTVWXYZ23456789'; b bytea := extensions.gen_random_bytes(p_n * 2); c text := ''; begin for i in 0..p_n - 1 loop c := c || substr(a, 1 + (get_byte(b, i * 2) * 256 + get_byte(b, i * 2 + 1)) % 28, 1); end loop; return c; end $f$;
create or replace function public.lc_hash(p text) returns text language sql immutable set search_path to '' as $f$ select encode(sha256(convert_to('siddiq-live-teacher:' || public.lc_norm(p), 'UTF8')), 'hex') $f$;

-- for the owner only (SQL editor): select public.lc_add_teacher('Ustadh …');  gives the code once, it is not kept in the clear
create or replace function public.lc_add_teacher(p_name text) returns text language plpgsql set search_path to '' as $f$
declare k text := public.lc_signs(12); begin insert into public.lc_teacher(name, code_hash) values (btrim(p_name), public.lc_hash(k)); return substr(k,1,4) || '-' || substr(k,5,4) || '-' || substr(k,9,4); end $f$;
create or replace function public.lc_teach(p_code text) returns public.lc_teacher language sql stable set search_path to '' as $f$ select * from public.lc_teacher where code_hash = public.lc_hash(p_code) and active limit 1 $f$;

-- what a class looks like from outside. The code is only shown to the teacher.
create or replace function public.lc_show(c public.lc_class) returns jsonb language sql stable set search_path to '' as $f$
  select jsonb_build_object('id', c.id, 'kind', c.kind, 'book', c.book, 'title', c.title, 'topic', c.topic, 'teacher', (select name from public.lc_teacher where id = c.teacher), 'at', c.starts_at, 'start', c.started_at,
    'status', case when c.status = 'live' and c.host_seen < now() - interval '3 minutes' then 'ended' else c.status end, 'rec', coalesce((select sum(secs) from public.lc_rec r where r.class = c.id and r.ok), 0)) $f$;

create or replace function public.lc_who(p_code text, p_device text) returns jsonb language plpgsql security definer set search_path to '' as $f$
declare t public.lc_teacher; begin if public.com_take(public.com_hash(p_device), 'lc_who', 1, 60) < 1 then return jsonb_build_object('err', 'limit'); end if;
  t := public.lc_teach(p_code); if t.id is null then return jsonb_build_object('err', 'none'); end if; return jsonb_build_object('name', t.name); end $f$;

create or replace function public.lc_list() returns jsonb language sql stable security definer set search_path to '' as $f$
  select coalesce(jsonb_agg(public.lc_show(c) order by c.starts_at desc), '[]') from (select * from public.lc_class c where c.kind = 'public' and ((c.status = 'live' and c.host_seen > now() - interval '3 minutes') or (c.status = 'scheduled' and c.starts_at > now() - interval '2 hours')
    or exists (select 1 from public.lc_rec r where r.class = c.id and r.ok)) order by c.starts_at desc limit 80) c $f$;

create or replace function public.lc_open(p_code text, p_device text) returns jsonb language plpgsql security definer set search_path to '' as $f$
declare k text := public.lc_norm(p_code); begin if public.com_take(public.com_hash(p_device), 'lc_open', 1, 400) < 1 then return jsonb_build_object('err', 'limit'); end if;
  if char_length(k) <> 8 or not exists (select 1 from public.lc_class where code = k) then return jsonb_build_object('err', 'none'); end if;
  return jsonb_build_object('list', (select coalesce(jsonb_agg(public.lc_show(c) order by c.starts_at desc), '[]') from (select * from public.lc_class where code = k order by starts_at desc limit 60) c)); end $f$;

create or replace function public.lc_mine(p_code text) returns jsonb language plpgsql security definer set search_path to '' as $f$
declare t public.lc_teacher := public.lc_teach(p_code); begin if t.id is null then return jsonb_build_object('err', 'none'); end if;
  return jsonb_build_object('name', t.name, 'list', (select coalesce(jsonb_agg(public.lc_show(c) || jsonb_build_object('code', c.code) order by c.starts_at desc), '[]') from (select * from public.lc_class where teacher = t.id order by starts_at desc limit 80) c)); end $f$;

create or replace function public.lc_make(p_code text, p_kind text, p_book text, p_title text, p_topic text, p_at timestamptz, p_group text) returns jsonb language plpgsql security definer set search_path to '' as $f$
declare t public.lc_teacher := public.lc_teach(p_code); n text := public.tc_name(p_title, 120); s text := nullif(btrim(coalesce(p_topic, '')), ''); g text := null; i uuid;
begin if t.id is null then return jsonb_build_object('err', 'none'); end if; if p_kind not in ('public', 'private') then raise exception 'bad kind'; end if;
  if n is null then return jsonb_build_object('err', 'title'); end if; if s is not null then s := public.tc_name(s, 200); if s is null then return jsonb_build_object('err', 'title'); end if; end if;
  if p_book is not null and p_book !~ '^[A-Za-z0-9_-]{1,40}$' then p_book := null; end if;
  if p_at is not null and p_at not between now() - interval '1 hour' and now() + interval '1 year' then return jsonb_build_object('err', 'when'); end if;
  if (select count(*) from public.lc_class where teacher = t.id and at > now() - interval '1 day') >= 30 then return jsonb_build_object('err', 'limit'); end if;
  if p_kind = 'private' then g := public.lc_norm(p_group); if g = '' or not exists (select 1 from public.lc_class where teacher = t.id and code = g) then loop g := public.lc_signs(8); exit when not exists (select 1 from public.lc_class where code = g); end loop; end if; end if;
  insert into public.lc_class(teacher, kind, code, book, title, topic, starts_at) values (t.id, p_kind, g, p_book, n, s, coalesce(p_at, now())) returning id into i; return jsonb_build_object('id', i, 'code', g); end $f$;

-- start (again, when the teacher's page was closed): everybody who was in joins anew by himself
create or replace function public.lc_act(p_code text, p_id uuid, p_act text) returns jsonb language plpgsql security definer set search_path to '' as $f$
declare t public.lc_teacher := public.lc_teach(p_code); c public.lc_class;
begin select * into c from public.lc_class where id = p_id and teacher = t.id for update; if not found then return jsonb_build_object('err', 'none'); end if;
  if p_act = 'start' then if c.status = 'ended' then return jsonb_build_object('err', 'ended'); end if; delete from public.lc_peer where class = c.id;
    update public.lc_class set status = 'live', run = run + 1, host_seen = now(), started_at = coalesce(started_at, now()), starts_at = case when status = 'scheduled' then now() else starts_at end where id = c.id;
  elsif p_act = 'end' then update public.lc_class set status = 'ended', ended_at = now() where id = c.id; delete from public.lc_peer where class = c.id;
  elsif p_act = 'cancel' then if c.status <> 'scheduled' then return jsonb_build_object('err', 'ended'); end if; delete from public.lc_class where id = c.id;
  else raise exception 'bad action'; end if; return jsonb_build_object('ok', true); end $f$;

-- the teacher's device, every two seconds: gives the answers, gets who is new and who is in
create or replace function public.lc_host(p_code text, p_id uuid, p_do jsonb default '[]') returns jsonb language plpgsql security definer set search_path to '' as $f$
declare t public.lc_teacher := public.lc_teach(p_code); x jsonb;
begin update public.lc_class set host_seen = now() where id = p_id and teacher = t.id and status = 'live'; if not found then return jsonb_build_object('err', 'none'); end if;
  if jsonb_typeof(p_do) <> 'array' or jsonb_array_length(p_do) > 60 or length(p_do::text) > 900000 then raise exception 'bad data'; end if;
  for x in select * from jsonb_array_elements(p_do) loop
    if x ? 'a' then update public.lc_peer set answer = left(x->>'a', 30000) where id = (x->>'p')::uuid and class = p_id and round = (x->>'r')::int; elsif x ? 'x' then update public.lc_peer set off = true where id = (x->>'p')::uuid and class = p_id; end if; end loop;
  return jsonb_build_object('peers', (select coalesce(jsonb_agg(jsonb_build_object('p', p.id, 'n', p.name, 'r', p.round) || case when p.answer is null then jsonb_build_object('o', p.offer) else '{}'::jsonb end order by p.at), '[]') from public.lc_peer p where p.class = p_id and not p.off and p.seen > now() - interval '50 seconds')); end $f$;

create or replace function public.lc_join(p_id uuid, p_code text, p_name text, p_device text, p_offer text) returns jsonb language plpgsql security definer set search_path to '' as $f$
declare d text := public.com_hash(p_device); c public.lc_class; n text := public.tc_name(p_name, 30); tk text := encode(extensions.gen_random_bytes(24), 'hex'); q public.lc_peer;
begin select * into c from public.lc_class where id = p_id; if not found or (c.kind = 'private' and c.code <> public.lc_norm(p_code)) then return jsonb_build_object('err', 'none'); end if;
  if c.status <> 'live' or c.host_seen < now() - interval '3 minutes' then return jsonb_build_object('err', 'over'); end if; if n is null then return jsonb_build_object('err', 'name'); end if;
  if coalesce(length(p_offer), 0) not between 200 and 30000 or p_offer not like 'v=0%' then raise exception 'bad data'; end if; if public.com_take(d, 'lc_join', 1, 300) < 1 then return jsonb_build_object('err', 'limit'); end if;
  select * into q from public.lc_peer where class = c.id and dev = d; if q.off then return jsonb_build_object('err', 'off'); end if;
  if (select count(*) from public.lc_peer where class = c.id and dev <> d and not off and seen > now() - interval '50 seconds') >= 25 then return jsonb_build_object('err', 'full'); end if;
  insert into public.lc_peer(class, dev, tok, name, offer) values (c.id, d, public.com_hash(tk), n, p_offer) on conflict (class, dev) do update set tok = excluded.tok, name = excluded.name, offer = excluded.offer, answer = null, round = public.lc_peer.round + 1, seen = now() returning * into q;
  return jsonb_build_object('p', q.id, 't', tk); end $f$;

-- the pupil's device: every second until the teacher has answered, afterwards every fifteen seconds
create or replace function public.lc_here(p_peer uuid, p_tok text) returns jsonb language plpgsql security definer set search_path to '' as $f$
declare q public.lc_peer; begin update public.lc_peer set seen = now() where id = p_peer and tok = public.com_hash(p_tok) returning * into q; if not found then return jsonb_build_object('err', 'gone'); end if; if q.off then return jsonb_build_object('err', 'off'); end if;
  return jsonb_build_object('a', q.answer); end $f$;
create or replace function public.lc_bye(p_peer uuid, p_tok text) returns text language plpgsql security definer set search_path to '' as $f$ begin delete from public.lc_peer where id = p_peer and tok = public.com_hash(p_tok) and not off; return 'ok'; end $f$;

-- for the server's own function only (recordings)
create or replace function public.lc_gate(p_id uuid, p_teacher text, p_group text) returns text language sql stable set search_path to '' as $f$
  select case when p_teacher is not null and c.teacher = (public.lc_teach(p_teacher)).id then 'teacher' when c.kind = 'public' or c.code = public.lc_norm(p_group) then 'watch' end from public.lc_class c where c.id = p_id $f$;

create or replace function public.lc_tidy() returns void language sql set search_path to '' as $f$
  update public.lc_class set status = 'ended', ended_at = host_seen where status = 'live' and host_seen < now() - interval '1 hour'; delete from public.lc_peer where seen < now() - interval '6 hours';
  delete from public.lc_class c where ((c.status = 'ended' and c.ended_at < now() - interval '30 days') or (c.status = 'scheduled' and c.starts_at < now() - interval '30 days')) and not exists (select 1 from public.lc_rec r where r.class = c.id); $f$;

revoke all on function public.lc_norm(text), public.lc_signs(integer), public.lc_hash(text), public.lc_add_teacher(text), public.lc_teach(text), public.lc_show(public.lc_class), public.lc_tidy(), public.lc_gate(uuid,text,text) from public, anon, authenticated;
grant execute on function public.lc_gate(uuid,text,text), public.lc_teach(text), public.lc_hash(text), public.lc_norm(text) to service_role; grant select, insert, update, delete on public.lc_class, public.lc_rec to service_role; grant select on public.lc_teacher to service_role;
revoke all on function public.lc_who(text,text), public.lc_list(), public.lc_open(text,text), public.lc_mine(text), public.lc_make(text,text,text,text,text,timestamptz,text), public.lc_act(text,uuid,text), public.lc_host(text,uuid,jsonb), public.lc_join(uuid,text,text,text,text), public.lc_here(uuid,text), public.lc_bye(uuid,text) from public;
grant execute on function public.lc_who(text,text), public.lc_list(), public.lc_open(text,text), public.lc_mine(text), public.lc_make(text,text,text,text,text,timestamptz,text), public.lc_act(text,uuid,text), public.lc_host(text,uuid,jsonb), public.lc_join(uuid,text,text,text,text), public.lc_here(uuid,text), public.lc_bye(uuid,text) to anon, authenticated;
do $$ begin if exists (select 1 from pg_extension where extname = 'pg_cron') then perform cron.schedule('live-tidy', '13 * * * *', 'select public.lc_tidy()'); end if; end $$;
