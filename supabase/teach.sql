-- My Classes (For Teachers).
-- What a teacher writes down (pupils' names, register, fees) is locked on his own device before it is kept here (tc_vault): the server can't read it.
-- Pupils who join a class with its code share how far they have learnt, and get the homework (tc_class, tc_pupil). No messages, no free text between them.
create table if not exists public.tc_vault (id uuid primary key, key_hash text not null, data text not null, rev integer not null default 1, at timestamptz not null default now(), seen timestamptz not null default now());
create table if not exists public.tc_class (id uuid primary key, code text not null unique, key_hash text not null, name text not null, teacher text not null, hw jsonb not null default '[]', at timestamptz not null default now(), seen timestamptz not null default now());
create table if not exists public.tc_pupil (id uuid primary key default gen_random_uuid(), class uuid not null references public.tc_class(id) on delete cascade, tok text not null, dev text not null, name text not null, data jsonb not null default '{}', at timestamptz not null default now(), seen timestamptz not null default now(), unique (class, dev));
alter table public.tc_vault enable row level security; alter table public.tc_class enable row level security; alter table public.tc_pupil enable row level security;
revoke all on public.tc_vault, public.tc_class, public.tc_pupil from public, anon, authenticated;

create or replace function public.tc_name(p text, p_max integer) returns text language plpgsql stable set search_path to '' as $f$
declare n text := btrim(regexp_replace(coalesce(p, ''), '\s+', ' ', 'g'));
begin if char_length(n) not between 1 and p_max or n ~ '[<>{}\\]' or n !~ '[[:alnum:]]' or public.mj_check(n) > 0 then return null; end if; return n; end $f$;

-- six signs without vowels, so that no word can come out of it
create or replace function public.tc_code() returns text language plpgsql volatile set search_path to '' as $f$
declare a text := 'BCDFGHJKMNPQRSTVWXYZ23456789'; c text; begin for i in 1..60 loop c := ''; for j in 1..6 loop c := c || substr(a, 1 + floor(random() * 28)::int, 1); end loop; if not exists (select 1 from public.tc_class where code = c) then return c; end if; end loop; return null; end $f$;

create or replace function public.tc_hw(p jsonb) returns boolean language sql immutable set search_path to '' as $f$
  select jsonb_typeof(p) = 'array' and jsonb_array_length(p) <= 8 and length(p::text) <= 3000 and not exists (select 1 from jsonb_array_elements(p) x where jsonb_typeof(x) <> 'object' or coalesce(x->>'i', '') !~ '^[a-z0-9]{4,16}$' or coalesce(x->>'d', '') !~ '^(\d{4}-\d\d-\d\d)?$'
    or jsonb_typeof(x->'l') is distinct from 'array' or jsonb_array_length(x->'l') not between 1 and 12 or exists (select 1 from jsonb_array_elements_text(x->'l') t where t !~ '^[a-z0-9_]{2,24}$'));
$f$;

-- the teacher opens a class (his device makes the id and the key, so nothing is lost when the answer doesn't arrive)
create or replace function public.tc_open(p_device text, p_id uuid, p_key text, p_name text, p_teacher text) returns jsonb language plpgsql security definer set search_path to '' as $f$
declare h text := public.com_hash(p_key); c public.tc_class; n text := public.tc_name(p_name, 40); t text := public.tc_name(p_teacher, 40); k text;
begin
  select * into c from public.tc_class where id = p_id; if found then if c.key_hash <> h then raise exception 'bad code'; end if; return jsonb_build_object('code', c.code); end if;
  if n is null or t is null then return jsonb_build_object('err', 'name'); end if;
  if public.com_take(public.com_hash(p_device), 'tc_open', 1, 12) < 1 then return jsonb_build_object('err', 'limit'); end if;
  k := public.tc_code(); if k is null then return jsonb_build_object('err', 'busy'); end if;
  insert into public.tc_class(id, code, key_hash, name, teacher) values (p_id, k, h, n, t); return jsonb_build_object('code', k);
end $f$;

create or replace function public.tc_set(p_id uuid, p_key text, p_name text, p_teacher text, p_hw jsonb) returns text language plpgsql security definer set search_path to '' as $f$
declare n text := public.tc_name(p_name, 40); t text := public.tc_name(p_teacher, 40);
begin if n is null or t is null then return 'name'; end if; if p_hw is not null and not public.tc_hw(p_hw) then raise exception 'bad homework'; end if;
  update public.tc_class set name = n, teacher = t, hw = coalesce(p_hw, hw), seen = now() where id = p_id and key_hash = public.com_hash(p_key); if not found then return 'none'; end if; return 'ok'; end $f$;

create or replace function public.tc_list(p_id uuid, p_key text) returns jsonb language plpgsql security definer set search_path to '' as $f$
declare c public.tc_class;
begin select * into c from public.tc_class where id = p_id and key_hash = public.com_hash(p_key); if not found then return jsonb_build_object('err', 'none'); end if;
  if c.seen < now() - interval '1 hour' then update public.tc_class set seen = now() where id = c.id; end if;
  return jsonb_build_object('code', c.code, 'name', c.name, 'teacher', c.teacher, 'hw', c.hw, 'pupils', coalesce((select jsonb_agg(jsonb_build_array(p.id, p.name, p.data, extract(epoch from p.seen)::bigint, extract(epoch from p.at)::bigint) order by lower(p.name), p.at) from public.tc_pupil p where p.class = c.id), '[]'::jsonb)); end $f$;

-- out: a pupil leaves the class; code: a new code (the old one stops working); close: the class is deleted with everything the pupils shared
create or replace function public.tc_act(p_id uuid, p_key text, p_act text, p_pupil uuid default null) returns jsonb language plpgsql security definer set search_path to '' as $f$
declare c public.tc_class; k text;
begin select * into c from public.tc_class where id = p_id and key_hash = public.com_hash(p_key); if not found then return jsonb_build_object('err', 'none'); end if;
  if p_act = 'out' then delete from public.tc_pupil where id = p_pupil and class = c.id;
  elsif p_act = 'code' then k := public.tc_code(); if k is null then return jsonb_build_object('err', 'busy'); end if; update public.tc_class set code = k where id = c.id; return jsonb_build_object('code', k);
  elsif p_act = 'close' then delete from public.tc_class where id = c.id;
  else raise exception 'bad action'; end if; return jsonb_build_object('ok', true); end $f$;

-- the pupil: looks at a code, joins with a first name, sends how far he is and gets the homework, leaves
create or replace function public.tc_look(p_code text, p_device text) returns jsonb language plpgsql security definer set search_path to '' as $f$
declare c public.tc_class;
begin if public.com_take(public.com_hash(p_device), 'tc_look', 1, 40) < 1 then return jsonb_build_object('err', 'limit'); end if;
  select * into c from public.tc_class where code = upper(regexp_replace(coalesce(p_code, ''), '[^A-Za-z0-9]', '', 'g')); if not found then return jsonb_build_object('err', 'none'); end if; return jsonb_build_object('name', c.name, 'teacher', c.teacher); end $f$;

create or replace function public.tc_join(p_code text, p_name text, p_device text) returns jsonb language plpgsql security definer set search_path to '' as $f$
declare d text := public.com_hash(p_device); c public.tc_class; n text := public.tc_name(p_name, 30); tk text := replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', ''); k uuid;
begin
  select * into c from public.tc_class where code = upper(regexp_replace(coalesce(p_code, ''), '[^A-Za-z0-9]', '', 'g')); if not found then return jsonb_build_object('err', 'none'); end if;
  if n is null then return jsonb_build_object('err', 'name'); end if; if public.com_take(d, 'tc_join', 1, 20) < 1 then return jsonb_build_object('err', 'limit'); end if;
  if (select count(*) from public.tc_pupil where class = c.id and dev <> d) >= 80 then return jsonb_build_object('err', 'full'); end if;
  insert into public.tc_pupil(class, tok, dev, name) values (c.id, public.com_hash(tk), d, n) on conflict (class, dev) do update set tok = excluded.tok, name = excluded.name, seen = now() returning id into k;
  return jsonb_build_object('class', c.id, 'pupil', k, 'token', tk, 'name', c.name, 'teacher', c.teacher, 'hw', c.hw); end $f$;

create or replace function public.tc_put(p_class uuid, p_pupil uuid, p_token text, p_data jsonb) returns jsonb language plpgsql security definer set search_path to '' as $f$
declare c public.tc_class;
begin if jsonb_typeof(p_data) is distinct from 'object' or length(p_data::text) > 6000 then raise exception 'bad data'; end if;
  update public.tc_pupil set data = p_data, seen = now() where id = p_pupil and class = p_class and tok = public.com_hash(p_token); if not found then return jsonb_build_object('err', 'gone'); end if;
  select * into c from public.tc_class where id = p_class; return jsonb_build_object('name', c.name, 'teacher', c.teacher, 'hw', c.hw); end $f$;

create or replace function public.tc_leave(p_class uuid, p_pupil uuid, p_token text) returns text language plpgsql security definer set search_path to '' as $f$
begin delete from public.tc_pupil where id = p_pupil and class = p_class and tok = public.com_hash(p_token); return 'ok'; end $f$;

-- the teacher's own book, locked on his device. p_rev: the edition his device knows; when another device was quicker he gets the newer one back and puts the two together
create or replace function public.tc_keep(p_device text, p_id uuid, p_key text, p_rev integer, p_data text) returns jsonb language plpgsql security definer set search_path to '' as $f$
declare h text := public.com_hash(p_key); v public.tc_vault;
begin if coalesce(char_length(p_data), 0) not between 20 and 600000 or p_data !~ '^[A-Za-z0-9+/=.]+$' then raise exception 'bad data'; end if;
  select * into v from public.tc_vault where id = p_id for update;
  if not found then if public.com_take(public.com_hash(p_device), 'tc_keep', 1, 6) < 1 then return jsonb_build_object('err', 'limit'); end if; insert into public.tc_vault(id, key_hash, data) values (p_id, h, p_data); return jsonb_build_object('rev', 1); end if;
  if v.key_hash <> h then raise exception 'bad code'; end if; if v.rev <> coalesce(p_rev, 0) then return jsonb_build_object('err', 'old', 'rev', v.rev, 'data', v.data); end if;
  update public.tc_vault set data = p_data, rev = v.rev + 1, seen = now() where id = p_id; return jsonb_build_object('rev', v.rev + 1); end $f$;

create or replace function public.tc_fetch(p_id uuid, p_key text, p_rev integer default 0) returns jsonb language plpgsql security definer set search_path to '' as $f$
declare v public.tc_vault;
begin select * into v from public.tc_vault where id = p_id and key_hash = public.com_hash(p_key); if not found then return jsonb_build_object('err', 'none'); end if; if v.seen < now() - interval '1 day' then update public.tc_vault set seen = now() where id = p_id; end if;
  return case when v.rev = p_rev then jsonb_build_object('rev', v.rev) else jsonb_build_object('rev', v.rev, 'data', v.data) end; end $f$;

create or replace function public.tc_drop(p_id uuid, p_key text) returns text language plpgsql security definer set search_path to '' as $f$
begin delete from public.tc_vault where id = p_id and key_hash = public.com_hash(p_key); return 'ok'; end $f$;

-- once a day: what nobody has opened for a long time is deleted
create or replace function public.tc_tidy() returns void language sql set search_path to '' as $f$
  delete from public.tc_pupil where seen < now() - interval '400 days'; delete from public.tc_class where seen < now() - interval '400 days'; delete from public.tc_vault where seen < now() - interval '800 days';
$f$;

revoke all on function public.tc_name(text,integer), public.tc_code(), public.tc_hw(jsonb), public.tc_tidy() from public, anon, authenticated;
revoke all on function public.tc_open(text,uuid,text,text,text), public.tc_set(uuid,text,text,text,jsonb), public.tc_list(uuid,text), public.tc_act(uuid,text,text,uuid), public.tc_look(text,text), public.tc_join(text,text,text), public.tc_put(uuid,uuid,text,jsonb), public.tc_leave(uuid,uuid,text), public.tc_keep(text,uuid,text,integer,text), public.tc_fetch(uuid,text,integer), public.tc_drop(uuid,text) from public;
grant execute on function public.tc_open(text,uuid,text,text,text), public.tc_set(uuid,text,text,text,jsonb), public.tc_list(uuid,text), public.tc_act(uuid,text,text,uuid), public.tc_look(text,text), public.tc_join(text,text,text), public.tc_put(uuid,uuid,text,jsonb), public.tc_leave(uuid,uuid,text), public.tc_keep(text,uuid,text,integer,text), public.tc_fetch(uuid,text,integer), public.tc_drop(uuid,text) to anon, authenticated;

do $$ begin if exists (select 1 from pg_extension where extname = 'pg_cron') then perform cron.schedule('classes-tidy', '43 3 * * *', 'select public.tc_tidy()'); end if; end $$;
