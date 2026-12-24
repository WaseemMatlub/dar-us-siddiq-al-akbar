-- Profiles, friends and challenges. Applied to the project as the migration "profiles".
-- No accounts yet: a profile belongs to the random id and secret code the app already makes for the leaderboard. The code is kept only as a hash.
-- All tables have RLS on and no policies. The app reaches them only through these functions, and each one checks the code.
-- A picture, streak and lesson count are given only to accepted friends. Usernames can't be browsed: a request needs the exact name.
create table public.profiles (
  id uuid primary key, secret_hash text not null,
  username text not null unique check (username ~ '^[a-z0-9_]{3,16}$'),
  avatar text not null default 'm' check (avatar in ('m','f','p')),
  pic text check (pic is null or (char_length(pic) <= 26000 and pic ~ '^data:image/(webp|jpeg);base64,[A-Za-z0-9+/=]+$')),
  pic_off boolean not null default false,
  xp integer not null default 0, week_xp integer not null default 0, week_start date not null default (date_trunc('week', now()))::date,
  streak integer not null default 0, lessons integer not null default 0,
  asks_day date not null default current_date, asks_n integer not null default 0,
  scored_at timestamptz not null default now() - interval '1 hour', seen date not null default current_date, created_at timestamptz not null default now());
create table public.friendships (
  a uuid not null references public.profiles(id) on delete cascade, b uuid not null references public.profiles(id) on delete cascade,
  by_id uuid not null, ok boolean not null default false, at timestamptz not null default now(), primary key (a, b), check (a < b));
create index friendships_b on public.friendships(b);
create table public.profile_blocks (who uuid not null references public.profiles(id) on delete cascade, target uuid not null references public.profiles(id) on delete cascade, report boolean not null default false, at timestamptz not null default now(), primary key (who, target));
create index profile_blocks_target on public.profile_blocks(target);
create table public.challenges (id bigint generated always as identity primary key, owner uuid not null references public.profiles(id) on delete cascade,
  kind text not null check (kind in ('salawat','juz','lesson')), goal integer not null check (goal between 1 and 1000000), ends date not null, at timestamptz not null default now());
create index challenges_owner on public.challenges(owner);
create table public.challenge_members (ch bigint not null references public.challenges(id) on delete cascade, pid uuid not null references public.profiles(id) on delete cascade, n integer not null default 0, joined boolean not null default false, primary key (ch, pid));
create index challenge_members_pid on public.challenge_members(pid);
alter table public.profiles enable row level security; alter table public.friendships enable row level security; alter table public.profile_blocks enable row level security;
alter table public.challenges enable row level security; alter table public.challenge_members enable row level security;
revoke all on public.profiles, public.friendships, public.profile_blocks, public.challenges, public.challenge_members from anon, authenticated;

create function public.pf_auth(p_id uuid, p_secret text) returns void language plpgsql set search_path to '' as $$
begin if char_length(coalesce(p_secret,'')) < 20 or not exists (select 1 from public.profiles where id = p_id and secret_hash = encode(sha256(convert_to(p_secret,'UTF8')),'hex')) then raise exception 'bad code'; end if; end $$;

create function public.pf_are_friends(x uuid, y uuid) returns boolean language sql stable set search_path to '' as $$
  select exists (select 1 from public.friendships where a = least(x,y) and b = greatest(x,y) and ok) $$;

create function public.pf_save(p_id uuid, p_secret text, p_username text, p_avatar text, p_pic text) returns text language plpgsql security definer set search_path to '' as $$
declare u text := lower(trim(coalesce(p_username,''))); h text; r public.profiles; q text := nullif(p_pic,'');
begin
  if p_id is null or char_length(coalesce(p_secret,'')) < 20 or char_length(p_secret) > 200 then raise exception 'bad code'; end if;
  h := encode(sha256(convert_to(p_secret,'UTF8')),'hex');
  if u !~ '^[a-z0-9_]{3,16}$' or u ~ '(admin|support|moderator|official|allah|rasul|prophet)' then return 'bad'; end if;
  if exists (select 1 from public.leaderboard where id = p_id and secret_hash <> h) then raise exception 'bad code'; end if;
  select * into r from public.profiles where id = p_id;
  if found and r.secret_hash <> h then raise exception 'bad code'; end if;
  if exists (select 1 from public.profiles where username = u and id <> p_id) then return 'taken'; end if;
  if r.id is null then insert into public.profiles(id, secret_hash, username, avatar, pic) values (p_id, h, u, case when q is null and p_avatar = 'p' then 'm' else p_avatar end, q);
  else update public.profiles set username = u, avatar = case when p_avatar = 'p' and q is null and pic is null then 'm' else p_avatar end,
    pic = case when pic_off or p_avatar <> 'p' then null else coalesce(q, pic) end where id = p_id; end if;
  return 'ok';
exception when unique_violation then return 'taken';
end $$;

create function public.pf_sync(p_id uuid, p_secret text, p_total integer, p_gain integer, p_streak integer, p_lessons integer) returns void language plpgsql security definer set search_path to '' as $$
declare wk date := (date_trunc('week', now()))::date; g integer := least(greatest(coalesce(p_gain,0),0),400);
begin
  perform public.pf_auth(p_id, p_secret);
  update public.profiles set
    xp = case when xp = 0 then least(greatest(coalesce(p_total,0),0),5000) when scored_at < now() - interval '30 seconds' then xp + g else xp end,
    week_xp = (case when week_start = wk then week_xp else 0 end) + case when scored_at < now() - interval '30 seconds' then g else 0 end,
    week_start = wk, streak = least(greatest(coalesce(p_streak,0),0), 5000), lessons = least(greatest(coalesce(p_lessons,0),0), 5000),
    scored_at = case when g > 0 and scored_at < now() - interval '30 seconds' then now() else scored_at end, seen = current_date where id = p_id;
end $$;

create function public.pf_ask(p_id uuid, p_secret text, p_user text) returns text language plpgsql security definer set search_path to '' as $$
declare t uuid; f public.friendships; m public.profiles; k text := lower(trim(leading '@' from trim(coalesce(p_user,''))));
begin
  perform public.pf_auth(p_id, p_secret);
  update public.profiles set asks_n = case when asks_day = current_date then asks_n + 1 else 1 end, asks_day = current_date where id = p_id returning * into m;
  if m.asks_n > 40 then return 'limit'; end if;
  select id into t from public.profiles where username = k or id::text = k;
  if t is null or exists (select 1 from public.profile_blocks where (who = t and target = p_id) or (who = p_id and target = t)) then return 'none'; end if;
  if t = p_id then return 'self'; end if;
  select * into f from public.friendships where a = least(p_id,t) and b = greatest(p_id,t);
  if found then
    if f.ok then return 'friends'; end if; if f.by_id = p_id then return 'sent'; end if;
    update public.friendships set ok = true, at = now() where a = f.a and b = f.b; return 'friends';
  end if;
  if (select count(*) from public.friendships where a = p_id or b = p_id) >= 300 then return 'limit'; end if;
  insert into public.friendships(a, b, by_id) values (least(p_id,t), greatest(p_id,t), p_id) on conflict do nothing; return 'sent';
end $$;

create function public.pf_answer(p_id uuid, p_secret text, p_other uuid, p_act text) returns boolean language plpgsql security definer set search_path to '' as $$
declare x uuid := least(p_id,p_other); y uuid := greatest(p_id,p_other);
begin
  perform public.pf_auth(p_id, p_secret);
  if p_act = 'accept' then update public.friendships set ok = true, at = now() where a = x and b = y and by_id = p_other and not ok; return found; end if;
  if p_act not in ('remove','block','report') then raise exception 'bad action'; end if;
  if not exists (select 1 from public.friendships where a = x and b = y) then return false; end if;
  delete from public.friendships where a = x and b = y;
  if p_act <> 'remove' then
    insert into public.profile_blocks(who, target, report) values (p_id, p_other, p_act = 'report') on conflict (who, target) do update set report = public.profile_blocks.report or excluded.report;
    delete from public.challenge_members m using public.challenges c where m.ch = c.id and ((c.owner = p_id and m.pid = p_other) or (c.owner = p_other and m.pid = p_id));
    if (select count(*) from public.profile_blocks where target = p_other and report) >= 2 then update public.profiles set pic = null, pic_off = true, avatar = case when avatar = 'p' then 'm' else avatar end where id = p_other; end if;
  end if;
  return true;
end $$;

create function public.pf_home(p_id uuid, p_secret text) returns jsonb language plpgsql security definer set search_path to '' as $$
declare wk date := (date_trunc('week', now()))::date;
begin
  perform public.pf_auth(p_id, p_secret);
  return jsonb_build_object(
    'me', (select jsonb_build_object('id',id,'u',username,'av',avatar,'pic',pic,'off',pic_off,'xp',xp,'wk',case when week_start=wk then week_xp else 0 end,'st',streak,'les',lessons) from public.profiles where id = p_id),
    'friends', coalesce((select jsonb_agg(jsonb_build_object('id',p.id,'u',p.username,'av',p.avatar,'pic',p.pic,'xp',p.xp,'wk',case when p.week_start=wk then p.week_xp else 0 end,'st',case when p.seen >= current_date-1 then p.streak else 0 end,'les',p.lessons,'seen',current_date-p.seen) order by case when p.week_start=wk then p.week_xp else 0 end desc, p.xp desc)
      from public.friendships f join public.profiles p on p.id = case when f.a = p_id then f.b else f.a end where p_id in (f.a,f.b) and f.ok),'[]'::jsonb),
    'asks', coalesce((select jsonb_agg(jsonb_build_object('id',p.id,'u',p.username,'av',case when p.avatar='p' then 'm' else p.avatar end) order by f.at desc) from public.friendships f join public.profiles p on p.id = f.by_id where p_id in (f.a,f.b) and not f.ok and f.by_id <> p_id),'[]'::jsonb),
    'sent', coalesce((select jsonb_agg(jsonb_build_object('id',p.id,'u',p.username) order by f.at desc) from public.friendships f join public.profiles p on p.id = case when f.a = p_id then f.b else f.a end where f.by_id = p_id and not f.ok),'[]'::jsonb),
    'ch', coalesce((select jsonb_agg(jsonb_build_object('id',c.id,'kind',c.kind,'goal',c.goal,'race',c.race,'left',c.ends-current_date,'mine',c.owner=p_id,'by',(select username from public.profiles where id=c.owner),'in',m.joined,'n',(select sum(n) from public.challenge_members z where z.ch=c.id),
        'who',(select jsonb_agg(jsonb_build_object('u',p.username,'n',z.n,'me',p.id=p_id) order by z.n desc) from public.challenge_members z join public.profiles p on p.id=z.pid where z.ch=c.id and z.joined)) order by c.ends, c.id)
      from public.challenge_members m join public.challenges c on c.id=m.ch where m.pid=p_id and c.ends >= current_date - 2),'[]'::jsonb));
end $$;

create function public.pf_delete(p_id uuid, p_secret text) returns void language plpgsql security definer set search_path to '' as $$
begin perform public.pf_auth(p_id, p_secret); delete from public.profiles where id = p_id; delete from public.leaderboard where id = p_id; end $$;

create function public.ch_new(p_id uuid, p_secret text, p_kind text, p_goal integer, p_days integer, p_friends uuid[], p_race boolean default false) returns text language plpgsql security definer set search_path to '' as $$
declare k bigint;
begin
  perform public.pf_auth(p_id, p_secret);
  if p_kind not in ('salawat','juz','lesson') or p_goal not between 1 and 1000000 or p_days not between 1 and 40 or coalesce(array_length(p_friends,1),0) > 50 then raise exception 'bad challenge'; end if;
  if (select count(*) from public.challenges where owner = p_id and at > now() - interval '1 day') >= 10 or (select count(*) from public.challenges where owner = p_id and ends >= current_date) >= 5 then return 'limit'; end if;
  insert into public.challenges(owner, kind, goal, ends, race) values (p_id, p_kind, p_goal, current_date + p_days, coalesce(p_race, false)) returning id into k;
  insert into public.challenge_members(ch, pid, joined) values (k, p_id, true);
  insert into public.challenge_members(ch, pid) select distinct k, x from unnest(p_friends) x where x <> p_id and public.pf_are_friends(p_id, x) on conflict do nothing;
  return 'ok';
end $$;

create function public.ch_act(p_id uuid, p_secret text, p_ch bigint, p_act text) returns boolean language plpgsql security definer set search_path to '' as $$
begin
  perform public.pf_auth(p_id, p_secret);
  if p_act = 'join' then update public.challenge_members set joined = true where ch = p_ch and pid = p_id; return found; end if;
  if p_act = 'leave' then delete from public.challenges where id = p_ch and owner = p_id; if found then return true; end if; delete from public.challenge_members where ch = p_ch and pid = p_id; return found; end if;
  raise exception 'bad action';
end $$;

create function public.ch_add(p_id uuid, p_secret text, p_kind text, p_n integer) returns void language plpgsql security definer set search_path to '' as $$
declare k integer := least(greatest(coalesce(p_n,0),0), case p_kind when 'salawat' then 1000 when 'juz' then 2 else 10 end);
begin
  perform public.pf_auth(p_id, p_secret);
  update public.challenge_members m set n = least(m.n + k, 1000000) from public.challenges c where c.id = m.ch and m.pid = p_id and m.joined and c.kind = p_kind and c.ends >= current_date;
end $$;

-- the whole community: lessons now count too, and this week is shown beside last week
create or replace function public.com_add(p_kind text, p_n integer, p_device text) returns integer language plpgsql security definer set search_path to '' as $$
declare d text := public.com_hash(p_device); k int;
begin
  if p_kind not in ('salawat','ummah','lesson') then raise exception 'bad kind'; end if;
  k := public.com_take(d, p_kind, least(coalesce(p_n,0), 1000), case p_kind when 'salawat' then 20000 when 'lesson' then 60 else 20 end);
  if k > 0 then insert into public.com_counts(day,kind,n) values (current_date,p_kind,k) on conflict (day,kind) do update set n = public.com_counts.n + excluded.n; end if;
  return k;
end $$;
create function public.com_week(p_device text) returns jsonb language plpgsql security definer set search_path to '' as $$
declare d text := public.com_hash(p_device); w date := (date_trunc('week', now()))::date;
begin return jsonb_build_object(
  'left', 7 - (current_date - w),
  'sal', coalesce((select sum(n) from public.com_counts where kind='salawat' and day>=w),0), 'salp', coalesce((select sum(n) from public.com_counts where kind='salawat' and day>=w-7 and day<w),0),
  'les', coalesce((select sum(n) from public.com_counts where kind='lesson' and day>=w),0), 'lesp', coalesce((select sum(n) from public.com_counts where kind='lesson' and day>=w-7 and day<w),0),
  'juz', (select count(*) from public.com_juz where done and at>=w), 'juzp', (select count(*) from public.com_juz where done and at>=w-7 and at<w),
  'mysal', coalesce((select sum(n) from public.com_dev where dev=d and kind='salawat' and day>=w),0), 'myles', coalesce((select sum(n) from public.com_dev where dev=d and kind='lesson' and day>=w),0),
  'myjuz', (select count(*) from public.com_juz where dev=d and done and at>=w)); end $$;

revoke all on function public.pf_auth(uuid,text), public.pf_are_friends(uuid,uuid) from public, anon, authenticated;
revoke all on function public.pf_save(uuid,text,text,text,text), public.pf_sync(uuid,text,integer,integer,integer,integer), public.pf_ask(uuid,text,text), public.pf_answer(uuid,text,uuid,text), public.pf_home(uuid,text), public.pf_delete(uuid,text), public.ch_new(uuid,text,text,integer,integer,uuid[],boolean), public.ch_act(uuid,text,bigint,text), public.ch_add(uuid,text,text,integer), public.com_week(text) from public;
grant execute on function public.pf_save(uuid,text,text,text,text), public.pf_sync(uuid,text,integer,integer,integer,integer), public.pf_ask(uuid,text,text), public.pf_answer(uuid,text,uuid,text), public.pf_home(uuid,text), public.pf_delete(uuid,text), public.ch_new(uuid,text,text,integer,integer,uuid[],boolean), public.ch_act(uuid,text,bigint,text), public.ch_add(uuid,text,text,integer), public.com_week(text) to anon, authenticated;
alter table public.com_counts drop constraint com_counts_kind_check; alter table public.com_counts add constraint com_counts_kind_check check (kind in ('salawat','ummah','lesson'));
