-- The Majlis: circles by subject, public posts with upvotes and branching replies. There are no private messages and no downvotes, on purpose.
-- Applied to the project as the migrations majlis_tables, majlis_functions_read, majlis_functions_write, majlis_circles and majlis_mine; this file is where they end up.
-- The filter's words are kept only in the database (majlis_words), not here. All tables have RLS on and no policies; the app reaches them only through these functions,
-- and every function that writes checks the person's secret code (pf_auth). Rules kept here, not in the app:
--   words are checked first (mj_check): links, phone numbers, emails, other apps and bad language are refused; touchy words wait for a moderator;
--   pictures always wait for a moderator; three people reporting a post hides it until a moderator has looked; daily limits for everyone.
create table public.posts (
  id bigint generated always as identity primary key, pid uuid not null references public.profiles(id) on delete cascade,
  topic text not null check (topic in ('quran','hadith','fiqh','aqeedah','seerah','tasawwuf','arabic','life','family','new','books','meme')),
  kind text not null check (kind in ('share','ask','discuss','day')),
  title text not null default '' check (char_length(title) <= 120), body text not null default '' check (char_length(body) <= 2000), src text check (char_length(src) <= 120),
  ref text check (ref ~ '^[a-z]{1,4}:[A-Za-z0-9_|.:-]{1,60}$'), poll text[] check (poll is null or array_length(poll,1) between 2 and 4),
  pic boolean not null default false, state smallint not null default 1 check (state in (0,1,2)), checked boolean not null default false,
  n_react integer not null default 0, n_reply integer not null default 0, at timestamptz not null default now());
create index posts_feed on public.posts(state, id desc); create index posts_topic on public.posts(topic, state, id desc); create index posts_pid on public.posts(pid, id desc);
create unique index posts_day on public.posts(ref) where kind = 'day';
create table public.post_pics (post bigint primary key references public.posts(id) on delete cascade, pic text not null check (char_length(pic) <= 150000 and pic ~ '^data:image/(webp|jpeg);base64,[A-Za-z0-9+/=]+$'));
create table public.post_replies (id bigint generated always as identity primary key, post bigint not null references public.posts(id) on delete cascade, parent bigint references public.post_replies(id) on delete cascade, pid uuid not null references public.profiles(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 1000), state smallint not null default 1 check (state in (0,1,2)), checked boolean not null default false, n_react integer not null default 0, at timestamptz not null default now());
create index post_replies_post on public.post_replies(post, id); create index post_replies_parent on public.post_replies(parent); create index post_replies_pid on public.post_replies(pid, id desc);
create table public.post_reacts (post bigint not null references public.posts(id) on delete cascade, pid uuid not null references public.profiles(id) on delete cascade, kind smallint not null check (kind in (1,2,3)), at timestamptz not null default now(), primary key (post, pid));
create index post_reacts_pid on public.post_reacts(pid);
create table public.reply_reacts (reply bigint not null references public.post_replies(id) on delete cascade, pid uuid not null references public.profiles(id) on delete cascade, primary key (reply, pid));
create index reply_reacts_pid on public.reply_reacts(pid);
create table public.post_votes (post bigint not null references public.posts(id) on delete cascade, pid uuid not null references public.profiles(id) on delete cascade, opt smallint not null check (opt between 1 and 4), primary key (post, pid));
create index post_votes_pid on public.post_votes(pid);
create table public.post_reports (pid uuid not null references public.profiles(id) on delete cascade, post bigint not null references public.posts(id) on delete cascade, reply bigint not null default 0, why text not null check (why in ('rude','wrong','unsafe','spam','other')), at timestamptz not null default now(), primary key (pid, post, reply));
create index post_reports_post on public.post_reports(post, reply);
create table public.majlis_mods (pid uuid primary key references public.profiles(id) on delete cascade, at timestamptz not null default now());
create table public.majlis_bans (pid uuid primary key references public.profiles(id) on delete cascade, until timestamptz not null);
create table public.majlis_words (w text primary key, lvl smallint not null check (lvl in (1,2,3)));   -- 1 a moderator looks first, 2 not allowed, 3 someone may need help
create table public.majlis_seen (pid uuid primary key references public.profiles(id) on delete cascade, seen timestamptz not null default now());
create table public.majlis_joins (pid uuid not null references public.profiles(id) on delete cascade, topic text not null, primary key (pid, topic)); create index majlis_joins_topic on public.majlis_joins(topic);
create table public.majlis_day (pid uuid not null references public.profiles(id) on delete cascade, day date not null default current_date, kind text not null, n integer not null default 0, primary key (pid, day, kind));
-- Quizzes between two friends: the same ten questions for both, each answers once, the higher score wins and time settles a draw
create table public.duels (id bigint generated always as identity primary key, a uuid not null references public.profiles(id) on delete cascade, b uuid not null references public.profiles(id) on delete cascade,
  subj text not null check (subj ~ '^[a-z]{2,12}$'), qs text[] not null check (array_length(qs,1) = 10), an smallint, ams integer, bn smallint, bms integer, at timestamptz not null default now(), done_at timestamptz, check (a <> b));
create index duels_a on public.duels(a, id desc); create index duels_b on public.duels(b, id desc);
-- The Qur'an read a few pages at a time, beside the khatam by juz'
create table public.com_pages (kh integer not null, pg smallint not null check (pg between 1 and 604), dev text not null, done boolean not null default false, at timestamptz not null default now(), primary key (kh, pg));
create index com_pages_dev on public.com_pages(dev) where not done; create index com_pages_at on public.com_pages(at) where done;

do $$ declare t text; begin foreach t in array array['posts','post_pics','post_replies','post_reacts','reply_reacts','post_votes','post_reports','majlis_mods','majlis_bans','majlis_words','majlis_seen','majlis_joins','majlis_day','duels','com_pages'] loop
  execute format('alter table public.%I enable row level security', t); execute format('revoke all on public.%I from anon, authenticated', t); end loop; end $$;

-- the app's own voice: it posts the day's Hadith so there is always something to talk about. Nobody has its code.
insert into public.profiles(id, secret_hash, username, avatar) values ('00000000-0000-4000-8000-000000000001', encode(sha256(convert_to(gen_random_uuid()::text || gen_random_uuid()::text,'UTF8')),'hex'), 'siddiq_app', 'm') on conflict do nothing;

create or replace function public.com_day(p_device text) returns jsonb language plpgsql  security definer set search_path to '' as $$
declare d text := public.com_hash(p_device); k integer; pk integer; begin select coalesce(max(kh),1) into k from public.com_pages; select count(*) into pk from public.com_pages where kh = k and done; return jsonb_build_object(
  'juz', (select count(*) from public.com_juz where done and at::date = current_date), 'pg', (select count(*) from public.com_pages where done and at::date = current_date), 'juzy', (select count(*) from public.com_juz where done and at::date = current_date - 1), 'pgy', (select count(*) from public.com_pages where done and at::date = current_date - 1),
  'pk', pk, 'kh', (select count(*) from public.com_khatam where done_at is not null) + k - 1 + case when pk = 604 then 1 else 0 end,
  'mine', (select jsonb_build_array(min(pg), max(pg)) from public.com_pages where dev = d and not done having count(*) > 0),
  'saly', coalesce((select n from public.com_counts where day = current_date - 1 and kind = 'salawat'),0), 'salb', coalesce((select max(n) from public.com_counts where kind = 'salawat'),0), 'mys', coalesce((select sum(n) from public.com_dev where dev = d and day = current_date and kind = 'salawat'),0)); end $$
;

create or replace function public.com_page(p_device text, p_act text, p_n integer) returns jsonb language plpgsql  security definer set search_path to '' as $$
declare d text := public.com_hash(p_device); k integer; f integer; n integer := least(greatest(coalesce(p_n,1),1),20); c integer := 0;
begin
  perform pg_advisory_xact_lock(770115); delete from public.com_pages where not done and at < now() - interval '1 day';
  if p_act = 'take' and not exists (select 1 from public.com_pages where dev = d and not done) then
    n := public.com_take(d, 'page', n, 100);
    if n > 0 then select coalesce(max(kh), 1) into k from public.com_pages; select min(g) into f from generate_series(1,604) g where not exists (select 1 from public.com_pages z where z.kh = k and z.pg = g);
      if f is null then k := k + 1; f := 1; end if;
      insert into public.com_pages(kh, pg, dev) select k, g, d from generate_series(f, least(f + n - 1, 604)) g where g < coalesce((select min(z.pg) from public.com_pages z where z.kh = k and z.pg > f), 605); end if;
  elsif p_act = 'done' then update public.com_pages set done = true, at = now() where dev = d and not done; get diagnostics c = row_count; elsif p_act = 'release' then delete from public.com_pages where dev = d and not done; end if;
  return jsonb_build_object('did', c, 'mine', (select jsonb_build_array(min(pg), max(pg)) from public.com_pages where dev = d and not done having count(*) > 0));
end $$
;

create or replace function public.dl_list(p_id uuid, p_secret text) returns jsonb language plpgsql  security definer set search_path to '' as $$
begin
  perform public.pf_auth(p_id, p_secret); delete from public.duels where done_at is null and at < now() - interval '14 days' and p_id in (a, b);
  return coalesce((select jsonb_agg(x) from (select d.id, d.subj, d.qs, z.id as fid, z.username as u, case when z.avatar = 'p' then 'm' else z.avatar end as av, d.a = p_id as mine, case when d.a = p_id then d.an else d.bn end as n, case when d.a = p_id then d.ams else d.bms end as ms,
      case when (case when d.a = p_id then d.an else d.bn end) is null then null when d.a = p_id then d.bn else d.an end as fn, case when (case when d.a = p_id then d.an else d.bn end) is null then null when d.a = p_id then d.bms else d.ams end as fms, d.done_at is not null as done, extract(epoch from now() - d.at)::int as s
    from public.duels d join public.profiles z on z.id = case when d.a = p_id then d.b else d.a end where p_id in (d.a, d.b) order by d.id desc limit 60) x), '[]'::jsonb);
end $$
;

create or replace function public.dl_new(p_id uuid, p_secret text, p_friend uuid, p_subj text, p_qs text[]) returns bigint language plpgsql  security definer set search_path to '' as $$
declare k bigint;
begin
  perform public.pf_auth(p_id, p_secret); if not public.pf_are_friends(p_id, p_friend) then return 0; end if; if exists (select 1 from unnest(p_qs) x where x !~ '^[a-z0-9_]{2,24}:\d{1,2}$') then raise exception 'bad questions'; end if;
  if (select count(*) from public.duels where least(a,b) = least(p_id,p_friend) and greatest(a,b) = greatest(p_id,p_friend) and done_at is null and at > now() - interval '14 days') >= 5 or not public.mj_take(p_id, 'duel', 30) then return -1; end if;
  insert into public.duels(a, b, subj, qs) values (p_id, p_friend, p_subj, p_qs) returning id into k; return k;
end $$
;

create or replace function public.dl_play(p_id uuid, p_secret text, p_duel bigint, p_n integer, p_ms integer) returns boolean language plpgsql  security definer set search_path to '' as $$
declare n smallint := least(greatest(coalesce(p_n,0),0),10); ms integer := least(greatest(coalesce(p_ms,0),5000),3600000);
begin
  perform public.pf_auth(p_id, p_secret); update public.duels set an = case when a = p_id and an is null then n else an end, ams = case when a = p_id and an is null then ms else ams end, bn = case when b = p_id and bn is null then n else bn end, bms = case when b = p_id and bn is null then ms else bms end where id = p_duel and p_id in (a, b);
  if not found then return false; end if; update public.duels set done_at = now() where id = p_duel and an is not null and bn is not null and done_at is null; return true;
end $$
;

create or replace function public.mj_banned(p_pid uuid) returns boolean language sql  STABLE
 SET search_path TO ''
AS $$ select exists (select 1 from public.majlis_bans where pid = p_pid and until > now()) $$
;

create or replace function public.mj_block(p_id uuid, p_secret text, p_post bigint, p_reply bigint) returns boolean language plpgsql  security definer set search_path to '' as $$
declare t uuid;
begin
  perform public.pf_auth(p_id, p_secret); if coalesce(p_reply,0) = 0 then select pid into t from public.posts where id = p_post; else select pid into t from public.post_replies where id = p_reply; end if;
  if t is null or t = p_id or t = '00000000-0000-4000-8000-000000000001' then return false; end if;
  insert into public.profile_blocks(who, target) values (p_id, t) on conflict do nothing; delete from public.friendships where a = least(p_id, t) and b = greatest(p_id, t); return true;
end $$
;

create or replace function public.mj_check(p text) returns smallint language plpgsql  STABLE
 SET search_path TO ''
AS $$
declare t text := lower(coalesce(p,'')); n text; r smallint;
begin
  if t ~ '(https?:|www\.|\m[a-z0-9-]+\.(com|net|org|co|uk|me|io|app|tv|gg|ly|link|info|shop|xyz)\M)' or t ~ '[a-z0-9._%+-]+@[a-z0-9-]+\.' or t ~ '\d{9,}' or regexp_replace(t, '[\s().-]', '', 'g') ~ '(\+|(^|\D)0)\d{9,}'      -- a phone number, not a row of years
    or t ~ '\m(whats ?app|snap ?chat|snap|insta|instagram|telegram|discord|tiktok|facebook|kik|omegle|my number|phone number|dm me|text me|call me|message me|add me on)\M' then return 4; end if;
  n := regexp_replace(translate(t, '0134578@$!', 'oieastbasi'), '(.)\1{2,}', '\1\1', 'g');
  select max(case lvl when 3 then 9 else lvl end) into r from public.majlis_words where case when w ~ '[a-z]' then n ~ ('\m' || w || '\M') else strpos(t, w) > 0 end;
  return case when r = 9 then 3 else coalesce(r, 0) end;
end $$
;

create or replace function public.mj_circles() returns jsonb language sql  stable security definer set search_path to '' as $$
  select coalesce(jsonb_object_agg(t, jsonb_build_array((select count(*) from public.majlis_joins j where j.topic = t), (select count(*) from public.posts p where p.topic = t and p.state = 1 and p.at > now() - interval '7 days'))), '{}'::jsonb) from unnest(array['quran','hadith','fiqh','aqeedah','seerah','tasawwuf','arabic','life','family','new','books','meme']) t $$
;

create or replace function public.mj_delete(p_id uuid, p_secret text, p_post bigint, p_reply bigint) returns boolean language plpgsql  security definer set search_path to '' as $$
declare q bigint;
begin
  perform public.pf_auth(p_id, p_secret);
  if coalesce(p_reply,0) = 0 then delete from public.posts where id = p_post and pid = p_id; return found; end if;
  delete from public.post_replies where id = p_reply and pid = p_id returning post into q; if q is null then return false; end if;
  update public.posts set n_reply = (select count(*) from public.post_replies where post = q and state = 1) where id = q; return true;
end $$
;

create or replace function public.mj_feed(p_id uuid, p_secret text, p_topics text[], p_sort text, p_skip integer, p_day text) returns jsonb language plpgsql  security definer set search_path to '' as $$
declare me uuid := public.mj_who(p_id, p_secret); ids bigint[]; L jsonb; k integer := least(greatest(coalesce(p_skip,0),0), 600);
begin
  if p_day ~ '^day:20\d\d-\d\d-\d\d$' and substr(p_day, 5)::date between current_date - 1 and current_date + 1 then
    insert into public.posts(pid, topic, kind, ref, checked) values ('00000000-0000-4000-8000-000000000001', 'hadith', 'day', p_day, true) on conflict do nothing; end if;
  select array_agg(id order by o) into ids from (select p.id, row_number() over (order by case p_sort when 'top' then (p.n_react + p.n_reply)::float8 when 'hot' then log(greatest(p.n_react + p.n_reply, 1)::float8) + extract(epoch from p.at)::float8 / 45000 else 0 end desc, p.id desc) as o from public.posts p
      where (p.state = 1 or (p_sort = 'mine' and p.pid = me)) and (coalesce(array_length(p_topics,1),0) = 0 or p.topic = any(p_topics)) and (p_sort <> 'top' or p.at > now() - interval '30 days')
        and (p_sort <> 'mine' or p.pid = me) and (p_sort <> 'fr' or (me is not null and public.pf_are_friends(me, p.pid)))
        and (me is null or not exists (select 1 from public.profile_blocks b where (b.who = me and b.target = p.pid) or (b.who = p.pid and b.target = me)))
      order by 2 offset k limit 15) x;
  select coalesce(jsonb_agg(public.mj_row(p, me) order by array_position(ids, p.id)), '[]'::jsonb) into L from public.posts p where p.id = any(ids);
  return L;
end $$
;

create or replace function public.mj_join(p_id uuid, p_secret text, p_topic text, p_on boolean) returns boolean language plpgsql  security definer set search_path to '' as $$
begin perform public.pf_auth(p_id, p_secret); if p_topic not in ('quran','hadith','fiqh','aqeedah','seerah','tasawwuf','arabic','life','family','new','books','meme') then return false; end if;
  if p_on then insert into public.majlis_joins(pid, topic) values (p_id, p_topic) on conflict do nothing; else delete from public.majlis_joins where pid = p_id and topic = p_topic; end if; return true; end $$
;

create or replace function public.mj_judge(p_id uuid, p_secret text, p_post bigint, p_reply bigint, p_act text) returns boolean language plpgsql  security definer set search_path to '' as $$
declare t uuid; q bigint;
begin
  perform public.pf_auth(p_id, p_secret); if not public.mj_mod(p_id) then raise exception 'not a moderator'; end if; if p_act not in ('ok','down','ban7','ban') then raise exception 'bad action'; end if;
  if coalesce(p_reply,0) = 0 then select pid into t from public.posts where id = p_post; update public.posts set state = case when p_act = 'ok' then 1 else 2 end, checked = p_act = 'ok' where id = p_post;
  else select pid, post into t, q from public.post_replies where id = p_reply; update public.post_replies set state = case when p_act = 'ok' then 1 else 2 end, checked = p_act = 'ok' where id = p_reply;
    update public.posts set n_reply = (select count(*) from public.post_replies where post = q and state = 1) where id = q; end if;
  if p_act in ('ban7','ban') and t is not null and not public.mj_mod(t) then insert into public.majlis_bans(pid, until) values (t, now() + case when p_act = 'ban' then interval '50 years' else interval '7 days' end) on conflict (pid) do update set until = greatest(public.majlis_bans.until, excluded.until);
    update public.posts set state = 2 where pid = t and state = 0; update public.post_replies set state = 2 where pid = t and state = 0; end if;
  return t is not null;
end $$
;

create or replace function public.mj_like(p_id uuid, p_secret text, p_reply bigint, p_on boolean) returns boolean language plpgsql  security definer set search_path to '' as $$
begin
  perform public.pf_auth(p_id, p_secret); if not exists (select 1 from public.post_replies where id = p_reply and state = 1) then return false; end if;
  if p_on then if not public.mj_take(p_id, 'react', 400) then return false; end if; insert into public.reply_reacts(reply, pid) values (p_reply, p_id) on conflict do nothing; else delete from public.reply_reacts where reply = p_reply and pid = p_id; end if;
  update public.post_replies set n_react = (select count(*) from public.reply_reacts where reply = p_reply) where id = p_reply; return true;
end $$
;

create or replace function public.mj_mod(p_pid uuid) returns boolean language sql  STABLE
 SET search_path TO ''
AS $$ select exists (select 1 from public.majlis_mods where pid = p_pid) $$
;

create or replace function public.mj_news(p_id uuid, p_secret text, p_seen boolean) returns jsonb language plpgsql  security definer set search_path to '' as $$
declare s timestamptz; m boolean; r jsonb;
begin
  perform public.pf_auth(p_id, p_secret); insert into public.majlis_seen(pid, seen) values (p_id, now()) on conflict do nothing; select seen into s from public.majlis_seen where pid = p_id; m := public.mj_mod(p_id);
  with mine as (select 'reply' as k, x.post, a.username as u, left(x.body, 90) as b, p.title as t, x.at from public.post_replies x join public.posts p on p.id = x.post join public.profiles a on a.id = x.pid left join public.post_replies y on y.id = x.parent where x.pid <> p_id and x.state = 1 and (p.pid = p_id or y.pid = p_id)
      union all select 'up', p.id, null, count(*)::text, p.title, max(x.at) from public.post_reacts x join public.posts p on p.id = x.post where p.pid = p_id and x.pid <> p_id group by p.id, p.title)
  select jsonb_build_object('n', count(*) filter (where z.at > s), 'L', coalesce(jsonb_agg(jsonb_build_object('k', z.k, 'post', z.post, 'u', z.u, 'b', z.b, 't', z.t, 's', extract(epoch from now() - z.at)::int, 'new', z.at > s) order by z.at desc), '[]'::jsonb)) into r from (select * from mine order by at desc limit 50) z;
  r := r || jsonb_build_object('mod', m, 'wait', case when m then (select count(*) from public.posts where state = 0) + (select count(*) from public.post_replies where state = 0) else 0 end,
    'duel', (select count(*) from public.duels where ((b = p_id and bn is null) or (a = p_id and an is null)) and at > now() - interval '14 days'),
    'asks', (select count(*) from public.friendships f where p_id in (f.a, f.b) and not f.ok and f.by_id <> p_id), 'pts', coalesce((select sum(n_react - 1) from public.posts where pid = p_id and state = 1),0) + coalesce((select sum(n_react) from public.post_replies where pid = p_id and state = 1),0), 'in', coalesce((select jsonb_agg(topic) from public.majlis_joins where pid = p_id),'[]'::jsonb));
  if p_seen then update public.majlis_seen set seen = now() where pid = p_id; end if; return r;
end $$
;

create or replace function public.mj_open(p_id uuid, p_secret text, p_post bigint) returns jsonb language plpgsql  security definer set search_path to '' as $$
declare me uuid := public.mj_who(p_id, p_secret); p public.posts;
begin
  select * into p from public.posts where id = p_post; if not found or (p.state <> 1 and p.pid is distinct from me and not coalesce(public.mj_mod(me), false)) then return null; end if;
  return jsonb_build_object('p', public.mj_row(p, me), 'L', coalesce((select jsonb_agg(x) from (select r.id, r.parent as p, a.username as u, case when a.avatar = 'p' then 'm' else a.avatar end as av, coalesce(r.pid = me, false) as me, r.pid = p.pid as op, exists (select 1 from public.majlis_mods m where m.pid = r.pid) as mod, r.body as b, r.state as st, extract(epoch from now() - r.at)::int as s, r.n_react as up, exists (select 1 from public.reply_reacts z where z.reply = r.id and z.pid = me) as my
    from public.post_replies r join public.profiles a on a.id = r.pid where r.post = p_post and (r.state = 1 or r.pid = me) and (me is null or not exists (select 1 from public.profile_blocks b where (b.who = me and b.target = r.pid) or (b.who = r.pid and b.target = me))) order by r.id limit 400) x), '[]'::jsonb));
end $$
;

create or replace function public.mj_pic(p_id uuid, p_secret text, p_post bigint) returns text language sql  stable security definer set search_path to '' as $$
  select c.pic from public.post_pics c join public.posts p on p.id = c.post where c.post = p_post and (p.state = 1 or p.pid = public.mj_who(p_id, p_secret) or public.mj_mod(public.mj_who(p_id, p_secret))) $$
;

create or replace function public.mj_post(p_id uuid, p_secret text, p_topic text, p_kind text, p_title text, p_body text, p_src text, p_ref text, p_poll text[], p_pic text) returns jsonb language plpgsql  security definer set search_path to '' as $$
declare h text := trim(regexp_replace(coalesce(p_title,''), '\s+', ' ', 'g')); b text := trim(regexp_replace(coalesce(p_body,''), '\n{3,}', E'\n\n', 'g')); s text := nullif(trim(coalesce(p_src,'')),''); q text := nullif(p_pic,''); o text[]; c smallint; k bigint; st smallint; young boolean;
begin
  perform public.pf_auth(p_id, p_secret); if public.mj_banned(p_id) then return '{"no":"ban"}'; end if;
  if p_kind not in ('share','ask','discuss') or p_topic not in ('quran','hadith','fiqh','aqeedah','seerah','tasawwuf','arabic','life','family','new','books','meme') then raise exception 'bad post'; end if;
  if char_length(h) > 120 or char_length(b) > 2000 or char_length(coalesce(s,'')) > 120 then return '{"no":"long"}'; end if; if char_length(h) < 3 then return '{"no":"short"}'; end if;
  select array_agg(left(trim(x), 60)) into o from unnest(p_poll) x where trim(coalesce(x,'')) <> ''; if array_length(o,1) < 2 then o := null; end if; if array_length(o,1) > 4 then o := o[1:4]; end if;
  c := public.mj_check(h || ' . ' || b || ' . ' || coalesce(s,'') || ' . ' || coalesce(array_to_string(o,' . '),'')); if c = 2 then return '{"no":"words"}'; elsif c = 3 then return '{"no":"help"}'; elsif c = 4 then return '{"no":"links"}'; end if;
  if exists (select 1 from public.posts where pid = p_id and title = h and body = b and at > now() - interval '1 day') then return '{"no":"twice"}'; end if;
  young := (select created_at > now() - interval '3 days' from public.profiles where id = p_id);
  if not public.mj_take(p_id, 'post', case when young then 3 else 8 end) then return '{"no":"limit"}'; end if;
  if q is not null and not public.mj_take(p_id, 'pic', 3) then return '{"no":"limit"}'; end if;
  st := case when (q is not null or c = 1) and not public.mj_mod(p_id) then 0 else 1 end;
  insert into public.posts(pid, topic, kind, title, body, src, ref, poll, pic, state, checked, n_react) values (p_id, p_topic, p_kind, h, b, s, nullif(p_ref,''), o, q is not null, st, public.mj_mod(p_id), 1) returning id into k;
  insert into public.post_reacts(post, pid, kind) values (k, p_id, 1); if q is not null then insert into public.post_pics(post, pic) values (k, q); end if;
  delete from public.post_pics where post in (select z.post from public.post_pics z join public.posts y on y.id = z.post where y.at < now() - interval '120 days' limit 20);
  return jsonb_build_object('id', k, 'st', st);
end $$
;

create or replace function public.mj_queue(p_id uuid, p_secret text) returns jsonb language plpgsql  security definer set search_path to '' as $$
begin
  perform public.pf_auth(p_id, p_secret); if not public.mj_mod(p_id) then raise exception 'not a moderator'; end if;
  return jsonb_build_object('P', coalesce((select jsonb_agg(public.mj_row(p, p_id) || jsonb_build_object('why', (select jsonb_object_agg(z.why, z.c) from (select why, count(*) c from public.post_reports r where r.post = p.id and r.reply = 0 group by why) z)) order by p.id) from public.posts p where p.id in (select id from public.posts where state = 0 order by id limit 40)), '[]'::jsonb),
    'R', coalesce((select jsonb_agg(jsonb_build_object('id', x.id, 'post', x.post, 'u', a.username, 'b', x.body, 's', extract(epoch from now() - x.at)::int, 'why', (select jsonb_object_agg(z.why, z.c) from (select why, count(*) c from public.post_reports r where r.reply = x.id group by why) z)) order by x.id) from (select * from public.post_replies where state = 0 order by id limit 40) x join public.profiles a on a.id = x.pid), '[]'::jsonb));
end $$
;

create or replace function public.mj_reply(p_id uuid, p_secret text, p_post bigint, p_parent bigint, p_body text) returns jsonb language plpgsql  security definer set search_path to '' as $$
declare b text := trim(regexp_replace(coalesce(p_body,''), '\n{3,}', E'\n\n', 'g')); c smallint; k bigint; st smallint; p public.posts; r uuid;
begin
  perform public.pf_auth(p_id, p_secret); if public.mj_banned(p_id) then return '{"no":"ban"}'; end if; if char_length(b) < 1 then return '{"no":"short"}'; end if; if char_length(b) > 1000 then return '{"no":"long"}'; end if;
  select * into p from public.posts where id = p_post and state = 1; if not found then return '{"no":"gone"}'; end if;
  if p_parent is not null then select pid into r from public.post_replies where id = p_parent and post = p_post and state = 1; if r is null then return '{"no":"gone"}'; end if; end if;
  if exists (select 1 from public.profile_blocks z where (z.who in (p.pid, r) and z.target = p_id) or (z.who = p_id and z.target in (p.pid, r))) then return '{"no":"gone"}'; end if;
  c := public.mj_check(b); if c = 2 then return '{"no":"words"}'; elsif c = 3 then return '{"no":"help"}'; elsif c = 4 then return '{"no":"links"}'; end if;
  if not public.mj_take(p_id, 'reply', case when (select created_at > now() - interval '3 days' from public.profiles where id = p_id) then 30 else 80 end) then return '{"no":"limit"}'; end if;
  st := case when c = 1 and not public.mj_mod(p_id) then 0 else 1 end; insert into public.post_replies(post, parent, pid, body, state) values (p_post, p_parent, p_id, b, st) returning id into k;
  if st = 1 then update public.posts set n_reply = n_reply + 1 where id = p_post; end if; return jsonb_build_object('id', k, 'st', st);
end $$
;

create or replace function public.mj_report(p_id uuid, p_secret text, p_post bigint, p_reply bigint, p_why text) returns boolean language plpgsql  security definer set search_path to '' as $$
declare k integer;
begin
  perform public.pf_auth(p_id, p_secret); if not public.mj_take(p_id, 'report', 20) then return false; end if;
  insert into public.post_reports(pid, post, reply, why) values (p_id, p_post, coalesce(p_reply,0), p_why) on conflict do nothing;
  select count(*) into k from public.post_reports where post = p_post and reply = coalesce(p_reply,0);
  if k >= 3 or (p_why = 'unsafe' and k >= 2) then
    if coalesce(p_reply,0) = 0 then update public.posts set state = 0 where id = p_post and state = 1 and not checked;
    else update public.post_replies set state = 0 where id = p_reply and state = 1 and not checked; if found then update public.posts set n_reply = greatest(n_reply - 1, 0) where id = p_post; end if; end if; end if;
  return true;
end $$
;

create or replace function public.mj_row(p posts, me uuid) returns jsonb language sql  STABLE
 SET search_path TO ''
AS $$
  select jsonb_build_object('id', p.id, 'u', a.username, 'av', case when a.avatar = 'p' then 'm' else a.avatar end, 'me', coalesce(p.pid = me, false), 'fr', me is not null and public.pf_are_friends(me, p.pid), 'mod', exists (select 1 from public.majlis_mods m where m.pid = p.pid),
    't', p.topic, 'k', p.kind, 'h', p.title, 'b', p.body, 'src', p.src, 'ref', p.ref, 'pic', p.pic, 'st', p.state, 's', extract(epoch from now() - p.at)::int, 'n', p.n_reply, 'up', p.n_react,
    'my', me is not null and exists (select 1 from public.post_reacts r where r.post = p.id and r.pid = me),
    'poll', to_jsonb(p.poll), 'v', case when p.poll is null then null else (select jsonb_agg((select count(*) from public.post_votes v where v.post = p.id and v.opt = g) order by g) from generate_series(1, array_length(p.poll,1)) g) end,
    'mv', (select opt from public.post_votes v where v.post = p.id and v.pid = me)) from public.profiles a where a.id = p.pid $$
;

create or replace function public.mj_take(p_pid uuid, p_kind text, p_max integer) returns boolean language plpgsql  SET search_path TO ''
AS $$
declare k integer; begin insert into public.majlis_day(pid, kind, n) values (p_pid, p_kind, 1) on conflict (pid, day, kind) do update set n = public.majlis_day.n + 1 returning n into k; return k <= p_max; end $$
;

create or replace function public.mj_up(p_id uuid, p_secret text, p_post bigint, p_on boolean) returns boolean language plpgsql  security definer set search_path to '' as $$
begin
  perform public.pf_auth(p_id, p_secret); if not exists (select 1 from public.posts where id = p_post and state = 1) then return false; end if;
  if p_on then if not public.mj_take(p_id, 'react', 400) then return false; end if; insert into public.post_reacts(post, pid, kind) values (p_post, p_id, 1) on conflict do nothing; else delete from public.post_reacts where post = p_post and pid = p_id; end if;
  update public.posts set n_react = (select count(*) from public.post_reacts where post = p_post) where id = p_post; return true;
end $$
;

create or replace function public.mj_vote(p_id uuid, p_secret text, p_post bigint, p_opt integer) returns boolean language plpgsql  security definer set search_path to '' as $$
begin
  perform public.pf_auth(p_id, p_secret); if not exists (select 1 from public.posts where id = p_post and state = 1 and poll is not null and p_opt between 1 and array_length(poll,1)) then return false; end if;
  insert into public.post_votes(post, pid, opt) values (p_post, p_id, p_opt) on conflict (post, pid) do update set opt = excluded.opt; return true;
end $$
;

create or replace function public.mj_who(p_id uuid, p_secret text) returns uuid language plpgsql  STABLE
 SET search_path TO ''
AS $$
begin return (select id from public.profiles where id = p_id and char_length(coalesce(p_secret,'')) >= 20 and secret_hash = encode(sha256(convert_to(p_secret,'UTF8')),'hex')); end $$
;

-- the app may call the ones it needs and nothing else
do $$ declare f record; begin
  for f in select p.oid::regprocedure as sig, p.proname as n from pg_proc p join pg_namespace s on s.oid = p.pronamespace where s.nspname = 'public' and (p.proname like 'mj\_%' or p.proname like 'dl\_%' or p.proname in ('com_page','com_day')) loop
    execute format('revoke all on function %s from public, anon, authenticated', f.sig);
    if f.n not in ('mj_check','mj_take','mj_banned','mj_mod','mj_who','mj_row') then execute format('grant execute on function %s to anon, authenticated', f.sig); end if; end loop; end $$;
